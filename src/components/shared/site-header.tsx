import { Network, Moon, Sun } from "lucide-react";

type SiteHeaderProps = {
  isDark: boolean;
  onToggleTheme: () => void;
};

export function SiteHeader({ isDark, onToggleTheme }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/90 backdrop-blur-md transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950/90">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Brand */}
        <a href="/" className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-zinc-900 text-white transition-colors dark:bg-white dark:text-zinc-900">
            <Network size={22} />
          </div>

          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white">
              UniScope
            </span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              University Management System
            </span>
          </div>
        </a>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <a
            href="#about"
            className="text-sm text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
          >
            درباره پروژه
          </a>

          <a
            href="#services"
            className="text-sm text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
          >
            سرویس‌ها
          </a>

          <a
            href="#guide"
            className="text-sm text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
          >
            راهنمای ثبت اطلاعات
          </a>
        </nav>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? "فعال کردن حالت روشن" : "فعال کردن حالت تاریک"}
          title={isDark ? "حالت روشن" : "حالت تاریک"}
          className="flex size-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition-all duration-300 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          {isDark ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        {/* Status */}
        <div className="hidden items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 transition-colors dark:border-emerald-900/70 dark:bg-emerald-950/50 sm:flex">
          <span className="size-2 rounded-full bg-emerald-500" />
          <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            سامانه جمع‌آوری اطلاعات
          </span>
        </div>
      </div>
    </header>
  );
}
