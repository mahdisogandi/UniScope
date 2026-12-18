import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

import { teamFormSchema } from "../../../shared/schemas/team-form.schema.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return Response.json(body, {
    status,
    headers: corsHeaders,
  });
}

export default {
  fetch: withSupabase({ auth: "user" }, async (req, ctx) => {
    // Handle browser preflight requests.
    if (req.method === "OPTIONS") {
      return new Response("ok", { headers: corsHeaders });
    }

    // Only POST requests are allowed.
    if (req.method !== "POST") {
      return jsonResponse({ error: "Method not allowed" }, 405);
    }

    // Get authenticated user ID from the verified JWT.
    const authUserId = ctx.userClaims?.id;

    if (!authUserId) {
      return jsonResponse({ error: "Unauthorized" }, 401);
    }

    // Read and limit the request body.
    const rawBody = await req.text();

    const bodySize = new TextEncoder().encode(rawBody).length;

    if (bodySize > 64 * 1024) {
      return jsonResponse({ error: "Request body is too large" }, 413);
    }

    let requestBody: unknown;

    try {
      requestBody = JSON.parse(rawBody);
    } catch {
      return jsonResponse({ error: "Invalid JSON body" }, 400);
    }

    // Validate the submitted form using the shared Zod schema.
    const validation = teamFormSchema.safeParse(requestBody);

    if (!validation.success) {
      return jsonResponse(
        {
          error: "Validation failed",
          issues: validation.error.issues.map((issue) => ({
            field: issue.path.join("."),
            message: issue.message,
          })),
        },
        400,
      );
    }

    // Find the active Team Lead linked to this Auth user.
    const { data: credential, error: credentialError } = await ctx.supabaseAdmin
      .from("team_lead_credentials")
      .select("id, service_id")
      .eq("auth_user_id", authUserId)
      .eq("is_active", true)
      .maybeSingle();

    if (credentialError) {
      console.error("Team Lead lookup failed:", credentialError.message);

      return jsonResponse(
        { error: "Could not verify Team Lead information" },
        500,
      );
    }

    if (!credential) {
      return jsonResponse({ error: "No active Team Lead account found" }, 403);
    }

    // Verify that the assigned service is still active.
    const { data: service, error: serviceError } = await ctx.supabaseAdmin
      .from("services")
      .select("id")
      .eq("id", credential.service_id)
      .eq("is_active", true)
      .maybeSingle();

    if (serviceError) {
      console.error("Service lookup failed:", serviceError.message);

      return jsonResponse({ error: "Could not verify assigned service" }, 500);
    }

    if (!service) {
      return jsonResponse(
        { error: "The assigned service is unavailable" },
        403,
      );
    }

    // Insert or update the Team Lead's existing submission.
    const { data: submission, error: submissionError } = await ctx.supabaseAdmin
      .from("service_submissions")
      .upsert(
        {
          service_id: credential.service_id,
          submitted_by: credential.id,
          submission_data: validation.data,
        },
        {
          onConflict: "submitted_by",
        },
      )
      .select("id, created_at")
      .single();

    if (submissionError) {
      console.error("Submission save failed:", submissionError.message);

      return jsonResponse({ error: "Could not save submission" }, 500);
    }

    return jsonResponse({
      success: true,
      message: "Submission saved successfully",
      submission: {
        id: submission.id,
        createdAt: submission.created_at,
      },
    });
  }),
};
