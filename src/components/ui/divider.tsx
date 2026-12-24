import type { ComponentPropsWithoutRef } from "react";

export type DividerProps = Omit<
  ComponentPropsWithoutRef<"hr">,
  "color"
> &
  Readonly<{
    spacing?: "none" | "compact" | "standard";
    tone?: "subtle" | "strong";
  }>;

const spacingClasses = {
  none: "",
  compact: "my-4",
  standard: "my-8",
} as const;

const toneClasses = {
  subtle: "border-border-default",
  strong: "border-border-strong",
} as const;

export function Divider({
  className,
  spacing = "standard",
  tone = "subtle",
  ...props
}: DividerProps) {
  const classes = [
    "w-full border-0 border-t",
    spacingClasses[spacing],
    toneClasses[tone],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <hr {...props} className={classes} />;
}
