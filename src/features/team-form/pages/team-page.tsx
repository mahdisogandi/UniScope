import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Network } from "lucide-react";

import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";

import { TeamForm } from "../components/team-form";
import { submitTeamForm } from "../services/team-submission.service";
import type { TeamFormData } from "../types/team-form.types";

type TeamLeadInfo = {
  name: string;
  serviceSlug: string;
};

export function TeamPage() {
  const navigate = useNavigate();

  const [teamLead, setTeamLead] = useState<TeamLeadInfo | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [submissionMessage, setSubmissionMessage] = useState("");
  const [submissionError, setSubmissionError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadTeamLead() {
      const { data, error } = await supabase.functions.invoke("team-lead-me", {
        method: "GET",
      });

      if (!isMounted) return;

      if (error || !data?.success) {
        console.error("Failed to load Team Lead:", error ?? data);
        navigate("/login", { replace: true });
        return;
      }

      setTeamLead({
        name: data.teamLead.name,
        serviceSlug: data.service.slug,
      });

      setIsLoading(false);
    }

    void loadTeamLead();

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout failed:", error.message);
      return;
    }

    navigate("/login", { replace: true });
  }

  async function handleFormSubmit(formData: TeamFormData) {
    setSubmissionMessage("");
    setSubmissionError("");

    try {
      const result = await submitTeamForm(formData);

      setSubmissionMessage(
        "اطلاعات فنی سرویس با موفقیت ذخیره شد. در صورت ارسال مجدد، اطلاعات قبلی به‌روزرسانی می‌شود.",
      );

      console.info("Submission saved:", result.submission.id);
    } catch (error) {
      console.error("Submission failed:", error);

      setSubmissionError(
        error instanceof Error
          ? error.message
          : "ذخیره اطلاعات با خطای غیرمنتظره مواجه شد.",
      );
    }
  }

  if (isLoading || !teamLead) {
    return (
      <main
        dir="rtl"
        className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950"
      >
        <p className="text-sm text-muted-foreground">
          در حال دریافت اطلاعات سرویس...
        </p>
      </main>
    );
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100"
    >
      <header className="border-b bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Network size={21} />
            </div>

            <div>
              <h1 className="font-bold">UniScope</h1>
              <p className="text-xs text-muted-foreground">
                پنل ثبت اطلاعات فنی سرویس
              </p>
            </div>
          </div>

          <Button variant="outline" size="sm" onClick={handleLogout}>
            <LogOut className="size-4" />
            خروج
          </Button>
        </div>
      </header>

      <div className="mx-auto max-w-5xl space-y-8 px-4 py-8">
        <section className="rounded-2xl border bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-sm text-muted-foreground">خوش آمدید</p>

          <h2 className="mt-1 text-xl font-bold">{teamLead.name}</h2>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="text-sm text-muted-foreground">
              سرویس مسئولیت:
            </span>

            <span
              dir="ltr"
              className="rounded-lg bg-zinc-100 px-3 py-1.5 text-sm font-medium dark:bg-zinc-800"
            >
              {teamLead.serviceSlug}
            </span>
          </div>
        </section>

        <section className="space-y-2">
          <h2 className="text-2xl font-bold">فرم اطلاعات فنی سرویس</h2>

          <p className="text-sm leading-7 text-muted-foreground">
            لطفاً اطلاعات فنی سرویس خود را با دقت تکمیل کنید. این اطلاعات برای
            یکپارچه‌سازی، طراحی زیرساخت و استقرار میکروسرویس‌های پروژه استفاده
            خواهد شد.
          </p>
        </section>

        <section className="rounded-2xl border bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
          <TeamForm onSubmit={handleFormSubmit} />

          {submissionMessage && (
            <div
              role="status"
              className="mt-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm leading-7 text-green-800 dark:border-green-900 dark:bg-green-950/40 dark:text-green-300"
            >
              {submissionMessage}
            </div>
          )}

          {submissionError && (
            <div
              role="alert"
              className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-7 text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
            >
              {submissionError}
            </div>
          )}
        </section>
      </div>

      <footer className="py-6 text-center text-xs text-muted-foreground">
        © UniScope — mehdi sogandi
      </footer>
    </main>
  );
}
