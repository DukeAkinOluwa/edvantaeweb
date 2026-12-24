import type { Metadata } from "next";
import { IndustriesPage } from "@/components/industries/industries-page";
import { seo } from "@/data";

const industriesMetadata = seo.pages.industries;

export const metadata: Metadata = {
  title: { absolute: industriesMetadata.title },
  description: industriesMetadata.description ?? undefined,
  alternates: industriesMetadata.canonicalPath
    ? { canonical: industriesMetadata.canonicalPath }
    : undefined,
  robots: {
    index: industriesMetadata.indexable,
    follow: industriesMetadata.indexable,
  },
  openGraph: {
    title: industriesMetadata.title,
    description: industriesMetadata.description ?? undefined,
    type: "website",
    url: industriesMetadata.canonicalPath ?? undefined,
  },
};

export default function IndustriesRoute() {
  return <IndustriesPage />;
}
