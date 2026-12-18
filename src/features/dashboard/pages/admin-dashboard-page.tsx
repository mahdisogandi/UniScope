import { useEffect, useState } from "react";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  Layers3,
  RefreshCw,
  Users,
  History,
  FileText,
  Eye,
  ChevronLeft,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  adminSubmissionsService,
  type AdminSubmissionsData,
  type SubmissionDetails,
  type SubmissionHistory,
  type SubmissionVersionDetails,
} from "../services/admin-submissions.service";

import { SubmissionDataView } from "../components/submission-data-view";
import { SubmissionVersionComparison } from "../components/submission-version-comparison";

function formatDate(value: string) {
  return new Date(value).toLocaleString("fa-IR");
}

export function AdminDashboardPage() {
  const [dashboard, setDashboard] = useState<AdminSubmissionsData | null>(null);

  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(
    null,
  );

  const [details, setDetails] = useState<SubmissionDetails | null>(null);

  const [history, setHistory] = useState<SubmissionHistory | null>(null);

  const [selectedVersion, setSelectedVersion] =
    useState<SubmissionVersionDetails | null>(null);

  const [previousVersion, setPreviousVersion] =
    useState<SubmissionVersionDetails | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isDetailsLoading, setIsDetailsLoading] = useState(false);
  const [isVersionLoading, setIsVersionLoading] = useState(false);

  const [errorMessage, setErrorMessage] = useState("");

  async function loadDashboard() {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const data = await adminSubmissionsService.getAll();
      setDashboard(data);
    } catch (error) {
      console.error("Dashboard loading failed:", error);
      setErrorMessage("دریافت اطلاعات داشبورد با مشکل مواجه شد.");
    } finally {
      setIsLoading(false);
    }
  }

  async function openService(serviceId: string) {
    setSelectedServiceId(serviceId);
    setDetails(null);
    setHistory(null);
    setSelectedVersion(null);
    setIsDetailsLoading(true);
    setErrorMessage("");

    try {
      const [detailsData, historyData] = await Promise.all([
        adminSubmissionsService.getDetails(serviceId),
        adminSubmissionsService.getHistory(serviceId),
      ]);

      setDetails(detailsData);
      setHistory(historyData);
    } catch (error) {
      console.error("Service details loading failed:", error);
      setErrorMessage("دریافت جزئیات سرویس با مشکل مواجه شد.");
    } finally {
      setIsDetailsLoading(false);
    }
  }

  async function openVersion(versionNumber: number) {
    if (!selectedServiceId) return;

    setIsVersionLoading(true);
    setSelectedVersion(null);
    setPreviousVersion(null);
    setErrorMessage("");

    try {
      const currentVersion = await adminSubmissionsService.getVersion(
        selectedServiceId,
        versionNumber,
      );

      setSelectedVersion(currentVersion);

      // نسخه اول، نسخه قبلی ندارد.
      if (versionNumber > 1) {
        const previous = await adminSubmissionsService.getVersion(
          selectedServiceId,
          versionNumber - 1,
        );

        setPreviousVersion(previous);
      }
    } catch (error) {
      console.error("Version comparison loading failed:", error);
      setErrorMessage("دریافت اطلاعات نسخه‌ها با مشکل مواجه شد.");
    } finally {
      setIsVersionLoading(false);
    }
  }

  function backToDashboard() {
    setSelectedServiceId(null);
    setDetails(null);
    setHistory(null);
    setSelectedVersion(null);
    setErrorMessage("");
  }

  useEffect(() => {
    void loadDashboard();
  }, []);

  const stats = dashboard?.stats;

  const statCards = [
    {
      title: "کل سرویس‌ها",
      value: stats?.totalServices ?? 0,
      icon: Layers3,
    },
    {
      title: "تیم‌لیدهای فعال",
      value: stats?.totalTeamLeads ?? 0,
      icon: Users,
    },
    {
      title: "فرم‌های ارسال‌شده",
      value: stats?.submittedServices ?? 0,
      icon: CheckCircle2,
    },
    {
      title: "فرم‌های در انتظار",
      value: stats?.pendingServices ?? 0,
      icon: Clock,
    },
    {
      title: "کل نسخه‌های ثبت‌شده",
      value: stats?.totalVersions ?? 0,
      icon: History,
    },
  ];

  // Loading dashboard.
  if (isLoading) {
    return (
      <main
        dir="rtl"
        className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950"
      >
        <p className="text-sm text-muted-foreground">
          در حال دریافت اطلاعات داشبورد...
        </p>
      </main>
    );
  }

  // Dashboard error.
  if (errorMessage && !dashboard) {
    return (
      <main
        dir="rtl"
        className="flex min-h-screen items-center justify-center bg-zinc-50 p-4 dark:bg-zinc-950"
      >
        <div className="rounded-2xl border bg-card p-8 text-center">
          <p className="text-sm text-destructive">{errorMessage}</p>
          <Button className="mt-4" onClick={() => void loadDashboard()}>
            تلاش مجدد
          </Button>
        </div>
      </main>
    );
  }

  // Selected version details.
  if (selectedVersion) {
    return (
      <main
        dir="rtl"
        className="min-h-screen bg-zinc-50 p-4 dark:bg-zinc-950 sm:p-8"
      >
        <div className="mx-auto max-w-5xl space-y-6">
          <Button
            variant="ghost"
            onClick={() => {
              setSelectedVersion(null);
              setPreviousVersion(null);
              setErrorMessage("");
            }}
          >
            <ArrowRight className="ml-2 size-4" />
            بازگشت به تاریخچه
          </Button>

          <section className="rounded-2xl border bg-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-xl font-bold">
                  نسخه {selectedVersion.version.versionNumber}
                </h1>
                <p className="mt-2 text-sm text-muted-foreground">
                  {selectedVersion.service.name}
                </p>
              </div>

              <span className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary">
                نسخه تاریخی
              </span>
            </div>

            <div className="mt-5 border-t pt-5">
              <p className="text-sm text-muted-foreground">تاریخ ثبت نسخه</p>
              <p className="mt-1 font-medium">
                {formatDate(selectedVersion.version.createdAt)}
              </p>
            </div>
          </section>

          <section className="rounded-2xl border bg-card p-6">
            <h2 className="mb-5 flex items-center gap-2 font-semibold">
              <FileText className="size-5" />
              اطلاعات فرم
            </h2>

            <SubmissionVersionComparison
              currentData={selectedVersion.version.data}
              previousData={previousVersion?.version.data ?? null}
            />
          </section>
        </div>
      </main>
    );
  }

  // Selected service details.
  if (selectedServiceId) {
    const service = details?.service;

    return (
      <main
        dir="rtl"
        className="min-h-screen bg-zinc-50 p-4 dark:bg-zinc-950 sm:p-8"
      >
        <div className="mx-auto max-w-6xl space-y-6">
          <Button variant="ghost" onClick={backToDashboard}>
            <ArrowRight className="ml-2 size-4" />
            بازگشت به داشبورد
          </Button>

          {isDetailsLoading ? (
            <div className="flex min-h-60 items-center justify-center">
              <p className="text-sm text-muted-foreground">
                در حال دریافت اطلاعات سرویس...
              </p>
            </div>
          ) : errorMessage ? (
            <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-center">
              <p className="text-sm text-destructive">{errorMessage}</p>
              <Button
                className="mt-4"
                variant="outline"
                onClick={() => void openService(selectedServiceId)}
              >
                تلاش مجدد
              </Button>
            </div>
          ) : details && service ? (
            <>
              <section className="rounded-2xl border bg-card p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-bold">{service.name}</h1>
                    <p className="mt-2 text-sm text-muted-foreground">
                      جزئیات سرویس و اطلاعات ارسال‌شده
                    </p>
                  </div>

                  {details.submission ? (
                    <span className="rounded-full bg-green-500/10 px-3 py-1.5 text-xs font-medium text-green-700 dark:text-green-400">
                      فرم ارسال شده
                    </span>
                  ) : (
                    <span className="rounded-full bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-700 dark:text-amber-400">
                      فرم ارسال نشده
                    </span>
                  )}
                </div>

                <div className="mt-6 grid gap-4 border-t pt-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-muted-foreground">تیم‌لید</p>
                    <p className="mt-1 font-medium">
                      {details.teamLead?.name ?? "تعیین نشده"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">آخرین ارسال</p>
                    <p className="mt-1 font-medium">
                      {details.submission
                        ? formatDate(details.submission.createdAt)
                        : "هنوز ارسال نشده"}
                    </p>
                  </div>
                </div>
              </section>

              {details.submission && (
                <section className="rounded-2xl border bg-card p-6">
                  <h2 className="mb-5 flex items-center gap-2 font-semibold">
                    <FileText className="size-5" />
                    آخرین اطلاعات فرم
                  </h2>

                  <SubmissionDataView data={details.submission.data} />
                </section>
              )}

              <section className="overflow-hidden rounded-2xl border bg-card">
                <div className="border-b p-5">
                  <h2 className="flex items-center gap-2 font-semibold">
                    <History className="size-5" />
                    تاریخچه ارسال فرم
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    تمام نسخه‌های ثبت‌شده این فرم
                  </p>
                </div>

                {!details.submission ? (
                  <p className="p-6 text-sm text-muted-foreground">
                    هنوز نسخه‌ای برای این سرویس ثبت نشده است.
                  </p>
                ) : history?.history.length ? (
                  <div className="divide-y">
                    {history.history.map((version) => (
                      <div
                        key={version.id}
                        className="flex flex-wrap items-center justify-between gap-4 p-5"
                      >
                        <div>
                          <p className="font-medium">
                            نسخه {version.version_number}
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {formatDate(version.created_at)}
                          </p>
                        </div>

                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            void openVersion(version.version_number)
                          }
                        >
                          <Eye className="ml-2 size-4" />
                          مشاهده نسخه
                          <ChevronLeft className="mr-2 size-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="p-6 text-sm text-muted-foreground">
                    تاریخچه‌ای برای این فرم ثبت نشده است.
                  </p>
                )}
              </section>

              {isVersionLoading && (
                <p className="text-center text-sm text-muted-foreground">
                  در حال دریافت نسخه انتخاب‌شده...
                </p>
              )}
            </>
          ) : null}
        </div>
      </main>
    );
  }

  // Main dashboard.
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-zinc-50 p-4 dark:bg-zinc-950 sm:p-8"
    >
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              داشبورد مدیریت UniScope
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              مدیریت سرویس‌ها، بررسی فرم‌ها و تاریخچه ارسال‌ها
            </p>
          </div>

          <Button
            variant="outline"
            onClick={() => void loadDashboard()}
            disabled={isLoading}
          >
            <RefreshCw className="ml-2 size-4" />
            بروزرسانی اطلاعات
          </Button>
        </header>

        {errorMessage && (
          <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
            {errorMessage}
          </div>
        )}

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {statCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="rounded-2xl border bg-card p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">{card.title}</p>
                  <Icon className="size-5 text-primary" />
                </div>

                <p className="mt-4 text-3xl font-bold tabular-nums">
                  {card.value}
                </p>
              </div>
            );
          })}
        </section>

        <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
          <div className="border-b p-5">
            <h2 className="font-semibold">وضعیت سرویس‌ها</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              برای مشاهده فرم و تاریخچه هر سرویس روی آن کلیک کن.
            </p>
          </div>

          <div className="divide-y">
            {dashboard?.services.map((service) => (
              <div
                key={service.id}
                className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h3 className="font-medium">{service.name}</h3>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {service.teamLead
                      ? `تیم‌لید: ${service.teamLead.name}`
                      : "تیم‌لید هنوز تعیین نشده است"}
                  </p>

                  {service.submission && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      {service.submission.versionsCount} نسخه ثبت‌شده
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {service.isSubmitted ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-green-500/10 px-3 py-1.5 text-xs font-medium text-green-700 dark:text-green-400">
                      <CheckCircle2 className="size-4" />
                      فرم ارسال شده
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-700 dark:text-amber-400">
                      <Activity className="size-4" />
                      در انتظار ارسال
                    </span>
                  )}

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => void openService(service.id)}
                  >
                    <Eye className="ml-2 size-4" />
                    مشاهده جزئیات
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
