-- Store every submitted version of a service form.
CREATE TABLE public.service_submission_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  submission_id UUID NOT NULL
    REFERENCES public.service_submissions(id)
    ON DELETE RESTRICT,

  service_id UUID NOT NULL
    REFERENCES public.services(id)
    ON DELETE RESTRICT,

  submitted_by UUID NOT NULL
    REFERENCES public.team_lead_credentials(id)
    ON DELETE RESTRICT,

  version_number INTEGER NOT NULL,

  submission_data JSONB NOT NULL
    CHECK (jsonb_typeof(submission_data) = 'object'),

  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),

  CONSTRAINT service_submission_versions_number_check
    CHECK (version_number > 0),

  CONSTRAINT service_submission_versions_unique
    UNIQUE (submission_id, version_number)
);

-- Indexes for history queries.
CREATE INDEX idx_submission_versions_submission
  ON public.service_submission_versions (submission_id, version_number DESC);

CREATE INDEX idx_submission_versions_service
  ON public.service_submission_versions (service_id, created_at DESC);

-- Enable Row Level Security.
ALTER TABLE public.service_submission_versions
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.service_submission_versions
  FROM anon, authenticated;

GRANT ALL ON TABLE public.service_submission_versions
  TO service_role;


-- Automatically create a new version after every submission.
CREATE OR REPLACE FUNCTION public.capture_service_submission_version()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  next_version INTEGER;
BEGIN
  PERFORM pg_advisory_xact_lock(
    hashtextextended(NEW.id::text, 0)
  );
  SELECT COALESCE(MAX(version_number), 0) + 1
  INTO next_version
  FROM public.service_submission_versions
  WHERE submission_id = NEW.id;

  INSERT INTO public.service_submission_versions (
    submission_id,
    service_id,
    submitted_by,
    version_number,
    submission_data
  )
  VALUES (
    NEW.id,
    NEW.service_id,
    NEW.submitted_by,
    next_version,
    NEW.submission_data
  );

  RETURN NEW;
END;
$$;


-- Attach the trigger to the main submissions table.
CREATE TRIGGER on_service_submission_version_created
AFTER INSERT OR UPDATE ON public.service_submissions
FOR EACH ROW
EXECUTE FUNCTION public.capture_service_submission_version();