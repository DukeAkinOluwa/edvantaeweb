import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getMediaAsset, insights, seo } from "@/data";
import { InsightsOverviewPage } from "@/components/insights/insights-overview";

const pageMetadata = seo.pages.insights;
const socialImageReference =
  pageMetadata.socialImage ?? seo.defaultOpenGraphImage;
const socialImage = socialImageReference
  ? getMediaAsset(socialImageReference, "insights page social image")
  : null;

export const metadata: Metadata = {
  title: { absolute: pageMetadata.title },
  description: pageMetadata.description ?? undefined,
  alternates: siteConfig.metadataBase && pageMetadata.canonicalPath
    ? { canonical: pageMetadata.canonicalPath }
    : undefined,
  robots: {
    index: pageMetadata.indexable,
    follow: pageMetadata.indexable,
  },
  openGraph: {
    title: pageMetadata.title,
    description: pageMetadata.description ?? undefined,
    type: "website",
    url: siteConfig.metadataBase
      ? pageMetadata.canonicalPath ?? undefined
      : undefined,
    images: socialImage && siteConfig.metadataBase
      ? [
          {
            url: socialImage.src,
            alt: socialImage.alt ?? insights.page.heading,
            ...(socialImage.width !== null
              ? { width: socialImage.width }
              : {}),
            ...(socialImage.height !== null
              ? { height: socialImage.height }
              : {}),
          },
        ]
      : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: pageMetadata.title,
    description: pageMetadata.description ?? undefined,
    images:
      socialImage && siteConfig.metadataBase
        ? [socialImage.src]
        : undefined,
  },
};

export default function InsightsRoute() {
  return <InsightsOverviewPage />;
}
