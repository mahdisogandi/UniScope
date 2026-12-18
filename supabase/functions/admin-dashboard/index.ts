import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

export default {
  fetch: withSupabase({ auth: "user" }, async (req, ctx) => {
    if (req.method !== "GET") {
      return Response.json({ error: "Method not allowed" }, { status: 405 });
    }

    const authUserId = ctx.userClaims?.id;

    if (!authUserId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Verify admin role using Supabase Auth Admin API.
    const { data: authData, error: authError } =
      await ctx.supabaseAdmin.auth.admin.getUserById(authUserId);

    if (authError || !authData.user) {
      return Response.json({ error: "Unable to verify user" }, { status: 401 });
    }

    if (authData.user.app_metadata?.role !== "admin") {
      return Response.json(
        { error: "Forbidden: Admin access required" },
        { status: 403 },
      );
    }

    // Fetch dashboard data.
    const [
      { data: services, error: servicesError },
      { data: teamLeads, error: teamLeadsError },
      { data: submissions, error: submissionsError },
    ] = await Promise.all([
      ctx.supabaseAdmin
        .from("services")
        .select("id, name, slug, display_order")
        .eq("is_active", true)
        .order("display_order", { ascending: true }),

      ctx.supabaseAdmin
        .from("team_lead_credentials")
        .select("id, service_id, team_lead_name, created_at")
        .eq("is_active", true),

      ctx.supabaseAdmin
        .from("service_submissions")
        .select("id, service_id, submitted_by, created_at"),
    ]);

    if (servicesError || teamLeadsError || submissionsError) {
      console.error("Admin dashboard query failed:", {
        servicesError,
        teamLeadsError,
        submissionsError,
      });

      return Response.json(
        { error: "Could not load dashboard data" },
        { status: 500 },
      );
    }

    const safeServices = services ?? [];
    const safeTeamLeads = teamLeads ?? [];
    const safeSubmissions = submissions ?? [];

    // Build dashboard data for each active service.
    const dashboardServices = safeServices.map((service) => {
      const teamLead = safeTeamLeads.find(
        (lead) => lead.service_id === service.id,
      );

      const submission = teamLead
        ? safeSubmissions.find((item) => item.submitted_by === teamLead.id)
        : undefined;

      return {
        id: service.id,
        name: service.name,
        slug: service.slug,
        teamLead: teamLead
          ? {
              id: teamLead.id,
              name: teamLead.team_lead_name,
              createdAt: teamLead.created_at,
            }
          : null,
        submission: submission
          ? {
              id: submission.id,
              createdAt: submission.created_at,
            }
          : null,
        isSubmitted: Boolean(submission),
      };
    });

    const totalServices = safeServices.length;
    const totalTeamLeads = safeTeamLeads.length;
    const submittedServices = dashboardServices.filter(
      (service) => service.isSubmitted,
    ).length;

    return Response.json({
      success: true,
      stats: {
        totalServices,
        totalTeamLeads,
        submittedServices,
        pendingServices: totalServices - submittedServices,
      },
      services: dashboardServices,
    });
  }),
};
