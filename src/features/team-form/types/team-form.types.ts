export type DevelopmentStatus =
  | "not-started"
  | "in-development"
  | "initial-version-ready"
  | "completed";

export type ProgrammingLanguage =
  | "typescript"
  | "go"
  | "python"
  | "java"
  | "php"
  | "csharp"
  | "other";

export type PackageManager =
  | "npm"
  | "pnpm"
  | "yarn"
  | "pip"
  | "composer"
  | "other";

export type DatabaseType =
  | "postgresql"
  | "mysql"
  | "mongodb"
  | "redis"
  | "other";

export type YesNo = "yes" | "no";

export type YesNoUnknown = YesNo | "unknown";

export type JwtStatus = YesNo | "needs-review";

export type RabbitMQStatus = YesNo | "not-specified";

/**
 * All information submitted by a Team Lead.
 * This object represents the submission_data JSONB structure.
 */
export interface TeamFormData {
  // Section 1: Team and Service Information

  teamMembers: string;
  githubUsernames: string;
  repositoryUrl: string;
  developmentStatus: DevelopmentStatus;

  // Section 2: Backend Technology
  programmingLanguage: ProgrammingLanguage;
  programmingLanguageOther: string;
  languageVersion: string;
  framework: string;
  frameworkVersion: string;
  packageManager: PackageManager;
  packageManagerOther: string;
  ormOrDatabaseLibrary: string;
  backendNotFinalized: boolean;

  // Section 3: Program Execution
  installCommand: string;
  developmentCommand: string;
  buildCommand: string;
  productionCommand: string;
  applicationPort: string;
  buildRequired: YesNoUnknown;

  // Section 4: Database and Dependencies
  needsDatabase: YesNo;
  databaseType: DatabaseType | "";
  databaseTypeOther: string;
  databaseVersion: string;
  databaseLibrary: string;
  hasMigrations: YesNo;
  migrationCommand: string;
  externalTools: string;

  // Section 5: API and Inter-service Communication
  apiBasePath: string;
  apiPort: string;
  healthCheckEndpoint: string;
  implementsOpenApi: YesNo;
  servicesCalled: string;
  servicesCalling: string;
  jwtStatus: JwtStatus;
  needsServiceCommunication: YesNoUnknown;

  // Section 6: RabbitMQ
  rabbitMqStatus: RabbitMQStatus;
  publishesEvents: YesNo;
  consumesEvents: YesNo;
  requiredEvents: string;
  rabbitMqNotes: string;

  // Section 7: Docker and Deployment
  hasDockerfile: YesNo;
  hasRunWithDocker: YesNo;
  needsPersistentStorage: YesNo;
  needsUserUploads: YesNo;
  productionSettings: string;
}
