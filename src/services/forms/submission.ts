import type { FormConfiguration } from "@/types/content";

export type FormSubmissionMode =
  | "delivery"
  | "development-simulation"
  | "unavailable";

export type FormSubmissionResult = "accepted" | "simulated";

export interface FormSubmissionService {
  submit(
    configuration: FormConfiguration,
    formData: FormData,
  ): Promise<FormSubmissionResult>;
}

export function getFormSubmissionMode(
  configuration: FormConfiguration,
): FormSubmissionMode {
  if (
    configuration.enabled &&
    configuration.deliveryConfigured &&
    configuration.endpoint &&
    configuration.privacyReference
  ) {
    return "delivery";
  }

  if (
    process.env.NODE_ENV === "development" &&
    configuration.developmentSimulationEnabled
  ) {
    return "development-simulation";
  }

  return "unavailable";
}

export const configuredFormSubmissionService: FormSubmissionService = {
  async submit(configuration, formData) {
    const mode = getFormSubmissionMode(configuration);

    if (mode === "development-simulation") {
      await new Promise<void>((resolve) => {
        window.setTimeout(resolve, 300);
      });
      return "simulated";
    }

    if (mode !== "delivery" || !configuration.endpoint) {
      throw new Error("Form submission is not configured.");
    }

    const response = await fetch(configuration.endpoint, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error("The configured form service rejected the submission.");
    }

    return "accepted";
  },
};
