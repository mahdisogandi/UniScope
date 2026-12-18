import { ArrowLeft, ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";

import type { TeamFormStep } from "../types/team-form-steps";

type FormNavigationProps = {
  steps: TeamFormStep[];
  currentStep: number;
  isSubmitting: boolean;
  onPrevious: () => void;
  onNext: () => void;
};

export function FormNavigation({
  steps,
  currentStep,
  isSubmitting,
  onPrevious,
  onNext,
}: FormNavigationProps) {
  const isLastStep = currentStep === steps.length - 1;

  return (
    <div className="space-y-6 border-t pt-6">
      <div className="flex items-center justify-between gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onPrevious}
          disabled={currentStep === 0 || isSubmitting}
        >
          <ArrowRight className="size-4" />
          مرحله قبل
        </Button>

        <p className="text-sm text-muted-foreground">
          مرحله {currentStep + 1} از {steps.length}
        </p>

        <Button type="button" onClick={onNext} disabled={isSubmitting}>
          {isLastStep ? (
            isSubmitting ? (
              <>
                در حال ذخیره...
                <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
              </>
            ) : (
              <>
                ثبت نهایی
                <Check className="size-4" />
              </>
            )
          ) : (
            <>
              مرحله بعد
              <ArrowLeft className="size-4" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
