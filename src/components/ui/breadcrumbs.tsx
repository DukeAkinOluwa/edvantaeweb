import Link from "next/link";

export type BreadcrumbItem =
  | Readonly<{ label: string; href: string; current?: false }>
  | Readonly<{ label: string; current: true; href?: never }>;

export type BreadcrumbsProps = Readonly<{
  items: readonly BreadcrumbItem[];
  className?: string;
}>;

export function Breadcrumbs({ className, items }: BreadcrumbsProps) {
  const classes = [
    "text-supporting text-white/85 drop-shadow-sm",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <nav aria-label="Breadcrumb" className={classes}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((item, index) => (
          <li
            className="inline-flex min-h-11 items-center gap-2"
            key={`${item.label}-${index}`}
          >
            {item.current ? (
              <span aria-current="page" className="font-semibold text-white drop-shadow-sm">
                {item.label}
              </span>
            ) : (
              <Link
                className="rounded-sm underline decoration-transparent underline-offset-4 hover:text-interactive-primary hover:decoration-current active:text-interactive-primary-active"
                href={item.href}
              >
                {item.label}
              </Link>
            )}
            {index < items.length - 1 ? (
              <span aria-hidden="true" className="text-white/65">
                /
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}
