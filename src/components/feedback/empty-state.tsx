import type { ReactNode } from "react";
import type { HeadingLevel } from "@/components/ui/section-heading";

export type EmptyStateProps = Readonly<{
  title: string;
  description: ReactNode;
  action?: ReactNode;
  headingLevel?: HeadingLevel;
  className?: string;
}>;

export function EmptyState({
  action,
  className,
  description,
  headingLevel = "h2",
  title,
}: EmptyStateProps) {
  const HeadingTag = headingLevel;
  const classes = [
    "mx-auto grid max-w-reading justify-items-center gap-4 py-section-compact text-center",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={classes}>
      <HeadingTag className="font-heading text-section-heading font-semibold text-text-primary">
        {title}
      </HeadingTag>
      <div className="text-body text-text-secondary">{description}</div>
      {action ? <div className="mt-2">{action}</div> : null}
    </section>
  );
}
