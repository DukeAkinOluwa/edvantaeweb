import type { InputHTMLAttributes } from "react";
import {
  FieldMessages,
  FormLabel,
  type FormFieldCopyProps,
  getFieldDescriptionIds,
  formControlClasses,
  type NativeFieldAttributes,
} from "./field-parts";

export type FormInputType =
  | "text"
  | "email"
  | "tel"
  | "url"
  | "search"
  | "password"
  | "number";

export type FormInputProps = FormFieldCopyProps &
  NativeFieldAttributes<
    InputHTMLAttributes<HTMLInputElement>,
    "type"
  > &
  Readonly<{
    type?: FormInputType;
  }>;

export function FormInput({
  error,
  hint,
  id,
  label,
  required = false,
  type = "text",
  ...inputProps
}: FormInputProps) {
  const describedBy = getFieldDescriptionIds(id, hint, error);

  return (
    <div className="grid gap-2">
      <FormLabel htmlFor={id} required={required}>
        {label}
      </FormLabel>
      <input
        {...inputProps}
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
        className={`${formControlClasses} ${inputProps.className ?? ""}`}
        id={id}
        required={required}
        type={type}
      />
      <FieldMessages error={error} hint={hint} id={id} />
    </div>
  );
}
