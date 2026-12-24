"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";
import Link from "next/link";
import {
  CheckboxField,
  FormInput,
  FormSelect,
  FormTextarea,
} from "@/components/forms";
import { Button } from "@/components/ui";
import { useFormSubmission } from "@/hooks/use-form-submission";
import type {
  FormConfiguration,
  FormField,
  FormOption,
  TextFormField,
} from "@/types/content";
import {
  isFormFieldVisible,
  validateFormFields,
  type FormValues,
} from "@/utils/form-validation";
import styles from "./contact.module.css";

type ProjectDiscoveryFormProps = Readonly<{
  configuration: FormConfiguration;
  optionsByFieldId: Readonly<Record<string, readonly FormOption[]>>;
  labelledBy: string;
  privacyLinkLabel: string;
}>;

export function ProjectDiscoveryForm({
  configuration,
  labelledBy,
  optionsByFieldId,
  privacyLinkLabel,
}: ProjectDiscoveryFormProps) {
  const { clearStatus, isSubmitting, mode, status, submit } =
    useFormSubmission(configuration);
  const [values, setValues] = useState<FormValues>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const isAvailable = mode !== "unavailable";

  function handleFieldChange(
    fieldId: string,
    event?: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    if (fieldId === "organisationType" && event) {
      const value = event.currentTarget.value;
      setValues((current) => ({
        ...current,
        [fieldId]: value,
      }));
      if (value === "individuals") {
        setErrors((current) => {
          if (!("organisation" in current)) {
            return current;
          }
          const next = { ...current };
          delete next.organisation;
          return next;
        });
      }
    }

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
      values,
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
      setValues({});
      setErrors({});
    }
  }

  return (
    <form
      aria-labelledby={labelledBy}
      aria-busy={isSubmitting}
      className={styles.projectForm}
      id="project-discovery"
      noValidate
      onSubmit={handleSubmit}
    >
      {mode === "development-simulation" ? (
        <p className={styles.formNotice} role="note">
          {configuration.developmentSimulationMessage}
        </p>
      ) : null}
      {mode === "unavailable" ? (
        <p className={styles.formNotice} role="status">
          {configuration.unavailableMessage}
        </p>
      ) : null}
      <fieldset className={styles.formFields} disabled={!isAvailable || isSubmitting}>
        <legend className="sr-only">{configuration.title}</legend>
        {configuration.fields.map((field) => {
          if (!isFormFieldVisible(field, values)) {
            return null;
          }
          return renderField(
            field,
            `${configuration.id}-${field.id}`,
            optionsByFieldId[field.id] ?? [],
            errors[field.id],
            (event) => handleFieldChange(field.id, event),
            privacyLinkLabel,
            configuration.privacyReference,
          );
        })}
      </fieldset>
      <Button
        disabled={!isAvailable || isSubmitting}
        type="submit"
      >
        {isSubmitting
          ? configuration.submittingLabel
          : configuration.submitLabel}
      </Button>
      {status ? (
        <p
          aria-live="polite"
          className={
            status.kind === "error"
              ? styles.formError
              : styles.formFeedback
          }
          role={status.kind === "error" ? "alert" : "status"}
        >
          {status.message}
        </p>
      ) : null}
    </form>
  );
}

function renderField(
  field: FormField,
  id: string,
  options: readonly FormOption[],
  error: string | undefined,
  onChange: (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => void,
  privacyLinkLabel: string,
  privacyReference: string | null,
) {
  switch (field.type) {
    case "text":
    case "email":
    case "tel":
      return (
        <FormInput
          autoComplete={getAutocomplete(field.id)}
          error={error}
          id={id}
          key={field.id}
          label={field.label}
          name={field.id}
          onChange={onChange}
          placeholder={field.placeholder ?? undefined}
          required={field.required}
          type={field.type}
        />
      );
    case "textarea":
      return (
        <FormTextarea
          className={styles.fullWidth}
          error={error}
          id={id}
          key={field.id}
          label={field.label}
          name={field.id}
          onChange={onChange}
          placeholder={field.placeholder ?? undefined}
          required={field.required}
          rows={field.id === "projectDescription" ? 5 : 4}
        />
      );
    case "select":
      return (
        <FormSelect
          error={error}
          id={id}
          key={field.id}
          label={field.label}
          name={field.id}
          onChange={onChange}
          options={options}
          placeholder={field.placeholder ?? undefined}
          required={field.required}
        />
      );
    case "checkbox":
      return (
        <div className={styles.fullWidth} key={field.id}>
          <CheckboxField
            error={error}
            id={id}
            label={field.consentText ?? field.label}
            name={field.id}
            onChange={onChange}
            required={field.required}
            value="true"
          />
          {privacyReference ? (
            <Link
              className={styles.privacyLink}
              href={privacyReference}
            >
              {privacyLinkLabel}
            </Link>
          ) : null}
        </div>
      );
    case "file":
      throw new Error(
        `Project discovery does not support file field "${field.id}".`,
      );
  }
}

function getAutocomplete(
  fieldId: string,
): TextFormField["id"] | undefined {
  switch (fieldId) {
    case "fullName":
      return "name";
    case "email":
      return "email";
    case "phone":
      return "tel";
    case "organisation":
      return "organization";
    default:
      return undefined;
  }
}
