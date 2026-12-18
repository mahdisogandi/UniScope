type SubmissionDataViewProps = {
  data: Record<string, unknown>;
};

type FieldConfig = {
  key: string;
  label: string;
  code?: boolean;
};

type SectionConfig = {
  title: string;
  description: string;
  fields: FieldConfig[];
};

const sections: SectionConfig[] = [
  {
    title: "اطلاعات تیم و سرویس",
    description: "مشخصات اعضای تیم و مخزن پروژه",
    fields: [
      { key: "teamMembers", label: "اعضای تیم" },
      { key: "githubUsernames", label: "نام‌های کاربری GitHub" },
      { key: "repositoryUrl", label: "آدرس مخزن" },
      { key: "developmentStatus", label: "وضعیت توسعه" },
    ],
  },
  {
    title: "تکنولوژی بک‌اند",
    description: "زبان برنامه‌نویسی و ابزارهای توسعه",
    fields: [
      { key: "programmingLanguage", label: "زبان برنامه‌نویسی" },
      { key: "programmingLanguageOther", label: "زبان دیگر" },
      { key: "languageVersion", label: "نسخه زبان" },
      { key: "framework", label: "فریم‌ورک" },
      { key: "frameworkVersion", label: "نسخه فریم‌ورک" },
      { key: "packageManager", label: "Package Manager" },
      { key: "packageManagerOther", label: "Package Manager دیگر" },
      { key: "ormOrDatabaseLibrary", label: "ORM / کتابخانه دیتابیس" },
      { key: "backendNotFinalized", label: "تکنولوژی بک‌اند نهایی نشده" },
    ],
  },
  {
    title: "نحوه اجرای برنامه",
    description: "دستورات موردنیاز برای نصب، توسعه و اجرا",
    fields: [
      { key: "installCommand", label: "دستور نصب وابستگی‌ها", code: true },
      { key: "developmentCommand", label: "دستور اجرای توسعه", code: true },
      { key: "buildCommand", label: "دستور Build", code: true },
      { key: "productionCommand", label: "دستور اجرای Production", code: true },
      { key: "applicationPort", label: "پورت برنامه" },
      { key: "buildRequired", label: "نیاز به Build" },
    ],
  },
  {
    title: "دیتابیس و وابستگی‌ها",
    description: "مشخصات دیتابیس و ابزارهای وابسته",
    fields: [
      { key: "needsDatabase", label: "نیاز به دیتابیس" },
      { key: "databaseType", label: "نوع دیتابیس" },
      { key: "databaseTypeOther", label: "نوع دیتابیس دیگر" },
      { key: "databaseVersion", label: "نسخه دیتابیس" },
      { key: "databaseLibrary", label: "کتابخانه دیتابیس" },
      { key: "hasMigrations", label: "استفاده از Migration" },
      { key: "migrationCommand", label: "دستور Migration", code: true },
      { key: "externalTools", label: "ابزارهای خارجی" },
    ],
  },
  {
    title: "API و ارتباط بین سرویس‌ها",
    description: "مسیرهای API و نحوه ارتباط سرویس‌ها",
    fields: [
      { key: "apiBasePath", label: "Base Path" },
      { key: "apiPort", label: "پورت API" },
      { key: "healthCheckEndpoint", label: "Health Check Endpoint" },
      { key: "implementsOpenApi", label: "پیاده‌سازی OpenAPI" },
      { key: "servicesCalled", label: "سرویس‌های فراخوانی‌شده" },
      { key: "servicesCalling", label: "سرویس‌های فراخواننده" },
      { key: "jwtStatus", label: "وضعیت JWT" },
      {
        key: "needsServiceCommunication",
        label: "نیاز به ارتباط بین سرویس‌ها",
      },
    ],
  },
  {
    title: "RabbitMQ",
    description: "وضعیت پیام‌رسانی و تبادل رویدادها",
    fields: [
      { key: "rabbitMqStatus", label: "وضعیت RabbitMQ" },
      { key: "publishesEvents", label: "انتشار رویداد" },
      { key: "consumesEvents", label: "دریافت رویداد" },
      { key: "requiredEvents", label: "رویدادهای موردنیاز" },
      { key: "rabbitMqNotes", label: "توضیحات تکمیلی" },
    ],
  },
  {
    title: "Docker و استقرار",
    description: "تنظیمات کانتینرسازی و محیط Production",
    fields: [
      { key: "hasDockerfile", label: "وجود Dockerfile" },
      { key: "hasRunWithDocker", label: "اجرای موفق با Docker" },
      { key: "needsPersistentStorage", label: "نیاز به ذخیره‌سازی پایدار" },
      { key: "needsUserUploads", label: "نیاز به آپلود فایل" },
      { key: "productionSettings", label: "تنظیمات Production" },
    ],
  },
];

const valueLabels: Record<string, string> = {
  yes: "بله",
  no: "خیر",
  unknown: "نامشخص",
  "not-specified": "مشخص نشده",

  typescript: "TypeScript",
  go: "Go",
  python: "Python",
  java: "Java",
  php: "PHP",
  csharp: "C#",
  other: "سایر",

  npm: "npm",
  pnpm: "pnpm",
  yarn: "Yarn",
  pip: "pip",
  composer: "Composer",

  "not-started": "شروع نشده",
  "in-development": "در حال توسعه",
  "initial-version-ready": "نسخه اولیه آماده است",
  completed: "تکمیل شده",

  postgresql: "PostgreSQL",
  mysql: "MySQL",
  mongodb: "MongoDB",
  redis: "Redis",

  "needs-review": "نیازمند بررسی",
};

const codeFields = new Set([
  "installCommand",
  "developmentCommand",
  "buildCommand",
  "productionCommand",
  "migrationCommand",
]);

function formatValue(value: unknown): string {
  if (typeof value === "boolean") {
    return value ? "بله" : "خیر";
  }

  if (typeof value === "string") {
    return valueLabels[value] ?? value;
  }

  if (Array.isArray(value)) {
    return value.map((item) => String(item)).join("، ");
  }

  if (value === null || value === undefined) {
    return "ثبت نشده";
  }

  if (typeof value === "object") {
    return JSON.stringify(value, null, 2);
  }

  return String(value);
}

export function SubmissionDataView({ data }: SubmissionDataViewProps) {
  return (
    <div className="space-y-6" dir="rtl">
      {sections.map((section, index) => {
        const visibleFields = section.fields.filter(({ key }) => {
          const value = data[key];

          return value !== undefined && value !== null && value !== "";
        });

        if (visibleFields.length === 0) return null;

        return (
          <section
            key={section.title}
            className="overflow-hidden rounded-2xl border bg-card"
          >
            <div className="border-b bg-muted/30 px-5 py-4">
              <div className="flex items-start gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-sm font-bold text-primary">
                  {index + 1}
                </div>

                <div>
                  <h3 className="font-semibold">{section.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {section.description}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 p-5 sm:grid-cols-2">
              {visibleFields.map((field) => {
                const value = data[field.key];
                const isCode = field.code || codeFields.has(field.key);

                return (
                  <div
                    key={field.key}
                    className={isCode ? "sm:col-span-2" : ""}
                  >
                    <p className="mb-2 text-sm text-muted-foreground">
                      {field.label}
                    </p>

                    {isCode ? (
                      <pre
                        dir="ltr"
                        className="overflow-x-auto rounded-xl border bg-muted/50 p-4 text-left text-sm leading-6"
                      >
                        <code>{String(value)}</code>
                      </pre>
                    ) : (
                      <div className="whitespace-pre-wrap break-words text-sm font-medium leading-7">
                        {formatValue(value)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
