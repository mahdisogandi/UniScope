import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

export default {
  fetch: withSupabase({ auth: "user" }, async (req, ctx) => {
    if (req.method !== "GET") {
      return Response.json({ error: "Method not allowed" }, { status: 405 });
    }

    // Get the authenticated user's ID from the verified JWT.
    const authUserId = ctx.userClaims?.id;

    if (!authUserId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Find the active Team Lead credential linked to this Auth user.
    const { data: credential, error: credentialError } = await ctx.supabaseAdmin
      .from("team_lead_credentials")
      .select("id, team_lead_name, service_id")
      .eq("auth_user_id", authUserId)
      .eq("is_active", true)
      .maybeSingle();

    if (credentialError) {
      console.error("Team Lead lookup failed:", credentialError.message);

      return Response.json(
        { error: "Could not load Team Lead information" },
        { status: 500 },
      );
    }

    if (!credential) {
      return Response.json(
        { error: "No active Team Lead account found" },
        { status: 403 },
      );
    }

    // Find the active service assigned to this Team Lead.
    const { data: service, error: serviceError } = await ctx.supabaseAdmin
      .from("services")
      .select("id, name, slug")
      .eq("id", credential.service_id)
      .eq("is_active", true)
      .maybeSingle();

    if (serviceError) {
      console.error("Service lookup failed:", serviceError.message);

      return Response.json(
        { error: "Could not load service information" },
        { status: 500 },
      );
    }

    if (!service) {
      return Response.json(
        { error: "The assigned service is unavailable" },
        { status: 403 },
      );
    }

    return Response.json({
      success: true,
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
