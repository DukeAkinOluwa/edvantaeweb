import type { TextareaHTMLAttributes } from "react";
import {
  FieldMessages,
  FormLabel,
  type FormFieldCopyProps,
  getFieldDescriptionIds,
  formControlClasses,
  type NativeFieldAttributes,
} from "./field-parts";

export type FormTextareaProps = FormFieldCopyProps &
  NativeFieldAttributes<TextareaHTMLAttributes<HTMLTextAreaElement>>;

export function FormTextarea({
  error,
  hint,
  id,
  label,
  required = false,
  rows = 4,
  ...textareaProps
}: FormTextareaProps) {
  const describedBy = getFieldDescriptionIds(id, hint, error);

  return (
    <div className="grid gap-2">
      <FormLabel htmlFor={id} required={required}>
        {label}
      </FormLabel>
      <textarea
        {...textareaProps}
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
        className={`${formControlClasses} min-h-32 resize-y ${textareaProps.className ?? ""}`}
        id={id}
        required={required}
        rows={rows}
      />
      <FieldMessages error={error} hint={hint} id={id} />
    </div>
  );
}
