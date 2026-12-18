import type { FieldPath } from "react-hook-form";
import type { TeamFormData } from "./team-form.types";

export type TeamFormStep = {
  title: string;
  description: string;
  fields: FieldPath<TeamFormData>[];
};

export const teamFormSteps: TeamFormStep[] = [
  {
    title: "اطلاعات تیم و سرویس",
    description: "مشخصات اعضا و وضعیت توسعه سرویس",
    fields: [
      "teamMembers",
      "githubUsernames",
      "repositoryUrl",
      "developmentStatus",
    ],
  },
  {
    title: "فناوری Backend",
    description: "زبان برنامه‌نویسی، فریم‌ورک و ابزارها",
    fields: [
      "programmingLanguage",
      "programmingLanguageOther",
      "languageVersion",
      "framework",
      "frameworkVersion",
      "packageManager",
      "packageManagerOther",
      "ormOrDatabaseLibrary",
      "backendNotFinalized",
    ],
  },
  {
    title: "نحوه اجرای برنامه",
    description: "دستورات نصب، اجرا و پورت برنامه",
    fields: [
      "installCommand",
      "developmentCommand",
      "buildCommand",
      "productionCommand",
      "applicationPort",
      "buildRequired",
    ],
  },
  {
    title: "دیتابیس و وابستگی‌ها",
    description: "اطلاعات دیتابیس، Migration و ابزارهای جانبی",
    fields: [
      "needsDatabase",
      "databaseType",
      "databaseTypeOther",
      "databaseVersion",
      "databaseLibrary",
      "hasMigrations",
      "migrationCommand",
      "externalTools",
    ],
  },
  {
    title: "API و ارتباط سرویس‌ها",
    description: "مسیرهای API و ارتباط بین میکروسرویس‌ها",
    fields: [
      "apiBasePath",
      "apiPort",
      "healthCheckEndpoint",
      "implementsOpenApi",
      "servicesCalled",
      "servicesCalling",
      "jwtStatus",
      "needsServiceCommunication",
    ],
  },
  {
    title: "RabbitMQ",
    description: "انتشار و دریافت رویدادها",
    fields: [
      "rabbitMqStatus",
      "publishesEvents",
      "consumesEvents",
      "requiredEvents",
      "rabbitMqNotes",
    ],
  },
  {
    title: "Docker و استقرار",
    description: "آمادگی Docker و نیازمندی‌های Production",
    fields: [
      "hasDockerfile",
      "hasRunWithDocker",
      "needsPersistentStorage",
      "needsUserUploads",
      "productionSettings",
    ],
  },
];
