export const CONTACT_EMAIL_PURPOSES = [
  "general",
  "support",
  "consulting",
  "legal",
  "partnerships",
  "privacy",
] as const;

export type ContactEmailPurpose = (typeof CONTACT_EMAIL_PURPOSES)[number];

export const FORM_FIELD_TYPES = [
  "text",
  "email",
  "tel",
  "textarea",
  "select",
  "checkbox",
  "file",
] as const;

export type FormFieldType = (typeof FORM_FIELD_TYPES)[number];

export const FORM_OPTION_SOURCES = [
  "services",
  "company.audiences",
  "careers.vacancies",
] as const;

export type FormOptionSource = (typeof FORM_OPTION_SOURCES)[number];
