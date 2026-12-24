import type { ReactNode } from "react";

type SiteShellProps = Readonly<{
  children: ReactNode;
}>;

export function SiteShell({ children }: SiteShellProps) {
  return <main id="main-content">{children}</main>;
}
