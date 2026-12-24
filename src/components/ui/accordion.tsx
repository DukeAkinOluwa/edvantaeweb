import type { ReactNode } from "react";

export type AccordionItemData = Readonly<{
  id: string;
  title: string;
  content: ReactNode;
  defaultOpen?: boolean;
}>;

export type AccordionProps = Readonly<{
  items: readonly AccordionItemData[];
  className?: string;
}>;

export function Accordion({ className, items }: AccordionProps) {
  const classes = [
    "w-full divide-y divide-border-default border-y border-border-default",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      {items.map((item) => (
        <details
          className="group py-2"
          id={item.id}
          key={item.id}
          open={item.defaultOpen}
        >
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-3 text-left font-heading text-subheading font-semibold text-text-primary transition-colors duration-[var(--motion-duration-fast)] hover:text-interactive-primary active:text-interactive-primary-active marker:text-brand-primary focus-visible:rounded-sm [&::-webkit-details-marker]:hidden motion-reduce:transition-none">
            <span>{item.title}</span>
            <svg
              aria-hidden="true"
              className="size-5 shrink-0 text-brand-primary transition-transform duration-[var(--motion-duration-fast)] group-open:rotate-180 motion-reduce:transition-none"
              fill="none"
              focusable="false"
              viewBox="0 0 24 24"
            >
              <path
                d="m6 9 6 6 6-6"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.75"
              />
            </svg>
          </summary>
          <div className="max-w-reading pb-5 pr-8 text-body text-text-secondary">
            {item.content}
          </div>
        </details>
      ))}
    </div>
  );
}
