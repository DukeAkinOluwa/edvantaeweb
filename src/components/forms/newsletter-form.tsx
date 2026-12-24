"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import Link from "next/link";
import { useFormSubmission } from "@/hooks/use-form-submission";
import type {
  CheckboxFormField,
  FormConfiguration,
  TextFormField,
} from "@/types/content";
import { validateFormFields } from "@/utils/form-validation";
import { Button } from "@/components/ui/button";
import { CheckboxField } from "./checkbox-field";
import { FormInput } from "./form-input";
import styles from "./newsletter-form.module.css";

export type NewsletterFormProps = Readonly<{
  configuration: FormConfiguration;
  idPrefix: string;
  labelledBy: string;
  className?: string;
  buttonClassName?: string;
  descriptionClassName?: string;
  buttonVariant?: "primary" | "secondary";
  inverse?: boolean;
}>;

export function NewsletterForm({
  buttonClassName,
  buttonVariant = "primary",
  className,
  configuration,
  descriptionClassName,
  idPrefix,
  inverse = false,
  labelledBy,
}: NewsletterFormProps) {
  const emailField = requireEmailField(configuration);
  const consentField = requireConsentField(configuration);
  const { clearStatus, isSubmitting, mode, status, submit } =
    useFormSubmission(configuration);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const isAvailable = mode !== "unavailable";
  const emailId = `${idPrefix}-${emailField.id}`;
  const consentId = `${idPrefix}-${consentField.id}`;

  function handleChange(fieldId: string) {
    setErrors((current) => {
      if (!(fieldId in current)) {
        return current;
      }
      const next = { ...current };
      delete next[fieldId];
      return next;
    });
    clearStatus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    clearStatus();

    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    const validationErrors = validateFormFields(
      configuration.fields,
      formData,
      configuration.validationMessages,
    );

    setErrors(validationErrors);
    const firstInvalidField = Object.keys(validationErrors)[0];
    if (firstInvalidField) {
      formElement
        .querySelector<HTMLElement>(`[name="${firstInvalidField}"]`)
        ?.focus();
      return;
    }

    const result = await submit(formData);
    if (result) {
      formElement.reset();
      setErrors({});
    }
  }

  function handleEmailChange() {
    handleChange(emailField.id);
  }

  function handleConsentChange() {
    handleChange(consentField.id);
  }

  return (
    <form
      aria-busy={isSubmitting}
      aria-labelledby={labelledBy}
      className={`${styles.form} ${className ?? ""}`}
      noValidate
      onSubmit={handleSubmit}
    >
      <h3 id={labelledBy}>{configuration.title}</h3>
      {configuration.description ? (
        <p className={`${styles.description} ${descriptionClassName ?? ""}`}>
          {configuration.description}
        </p>
      ) : null}
      {mode === "development-simulation" ? (
        <p className={styles.notice} role="note">
          {configuration.developmentSimulationMessage}
        </p>
      ) : null}
      {mode === "unavailable" ? (
        <p className={styles.notice} role="status">
          {configuration.unavailableMessage}
        </p>
      ) : null}
      <FormInput
        autoComplete="email"
        disabled={!isAvailable || isSubmitting}
        error={errors[emailField.id]}
        id={emailId}
        label={emailField.label}
        name={emailField.id}
        onChange={handleEmailChange}
        placeholder={emailField.placeholder ?? undefined}
        required={emailField.required}
        type="email"
      />
      <CheckboxField
        disabled={!isAvailable || isSubmitting}
        error={errors[consentField.id]}
        id={consentId}
        label={consentField.consentText ?? consentField.label}
        name={consentField.id}
        onChange={handleConsentChange}
        required={consentField.required}
        value="true"
      />
      {configuration.privacyReference ? (
        <Link
          className={styles.privacyLink}
          href={configuration.privacyReference}
        >
          {configuration.privacyLinkLabel}
        </Link>
      ) : null}
      <Button
        className={buttonClassName}
        disabled={!isAvailable || isSubmitting}
        type="submit"
        variant={buttonVariant}
      >
        {isSubmitting ? configuration.submittingLabel : configuration.submitLabel}
      </Button>
      {status ? (
        <p
          aria-live="polite"
          className={[
            styles.feedback,
            status.kind === "error" ? styles.error : "",
            inverse ? styles.inverse : "",
          ]
            .filter(Boolean)
            .join(" ")}
          role={status.kind === "error" ? "alert" : "status"}
        >
          {status.message}
        </p>
      ) : null}
    </form>
  );
}

function requireEmailField(configuration: FormConfiguration): TextFormField {
  const field = configuration.fields.find(
    (candidate): candidate is TextFormField => candidate.type === "email",
  );
  if (!field) {
    throw new Error(`Form "${configuration.id}" requires an email field.`);
  }
  return field;
}

function requireConsentField(
  configuration: FormConfiguration,
): CheckboxFormField {
  const field = configuration.fields.find(
    (candidate): candidate is CheckboxFormField =>
      candidate.type === "checkbox",
  );
  if (!field || !field.consentText) {
    throw new Error(
      `Form "${configuration.id}" requires a configured consent checkbox.`,
    );
  }
  return field;
}

