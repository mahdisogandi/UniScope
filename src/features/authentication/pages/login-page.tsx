import { ArrowRight, Network, ShieldCheck } from "lucide-react";
import { LoginForm } from "../components/login-form";

export function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-12 dark:bg-zinc-950 sm:px-6">
      <div className="w-full max-w-md">
        {/* Brand */}
        <a href="/" className="mb-8 flex items-center justify-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">
            <Network size={23} />
          </div>

          <span className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
            UniScope
          </span>
        </a>

        {/* Login Card */}
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              <ShieldCheck size={27} />
            </div>

            <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
              ورود مسئول سرویس
            </h1>

            <p className="mt-3 text-sm leading-7 text-zinc-500 dark:text-zinc-400">
              برای دسترسی به فرم ثبت اطلاعات فنی، کد اختصاصی خود را وارد کنید.
            </p>
          </div>

          <LoginForm />
        </div>

        {/* Back to Landing */}
        <a
          href="/"
          className="mt-6 flex items-center justify-center gap-2 text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
        >
          <ArrowRight size={16} />
          بازگشت به صفحه اصلی
        </a>

        <p className="mt-8 text-center text-xs text-zinc-400">
          UniScope · University Management System
        </p>
      </div>
    </main>
  );
}
