import {
  Users,
  GraduationCap,
  ClipboardList,
  CalendarDays,
  BookOpen,
  ArrowUpLeft,
  FileText,
  Wallet,
} from "lucide-react";

const services = [
  {
    number: "01",
    name: "Identity Service",
    description: "مدیریت هویت کاربران و سطوح دسترسی سامانه.",
    icon: Users,
  },
  {
    number: "02",
    name: "Academic Service",
    description: "مدیریت ساختار آموزشی، دانشکده‌ها و دروس.",
    icon: GraduationCap,
  },
  {
    number: "03",
    name: "Enrollment Service",
    description: "مدیریت فرایندهای ثبت‌نام و انتخاب واحد.",
    icon: ClipboardList,
  },
  {
    number: "04",
    name: "Scheduling Service",
    description: "مدیریت برنامه‌ریزی و زمان‌بندی کلاس‌ها.",
    icon: CalendarDays,
  },
  {
    number: "05",
    name: "Education Records Service",
    description: "مدیریت سوابق تحصیلی و اطلاعات آموزشی دانشجویان.",
    icon: BookOpen,
  },
  {
    number: "06",
    name: "Academic Requests Service",
    description: "مدیریت درخواست‌های آموزشی دانشجویان.",
    icon: FileText,
  },
  {
    number: "07",
    name: "Student Finance Service",
    description: "مدیریت اطلاعات مالی و امور مالی دانشجویان.",
    icon: Wallet,
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-20 bg-white py-16 dark:bg-zinc-950 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <span className="text-xs font-semibold tracking-wide text-blue-600 dark:text-blue-400 sm:text-sm">
            PROJECT SERVICES
          </span>

          <h2 className="mt-3 text-2xl leading-relaxed font-bold text-zinc-900 dark:text-white sm:mt-4 sm:text-3xl md:text-4xl">
            سرویس‌های سامانه مدیریت دانشگاه
          </h2>

          <p className="mt-4 text-sm leading-8 text-zinc-500 dark:text-zinc-400 sm:mt-5 sm:text-base">
            هر سرویس مسئول بخشی از قابلیت‌های سامانه است. برای هماهنگی بهتر در
            فرایند یکپارچه‌سازی، اطلاعات فنی هر سرویس باید به‌صورت دقیق ثبت شود.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.number}
                className="group flex min-w-0 flex-col rounded-2xl border border-zinc-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-xl hover:shadow-zinc-200/50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700 dark:hover:shadow-black/20 sm:p-6 lg:p-7"
              >
                {/* Card Header */}
                <div className="flex items-center justify-between">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700 transition-colors dark:bg-zinc-800 dark:text-zinc-200 group-hover:bg-zinc-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-zinc-900 sm:size-12">
                    <Icon size={22} />
                  </div>

                  <span className="text-xs font-semibold tabular-nums text-zinc-300 dark:text-zinc-600 sm:text-sm">
                    {service.number}
                  </span>
                </div>

                {/* Card Content */}
                <h3 className="mt-6 min-h-14 text-base leading-7 font-bold break-words text-zinc-900 dark:text-white sm:mt-7 sm:text-lg">
                  {service.name}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-7 text-zinc-500 dark:text-zinc-400">
                  {service.description}
                </p>

                {/* Card Footer */}
                <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4 text-xs font-medium text-zinc-400 transition-colors dark:border-zinc-800">
                  <span>Independent Service</span>
                  <ArrowUpLeft
                    size={15}
                    className="transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
