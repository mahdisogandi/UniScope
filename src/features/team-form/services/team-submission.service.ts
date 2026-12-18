import { supabase } from "@/lib/supabase";

import type { TeamFormData } from "../types/team-form.types";

export type TeamSubmissionResponse = {
  success: true;
  message: string;
  submission: {
    id: string;
    createdAt: string;
  };
};

export async function submitTeamForm(
  formData: TeamFormData,
): Promise<TeamSubmissionResponse> {
  const { data, error } = await supabase.functions.invoke("team-submission", {
    method: "POST",
    body: formData,
  });

  if (error) {
    throw new Error(error.message || "ارسال اطلاعات با خطا مواجه شد.");
  }

  if (!data?.success || !data?.submission?.id) {
    throw new Error(data?.error || "پاسخ معتبری از سرور دریافت نشد.");
  }

  return data as TeamSubmissionResponse;
}
