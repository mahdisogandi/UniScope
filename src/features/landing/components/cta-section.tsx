import { ArrowLeft, Network } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export function CtaSection() {
  return (
    <section className="bg-white px-4 py-16 dark:bg-zinc-950 sm:px-6 sm:py-20 lg:py-24">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-zinc-900 px-5 py-12 text-center sm:rounded-3xl sm:px-8 sm:py-16 md:px-12 lg:px-16 lg:py-20">
        {/* Background decoration */}
        <div className="pointer-events-none absolute -left-20 -top-32 size-64 rounded-full bg-blue-500/20 blur-3xl sm:size-80" />
        <div className="pointer-events-none absolute -bottom-40 -right-20 size-72 rounded-full bg-violet-500/20 blur-3xl sm:size-96" />

        <div className="relative mx-auto max-w-3xl">
          {/* Icon */}
          <div className="mx-auto flex size-12 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white sm:size-14 sm:rounded-2xl">
            <Network size={24} className="sm:hidden" />
            <Network size={27} className="hidden sm:block" />
          </div>

          {/* Heading */}
          <span className="mt-6 block text-xs font-semibold tracking-wide text-blue-300 sm:mt-7 sm:text-sm">
            READY TO GET STARTED?
          </span>

          <h2 className="mt-3 text-2xl leading-relaxed font-bold text-white sm:mt-4 sm:text-3xl md:text-4xl">
            آماده‌اید اطلاعات سرویس خود را ثبت کنید؟
          </h2>

          {/* Description */}
          <p className="mt-4 text-sm leading-8 text-zinc-300 sm:mt-5 sm:text-base">
            با ثبت اطلاعات فنی سرویس خود، به هماهنگی بهتر تیم‌ها و یکپارچه‌سازی
            دقیق‌تر سامانه مدیریت دانشگاه کمک کنید.
          </p>

          {/* Action */}
          <div className="mt-7 sm:mt-9">
            <Link to="/login">
              <Button
                size="lg"
                className="h-11 w-full gap-3 bg-white px-6 cursor-pointer text-sm text-zinc-900 hover:bg-zinc-200 sm:h-12 sm:w-auto sm:px-7 sm:text-base"
              >
                شروع ثبت اطلاعات
                <ArrowLeft size={18} />
              </Button>
            </Link>
          </div>

          {/* Footer text */}
          <p className="mt-6 text-xs text-zinc-400 sm:mt-7 sm:text-sm">
            ۷ سرویس فعال · یک مسیر یکپارچه‌سازی
          </p>
        </div>
      </div>
    </section>
  );
}
