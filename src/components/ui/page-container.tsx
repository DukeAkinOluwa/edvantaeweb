import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type PageContainerWidth = "reading" | "content" | "wide";

export type PageContainerProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "children"
> &
  Readonly<{
    children: ReactNode;
    width?: PageContainerWidth;
  }>;

const widthClasses: Record<PageContainerWidth, string> = {
  reading: "max-w-reading",
  content: "max-w-content",
  wide: "max-w-wide",
};

export function PageContainer({
  children,
  className,
  width = "content",
  ...props
}: PageContainerProps) {
  const classes = [
    "mx-auto w-full px-page-gutter",
    widthClasses[width],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div {...props} className={classes}>
      {children}
    </div>
  );
}
