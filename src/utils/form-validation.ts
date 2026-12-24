import type {
  FormConfiguration,
  FormField,
  FormCondition,
} from "@/types/content";

export type FormValues = Readonly<Record<string, string | boolean>>;
export type FormValidationErrors = Readonly<Record<string, string>>;

export function isFormFieldVisible(
  field: FormField,
  values: FormValues,
): boolean {
  const condition = field.conditionalVisibility;
  return condition ? evaluateCondition(condition, values) : true;
}

export function validateFormFields(
  fields: readonly FormField[],
  formData: FormData,
  validationMessages: FormConfiguration["validationMessages"],
  values: FormValues = {},
  requiredFieldIds: readonly string[] = [],
): Record<string, string> {
  const errors: Record<string, string> = {};

  for (const field of fields) {
    if (!isFormFieldVisible(field, values)) {
      continue;
    }

    const entry = formData.get(field.id);
    const isRequired = field.required || requiredFieldIds.includes(field.id);
    const isEmpty =
      field.type === "checkbox"
        ? entry !== "true" && entry !== "on"
        : field.type === "file"
          ? !(entry instanceof File) || entry.size === 0
          : typeof entry !== "string" || entry.trim().length === 0;

    if (isRequired && isEmpty) {
      errors[field.id] = validationMessages.required;
      continue;
    }

    if (isEmpty || typeof entry !== "string") {
      continue;
    }

    const value = entry.trim();
    for (const rule of field.validation) {
      const error = validateRule(
        rule.type,
        rule.value,
        value,
        rule.message,
        validationMessages,
      );

      if (error) {
        errors[field.id] = error;
        break;
      }
    }
  }

  return errors;
}

function evaluateCondition(
  condition: FormCondition,
  values: FormValues,
): boolean {
  const actual = values[condition.fieldId];
  const actualValue =
    typeof actual === "boolean" ? String(actual) : (actual ?? "");

  switch (condition.operator) {
    case "equals":
      return actualValue === condition.value;
    case "notEquals":
      return actualValue !== condition.value;
    default:
      throw new Error(
        `Unsupported form visibility operator "${condition.operator}".`,
      );
  }
}

function validateRule(
  type: string,
  ruleValue: number | string | null,
  value: string,
  message: string | null,
  validationMessages: FormConfiguration["validationMessages"],
): string | null {
  switch (type) {
    case "email":
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        ? null
        : (message ?? validationMessages.email);
    case "tel":
      return isValidPhoneNumber(value)
        ? null
        : (message ?? validationMessages.phone);
    case "minLength":
      return value.length >= requireNumber(ruleValue, type)
        ? null
        : (message ?? validationMessages.required);
    case "maxLength":
      return value.length <= requireNumber(ruleValue, type)
        ? null
        : (message ?? validationMessages.required);
    default:
      throw new Error(`Unsupported form validation rule "${type}".`);
  }
}

function isValidPhoneNumber(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  return /^\+?[\d\s().-]+$/.test(value) && digits.length >= 7 && digits.length <= 15;
}

function requireNumber(value: number | string | null, rule: string): number {
  const numberValue =
    typeof value === "number" ? value : typeof value === "string" ? Number(value) : NaN;

  if (!Number.isFinite(numberValue) || numberValue < 0) {
    throw new Error(`Form validation rule "${rule}" requires a valid number.`);
  }

  return numberValue;
}
