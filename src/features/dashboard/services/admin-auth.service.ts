import { supabase } from "@/lib/supabase";

export type AdminLoginCredentials = {
  email: string;
  password: string;
};

export type AdminAuthResult = {
  success: boolean;
  message: string;
};

export const adminAuthService = {
  async login(credentials: AdminLoginCredentials): Promise<AdminAuthResult> {
    const email = credentials.email.trim().toLowerCase();
    const password = credentials.password;

    if (!email || !password) {
      return {
        success: false,
        message: "ایمیل و رمز عبور را وارد کنید.",
      };
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error || !data.user || !data.session) {
        return {
          success: false,
          message: "ایمیل یا رمز عبور صحیح نیست.",
        };
      }

      if (data.user.app_metadata?.role !== "admin") {
        await supabase.auth.signOut();

        return {
          success: false,
          message: "شما دسترسی ورود به پنل مدیریت را ندارید.",
        };
      }

      return {
        success: true,
        message: "ورود مدیر با موفقیت انجام شد.",
      };
    } catch (error) {
      console.error("Admin login failed:", error);

      return {
        success: false,
        message: "ارتباط با سرور برقرار نشد.",
      };
    }
  },

  async logout(): Promise<void> {
    const { error } = await supabase.auth.signOut();

    if (error) {
      throw error;
    }
  },
  async testDashboardAccess() {
    const { data, error } = await supabase.functions.invoke("admin-dashboard", {
      method: "GET",
    });

    if (error) {
      console.error("Dashboard access test failed:", error);
      return;
    }

    console.log("Dashboard access test:", data);
  },
};
