import type {
  CheckboxFormField,
  FormConfiguration,
  TextFormField,
} from "@/types/content";

export function getNewsletterFormState(
  configuration: FormConfiguration,
): Readonly<{
  emailField: TextFormField;
  consentField: CheckboxFormField | undefined;
  ready: boolean;
}> {
  const emailField = configuration.fields.find(
    (field): field is TextFormField => field.type === "email",
  );
  if (!emailField) {
    throw new Error("The newsletter form must define an email field.");
  }

  const consentField = configuration.fields.find(
    (field): field is CheckboxFormField => field.type === "checkbox",
  );

  return {
    emailField,
    consentField,
    ready:
      configuration.enabled &&
      configuration.deliveryConfigured &&
      Boolean(configuration.endpoint) &&
      Boolean(configuration.privacyReference) &&
      Boolean(consentField?.consentText),
  };
}
