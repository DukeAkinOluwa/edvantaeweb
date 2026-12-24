import type { InputHTMLAttributes } from "react";
import {
  FieldMessages,
  FormLabel,
  type FormFieldCopyProps,
  getFieldDescriptionIds,
  type NativeFieldAttributes,
} from "./field-parts";

export type CheckboxFieldProps = FormFieldCopyProps &
  NativeFieldAttributes<InputHTMLAttributes<HTMLInputElement>, "type">;

export function CheckboxField({
  className,
  error,
  hint,
  id,
  label,
  required = false,
  ...inputProps
}: CheckboxFieldProps) {
  const describedBy = getFieldDescriptionIds(id, hint, error);

  return (
    <div className="grid gap-2">
      <div className="flex min-h-11 items-start gap-3 has-[:disabled]:opacity-60">
        <input
          {...inputProps}
          aria-describedby={describedBy}
          aria-invalid={error ? true : undefined}
          className={`mt-1 size-5 shrink-0 accent-brand-primary hover:accent-brand-secondary active:accent-brand-primary disabled:cursor-not-allowed disabled:hover:accent-brand-primary ${className ?? ""}`}
          id={id}
          required={required}
          type="checkbox"
        />
        <FormLabel htmlFor={id} required={required}>
          {label}
        </FormLabel>
      </div>
      <FieldMessages error={error} hint={hint} id={id} />
    </div>
  );
}
