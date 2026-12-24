import type { Metadata } from "next";
import { PortfolioOverviewPage } from "@/components/portfolio/portfolio-overview";
import { seo } from "@/data";

const portfolioMetadata = seo.pages.portfolio;

export const metadata: Metadata = {
  title: { absolute: portfolioMetadata.title },
  description: portfolioMetadata.description ?? undefined,
  alternates: portfolioMetadata.canonicalPath
    ? { canonical: portfolioMetadata.canonicalPath }
    : undefined,
  robots: {
    index: portfolioMetadata.indexable,
    follow: portfolioMetadata.indexable,
  },
  openGraph: {
    title: portfolioMetadata.title,
    description: portfolioMetadata.description ?? undefined,
    type: "website",
    url: portfolioMetadata.canonicalPath ?? undefined,
  },
};

export default function PortfolioRoute() {
  return <PortfolioOverviewPage />;
}
