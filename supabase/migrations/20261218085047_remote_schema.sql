SET local check_function_bodies = off;

CREATE TABLE "public"."service_submissions" (
  "id"              uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "service_id"      uuid                     NOT NULL,
  "submitted_by"    uuid                     NOT NULL,
  "submission_data" jsonb                    NOT NULL,
  "created_at"      timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "service_submissions_pkey" PRIMARY KEY (id),
  CONSTRAINT "submission_data_must_be_object" CHECK ((jsonb_typeof(submission_data) = 'object'::text))
);

ALTER TABLE "public"."service_submissions"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."service_submissions" FROM "anon", "authenticated";

CREATE TABLE "public"."services" (
  "id"            uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "name"          text                     NOT NULL,
  "slug"          text                     NOT NULL,
  "is_active"     boolean                  NOT NULL DEFAULT true,
  "display_order" smallint                 NOT NULL,
  "created_at"    timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "services_display_order_key" UNIQUE (display_order),
  CONSTRAINT "services_pkey" PRIMARY KEY (id),
  CONSTRAINT "services_slug_key" UNIQUE (slug)
);

ALTER TABLE "public"."services"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."services" FROM "anon", "authenticated";

CREATE TABLE "public"."team_lead_credentials" (
  "id"               uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "service_id"       uuid                     NOT NULL,
  "team_lead_name"   text                     NOT NULL,
  "access_code_hash" text                     NOT NULL,
  "is_active"        boolean                  NOT NULL DEFAULT true,
  "created_at"       timestamp with time zone NOT NULL DEFAULT now(),
  "revoked_at"       timestamp with time zone,
  "auth_user_id"     uuid,
  CONSTRAINT "credential_revocation_consistency" CHECK ((((is_active = true) AND (revoked_at IS NULL)) OR ((is_active = false) AND (revoked_at IS NOT NULL)))),
  CONSTRAINT "team_lead_credentials_access_code_hash_key" UNIQUE (access_code_hash),
  CONSTRAINT "team_lead_credentials_auth_user_id_key" UNIQUE (auth_user_id),
  CONSTRAINT "team_lead_credentials_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."team_lead_credentials"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."team_lead_credentials" FROM "anon", "authenticated";

CREATE OR REPLACE FUNCTION public.rls_auto_enable()
  RETURNS event_trigger
  LANGUAGE plpgsql
  SECURITY DEFINER
  SET search_path TO 'pg_catalog'
  AS $function$
DECLARE
  cmd record;
  tbl name;
BEGIN
  FOR cmd IN
    SELECT *
    FROM pg_event_trigger_ddl_commands()
    WHERE command_tag IN ('CREATE TABLE', 'CREATE TABLE AS', 'SELECT INTO')
      AND object_type IN ('table','partitioned table')
  LOOP
     IF cmd.schema_name IS NOT NULL AND cmd.schema_name IN ('public') AND cmd.schema_name NOT IN ('pg_catalog','information_schema') AND cmd.schema_name NOT LIKE 'pg_toast%' AND cmd.schema_name NOT LIKE 'pg_temp%' THEN
      BEGIN
        SELECT c.relname INTO tbl FROM pg_catalog.pg_class c WHERE c.oid = cmd.objid;
        EXECUTE format('alter table if exists %I.%I enable row level security', cmd.schema_name, tbl);
        RAISE LOG 'rls_auto_enable: enabled RLS on %', cmd.object_identity;
      EXCEPTION
        WHEN OTHERS THEN
          RAISE LOG 'rls_auto_enable: failed to enable RLS on %', cmd.object_identity;
      END;
     ELSE
        RAISE LOG 'rls_auto_enable: skip % (either system schema or not in enforced list: %.)', cmd.object_identity, cmd.schema_name;
     END IF;
  END LOOP;
END;
$function$;

ALTER TABLE "public"."service_submissions"
  ADD CONSTRAINT "service_submissions_service_id_fkey" FOREIGN KEY (service_id) REFERENCES public.services(id);

ALTER TABLE "public"."team_lead_credentials"
  ADD CONSTRAINT "team_lead_credentials_auth_user_id_fkey" FOREIGN KEY (auth_user_id) REFERENCES auth.users(id) ON DELETE RESTRICT;

ALTER TABLE "public"."service_submissions"
  ADD CONSTRAINT "service_submissions_submitted_by_fkey" FOREIGN KEY (submitted_by) REFERENCES public.team_lead_credentials(id);

ALTER TABLE "public"."team_lead_credentials"
  ADD CONSTRAINT "team_lead_credentials_service_id_fkey" FOREIGN KEY (service_id) REFERENCES public.services(id);

CREATE INDEX idx_service_submissions_service_id ON public.service_submissions USING btree (service_id);

CREATE INDEX idx_service_submissions_submitted_by ON public.service_submissions USING btree (submitted_by);

CREATE UNIQUE INDEX one_active_credential_per_service ON public.team_lead_credentials USING btree (service_id)
  WHERE (is_active = true);

CREATE EVENT TRIGGER "ensure_rls"
  ON ddl_command_end
  WHEN TAG IN ('CREATE TABLE', 'CREATE TABLE AS', 'SELECT INTO')
  EXECUTE FUNCTION "public"."rls_auto_enable"();

GRANT EXECUTE ON FUNCTION "public"."rls_auto_enable"() TO PUBLIC, "anon", "authenticated";

REVOKE ALL ON FUNCTION "public"."rls_auto_enable"() FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."rls_auto_enable"() TO "postgres";

GRANT EXECUTE ON FUNCTION "public"."rls_auto_enable"() TO "service_role";

REVOKE ALL ON TABLE "public"."service_submissions" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."service_submissions" TO "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."service_submissions" TO "service_role";

REVOKE ALL ON TABLE "public"."services" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."services" TO "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."services" TO "service_role";

REVOKE ALL ON TABLE "public"."team_lead_credentials" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."team_lead_credentials" TO "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."team_lead_credentials" TO "service_role";

