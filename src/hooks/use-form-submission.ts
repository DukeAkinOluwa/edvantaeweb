"use client";

import { useRef, useState } from "react";
import type { FormConfiguration } from "@/types/content";
import {
  configuredFormSubmissionService,
  getFormSubmissionMode,
} from "@/services/forms/submission";
import type {
  FormSubmissionMode,
  FormSubmissionResult,
} from "@/services/forms/submission";

export type FormSubmissionStatus = Readonly<{
  kind: "accepted" | "simulated" | "error";
  message: string;
}>;

export function useFormSubmission(configuration: FormConfiguration) {
  const mode: FormSubmissionMode = getFormSubmissionMode(configuration);
  const submittingRef = useRef(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<FormSubmissionStatus | null>(null);

  async function submit(formData: FormData): Promise<FormSubmissionResult | null> {
    if (submittingRef.current || mode === "unavailable") {
      return null;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setStatus(null);

    try {
      const result = await configuredFormSubmissionService.submit(
        configuration,
        formData,
      );

      setStatus(
        result === "simulated"
          ? {
              kind: "simulated",
              message: configuration.developmentSimulationMessage,
            }
          : {
              kind: "accepted",
              message:
                configuration.successMessage ??
                "The configured service accepted the submission.",
            },
      );
      return result;
    } catch {
      setStatus({
        kind: "error",
        message:
          configuration.errorMessage ??
          "The submission could not be completed. Please try again.",
      });
      return null;
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return {
    mode,
    isSubmitting,
    status,
    submit,
    clearStatus: () => setStatus(null),
  } as const;
}
