"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";
import Link from "next/link";
import { useFormSubmission } from "@/hooks/use-form-submission";
import {
  CheckboxField,
  FieldMessage,
  FormInput,
  FormLabel,
  FormSelect,
  FormTextarea,
} from "@/components/forms";
import type {
  CareerOpening,
  CareersContent,
  CheckboxFormField,
  FileFormField,
  FormConfiguration,
  SelectFormField,
  TextFormField,
} from "@/types/content";
import {
  validateFormFields,
} from "@/utils/form-validation";
import styles from "./careers.module.css";

type CareersApplicationFormProps = Readonly<{
  expressionOfInterest: boolean;
  form: FormConfiguration;
  openings: readonly CareerOpening[];
  cvUpload: CareersContent["cvUpload"];
  copy: CareersContent["page"];
  selectedVacancySlug?: string;
}>;

export function CareersApplicationForm({
  expressionOfInterest,
  form,
  openings,
  cvUpload,
  copy,
  selectedVacancySlug,
}: CareersApplicationFormProps) {
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | undefined>();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { clearStatus, isSubmitting, mode, status, submit } =
    useFormSubmission(form);

  if (mode === "unavailable") {
    return (
      <p className={styles.formUnavailable} role="status">
        {copy.formUnavailableMessage}
      </p>
    );
  }

  const fullNameField = requireTextField(form, "fullName");
  const emailField = requireTextField(form, "email");
  const phoneField = requireTextField(form, "phone");
  const vacancyField =
    openings.length > 0 ? requireSelectField(form, "vacancy") : null;
  const interestField = expressionOfInterest
    ? requireCheckboxField(form, "expressionOfInterest")
    : null;
  const supportingInformationField = requireTextField(
    form,
    "supportingInformation",
  );
  const privacyField = requireCheckboxField(form, "privacyAcknowledgement");
  const cvField =
    cvUpload.enabled && form.fields.some((field) => field.id === "cv")
      ? requireFileField(form, "cv")
      : null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    clearStatus();
    setErrors({});

    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    if (expressionOfInterest && openings.length > 0) {
      if (
        !formData.get("vacancy") &&
        !formData.get("expressionOfInterest")
      ) {
        setErrors({ vacancy: copy.positionRequiredMessage });
        formElement.querySelector<HTMLSelectElement>("#vacancy")?.focus();
        return;
      }
    }

    const validationErrors = validateFormFields(
      form.fields,
      formData,
      form.validationMessages,
      {},
      !expressionOfInterest && vacancyField ? [vacancyField.id] : [],
    );
    if (fileError && cvField) {
      validationErrors[cvField.id] = fileError;
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstInvalidField = Object.keys(validationErrors)[0];
      formElement
        .querySelector<HTMLElement>(`[name="${firstInvalidField}"]`)
        ?.focus();
      return;
    }

    const result = await submit(formData);
    if (result) {
      formElement.reset();
      setSelectedFileName(null);
      setFileError(undefined);
      setErrors({});
    }
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    setFileError(undefined);
    setSelectedFileName(null);
    clearStatus();
    clearFieldError("cv");

    const file = event.currentTarget.files?.[0];
    if (!file) {
      return;
    }

    const validationMessage = validateFile(
      file,
      cvUpload.acceptedFileTypes,
      cvUpload.maximumFileSizeBytes,
      copy,
    );

    if (validationMessage) {
      setFileError(validationMessage);
      event.currentTarget.value = "";
      return;
    }

    setSelectedFileName(file.name);
  }

  function clearFieldError(fieldId: string) {
    setErrors((current) => {
      if (!(fieldId in current)) {
        return current;
      }
      const next = { ...current };
      delete next[fieldId];
      return next;
    });
  }

  return (
    <form
      aria-busy={isSubmitting}
      className={styles.applicationForm}
      encType="multipart/form-data"
      noValidate
      onSubmit={handleSubmit}
    >
      {mode === "development-simulation" ? (
        <p className={styles.formUnavailable} role="note">
          {form.developmentSimulationMessage}
        </p>
      ) : null}

      <div className={styles.formFields}>
        <FormInput
          autoComplete="name"
          id={fullNameField.id}
          label={fullNameField.label}
          name={fullNameField.id}
          error={errors[fullNameField.id]}
          onChange={() => clearFieldError(fullNameField.id)}
          disabled={isSubmitting}
          placeholder={fullNameField.placeholder ?? undefined}
          required={fullNameField.required}
          type="text"
        />
        <FormInput
          autoComplete="email"
          id={emailField.id}
          label={emailField.label}
          name={emailField.id}
          error={errors[emailField.id]}
          onChange={() => clearFieldError(emailField.id)}
          disabled={isSubmitting}
          placeholder={emailField.placeholder ?? undefined}
          required={emailField.required}
          type="email"
        />
        <FormInput
          autoComplete="tel"
          id={phoneField.id}
          label={phoneField.label}
          name={phoneField.id}
          error={errors[phoneField.id]}
          onChange={() => clearFieldError(phoneField.id)}
          disabled={isSubmitting}
          placeholder={phoneField.placeholder ?? undefined}
          required={phoneField.required}
          type="tel"
        />

        {vacancyField ? (
          <FormSelect
            id={vacancyField.id}
            label={vacancyField.label}
            name={vacancyField.id}
            options={openings.map((opening) => ({
              value: opening.slug,
              label: opening.title,
            }))}
            error={errors[vacancyField.id]}
            onChange={() => clearFieldError(vacancyField.id)}
            placeholder={vacancyField.placeholder ?? copy.positionPlaceholder}
            disabled={isSubmitting}
            required={!expressionOfInterest}
            defaultValue={selectedVacancySlug ?? ""}
          />
        ) : null}

        {interestField ? (
          <CheckboxField
            id={interestField.id}
            label={
              interestField.consentText
                ? `${interestField.label}: ${interestField.consentText}`
                : interestField.label
            }
            name={interestField.id}
            error={errors[interestField.id]}
            onChange={() => clearFieldError(interestField.id)}
            disabled={isSubmitting}
            required={interestField.required || openings.length === 0}
            value="true"
          />
        ) : null}

        <FormTextarea
          className={styles.fullWidth}
          id={supportingInformationField.id}
          label={supportingInformationField.label}
          name={supportingInformationField.id}
          error={errors[supportingInformationField.id]}
          onChange={() => clearFieldError(supportingInformationField.id)}
          disabled={isSubmitting}
          placeholder={supportingInformationField.placeholder ?? undefined}
          required={supportingInformationField.required}
          rows={5}
        />

        {cvField ? (
          <div className={styles.fileField}>
            <FormLabel htmlFor={cvField.id} required={cvField.required}>
              {cvField.label}
            </FormLabel>
            <input
              accept={cvUpload.acceptedFileTypes.join(",")}
              aria-describedby={[
                `${cvField.id}-hint`,
                fileError ? `${cvField.id}-error` : "",
              ]
                .filter(Boolean)
                .join(" ")}
              aria-invalid={fileError ? true : undefined}
              className={styles.fileInput}
              id={cvField.id}
              name={cvField.id}
              onChange={handleFileChange}
              disabled={isSubmitting}
              required={cvField.required}
              type="file"
            />
            <FieldMessage id={`${cvField.id}-hint`}>
              {copy.fileValidationNote}
            </FieldMessage>
            {fileError ? (
              <FieldMessage id={`${cvField.id}-error`} kind="error">
                {fileError}
              </FieldMessage>
            ) : null}
            {selectedFileName ? (
              <p aria-live="polite" className={styles.selectedFile}>
                {copy.selectedFileLabel}: {selectedFileName}
              </p>
            ) : null}
          </div>
        ) : null}

        <div className={styles.privacyField}>
          <CheckboxField
            id={privacyField.id}
            label={privacyField.consentText ?? privacyField.label}
            name={privacyField.id}
            error={errors[privacyField.id]}
            onChange={() => clearFieldError(privacyField.id)}
            disabled={isSubmitting}
            required={privacyField.required}
            value="true"
          />
          {form.privacyReference ? (
            <Link href={form.privacyReference}>
              {form.privacyLinkLabel}
            </Link>
          ) : null}
        </div>
      </div>

      <button
        className={styles.submitButton}
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? form.submittingLabel : form.submitLabel}
      </button>
      {status ? (
        <p
          aria-live="polite"
          className={
            status.kind === "error"
              ? styles.formError
              : status.kind === "accepted"
                ? styles.formSuccess
                : styles.formUnavailable
          }
          role={status.kind === "error" ? "alert" : "status"}
        >
          {status.message}
        </p>
      ) : null}
    </form>
  );
}

function validateFile(
  file: File,
  acceptedFileTypes: readonly string[],
  maximumFileSizeBytes: number | null,
  copy: CareersContent["page"],
): string | null {
  if (acceptedFileTypes.length > 0) {
    const fileName = file.name.toLowerCase();
    const accepted = acceptedFileTypes.some((acceptedType) => {
      const normalized = acceptedType.toLowerCase();
      if (normalized.startsWith(".")) {
        return fileName.endsWith(normalized);
      }
      if (normalized.endsWith("/*")) {
        return file.type.startsWith(normalized.slice(0, -1));
      }
      return file.type.toLowerCase() === normalized;
    });

    if (!accepted) {
      return copy.fileTypeError;
    }
  }

  if (
    maximumFileSizeBytes !== null &&
    file.size > maximumFileSizeBytes
  ) {
    return copy.fileSizeError;
  }

  return null;
}

function requireTextField(
  form: FormConfiguration,
  id: string,
): TextFormField {
  const field = form.fields.find((entry) => entry.id === id);
  if (
    !field ||
    field.type === "select" ||
    field.type === "checkbox" ||
    field.type === "file"
  ) {
    throw new Error(`Careers form is missing text field "${id}".`);
  }
  return field;
}

function requireSelectField(
  form: FormConfiguration,
  id: string,
): SelectFormField {
  const field = form.fields.find((entry) => entry.id === id);
  if (!field || field.type !== "select") {
    throw new Error(`Careers form is missing select field "${id}".`);
  }
  return field;
}

function requireCheckboxField(
  form: FormConfiguration,
  id: string,
): CheckboxFormField {
  const field = form.fields.find((entry) => entry.id === id);
  if (!field || field.type !== "checkbox") {
    throw new Error(`Careers form is missing checkbox field "${id}".`);
  }
  return field;
}

function requireFileField(
  form: FormConfiguration,
  id: string,
): FileFormField {
  const field = form.fields.find((entry) => entry.id === id);
  if (!field || field.type !== "file") {
    throw new Error(`Careers form is missing file field "${id}".`);
  }
  return field;
}

