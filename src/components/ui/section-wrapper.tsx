import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type SectionSpacing = "standard" | "compact" | "none";
export type SectionSurface = "transparent" | "tinted" | "white";

export type SectionProps = Omit<
  ComponentPropsWithoutRef<"section">,
  "children"
> &
  Readonly<{
    children: ReactNode;
    spacing?: SectionSpacing;
    surface?: SectionSurface;
  }>;

const spacingClasses: Record<SectionSpacing, string> = {
  standard: "py-section",
  compact: "py-section-compact",
  none: "",
};

const surfaceClasses: Record<SectionSurface, string> = {
  transparent: "",
  tinted: "bg-surface-tertiary",
  white: "bg-surface-secondary",
};

export function Section({
  children,
  className,
  spacing = "standard",
  surface = "transparent",
  ...props
}: SectionProps) {
  const classes = [
    "w-full",
    spacingClasses[spacing],
    surfaceClasses[surface],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section {...props} className={classes}>
      {children}
    </section>
  );
}
