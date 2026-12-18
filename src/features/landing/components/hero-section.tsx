import { ArrowLeft, Clock3, Layers3, Network } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  "Identity Service",
  "Academic Service",
  "Enrollment Service",
  "Scheduling Service",
  "Education Records",
  "Academic Requests",
  "Student Finance",
];

export function HeroSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 overflow-hidden bg-zinc-50 dark:bg-zinc-900"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 -top-32 size-72 rounded-full bg-blue-100/60 blur-3xl sm:size-96 dark:bg-blue-900/20" />
      <div className="pointer-events-none absolute -right-32 bottom-0 size-72 rounded-full bg-violet-100/50 blur-3xl sm:size-96 dark:bg-violet-900/20" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
        {/* Content */}
        <div className="min-w-0">
          <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700 dark:border-blue-900/70 dark:bg-blue-950/50 dark:text-blue-300 sm:mb-6 sm:px-4 sm:text-sm">
            <Network size={16} className="shrink-0" />
            <span>University Management System</span>
          </div>

          <h1 className="max-w-2xl text-3xl leading-[1.7] font-extrabold tracking-tight text-zinc-950 dark:text-white sm:text-4xl md:text-5xl">
            یکپارچه‌سازی، از شناخت دقیق سرویس‌ها شروع می‌شود.
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-8 text-zinc-600 dark:text-zinc-300 sm:mt-6 sm:text-base sm:leading-9 lg:text-lg">
            اطلاعات فنی سرویس خود را ثبت کنید تا مسیر توسعه، استقرار و
            یکپارچه‌سازی سامانه مدیریت دانشگاه شفاف‌تر و هماهنگ‌تر پیش برود.
          </p>

          {/* Actions */}
          <div className="mt-7 flex flex-col items-stretch gap-4 sm:mt-9 sm:flex-row sm:items-center sm:gap-5">
            <Button size="lg" className="h-12 w-full gap-3 px-6 sm:w-auto">
              شروع ثبت اطلاعات
              <ArrowLeft size={18} />
            </Button>

            <div className="flex items-center justify-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 sm:justify-start">
              <Clock3 size={17} />
              حدود ۱۰ دقیقه زمان
            </div>
          </div>

          {/* Statistics */}
          <div className="mt-12 grid max-w-lg grid-cols-3 gap-3 border-t border-zinc-200 pt-7 dark:border-zinc-800 sm:mt-16 sm:gap-6 sm:pt-8">
            <div className="min-w-0">
              <p className="text-2xl font-bold text-zinc-900 dark:text-white sm:text-3xl">
                07
              </p>
              <p className="mt-2 text-xs leading-6 text-zinc-500 dark:text-zinc-400 sm:text-sm">
                سرویس فعال
              </p>
            </div>

            <div className="min-w-0">
              <p className="text-2xl font-bold text-zinc-900 dark:text-white sm:text-3xl">
                01
              </p>
              <p className="mt-2 text-xs leading-6 text-zinc-500 dark:text-zinc-400 sm:text-sm">
                فرایند ثبت اطلاعات
              </p>
            </div>

            <div className="min-w-0">
              <p className="text-2xl font-bold text-zinc-900 dark:text-white sm:text-3xl">
                API
              </p>
              <p className="mt-2 text-xs leading-6 text-zinc-500 dark:text-zinc-400 sm:text-sm">
                یکپارچه‌سازی متمرکز
              </p>
            </div>
          </div>
        </div>

        {/* Architecture Visual */}
        <div className="relative min-w-0 px-1 sm:px-3 lg:px-0">
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xl shadow-zinc-200/50 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-black/20 sm:rounded-3xl sm:p-8">
            {/* Card Header */}
            <div className="flex items-center justify-between border-b border-zinc-100 pb-5 dark:border-zinc-800 sm:pb-6">
              <div>
                <p className="text-sm font-bold text-zinc-900 dark:text-white sm:text-base">
                  Architecture Overview
                </p>
                <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400 sm:text-xs">
                  University Management System
                </p>
              </div>

              <Layers3 className="text-zinc-400" size={22} />
            </div>

            {/* API Gateway */}
            <div className="my-6 rounded-xl bg-zinc-900 p-4 text-center text-white dark:bg-zinc-800 sm:my-8 sm:p-5">
              <Network className="mx-auto mb-2" size={25} />
              <p className="text-sm font-semibold sm:text-base">API Gateway</p>
              <p className="mt-1 text-[11px] text-zinc-400 sm:text-xs">
                Central Entry Point
              </p>
            </div>

            {/* Services */}
            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              {services.map((service) => (
                <div
                  key={service}
                  className="flex min-h-12 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-3 text-center text-[10px] leading-5 font-medium text-zinc-700 transition-colors dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 sm:rounded-xl sm:px-3 sm:text-xs"
                >
                  {service}
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-center text-[11px] text-zinc-400 sm:text-xs">
              <span className="size-2 shrink-0 rounded-full bg-emerald-500" />
              Microservices Architecture
            </div>
          </div>

          {/* Integration Badge */}
          <div className="absolute -bottom-4 left-3 rounded-xl border border-zinc-200 bg-white px-3 py-2 shadow-lg dark:border-zinc-800 dark:bg-zinc-900 sm:-bottom-5 sm:left-6 sm:rounded-2xl sm:px-5 sm:py-4">
            <p className="text-[10px] text-zinc-500 dark:text-zinc-400 sm:text-xs">
              Integration
            </p>
            <p className="mt-1 text-xs font-bold text-zinc-900 dark:text-white sm:text-sm">
              7 Connected Services
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
