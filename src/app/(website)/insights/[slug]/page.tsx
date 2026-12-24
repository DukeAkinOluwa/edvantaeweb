import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InsightArticlePage } from "@/components/insights/article-page";
import {
  EMPTY_INSIGHTS_SLUG,
  hasInsightDetailRoute,
  resolveInsightSocialImage,
} from "@/components/insights/insights-data";
import { siteConfig } from "@/config/site";
import { insights } from "@/data";
import type { InsightArticle } from "@/types/content";

type InsightRouteProps = Readonly<{
  params: Promise<{ slug: string }>;
}>;

export function generateStaticParams() {
  const articleParams = insights.articles
    .filter(hasInsightDetailRoute)
    .map((article) => ({ slug: article.slug }));

  return articleParams.length > 0
    ? articleParams
    : [{ slug: EMPTY_INSIGHTS_SLUG }];
}

export async function generateMetadata({
  params,
}: InsightRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const article = findInsightArticle(slug);

  if (!article || !hasInsightDetailRoute(article)) {
    notFound();
  }

  const image = resolveInsightSocialImage(article);

  return {
    title: { absolute: article.seo.title },
    description: article.seo.description ?? undefined,
    alternates:
      siteConfig.metadataBase && article.seo.canonicalPath
        ? { canonical: article.seo.canonicalPath }
        : undefined,
    robots: {
      index: article.seo.indexable,
      follow: article.seo.indexable,
    },
    openGraph: {
      title: article.seo.title,
      description: article.seo.description ?? undefined,
      type: "article",
      url: siteConfig.metadataBase
        ? article.seo.canonicalPath ?? undefined
        : undefined,
      images: siteConfig.metadataBase
        ? [
            {
              url: image.src,
              alt: image.alt,
              width: image.width,
              height: image.height,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: article.seo.title,
      description: article.seo.description ?? undefined,
      images: siteConfig.metadataBase ? [image.src] : undefined,
    },
  };
}

export default async function InsightArticleRoute({
  params,
}: InsightRouteProps) {
  const { slug } = await params;
  const article = findInsightArticle(slug);

  if (!article || !hasInsightDetailRoute(article)) {
    notFound();
  }

  return <InsightArticlePage article={article} />;
}

function findInsightArticle(slug: string): InsightArticle | undefined {
  return insights.articles.find((article) => article.slug === slug);
}
