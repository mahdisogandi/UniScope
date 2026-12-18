import { useState } from "react";
import { FormProvider } from "react-hook-form";

import { useTeamForm } from "../hooks/use-team-form";
import type { TeamFormData } from "../types/team-form.types";
import { teamFormSteps } from "../types/team-form-steps";

import { TeamInformationSection } from "./sections/team-information-section";
import { BackendTechnologySection } from "./sections/backend-technology-section";
import { ProgramExecutionSection } from "./sections/program-execution-section";
import { DatabaseSection } from "./sections/database-section";
import { ApiCommunicationSection } from "./sections/api-communication-section";
import { RabbitMqSection } from "./sections/rabbitmq-section";
import { DockerDeploymentSection } from "./sections/docker-deployment-section";

import { FormNavigation } from "./form-navigation";

type TeamFormProps = {
  onSubmit: (data: TeamFormData) => void | Promise<void>;
};

const sections = [
  TeamInformationSection,
  BackendTechnologySection,
  ProgramExecutionSection,
  DatabaseSection,
  ApiCommunicationSection,
  RabbitMqSection,
  DockerDeploymentSection,
];

export function TeamForm({ onSubmit }: TeamFormProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const methods = useTeamForm();

  const isLastStep = currentStep === teamFormSteps.length - 1;
  const currentStepConfig = teamFormSteps[currentStep]!;

  async function handleNext() {
    if (methods.formState.isSubmitting) return;

    if (isLastStep) {
      await methods.handleSubmit(onSubmit)();
      return;
    }

    const currentFields = currentStepConfig.fields;

    const isStepValid = await methods.trigger(currentFields, {
      shouldFocus: true,
    });

    if (isStepValid) {
      setCurrentStep((step) => step + 1);
    }
  }

  function handlePrevious() {
    setCurrentStep((step) => Math.max(0, step - 1));
  }

  const CurrentSection = sections[currentStep]!;

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={(event) => event.preventDefault()}
        noValidate
        className="space-y-8"
      >
        {/* Step Progress */}
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-muted-foreground">
                مرحله {currentStep + 1} از {teamFormSteps.length}
              </p>

              <h2 className="mt-1 text-lg font-bold">
                {currentStepConfig.title}
              </h2>
            </div>

            <span className="text-sm font-medium text-muted-foreground">
              {Math.round(((currentStep + 1) / teamFormSteps.length) * 100)}%
            </span>
          </div>

          <div
            className="h-2 overflow-hidden rounded-full bg-muted"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={teamFormSteps.length}
            aria-valuenow={currentStep + 1}
            aria-label="پیشرفت تکمیل فرم"
          >
            <div
              className="h-full rounded-full bg-primary transition-all duration-300"
              style={{
                width: `${((currentStep + 1) / teamFormSteps.length) * 100}%`,
              }}
            />
          </div>

          {/* Step Numbers */}
          <ol className="grid grid-cols-7 gap-2">
            {teamFormSteps.map((step, index) => {
              const isActive = index === currentStep;
              const isCompleted = index < currentStep;

              return (
                <li
                  key={step.title}
                  className="flex flex-col items-center gap-2"
                  aria-current={isActive ? "step" : undefined}
                >
                  <div
                    className={[
                      "flex size-8 items-center justify-center rounded-full text-xs font-semibold transition-colors",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : isCompleted
                          ? "bg-primary/15 text-primary"
                          : "bg-muted text-muted-foreground",
                    ].join(" ")}
                  >
                    {isCompleted ? "✓" : index + 1}
                  </div>

                  <span
                    className={[
                      "hidden text-center text-[10px] leading-4 sm:block",
                      isActive
                        ? "font-semibold text-foreground"
                        : "text-muted-foreground",
                    ].join(" ")}
                  >
                    {step.title}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Current Section */}
        <div className="min-h-[400px]">
          <CurrentSection />
        </div>

        {/* Navigation */}
        <FormNavigation
          steps={teamFormSteps}
          currentStep={currentStep}
          isSubmitting={methods.formState.isSubmitting}
          onPrevious={handlePrevious}
          onNext={handleNext}
        />
      </form>
    </FormProvider>
  );
}
