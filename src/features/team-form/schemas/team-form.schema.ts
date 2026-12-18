import { z } from "zod";

const requiredText = (message = "این فیلد الزامی است.") =>
  z.string().trim().min(1, message);

const optionalText = z.string();

const portSchema = z
  .string()
  .trim()
  .refine(
    (value) =>
      value === "not-specified" ||
      (/^\d+$/.test(value) && Number(value) >= 1 && Number(value) <= 65535),
    "پورت باید عددی بین 1 تا 65535 باشد یا مشخص نشده باشد.",
  );

const urlSchema = z.string().trim().url("آدرس واردشده معتبر نیست.");

export const teamFormSchema = z
  .object({
    // Section 1: Team and Service Information
    teamMembers: requiredText("نام اعضای تیم را وارد کنید."),
    githubUsernames: requiredText("نام کاربری GitHub اعضا را وارد کنید."),
    repositoryUrl: urlSchema,
    developmentStatus: z.enum([
      "not-started",
      "in-development",
      "initial-version-ready",
      "completed",
    ]),

    // Section 2: Backend Technology
    programmingLanguage: z.enum([
      "typescript",
      "go",
      "python",
      "java",
      "php",
      "csharp",
      "other",
    ]),
    programmingLanguageOther: optionalText,
    languageVersion: requiredText("نسخه زبان برنامه‌نویسی الزامی است."),
    framework: requiredText("نام فریم‌ورک الزامی است."),
    frameworkVersion: requiredText("نسخه فریم‌ورک الزامی است."),
    packageManager: z.enum(["npm", "pnpm", "yarn", "pip", "composer", "other"]),
    packageManagerOther: optionalText,
    ormOrDatabaseLibrary: requiredText(
      "نام ORM یا کتابخانه دیتابیس را وارد کنید.",
    ),
    backendNotFinalized: z.boolean(),

    // Section 3: Program Execution
    installCommand: requiredText("دستور نصب وابستگی‌ها الزامی است."),
    developmentCommand: requiredText("دستور اجرای توسعه الزامی است."),
    buildCommand: optionalText,
    productionCommand: requiredText("دستور اجرای Production الزامی است."),
    applicationPort: portSchema,
    buildRequired: z.enum(["yes", "no", "unknown"]),

    // Section 4: Database and Dependencies
    needsDatabase: z.enum(["yes", "no"]),
    databaseType: z.enum([
      "",
      "postgresql",
      "mysql",
      "mongodb",
      "redis",
      "other",
    ]),
    databaseTypeOther: optionalText,
    databaseVersion: optionalText,
    databaseLibrary: optionalText,
    hasMigrations: z.enum(["yes", "no"]),
    migrationCommand: optionalText,
    externalTools: optionalText,

    // Section 5: API and Inter-service Communication
    apiBasePath: requiredText("مسیر پایه API الزامی است.").refine(
      (value) => value.startsWith("/"),
      "مسیر Base Path باید با / شروع شود.",
    ),
    apiPort: portSchema,
    healthCheckEndpoint: requiredText("مسیر Health Check الزامی است.").refine(
      (value) => value.startsWith("/"),
      "مسیر Health Check باید با / شروع شود.",
    ),
    implementsOpenApi: z.enum(["yes", "no"]),
    servicesCalled: optionalText,
    servicesCalling: optionalText,
    jwtStatus: z.enum(["yes", "no", "needs-review"]),
    needsServiceCommunication: z.enum(["yes", "no", "unknown"]),

    // Section 6: RabbitMQ
    rabbitMqStatus: z.enum(["yes", "no", "not-specified"]),
    publishesEvents: z.enum(["yes", "no"]),
    consumesEvents: z.enum(["yes", "no"]),
    requiredEvents: optionalText,
    rabbitMqNotes: optionalText,

    // Section 7: Docker and Deployment
    hasDockerfile: z.enum(["yes", "no"]),
    hasRunWithDocker: z.enum(["yes", "no"]),
    needsPersistentStorage: z.enum(["yes", "no"]),
    needsUserUploads: z.enum(["yes", "no"]),
    productionSettings: optionalText,
  })
  .superRefine((data, ctx) => {
    // Other programming language
    if (
      data.programmingLanguage === "other" &&
      !data.programmingLanguageOther.trim()
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["programmingLanguageOther"],
        message: "نام زبان برنامه‌نویسی را وارد کنید.",
      });
    }

    // Other package manager
    if (data.packageManager === "other" && !data.packageManagerOther.trim()) {
      ctx.addIssue({
        code: "custom",
        path: ["packageManagerOther"],
        message: "نام Package Manager را وارد کنید.",
      });
    }

    // Build command
    if (data.buildRequired === "yes" && !data.buildCommand.trim()) {
      ctx.addIssue({
        code: "custom",
        path: ["buildCommand"],
        message: "دستور Build الزامی است.",
      });
    }

    // Database requirements
    if (data.needsDatabase === "yes") {
      if (!data.databaseType) {
        ctx.addIssue({
          code: "custom",
          path: ["databaseType"],
          message: "نوع دیتابیس را انتخاب کنید.",
        });
      }

      if (!data.databaseVersion.trim()) {
        ctx.addIssue({
          code: "custom",
          path: ["databaseVersion"],
          message: "نسخه دیتابیس را وارد کنید.",
        });
      }

      if (!data.databaseLibrary.trim()) {
        ctx.addIssue({
          code: "custom",
          path: ["databaseLibrary"],
          message: "نام ORM یا کتابخانه دیتابیس را وارد کنید.",
        });
      }

      if (data.databaseType === "other" && !data.databaseTypeOther.trim()) {
        ctx.addIssue({
          code: "custom",
          path: ["databaseTypeOther"],
          message: "نوع دیتابیس را مشخص کنید.",
        });
      }
    }

    // Migration requirements
    if (
      data.needsDatabase === "yes" &&
      data.hasMigrations === "yes" &&
      !data.migrationCommand.trim()
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["migrationCommand"],
        message: "دستور Migration را وارد کنید.",
      });
    }

    // RabbitMQ requirements
    if (
      data.rabbitMqStatus === "no" &&
      (data.publishesEvents === "yes" || data.consumesEvents === "yes")
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["rabbitMqStatus"],
        message:
          "وضعیت RabbitMQ با تنظیمات انتشار یا دریافت رویداد سازگار نیست.",
      });
    }

    // Docker and storage
    if (
      data.needsUserUploads === "yes" &&
      data.needsPersistentStorage === "no"
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["needsPersistentStorage"],
        message: "برای فایل‌های آپلودی باید وضعیت ذخیره‌سازی پایدار بررسی شود.",
      });
    }
  });

export type TeamFormSchema = z.infer<typeof teamFormSchema>;
