import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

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

    const email =
      typeof payload.email === "string"
        ? payload.email.trim().toLowerCase()
        : "";

    const password =
      typeof payload.password === "string" ? payload.password : "";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ error: "Invalid email address" }, { status: 400 });
    }

    if (password.length < 12 || password.length > 128) {
      return Response.json(
        { error: "Password must be between 12 and 128 characters" },
        { status: 400 },
      );
    }

    const { data: authData, error: authError } =
      await ctx.supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        app_metadata: {
          role: "admin",
        },
      });

    if (authError || !authData.user) {
      console.error(
        "Admin creation failed:",
        authError?.message ?? "No user returned",
      );

      return Response.json(
        { error: "Could not create admin account" },
        { status: 409 },
      );
    }

    return Response.json({
      success: true,
      admin: {
        id: authData.user.id,
        email: authData.user.email,
        role: authData.user.app_metadata.role,
      },
      message: "Admin account created successfully",
    });
  }),
};
