import type { ReactNode } from "react";
import {
  FieldMessages,
  FormLabel,
  type FormFieldCopyProps,
  getFieldDescriptionIds,
} from "./field-parts";

export type RadioOption = Readonly<{
  value: string;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}>;

export type RadioGroupProps = FormFieldCopyProps &
  Readonly<{
    name: string;
    options: readonly RadioOption[];
    defaultValue?: string;
    disabled?: boolean;
  }>;

export function RadioGroup({
  defaultValue,
  disabled = false,
  error,
  hint,
  id,
  label,
  name,
  options,
  required = false,
}: RadioGroupProps) {
  const describedBy = getFieldDescriptionIds(id, hint, error);

  return (
    <div className="grid gap-2">
      <fieldset
        className="m-0 grid min-w-0 gap-1 border-0 p-0"
        disabled={disabled}
      >
        <FormLabel as="legend" required={required}>
          {label}
        </FormLabel>
        {options.map((option, index) => {
          const inputId = `${id}-${index}`;

          return (
            <label
              className="flex min-h-11 items-start gap-3 rounded-sm py-2 hover:text-interactive-primary active:text-interactive-primary-active has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-60"
              htmlFor={inputId}
              key={option.value}
            >
              <input
                aria-describedby={describedBy}
                className="mt-1 size-5 shrink-0 accent-brand-primary hover:accent-brand-secondary active:accent-brand-primary disabled:cursor-not-allowed disabled:hover:accent-brand-primary"
                defaultChecked={defaultValue === option.value}
                disabled={option.disabled}
                id={inputId}
                name={name}
                required={required}
                type="radio"
                value={option.value}
              />
              <span className="grid gap-1">
                <span className="text-body text-text-primary">
                  {option.label}
                </span>
                {option.description ? (
                  <span className="text-supporting text-text-secondary">
                    {option.description}
                  </span>
                ) : null}
              </span>
            </label>
          );
        })}
      </fieldset>
      <FieldMessages error={error} hint={hint} id={id} />
    </div>
  );
}
