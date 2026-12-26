import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getMediaAsset, seo } from "@/data";
import { HomepageHero } from "@/components/homepage/homepage-hero";
import {
  HomepageCapabilities,
  HomepageIntroduction,
} from "@/components/homepage/homepage-content-sections";
import {
  HomepageApproach,
  HomepageIndustries,
} from "@/components/homepage/homepage-audience-approach-sections";
import {
  HomepageFaqs,
  HomepageNewsletter,
} from "@/components/homepage/homepage-engagement-sections";
import { HomepageFeaturedPortfolio } from "@/components/homepage/homepage-featured-portfolio";
import {
  HomepageProjectContactCta,
  HomepageWhyEdvantae,
} from "@/components/homepage/homepage-trust-sections";

const homepageMetadata = seo.pages.homepage;
const homepageSocialImageReference =
  homepageMetadata.socialImage ?? seo.defaultOpenGraphImage;
const homepageSocialImage = homepageSocialImageReference
  ? getMediaAsset(homepageSocialImageReference, "homepage social image")
  : null;

export const metadata: Metadata = {
  title: { absolute: homepageMetadata.title },
  description: homepageMetadata.description ?? undefined,
  alternates: homepageMetadata.canonicalPath
    ? { canonical: homepageMetadata.canonicalPath }
    : undefined,
  robots: {
    index: homepageMetadata.indexable,
    follow: homepageMetadata.indexable,
  },
  openGraph: {
    title: homepageMetadata.title,
    description: homepageMetadata.description ?? undefined,
    type: "website",
    url: siteConfig.metadataBase
      ? homepageMetadata.canonicalPath ?? undefined
      : undefined,
    images:
      siteConfig.metadataBase && homepageSocialImage
        ? [
            {
              url: homepageSocialImage.src,
              alt: homepageSocialImage.alt ?? homepageMetadata.title,
              ...(homepageSocialImage.width !== null
                ? { width: homepageSocialImage.width }
                : {}),
              ...(homepageSocialImage.height !== null
                ? { height: homepageSocialImage.height }
                : {}),
            },
          ]
        : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: homepageMetadata.title,
    description: homepageMetadata.description ?? undefined,
    images:
      siteConfig.metadataBase && homepageSocialImage
        ? [homepageSocialImage.src]
        : undefined,
  },
};

export default function Home() {
  return (
    <div className="homepageCanvas">
      <HomepageHero />
      <HomepageIntroduction />
      <HomepageCapabilities />
      <HomepageIndustries />
      <HomepageApproach />
      <HomepageFeaturedPortfolio />
      <HomepageWhyEdvantae />
      <HomepageProjectContactCta />
      <HomepageFaqs />
      <HomepageNewsletter />
    </div>
  );
}
