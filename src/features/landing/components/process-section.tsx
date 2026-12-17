import { CheckCircle2, ClipboardList, Send, Settings2 } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "انتخاب سرویس",
    description: "سرویسی را که مسئولیت آن را برعهده دارید انتخاب کنید.",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "تکمیل اطلاعات فنی",
    description:
      "اطلاعات مربوط به تکنولوژی، دیتابیس، API و نحوه اجرای سرویس را وارد کنید.",
    icon: Settings2,
  },
  {
    number: "03",
    title: "بررسی اطلاعات",
    description:
      "پاسخ‌های خود را بررسی کنید و مواردی را که هنوز مشخص نیستند علامت بزنید.",
    icon: CheckCircle2,
  },
  {
    number: "04",
    title: "ارسال اطلاعات",
    description:
      "اطلاعات نهایی را ارسال کنید تا برای هماهنگی و یکپارچه‌سازی استفاده شوند.",
    icon: Send,
  },
];

export function ProcessSection() {
  return (
    <section id="guide" className="bg-zinc-50 dark:bg-zinc-900 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="text-sm font-semibold text-blue-600">
            HOW IT WORKS
          </span>

          <h2 className="mt-4 text-3xl font-bold text-zinc-900 dark:text-white md:text-4xl">
            فرایند ثبت اطلاعات
          </h2>

          <p className="mt-5 leading-8 text-zinc-500 dark:text-zinc-400">
            ثبت اطلاعات فنی سرویس شما در چهار مرحله انجام می‌شود. برای پاسخ‌گویی
            نیازی نیست همه جزئیات از قبل مشخص باشند؛ موارد نامشخص را می‌توانید
            به‌درستی علامت‌گذاری کنید.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700 transition-colors dark:bg-zinc-800 dark:text-zinc-200 group-hover:bg-zinc-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-zinc-900">
                    <Icon size={23} />
                  </div>

                  <span className="text-2xl font-bold text-zinc-200">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-7 text-lg font-bold text-zinc-900 dark:text-white">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-8 text-zinc-500 dark:text-zinc-400">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
