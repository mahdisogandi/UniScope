import { ArrowLeft, Network } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="bg-white px-6 py-20 dark:bg-zinc-950">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-zinc-900 px-8 py-16 text-center md:px-16">
        {/* Background decoration */}
        <div className="pointer-events-none absolute -left-20 -top-32 size-80 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -right-20 size-96 rounded-full bg-violet-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-3xl">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-white">
            <Network size={27} />
          </div>

          <span className="mt-7 block text-sm font-semibold text-blue-300">
            READY TO GET STARTED?
          </span>

          <h2 className="mt-4 text-3xl leading-relaxed font-bold text-white md:text-4xl">
            آماده‌اید اطلاعات سرویس خود را ثبت کنید؟
          </h2>

          <p className="mt-5 text-sm leading-8 text-zinc-300 md:text-base">
            با ثبت اطلاعات فنی سرویس خود، به هماهنگی بهتر تیم‌ها و یکپارچه‌سازی
            دقیق‌تر سامانه مدیریت دانشگاه کمک کنید.
          </p>

          <div className="mt-9">
            <Button
              size="lg"
              className="h-12 gap-3 bg-white px-7 text-zinc-900 hover:bg-zinc-200"
            >
              شروع ثبت اطلاعات
              <ArrowLeft size={18} />
            </Button>
          </div>

          <p className="mt-7 text-xs text-zinc-400">
            ۷ سرویس فعال · یک مسیر یکپارچه‌سازی
          </p>
        </div>
      </div>
    </section>
  );
}
