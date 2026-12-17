import { useState } from "react";
import { Network, Moon, Sun, Menu, X } from "lucide-react";

type SiteHeaderProps = {
  isDark: boolean;
  onToggleTheme: () => void;
};

const navigationLinks = [
  { href: "#about", label: "درباره پروژه" },
  { href: "#services", label: "سرویس‌ها" },
  { href: "#guide", label: "راهنمای ثبت اطلاعات" },
];

export function SiteHeader({ isDark, onToggleTheme }: SiteHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/90 backdrop-blur-md transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-950/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6">
        {/* Brand */}
        <a
          href="/"
          onClick={closeMenu}
          className="flex items-center gap-2 sm:gap-3"
        >
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-zinc-900 text-white transition-colors dark:bg-white dark:text-zinc-900 sm:size-10">
            <Network size={21} />
          </div>

          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-zinc-900 dark:text-white sm:text-lg">
              UniScope
            </span>
            <span className="hidden text-xs text-zinc-500 dark:text-zinc-400 sm:block">
              University Management System
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navigationLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Status */}
          <div className="hidden items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 transition-colors dark:border-emerald-900/70 dark:bg-emerald-950/50 sm:flex">
            <span className="size-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              سامانه جمع‌آوری اطلاعات
            </span>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? "فعال کردن حالت روشن" : "فعال کردن حالت تاریک"}
            title={isDark ? "حالت روشن" : "حالت تاریک"}
            className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition-all duration-300 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 sm:size-10"
          >
            {isDark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((current) => !current)}
            aria-label={isMenuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className="relative flex size-9 items-center justify-center rounded-xl border border-zinc-200 text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800 sm:size-10 lg:hidden"
          >
            <span
              className={`absolute transition-all duration-300 ease-in-out ${
                isMenuOpen
                  ? "rotate-45 opacity-0 scale-50"
                  : "rotate-0 opacity-100 scale-100"
              }`}
            >
              <Menu size={20} />
            </span>

            <span
              className={`absolute transition-all duration-300 ease-in-out ${
                isMenuOpen
                  ? "rotate-0 opacity-100 scale-100"
                  : "-rotate-45 opacity-0 scale-50"
              }`}
            >
              <X size={20} />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-hidden={!isMenuOpen}
          inert={!isMenuOpen}
          className={`absolute inset-x-0 top-full border-t border-zinc-200 bg-white px-4 py-4 shadow-lg shadow-zinc-200/20 transition-all duration-300 ease-in-out dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-black/20 lg:hidden sm:px-6 ${
            isMenuOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-3 opacity-0 pointer-events-none"
          }`}
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigationLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                style={{
                  transitionDelay: isMenuOpen ? `${index * 70}ms` : "0ms",
                }}
                className={`rounded-xl px-4 py-3 text-sm text-zinc-700 transition-all duration-300 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-white ${
                  isMenuOpen
                    ? "translate-x-0 opacity-100"
                    : "translate-x-3 opacity-0"
                }`}
              >
                {link.label}
              </a>
            ))}

            <div className="mt-2 flex items-center gap-2 border-t border-zinc-200 px-4 pt-4 dark:border-zinc-800 sm:hidden">
              <span className="size-2 rounded-full bg-emerald-500" />
              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                سامانه جمع‌آوری اطلاعات
              </span>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
