import {
  Users,
  GraduationCap,
  ClipboardList,
  CalendarDays,
  BookOpen,
  ArrowUpLeft,
  FileText,
  ClipboardCheck,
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
    <section id="services" className="bg-white dark:bg-zinc-950 py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-sm font-semibold text-blue-600">
            PROJECT SERVICES
          </span>

          <h2 className="mt-4 text-3xl font-bold text-zinc-900 dark:text-white md:text-4xl">
            سرویس‌های سامانه مدیریت دانشگاه
          </h2>

          <p className="mt-5 leading-8 text-zinc-500 dark:text-zinc-400">
            هر سرویس مسئول بخشی از قابلیت‌های سامانه است. برای هماهنگی بهتر در
            فرایند یکپارچه‌سازی، اطلاعات فنی هر سرویس باید به‌صورت دقیق ثبت شود.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.number}
                className="group rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-xl hover:shadow-zinc-200/50"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700 transition-colors dark:bg-zinc-800 dark:text-zinc-200 group-hover:bg-zinc-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-zinc-900">
                    <Icon size={23} />
                  </div>

                  <span className="text-sm font-semibold text-zinc-300">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-7 text-lg font-bold text-zinc-900 dark:text-white">
                  {service.name}
                </h3>

                <p className="mt-3 min-h-14 text-sm leading-7 text-zinc-500 dark:text-zinc-400">
                  {service.description}
                </p>

                <div className="mt-5 flex items-center gap-2 text-xs font-medium text-zinc-400">
                  <span>Independent Service</span>
                  <ArrowUpLeft size={14} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
