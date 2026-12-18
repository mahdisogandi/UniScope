import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { teamFormSchema } from "../schemas/team-form.schema";
import type { TeamFormData } from "../types/team-form.types";

export const defaultTeamFormValues: TeamFormData = {
  // Section 1: Team and Service Information
  teamMembers: "",
  githubUsernames: "",
  repositoryUrl: "",
  developmentStatus: "not-started",

  // Section 2: Backend Technology
  programmingLanguage: "typescript",
  programmingLanguageOther: "",
  languageVersion: "",
  framework: "",
  frameworkVersion: "",
  packageManager: "npm",
  packageManagerOther: "",
  ormOrDatabaseLibrary: "",
  backendNotFinalized: false,

  // Section 3: Program Execution
  installCommand: "",
  developmentCommand: "",
  buildCommand: "",
  productionCommand: "",
  applicationPort: "not-specified",
  buildRequired: "unknown",

  // Section 4: Database and Dependencies
  needsDatabase: "no",
  databaseType: "",
  databaseTypeOther: "",
  databaseVersion: "",
  databaseLibrary: "",
  hasMigrations: "no",
  migrationCommand: "",
  externalTools: "",

  // Section 5: API and Inter-service Communication
  apiBasePath: "",
  apiPort: "not-specified",
  healthCheckEndpoint: "",
  implementsOpenApi: "no",
  servicesCalled: "",
  servicesCalling: "",
  jwtStatus: "needs-review",
  needsServiceCommunication: "unknown",

  // Section 6: RabbitMQ
  rabbitMqStatus: "not-specified",
  publishesEvents: "no",
  consumesEvents: "no",
  requiredEvents: "",
  rabbitMqNotes: "",

  // Section 7: Docker and Deployment
  hasDockerfile: "no",
  hasRunWithDocker: "no",
  needsPersistentStorage: "no",
  needsUserUploads: "no",
  productionSettings: "",
};

export function useTeamForm() {
  return useForm<TeamFormData>({
    resolver: zodResolver(teamFormSchema),
    defaultValues: defaultTeamFormValues,
    mode: "onBlur",
    reValidateMode: "onChange",
  });
}
