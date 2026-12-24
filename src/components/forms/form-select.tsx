import type { SelectHTMLAttributes } from "react";
import {
  FieldMessages,
  FormLabel,
  type FormFieldCopyProps,
  getFieldDescriptionIds,
  formControlClasses,
  type NativeFieldAttributes,
} from "./field-parts";

export type SelectOption = Readonly<{
  value: string;
  label: string;
  disabled?: boolean;
}>;

export type FormSelectProps = FormFieldCopyProps &
  NativeFieldAttributes<
    SelectHTMLAttributes<HTMLSelectElement>,
    "children"
  > &
  Readonly<{
    options: readonly SelectOption[];
    placeholder?: string;
  }>;

export function FormSelect({
  error,
  hint,
  id,
  label,
  options,
  placeholder,
  required = false,
  ...selectProps
}: FormSelectProps) {
  const describedBy = getFieldDescriptionIds(id, hint, error);

  return (
    <div className="grid gap-2">
      <FormLabel htmlFor={id} required={required}>
        {label}
      </FormLabel>
      <select
        {...selectProps}
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
        className={`${formControlClasses} ${selectProps.className ?? ""}`}
        id={id}
        required={required}
      >
        {placeholder ? (
          <option disabled={required} value="">
            {placeholder}
          </option>
        ) : null}
        {options.map((option) => (
          <option
            disabled={option.disabled}
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>
      <FieldMessages error={error} hint={hint} id={id} />
    </div>
  );
}
