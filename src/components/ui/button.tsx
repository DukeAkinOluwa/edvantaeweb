import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "small" | "medium" | "large";

export type ButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "type"
> &
  Readonly<{
    variant?: ButtonVariant;
    size?: ButtonSize;
    type?: "button" | "submit" | "reset";
    leadingIcon?: ReactNode;
    trailingIcon?: ReactNode;
  }>;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border border-transparent bg-gradient-to-br from-brand-navy via-brand-dark-blue to-brand-primary text-text-inverse shadow-soft hover:brightness-110 active:brightness-95 disabled:bg-interactive-disabled disabled:hover:brightness-100",
  secondary:
    "border border-border-default bg-surface-secondary text-text-primary hover:border-brand-secondary hover:bg-surface-tertiary active:bg-surface-accent disabled:border-border-default disabled:bg-surface-tertiary disabled:hover:border-border-default disabled:hover:bg-surface-tertiary",
};

const sizeClasses: Record<ButtonSize, string> = {
  small: "min-h-11 px-4",
  medium: "min-h-12 px-6",
  large: "min-h-14 px-7",
};

export function Button({
  children,
  className,
  disabled = false,
  leadingIcon,
  size = "medium",
  trailingIcon,
  type = "button",
  variant = "primary",
  ...props
}: ButtonProps) {
  const circleTreatment =
    variant === "primary"
      ? "relative isolate overflow-hidden before:absolute before:-left-4 before:-top-7 before:z-0 before:h-20 before:w-20 before:rounded-full before:border before:border-white/25 before:bg-white/10 before:content-[''] after:absolute after:-bottom-8 after:-right-3 after:z-0 after:h-16 after:w-16 after:rounded-full after:border after:border-white/20 after:bg-white/5 after:content-['']"
      : "";
  const classes = [
    "inline-flex items-center justify-center gap-2 rounded-control text-button font-medium transition-colors duration-[var(--motion-duration-fast)] ease-standard disabled:cursor-not-allowed disabled:opacity-70 motion-reduce:transition-none",
    circleTreatment,
    variantClasses[variant],
    sizeClasses[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      {...props}
      className={classes}
      disabled={disabled}
      type={type}
    >
      {leadingIcon ? (
        <span aria-hidden="true" className="relative z-10 shrink-0">
          {leadingIcon}
        </span>
      ) : null}
      <span className="relative z-10">{children}</span>
      {trailingIcon ? (
        <span aria-hidden="true" className="relative z-10 shrink-0">
          {trailingIcon}
        </span>
      ) : null}
    </button>
  );
}
