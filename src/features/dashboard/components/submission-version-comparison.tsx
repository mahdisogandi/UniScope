import { Check, Minus, Pencil } from "lucide-react";

type SubmissionVersionComparisonProps = {
  currentData: Record<string, unknown>;
  previousData: Record<string, unknown> | null;
};

const fieldLabels: Record<string, string> = {
  teamMembers: "اعضای تیم",
  githubUsernames: "نام‌های کاربری GitHub",
  repositoryUrl: "آدرس مخزن",
  developmentStatus: "وضعیت توسعه",
  programmingLanguage: "زبان برنامه‌نویسی",
  programmingLanguageOther: "زبان برنامه‌نویسی دیگر",
  languageVersion: "نسخه زبان",
  framework: "فریم‌ورک",
  frameworkVersion: "نسخه فریم‌ورک",
  packageManager: "Package Manager",
  packageManagerOther: "Package Manager دیگر",
  ormOrDatabaseLibrary: "ORM / کتابخانه دیتابیس",
  backendNotFinalized: "نهایی نبودن تکنولوژی بک‌اند",
  installCommand: "دستور نصب وابستگی‌ها",
  developmentCommand: "دستور اجرای توسعه",
  buildCommand: "دستور Build",
  productionCommand: "دستور اجرای Production",
  applicationPort: "پورت برنامه",
  buildRequired: "نیاز به Build",
  needsDatabase: "نیاز به دیتابیس",
  databaseType: "نوع دیتابیس",
  databaseTypeOther: "نوع دیتابیس دیگر",
  databaseVersion: "نسخه دیتابیس",
  databaseLibrary: "کتابخانه دیتابیس",
  hasMigrations: "استفاده از Migration",
  migrationCommand: "دستور Migration",
  externalTools: "ابزارهای خارجی",
  apiBasePath: "Base Path",
  apiPort: "پورت API",
  healthCheckEndpoint: "Health Check Endpoint",
  implementsOpenApi: "پیاده‌سازی OpenAPI",
  servicesCalled: "سرویس‌های فراخوانی‌شده",
  servicesCalling: "سرویس‌های فراخواننده",
  jwtStatus: "وضعیت JWT",
  needsServiceCommunication: "نیاز به ارتباط بین سرویس‌ها",
  rabbitMqStatus: "وضعیت RabbitMQ",
  publishesEvents: "انتشار رویداد",
  consumesEvents: "دریافت رویداد",
  requiredEvents: "رویدادهای موردنیاز",
  rabbitMqNotes: "توضیحات RabbitMQ",
  hasDockerfile: "وجود Dockerfile",
  hasRunWithDocker: "اجرای موفق با Docker",
  needsPersistentStorage: "نیاز به ذخیره‌سازی پایدار",
  needsUserUploads: "نیاز به آپلود فایل",
  productionSettings: "تنظیمات Production",
};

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

function normalizeValue(value: unknown): string {
  if (value === null || value === undefined || value === "") {
    return "";
  }

  if (typeof value === "boolean") {
    return String(value);
  }

  if (typeof value === "object") {
    return JSON.stringify(value);
  }

  return String(value);
}

function formatValue(value: unknown): string {
  if (value === null || value === undefined || value === "") {
    return "ثبت نشده";
  }

  if (typeof value === "boolean") {
    return value ? "بله" : "خیر";
  }

  if (typeof value === "string") {
    return valueLabels[value] ?? value;
  }

  if (typeof value === "object") {
    return JSON.stringify(value, null, 2);
  }

  return String(value);
}

export function SubmissionVersionComparison({
  currentData,
  previousData,
}: SubmissionVersionComparisonProps) {
  if (!previousData) {
    return (
      <div className="rounded-2xl border bg-muted/30 p-6 text-center">
        <Check className="mx-auto size-8 text-primary" />
        <h3 className="mt-3 font-semibold">اولین نسخه ثبت‌شده</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          نسخه قبلی برای مقایسه وجود ندارد.
        </p>
      </div>
    );
  }

  const keys = Array.from(
    new Set([...Object.keys(previousData), ...Object.keys(currentData)]),
  );

  const changes = keys
    .map((key) => ({
      key,
      previousValue: previousData[key],
      currentValue: currentData[key],
      changed:
        normalizeValue(previousData[key]) !== normalizeValue(currentData[key]),
    }))
    .sort((a, b) => Number(b.changed) - Number(a.changed));

  const changedCount = changes.filter((item) => item.changed).length;
  const unchangedCount = changes.length - changedCount;

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border bg-muted/30 p-4">
          <p className="text-sm text-muted-foreground">فیلدهای تغییرکرده</p>
          <p className="mt-2 text-2xl font-bold text-amber-600">
            {changedCount}
          </p>
        </div>

        <div className="rounded-xl border bg-muted/30 p-4">
          <p className="text-sm text-muted-foreground">فیلدهای بدون تغییر</p>
          <p className="mt-2 text-2xl font-bold text-green-600">
            {unchangedCount}
          </p>
        </div>
      </div>

      {changedCount === 0 && (
        <div className="rounded-xl border bg-muted/30 p-4 text-center text-sm text-muted-foreground">
          هیچ تغییری نسبت به نسخه قبلی ثبت نشده است.
        </div>
      )}

      <div className="space-y-3">
        {changes.map((item) => (
          <div
            key={item.key}
            className={`rounded-xl border p-4 ${
              item.changed ? "border-amber-500/30 bg-amber-500/5" : "bg-card"
            }`}
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-medium">
                {fieldLabels[item.key] ?? item.key}
              </h4>

              {item.changed ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-700 dark:text-amber-400">
                  <Pencil className="size-3" />
                  تغییر کرده
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-green-500/10 px-2.5 py-1 text-xs font-medium text-green-700 dark:text-green-400">
                  <Minus className="size-3" />
                  بدون تغییر
                </span>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="min-w-0 rounded-lg bg-muted/50 p-3">
                <p className="mb-2 text-xs text-muted-foreground">مقدار قبلی</p>
                <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-6">
                  {formatValue(item.previousValue)}
                </pre>
              </div>

              <div
                className={`min-w-0 rounded-lg p-3 ${
                  item.changed ? "bg-amber-500/10" : "bg-muted/50"
                }`}
              >
                <p className="mb-2 text-xs text-muted-foreground">مقدار جدید</p>
                <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-6">
                  {formatValue(item.currentValue)}
                </pre>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
