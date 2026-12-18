import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

import { generateAccessCode, hashAccessCode } from "../_shared/access-code.ts";

export default {
  fetch: withSupabase({ auth: "secret" }, async (req, ctx) => {
    if (req.method !== "POST") {
      return Response.json({ error: "Method not allowed" }, { status: 405 });
    }

    let body: unknown;

    try {
      body = await req.json();
    } catch {
      return Response.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return Response.json({ error: "Invalid request body" }, { status: 400 });
    }

    const payload = body as Record<string, unknown>;

    const serviceSlug =
      typeof payload.serviceSlug === "string" ? payload.serviceSlug.trim() : "";

    const teamLeadName =
      typeof payload.teamLeadName === "string"
        ? payload.teamLeadName.trim()
        : "";

    if (!/^[a-z0-9-]+$/.test(serviceSlug)) {
      return Response.json({ error: "Invalid service slug" }, { status: 400 });
    }

    if (teamLeadName.length < 2 || teamLeadName.length > 100) {
      return Response.json(
        { error: "Team Lead name must be between 2 and 100 characters" },
        { status: 400 },
      );
    }

    const { data: service, error: serviceError } = await ctx.supabaseAdmin
      .from("services")
      .select("id, name, slug")
      .eq("slug", serviceSlug)
      .eq("is_active", true)
      .maybeSingle();

    if (serviceError) {
      console.error("Service lookup failed:", serviceError.message);

      return Response.json(
        { error: "Could not verify service" },
        { status: 500 },
      );
    }

    if (!service) {
      return Response.json(
        { error: "Active service not found" },
        { status: 404 },
      );
    }

    const { data: existingCredential, error: credentialError } =
      await ctx.supabaseAdmin
        .from("team_lead_credentials")
        .select("id")
        .eq("service_id", service.id)
        .eq("is_active", true)
        .maybeSingle();

    if (credentialError) {
      console.error("Credential lookup failed:", credentialError.message);

      return Response.json(
        { error: "Could not verify existing credentials" },
        { status: 500 },
      );
    }

    if (existingCredential) {
      return Response.json(
        { error: "This service already has an active Team Lead" },
        { status: 409 },
      );
    }

    const accessCode = generateAccessCode();
    const accessCodeHash = await hashAccessCode(accessCode);
    const internalEmail = `${service.slug}@uniscope.internal`;

    const { data: authData, error: authError } =
      await ctx.supabaseAdmin.auth.admin.createUser({
        email: internalEmail,
        email_confirm: true,
        user_metadata: {
          service_id: service.id,
          service_slug: service.slug,
          team_lead_name: teamLeadName,
        },
      });

    if (authError || !authData.user) {
      console.error(
        "Auth user creation failed:",
        authError?.message ?? "No user returned",
      );

      return Response.json(
        {
          error: "Could not create the internal account. It may already exist.",
        },
        { status: 409 },
      );
    }

    const { error: insertError } = await ctx.supabaseAdmin
      .from("team_lead_credentials")
      .insert({
        service_id: service.id,
        team_lead_name: teamLeadName,
        access_code_hash: accessCodeHash,
        auth_user_id: authData.user.id,
      });

    if (insertError) {
      console.error("Credential insertion failed:", insertError.message);

      const { error: cleanupError } =
        await ctx.supabaseAdmin.auth.admin.deleteUser(authData.user.id);

      if (cleanupError) {
        console.error("Auth user cleanup failed:", cleanupError.message);
      }

      return Response.json(
        { error: "Could not save Team Lead credentials" },
        { status: 500 },
      );
    }

    return Response.json({
      success: true,
      service: service.name,
      teamLeadName,
      internalEmail,
      accessCode,
      message:
        "Team Lead provisioned successfully. Save this access code securely.",
    });
  }),
};
