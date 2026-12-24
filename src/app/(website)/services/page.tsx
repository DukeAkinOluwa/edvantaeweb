import type { Metadata } from "next";
import { ServicesOverviewPage } from "@/components/services/services-overview";
import { seo } from "@/data";

const servicesMetadata = seo.pages.services;

export const metadata: Metadata = {
  title: { absolute: servicesMetadata.title },
  description: servicesMetadata.description ?? undefined,
  alternates: servicesMetadata.canonicalPath
    ? { canonical: servicesMetadata.canonicalPath }
    : undefined,
  robots: {
    index: servicesMetadata.indexable,
    follow: servicesMetadata.indexable,
  },
  openGraph: {
    title: servicesMetadata.title,
    description: servicesMetadata.description ?? undefined,
    type: "website",
    url: servicesMetadata.canonicalPath ?? undefined,
  },
};

export default function ServicesRoute() {
  return <ServicesOverviewPage />;
}
