export type LoadingStateProps = Readonly<{
  label?: string;
  size?: "small" | "medium";
  className?: string;
}>;

const indicatorSizes = {
  small: "size-4",
  medium: "size-5",
} as const;

export function LoadingState({
  className,
  label = "Loading",
  size = "medium",
}: LoadingStateProps) {
  const classes = [
    "flex min-h-11 items-center gap-3 text-supporting text-text-secondary",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div aria-busy="true" className={classes} role="status">
      <span
        aria-hidden="true"
        className={`${indicatorSizes[size]} motion-safe:animate-spin rounded-full border-2 border-brand-pale border-t-brand-primary`}
      />
      <span>{label}</span>
    </div>
  );
}
