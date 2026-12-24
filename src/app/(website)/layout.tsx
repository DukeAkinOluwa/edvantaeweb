import type { ReactNode } from "react";
import { SiteShell } from "@/components/layout/site-shell";

type WebsiteLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function WebsiteLayout({ children }: WebsiteLayoutProps) {
  return <SiteShell>{children}</SiteShell>;
}
