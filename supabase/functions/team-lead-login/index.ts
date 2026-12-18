import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

import { hashAccessCode } from "../_shared/access-code.ts";

export default {
  fetch: withSupabase({ auth: "publishable" }, async (req, ctx) => {
    if (req.method !== "POST") {
      return Response.json({ error: "Method not allowed" }, { status: 405 });
    }

    let body: unknown;

    try {
      body = await req.json();
    } catch {
      return Response.json({ error: "Invalid request" }, { status: 400 });
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return Response.json({ error: "Invalid request" }, { status: 400 });
    }

    const accessCode =
      typeof (body as Record<string, unknown>).accessCode === "string"
        ? (body as Record<string, string>).accessCode.trim()
        : "";

    if (!accessCode || accessCode.length > 128) {
      return Response.json({ error: "Invalid access code" }, { status: 400 });
    }

    const accessCodeHash = await hashAccessCode(accessCode);

    const { data: credential, error: credentialError } = await ctx.supabaseAdmin
      .from("team_lead_credentials")
      .select("id, service_id, team_lead_name, auth_user_id")
      .eq("access_code_hash", accessCodeHash)
      .eq("is_active", true)
      .maybeSingle();

    if (credentialError) {
      console.error("Credential lookup failed:", credentialError.message);

      return Response.json(
        { error: "Authentication service unavailable" },
        { status: 500 },
      );
    }

    if (!credential || !credential.auth_user_id) {
      return Response.json({ error: "Invalid access code" }, { status: 401 });
    }

    const { data: service, error: serviceError } = await ctx.supabaseAdmin
      .from("services")
      .select("id, name, slug")
      .eq("id", credential.service_id)
      .eq("is_active", true)
      .maybeSingle();

    if (serviceError || !service) {
      console.error("Service lookup failed:", serviceError?.message);

      return Response.json({ error: "Service unavailable" }, { status: 403 });
    }

    const { data: authData, error: authError } =
      await ctx.supabaseAdmin.auth.admin.getUserById(credential.auth_user_id);

    if (authError || !authData.user?.email) {
      console.error("Auth user lookup failed:", authError?.message);

      return Response.json(
        { error: "Authentication service unavailable" },
        { status: 500 },
      );
    }

    const { data: linkData, error: linkError } =
      await ctx.supabaseAdmin.auth.admin.generateLink({
        type: "magiclink",
        email: authData.user.email,
      });

    if (linkError || !linkData.properties?.hashed_token) {
      console.error("Magic link generation failed:", linkError?.message);

      return Response.json(
        { error: "Could not create login session" },
        { status: 500 },
      );
    }

    return Response.json({
      success: true,
      tokenHash: linkData.properties.hashed_token,
      teamLead: {
        id: credential.id,
        name: credential.team_lead_name,
      },
      service: {
        id: service.id,
        name: service.name,
        slug: service.slug,
      },
    });
  }),
};
