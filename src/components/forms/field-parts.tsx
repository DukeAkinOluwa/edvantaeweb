import type { ReactNode } from "react";

export type FormFieldCopyProps = Readonly<{
  id: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: string;
  required?: boolean;
}>;

export type NativeFieldAttributes<
  T,
  AdditionalExcluded extends keyof T = never,
> = Omit<
  T,
  "id" | "required" | "aria-describedby" | "aria-invalid" | AdditionalExcluded
>;

type FormLabelProps =
  | Readonly<{
      as?: "label";
      htmlFor: string;
      children: ReactNode;
      required?: boolean;
    }>
  | Readonly<{
      as: "legend";
      htmlFor?: never;
      children: ReactNode;
      required?: boolean;
    }>;

export function FormLabel(props: FormLabelProps) {
  const contents = (
    <>
      {props.children}
      {props.required ? (
        <span aria-hidden="true" className="ml-1 text-status-error">
          *
        </span>
      ) : null}
    </>
  );
  const className = "block text-supporting font-medium text-text-primary";

  if (props.as === "legend") {
    return <legend className={className}>{contents}</legend>;
  }

  return (
    <label className={className} htmlFor={props.htmlFor}>
      {contents}
    </label>
  );
}

export type FieldMessageProps = Readonly<{
  id: string;
  kind?: "hint" | "error";
  children: ReactNode;
}>;

export function FieldMessage({
  children,
  id,
  kind = "hint",
}: FieldMessageProps) {
  const className =
    kind === "error"
      ? "text-supporting text-status-error"
      : "text-supporting text-text-secondary";

  return (
    <p
      className={className}
      id={id}
      role={kind === "error" ? "alert" : undefined}
    >
      {children}
    </p>
  );
}

export const formControlClasses =
  "min-h-12 w-full rounded-control border border-border-default bg-surface-secondary px-4 py-3 text-body text-text-primary placeholder:text-text-muted transition-colors duration-[var(--motion-duration-fast)] hover:border-border-strong focus-visible:border-brand-primary active:border-brand-primary aria-invalid:border-border-error aria-invalid:hover:border-border-error disabled:cursor-not-allowed disabled:bg-surface-tertiary disabled:text-text-muted disabled:hover:border-border-default motion-reduce:transition-none";

export function getFieldDescriptionIds(
  id: string,
  hint?: ReactNode,
  error?: string,
) {
  const ids: string[] = [];

  if (hint) {
    ids.push(`${id}-hint`);
  }

  if (error) {
    ids.push(`${id}-error`);
  }

  return ids.length > 0 ? ids.join(" ") : undefined;
}

export function FieldMessages({
  error,
  hint,
  id,
}: Pick<FormFieldCopyProps, "error" | "hint" | "id">) {
  return (
    <>
      {hint ? (
        <FieldMessage id={`${id}-hint`}>{hint}</FieldMessage>
      ) : null}
      {error ? (
        <FieldMessage id={`${id}-error`} kind="error">
          {error}
        </FieldMessage>
      ) : null}
    </>
  );
}
