"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";
import Link from "next/link";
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
import styles from "./careers.module.css";

type CareersApplicationFormProps = Readonly<{
  expressionOfInterest: boolean;
  form: FormConfiguration;
  openings: readonly CareerOpening[];
  cvUpload: CareersContent["cvUpload"];
  copy: CareersContent["page"];
  selectedVacancySlug?: string;
}>;

type SubmissionStatus = Readonly<{
  kind: "success" | "error";
  message: string;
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
  const [positionError, setPositionError] = useState<string | undefined>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] =
    useState<SubmissionStatus | null>(null);

  if (!form.enabled || !form.privacyReference) {
    return (
      <p className={styles.formUnavailable} role="status">
        {copy.applicationUnavailableMessage}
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
  const canSubmit = form.deliveryConfigured && form.endpoint !== null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmissionStatus(null);
    setPositionError(undefined);

    const formElement = event.currentTarget;
    if (expressionOfInterest && openings.length > 0) {
      const submittedFields = new FormData(formElement);
      if (
        !submittedFields.get("vacancy") &&
        !submittedFields.get("expressionOfInterest")
      ) {
        setPositionError(copy.positionRequiredMessage);
        formElement.querySelector<HTMLSelectElement>("#vacancy")?.focus();
        return;
      }
    }

    if (!canSubmit || !form.endpoint) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(form.endpoint, {
        method: "POST",
        body: new FormData(formElement),
      });

      if (!response.ok) {
        setSubmissionStatus({
          kind: "error",
          message: form.errorMessage ?? copy.submitErrorMessage,
        });
        return;
      }

      setSubmissionStatus({
        kind: "success",
        message: form.successMessage ?? copy.submitSuccessMessage,
      });
      formElement.reset();
      setSelectedFileName(null);
      setFileError(undefined);
    } catch {
      setSubmissionStatus({
        kind: "error",
        message: form.errorMessage ?? copy.submitErrorMessage,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    setFileError(undefined);
    setSelectedFileName(null);
    setSubmissionStatus(null);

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

  return (
    <form
      className={styles.applicationForm}
      encType="multipart/form-data"
      onSubmit={handleSubmit}
    >
      {!canSubmit ? (
        <p className={styles.formUnavailable} role="status">
          {copy.formUnavailableMessage}
        </p>
      ) : null}

      <div className={styles.formFields}>
        <FormInput
          autoComplete="name"
          id={fullNameField.id}
          label={fullNameField.label}
          name={fullNameField.id}
          required={fullNameField.required}
          type="text"
        />
        <FormInput
          autoComplete="email"
          id={emailField.id}
          label={emailField.label}
          name={emailField.id}
          required={emailField.required}
          type="email"
        />
        <FormInput
          autoComplete="tel"
          id={phoneField.id}
          label={phoneField.label}
          name={phoneField.id}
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
            error={positionError}
            onChange={() => setPositionError(undefined)}
            placeholder={copy.positionPlaceholder}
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
            onChange={() => setPositionError(undefined)}
            required={interestField.required || openings.length === 0}
            value="true"
          />
        ) : null}

        <FormTextarea
          className={styles.fullWidth}
          id={supportingInformationField.id}
          label={supportingInformationField.label}
          name={supportingInformationField.id}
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
            label={
              <>
                {privacyField.consentText ?? privacyField.label}{" "}
                <Link href={form.privacyReference}>
                  {copy.privacyLinkLabel}
                </Link>
              </>
            }
            name={privacyField.id}
            required={privacyField.required}
            value="true"
          />
        </div>
      </div>

      <button
        className={styles.submitButton}
        disabled={!canSubmit || isSubmitting}
        type="submit"
      >
        {isSubmitting ? copy.submittingLabel : form.submitLabel}
      </button>
      {submissionStatus ? (
        <p
          aria-live="polite"
          className={
            submissionStatus.kind === "error"
              ? styles.formError
              : styles.formSuccess
          }
          role={submissionStatus.kind === "error" ? "alert" : "status"}
        >
          {submissionStatus.message}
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

