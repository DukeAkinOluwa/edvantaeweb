import type { Metadata } from "next";
import { ContactPage } from "@/components/contact/contact-page";
import { seo } from "@/data";

const contactMetadata = seo.pages.contact;

export const metadata: Metadata = {
  title: { absolute: contactMetadata.title },
  description: contactMetadata.description ?? undefined,
  alternates: contactMetadata.canonicalPath
    ? { canonical: contactMetadata.canonicalPath }
    : undefined,
  robots: {
    index: contactMetadata.indexable,
    follow: contactMetadata.indexable,
  },
  openGraph: {
    title: contactMetadata.title,
    description: contactMetadata.description ?? undefined,
    type: "website",
    url: contactMetadata.canonicalPath ?? undefined,
  },
};

export default function ContactRoute() {
  return <ContactPage />;
}
