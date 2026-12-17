import { Network } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Brand */}
        <a href="/" className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-zinc-900 text-white">
            <Network size={22} />
          </div>

          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-zinc-900">
              UniScope
            </span>
            <span className="text-xs text-zinc-500">
              University Management System
            </span>
          </div>
        </a>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <a
            href="#about"
            className="text-sm text-zinc-600 transition-colors hover:text-zinc-950"
          >
            درباره پروژه
          </a>

          <a
            href="#services"
            className="text-sm text-zinc-600 transition-colors hover:text-zinc-950"
          >
            سرویس‌ها
          </a>

          <a
            href="#guide"
            className="text-sm text-zinc-600 transition-colors hover:text-zinc-950"
          >
            راهنمای ثبت اطلاعات
          </a>
        </nav>

        {/* Status */}
        <div className="hidden items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 sm:flex">
          <span className="size-2 rounded-full bg-emerald-500" />
          <span className="text-xs font-medium text-emerald-700">
            سامانه جمع‌آوری اطلاعات
          </span>
        </div>
      </div>
    </header>
  );
}
