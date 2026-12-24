import type { Metadata } from "next";
import { CareersPage } from "@/components/careers/careers-page";
import { siteConfig } from "@/config/site";
import { getMediaAsset, seo } from "@/data";

const pageMetadata = seo.pages.careers;
const socialImageReference =
  pageMetadata.socialImage ?? seo.defaultOpenGraphImage;
const socialImage = socialImageReference
  ? getMediaAsset(socialImageReference, "careers page social image")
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
    images:
      socialImage && siteConfig.metadataBase
        ? [
            {
              url: socialImage.src,
              alt: socialImage.alt ?? pageMetadata.title,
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
};

export default function CareersRoute() {
  return <CareersPage />;
}
