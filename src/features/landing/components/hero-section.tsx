import { ArrowLeft, Clock3, Layers3, Network } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-zinc-50 dark:bg-zinc-900"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 -top-32 size-96 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 size-96 rounded-full bg-violet-100/50 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:py-32">
        {/* Content */}
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
            <Network size={16} />
            University Management System
          </div>

          <h1 className="max-w-2xl text-4xl leading-[1.7] font-extrabold tracking-tight text-zinc-950 dark:text-white md:text-5xl">
            یکپارچه‌سازی، از شناخت دقیق سرویس‌ها شروع می‌شود.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-9 text-zinc-600 dark:text-zinc-300">
            اطلاعات فنی سرویس خود را ثبت کنید تا مسیر توسعه، استقرار و
            یکپارچه‌سازی سامانه مدیریت دانشگاه شفاف‌تر و هماهنگ‌تر پیش برود.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Button size="lg" className="h-12 gap-3 px-6">
              شروع ثبت اطلاعات
              <ArrowLeft size={18} />
            </Button>

            <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
              <Clock3 size={17} />
              حدود ۱۰ دقیقه زمان
            </div>
          </div>

          {/* Statistics */}
          <div className="mt-16 grid max-w-lg grid-cols-3 gap-6 border-t border-zinc-200 dark:border-zinc-800 pt-8">
            <div>
              <p className="text-3xl font-bold text-zinc-900 dark:text-white">
                07
              </p>
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                سرویس اصلی
              </p>
            </div>

            <div>
              <p className="text-3xl font-bold text-zinc-900 dark:text-white">
                01
              </p>
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                فرایند ثبت اطلاعات
              </p>
            </div>

            <div>
              <p className="text-3xl font-bold text-zinc-900 dark:text-white">
                API
              </p>
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                یکپارچه‌سازی متمرکز
              </p>
            </div>
          </div>
        </div>

        {/* Visual */}
        <div className="relative hidden lg:block">
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-8 shadow-xl shadow-zinc-200/50">
            <div className="flex items-center justify-between border-b border-zinc-100 pb-6">
              <div>
                <p className="font-bold text-zinc-900 dark:text-white">
                  Architecture Overview
                </p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  University Management System
                </p>
              </div>

              <Layers3 className="text-zinc-400" size={24} />
            </div>

            <div className="my-8 rounded-xl bg-zinc-900 p-5 text-center text-white">
              <Network className="mx-auto mb-2" size={26} />
              <p className="font-semibold">API Gateway</p>
              <p className="mt-1 text-xs text-zinc-400">Central Entry Point</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                "Identity Service",
                "Academic Service",
                "Enrollment Service",
                "Scheduling Service",
                "Education Records",
              ].map((service) => (
                <div
                  key={service}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900  p-4 text-center text-xs font-medium text-zinc-700 dark:text-zinc-200"
                >
                  {service}
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-zinc-400">
              <span className="size-2 rounded-full bg-emerald-500" />
              Microservices Architecture
            </div>
          </div>

          <div className="absolute -bottom-5 -left-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-5 py-4 shadow-lg">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Integration
            </p>
            <p className="mt-1 font-bold text-zinc-900 dark:text-white">
              7 Connected Services
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
