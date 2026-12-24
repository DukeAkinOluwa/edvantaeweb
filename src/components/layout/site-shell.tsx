import type { ReactNode } from "react";
import { SiteNavigation } from "@/components/navigation";

type SiteShellProps = Readonly<{
  children: ReactNode;
}>;

export function SiteShell({ children }: SiteShellProps) {
  return (
    <>
      <SiteNavigation />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
    </>
  );
}
