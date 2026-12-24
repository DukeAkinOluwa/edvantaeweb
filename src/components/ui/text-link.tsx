import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export type TextLinkProps = Omit<
  ComponentProps<typeof Link>,
  "children" | "className"
> &
  Readonly<{
    children: ReactNode;
    className?: string;
    leadingIcon?: ReactNode;
    trailingIcon?: ReactNode;
  }>;

export function TextLink({
  children,
  className,
  leadingIcon,
  trailingIcon,
  ...props
}: TextLinkProps) {
  const classes = [
    "inline-flex min-h-11 items-center gap-2 rounded-sm font-medium text-interactive-primary underline decoration-transparent underline-offset-4 transition-colors duration-[var(--motion-duration-fast)] ease-standard hover:text-interactive-primary-hover hover:decoration-current active:text-interactive-primary-active motion-reduce:transition-none",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Link {...props} className={classes}>
      {leadingIcon ? (
        <span aria-hidden="true" className="shrink-0">
          {leadingIcon}
        </span>
      ) : null}
      {children}
      {trailingIcon ? (
        <span aria-hidden="true" className="shrink-0">
          {trailingIcon}
        </span>
      ) : null}
    </Link>
  );
}

export type IconLinkProps = Omit<
  ComponentProps<typeof Link>,
  "children" | "className" | "title"
> &
  Readonly<{
    icon: ReactNode;
    label: string;
    className?: string;
  }>;

export function IconLink({
  className,
  icon,
  label,
  ...props
}: IconLinkProps) {
  const classes = [
    "inline-flex min-h-11 min-w-11 items-center justify-center rounded-control text-interactive-primary transition-colors duration-[var(--motion-duration-fast)] ease-standard hover:bg-interactive-subtle-hover hover:text-interactive-primary-hover active:text-interactive-primary-active motion-reduce:transition-none",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Link {...props} aria-label={label} className={classes} title={label}>
      <span aria-hidden="true">{icon}</span>
    </Link>
  );
}
