import { supabase } from "@/lib/supabase";

import type { AuthResult, LoginCredentials } from "../types/auth.types";

type LoginFunctionResponse = {
  success: true;
  tokenHash: string;
  teamLead: {
    id: string;
    name: string;
  };
  service: {
    id: string;
    name: string;
    slug: string;
  };
};

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResult> {
    const accessCode = credentials.accessCode.trim();

    if (!accessCode) {
      return {
        success: false,
        message: "لطفاً کد اختصاصی خود را وارد کنید.",
      };
    }

    try {
      const { data, error } =
        await supabase.functions.invoke<LoginFunctionResponse>(
          "team-lead-login",
          {
            body: { accessCode },
          },
        );

      if (error || !data?.success || !data.tokenHash) {
        return {
          success: false,
          message: "کد ورود نامعتبر است یا امکان ورود وجود ندارد.",
        };
      }

      const { data: authData, error: authError } =
        await supabase.auth.verifyOtp({
          token_hash: data.tokenHash,
          type: "email",
        });

      if (authError || !authData.session) {
        console.error("Session verification failed:", authError?.message);

        return {
          success: false,
          message: "ایجاد نشست ورود ناموفق بود. دوباره تلاش کنید.",
        };
      }

      return {
        success: true,
        session: {
          id: data.teamLead.id,
          serviceId: data.service.id,
          serviceName: data.service.name,
        },
      };
    } catch (error) {
      console.error("Login failed:", error);

      return {
        success: false,
        message: "ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.",
      };
    }
  },
};
