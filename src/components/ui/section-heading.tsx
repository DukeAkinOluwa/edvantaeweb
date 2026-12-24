import type { ReactNode } from "react";

export type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
export type SectionHeadingSize = "page" | "section" | "subheading";

export type SectionHeadingProps = Readonly<{
  title: ReactNode;
  level?: HeadingLevel;
  size?: SectionHeadingSize;
  eyebrow?: string;
  description?: ReactNode;
  alignment?: "left" | "center";
  id?: string;
  className?: string;
}>;

const sizeClasses: Record<SectionHeadingSize, string> = {
  page: "text-page-heading",
  section: "text-section-heading",
  subheading: "text-subheading",
};

export function SectionHeading({
  alignment = "left",
  className,
  description,
  eyebrow,
  id,
  level = "h2",
  size = "section",
  title,
}: SectionHeadingProps) {
  const HeadingTag = level;
  const alignmentClass = alignment === "center" ? "mx-auto text-center" : "";
  const classes = [
    "max-w-reading",
    alignmentClass,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      {eyebrow ? (
        <p className="mb-3 text-label font-semibold uppercase tracking-[var(--tracking-label)] text-brand-primary">
          {eyebrow}
        </p>
      ) : null}
      <HeadingTag
        className={`${sizeClasses[size]} font-heading font-semibold text-text-primary`}
        id={id}
      >
        {title}
      </HeadingTag>
      {description ? (
        <p className="mt-4 max-w-reading text-body-large text-text-secondary">
          {description}
        </p>
      ) : null}
    </div>
  );
}
