export const CONTACT_EMAIL_PURPOSES = [
  "general",
  "support",
  "consulting",
  "legal",
  "partnerships",
  "privacy",
] as const;

export type ContactEmailPurpose = (typeof CONTACT_EMAIL_PURPOSES)[number];

export const CONTACT_FORM_FIELD_TYPES = [
  "text",
  "email",
  "tel",
  "textarea",
] as const;

export type ContactFormFieldType = (typeof CONTACT_FORM_FIELD_TYPES)[number];
