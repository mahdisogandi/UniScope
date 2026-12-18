import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

export default {
  fetch: withSupabase({ auth: "user" }, async (req, ctx) => {
    // Only GET requests are allowed.
    if (req.method !== "GET") {
      return Response.json({ error: "Method not allowed" }, { status: 405 });
    }

    // Get authenticated user ID.
    const authUserId = ctx.userClaims?.id;

    if (!authUserId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Verify admin role.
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

    // Read query parameters.
    const url = new URL(req.url);
    const serviceId = url.searchParams.get("serviceId");
    const history = url.searchParams.get("history");
    const versionNumber = url.searchParams.get("version");

    // --------------------------------------------------
    // 1. Get submission history or a specific version.
    // --------------------------------------------------

    if (serviceId && history === "true") {
      const { data: service, error: serviceError } = await ctx.supabaseAdmin
        .from("services")
        .select("id, name, slug")
        .eq("id", serviceId)
        .eq("is_active", true)
        .maybeSingle();

      if (serviceError) {
        console.error("Service query failed:", serviceError);

        return Response.json(
          { error: "Could not load service" },
          { status: 500 },
        );
      }

      if (!service) {
        return Response.json({ error: "Service not found" }, { status: 404 });
      }

      // Find the active Team Lead.
      const { data: teamLead, error: teamLeadError } = await ctx.supabaseAdmin
        .from("team_lead_credentials")
        .select("id, team_lead_name")
        .eq("service_id", service.id)
        .eq("is_active", true)
        .maybeSingle();

      if (teamLeadError) {
        console.error("Team Lead query failed:", teamLeadError);

        return Response.json(
          { error: "Could not load Team Lead" },
          { status: 500 },
        );
      }

      if (!teamLead) {
        return Response.json({
          success: true,
          service,
          teamLead: null,
          submission: null,
          history: [],
        });
      }

      // Find the current submission.
      const { data: submission, error: submissionError } =
        await ctx.supabaseAdmin
          .from("service_submissions")
          .select("id")
          .eq("service_id", service.id)
          .eq("submitted_by", teamLead.id)
          .maybeSingle();

      if (submissionError) {
        console.error("Submission query failed:", submissionError);

        return Response.json(
          { error: "Could not load submission" },
          { status: 500 },
        );
      }

      if (!submission) {
        return Response.json({
          success: true,
          service,
          teamLead: {
            id: teamLead.id,
            name: teamLead.team_lead_name,
          },
          submission: null,
          history: [],
        });
      }

      // Return one specific version.
      if (versionNumber !== null) {
        const parsedVersion = Number(versionNumber);

        if (!Number.isInteger(parsedVersion) || parsedVersion < 1) {
          return Response.json(
            { error: "Invalid version number" },
            { status: 400 },
          );
        }

        const { data: version, error: versionError } = await ctx.supabaseAdmin
          .from("service_submission_versions")
          .select(
            "id, submission_id, version_number, submission_data, created_at",
          )
          .eq("submission_id", submission.id)
          .eq("version_number", parsedVersion)
          .maybeSingle();

        if (versionError) {
          console.error("Version query failed:", versionError);

          return Response.json(
            { error: "Could not load submission version" },
            { status: 500 },
          );
        }

        if (!version) {
          return Response.json(
            { error: "Submission version not found" },
            { status: 404 },
          );
        }

        return Response.json({
          success: true,
          service,
          teamLead: {
            id: teamLead.id,
            name: teamLead.team_lead_name,
          },
          version: {
            id: version.id,
            versionNumber: version.version_number,
            createdAt: version.created_at,
            data: version.submission_data,
          },
        });
      }

      // Return all versions, newest first.
      const { data: versions, error: versionsError } = await ctx.supabaseAdmin
        .from("service_submission_versions")
        .select("id, version_number, created_at")
        .eq("submission_id", submission.id)
        .order("version_number", { ascending: false });

      if (versionsError) {
        console.error("History query failed:", versionsError);

        return Response.json(
          { error: "Could not load submission history" },
          { status: 500 },
        );
      }

      return Response.json({
        success: true,
        service,
        teamLead: {
          id: teamLead.id,
          name: teamLead.team_lead_name,
        },
        submissionId: submission.id,
        history: versions ?? [],
      });
    }

    // --------------------------------------------------
    // 2. Get the latest submission details for a service.
    // --------------------------------------------------

    if (serviceId) {
      const { data: service, error: serviceError } = await ctx.supabaseAdmin
        .from("services")
        .select("id, name, slug")
        .eq("id", serviceId)
        .eq("is_active", true)
        .maybeSingle();

      if (serviceError) {
        console.error("Service query failed:", serviceError);

        return Response.json(
          { error: "Could not load service" },
          { status: 500 },
        );
      }

      if (!service) {
        return Response.json({ error: "Service not found" }, { status: 404 });
      }

      const { data: teamLead, error: teamLeadError } = await ctx.supabaseAdmin
        .from("team_lead_credentials")
        .select("id, team_lead_name")
        .eq("service_id", service.id)
        .eq("is_active", true)
        .maybeSingle();

      if (teamLeadError) {
        console.error("Team Lead query failed:", teamLeadError);

        return Response.json(
          { error: "Could not load Team Lead" },
          { status: 500 },
        );
      }

      if (!teamLead) {
        return Response.json({
          success: true,
          service,
          teamLead: null,
          submission: null,
        });
      }

      const { data: submission, error: submissionError } =
        await ctx.supabaseAdmin
          .from("service_submissions")
          .select("id, created_at, submission_data")
          .eq("service_id", service.id)
          .eq("submitted_by", teamLead.id)
          .maybeSingle();

      if (submissionError) {
        console.error("Submission query failed:", submissionError);

        return Response.json(
          { error: "Could not load submission" },
          { status: 500 },
        );
      }

      return Response.json({
        success: true,
        service,
        teamLead: {
          id: teamLead.id,
          name: teamLead.team_lead_name,
        },
        submission: submission
          ? {
              id: submission.id,
              createdAt: submission.created_at,
              data: submission.submission_data,
            }
          : null,
      });
    }

    // --------------------------------------------------
    // 3. Get all services and submission statuses.
    // --------------------------------------------------

    const [
      { data: services, error: servicesError },
      { data: teamLeads, error: teamLeadsError },
      { data: submissions, error: submissionsError },
      { data: versions, error: versionsError },
    ] = await Promise.all([
      ctx.supabaseAdmin
        .from("services")
        .select("id, name, slug, display_order")
        .eq("is_active", true)
        .order("display_order", { ascending: true }),

      ctx.supabaseAdmin
        .from("team_lead_credentials")
        .select("id, service_id, team_lead_name")
        .eq("is_active", true),

      ctx.supabaseAdmin
        .from("service_submissions")
        .select("id, service_id, submitted_by, created_at"),

      ctx.supabaseAdmin
        .from("service_submission_versions")
        .select("submission_id, version_number"),
    ]);

    if (servicesError || teamLeadsError || submissionsError || versionsError) {
      console.error("Admin submissions query failed:", {
        servicesError,
        teamLeadsError,
        submissionsError,
        versionsError,
      });

      return Response.json(
        { error: "Could not load submissions" },
        { status: 500 },
      );
    }

    const safeServices = services ?? [];
    const safeTeamLeads = teamLeads ?? [];
    const safeSubmissions = submissions ?? [];
    const safeVersions = versions ?? [];

    const result = safeServices.map((service) => {
      const teamLead = safeTeamLeads.find(
        (lead) => lead.service_id === service.id,
      );

      const submission = teamLead
        ? safeSubmissions.find((item) => item.submitted_by === teamLead.id)
        : undefined;

      const versionCount = submission
        ? safeVersions.filter(
            (version) => version.submission_id === submission.id,
          ).length
        : 0;

      return {
        id: service.id,
        name: service.name,
        slug: service.slug,

        teamLead: teamLead
          ? {
              id: teamLead.id,
              name: teamLead.team_lead_name,
            }
          : null,

        submission: submission
          ? {
              id: submission.id,
              createdAt: submission.created_at,
              versionsCount: versionCount,
            }
          : null,

        isSubmitted: Boolean(submission),
      };
    });

    const submittedServices = result.filter(
      (service) => service.isSubmitted,
    ).length;

    return Response.json({
      success: true,
      stats: {
        totalServices: result.length,
        totalTeamLeads: safeTeamLeads.length,
        submittedServices,
        pendingServices: result.length - submittedServices,
        totalVersions: safeVersions.length,
      },
      services: result,
    });
  }),
};
