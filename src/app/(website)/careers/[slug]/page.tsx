import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CareerVacancyPage } from "@/components/careers/career-vacancy-page";
import {
  EMPTY_CAREERS_SLUG,
  getCareerVacancyPath,
} from "@/components/careers/careers-data";
import { siteConfig } from "@/config/site";
import { careers, getMediaAsset, seo } from "@/data";
import type { CareerOpening } from "@/types/content";

type CareerRouteProps = Readonly<{
  params: Promise<{ slug: string }>;
}>;

export function generateStaticParams() {
  const openingParams = careers.vacancies.map((opening) => {
    getCareerVacancyPath(opening);
    return { slug: opening.slug };
  });

  return openingParams.length > 0
    ? openingParams
    : [{ slug: EMPTY_CAREERS_SLUG }];
}

export async function generateMetadata({
  params,
}: CareerRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const opening = findCareerOpening(slug);

  if (!opening) {
    notFound();
  }

  const socialImageReference =
    opening.seo.socialImage ?? seo.defaultOpenGraphImage;
  const socialImage = socialImageReference
    ? getMediaAsset(socialImageReference, `career vacancy ${slug} social image`)
    : null;

  return {
    title: { absolute: opening.seo.title },
    description: opening.seo.description ?? undefined,
    alternates: siteConfig.metadataBase && opening.seo.canonicalPath
      ? { canonical: opening.seo.canonicalPath }
      : undefined,
    robots: {
      index: opening.seo.indexable,
      follow: opening.seo.indexable,
    },
    openGraph: {
      title: opening.seo.title,
      description: opening.seo.description ?? undefined,
      type: "website",
      url: siteConfig.metadataBase
        ? opening.seo.canonicalPath ?? undefined
        : undefined,
      images: socialImage && siteConfig.metadataBase
        ? [
            {
              url: socialImage.src,
              alt: socialImage.alt ?? opening.title,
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
      title: opening.seo.title,
      description: opening.seo.description ?? undefined,
      images:
        socialImage && siteConfig.metadataBase
          ? [socialImage.src]
          : undefined,
    },
  };
}

export default async function CareerVacancyRoute({
  params,
}: CareerRouteProps) {
  const { slug } = await params;
  const opening = findCareerOpening(slug);

  if (!opening) {
    notFound();
  }

  getCareerVacancyPath(opening);
  return <CareerVacancyPage opening={opening} />;
}

function findCareerOpening(slug: string): CareerOpening | undefined {
  return careers.vacancies.find((opening) => opening.slug === slug);
}
