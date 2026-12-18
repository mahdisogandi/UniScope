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
    <section
      id="guide"
      className="scroll-mt-20 bg-zinc-50 py-16 dark:bg-zinc-900 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14 lg:mb-16">
          <span className="text-xs font-semibold tracking-wide text-blue-600 dark:text-blue-400 sm:text-sm">
            HOW IT WORKS
          </span>

          <h2 className="mt-3 text-2xl leading-relaxed font-bold text-zinc-900 dark:text-white sm:mt-4 sm:text-3xl md:text-4xl">
            فرایند ثبت اطلاعات
          </h2>

          <p className="mt-4 text-sm leading-8 text-zinc-500 dark:text-zinc-400 sm:mt-5 sm:text-base">
            ثبت اطلاعات فنی سرویس شما در چهار مرحله انجام می‌شود. برای پاسخ‌گویی
            نیازی نیست همه جزئیات از قبل مشخص باشند؛ موارد نامشخص را می‌توانید
            به‌درستی علامت‌گذاری کنید.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="group relative flex min-w-0 flex-col rounded-2xl border border-zinc-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-950 sm:p-6 lg:p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700 transition-colors group-hover:bg-zinc-900 group-hover:text-white dark:bg-zinc-800 dark:text-zinc-200 dark:group-hover:bg-white dark:group-hover:text-zinc-900 sm:size-12">
                    <Icon size={22} />
                  </div>

                  <span className="text-xl font-bold tabular-nums text-zinc-200 dark:text-zinc-700 sm:text-2xl">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 text-base leading-7 font-bold text-zinc-900 dark:text-white sm:mt-7 sm:text-lg">
                  {step.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-zinc-500 dark:text-zinc-400 sm:leading-8">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
