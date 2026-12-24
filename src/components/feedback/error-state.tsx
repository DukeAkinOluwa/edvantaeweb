import type { ReactNode } from "react";
import type { HeadingLevel } from "@/components/ui/section-heading";

export type ErrorStateProps = Readonly<{
  title: string;
  description: ReactNode;
  action?: ReactNode;
  headingLevel?: HeadingLevel;
  className?: string;
}>;

export function ErrorState({
  action,
  className,
  description,
  headingLevel = "h2",
  title,
}: ErrorStateProps) {
  const HeadingTag = headingLevel;
  const classes = [
    "grid gap-3 border-l-4 border-border-error bg-surface-error px-5 py-4 text-status-error",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={classes} role="alert">
      <HeadingTag className="font-heading text-subheading font-semibold">
        {title}
      </HeadingTag>
      <div className="text-body">{description}</div>
      {action ? <div className="mt-1">{action}</div> : null}
    </section>
  );
}
