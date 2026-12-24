import type { Metadata } from "next";
import { AboutPage } from "@/components/about/about-page";
import { seo } from "@/data";

const aboutMetadata = seo.pages.about;

export const metadata: Metadata = {
  title: { absolute: aboutMetadata.title },
  description: aboutMetadata.description ?? undefined,
  alternates: aboutMetadata.canonicalPath
    ? { canonical: aboutMetadata.canonicalPath }
    : undefined,
  robots: {
    index: aboutMetadata.indexable,
    follow: aboutMetadata.indexable,
  },
  openGraph: {
    title: aboutMetadata.title,
    description: aboutMetadata.description ?? undefined,
    type: "website",
    url: aboutMetadata.canonicalPath ?? undefined,
  },
};

export default function AboutRoute() {
  return <AboutPage />;
}
