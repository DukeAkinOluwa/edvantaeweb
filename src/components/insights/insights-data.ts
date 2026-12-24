import { getMediaAsset, insights } from "@/data";
import type {
  InsightArticle,
  InsightArticleBlock,
  MediaAssetReference,
} from "@/types/content";

export const EMPTY_INSIGHTS_SLUG = "__empty-insights__";

export type InsightImage = Readonly<{
  src: string;
  width: number;
  height: number;
  alt: string;
  isPlaceholder: boolean;
}>;

export function hasInsightDetailRoute(article: InsightArticle): boolean {
  const expectedPath = `/insights/${article.slug}`;
  if (article.seo.canonicalPath !== expectedPath) {
    throw new Error(
      `Insight "${article.slug}" must use "${expectedPath}" as its canonical route.`,
    );
  }

  return true;
}

export function resolveInsightImage(
  article: InsightArticle,
  reference: MediaAssetReference | null = article.coverImage,
): InsightImage {
  const imageReference = reference ?? insights.defaultCoverImage;
  const asset = getMediaAsset(imageReference, `insight ${article.slug} image`);

  if (
    asset.kind !== "image" ||
    asset.width === null ||
    asset.height === null
  ) {
    throw new Error(
      `Insight image "${asset.id}" for "${article.slug}" must be a sized image.`,
    );
  }

  const isPlaceholder = imageReference.isPlaceholder || asset.isPlaceholder;

  return {
    src: asset.src,
    width: asset.width,
    height: asset.height,
    alt: isPlaceholder
      ? asset.alt ?? article.title
      : article.coverImageAlt?.trim() || asset.alt || article.title,
    isPlaceholder,
  };
}

export function resolveInsightSocialImage(
  article: InsightArticle,
): InsightImage {
  return resolveInsightImage(
    article,
    article.seo.socialImage ?? article.coverImage ?? insights.defaultCoverImage,
  );
}

export function getInsightSearchText(article: InsightArticle): string {
  return [
    article.title,
    article.excerpt,
    article.author ?? "",
    article.tags.join(" "),
  ].join(" ");
}

export function getInsightReadingTime(
  article: InsightArticle,
): number | null {
  if (article.estimatedReadingTimeMinutes !== null) {
    return article.estimatedReadingTimeMinutes;
  }

  if (!article.content?.length) {
    return null;
  }

  const wordCount = article.content
    .flatMap(getBlockText)
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return wordCount > 0 ? Math.max(1, Math.ceil(wordCount / 200)) : null;
}

export function formatInsightDate(date: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00.000Z`));
}

export function getInsightBlockText(block: InsightArticleBlock): string[] {
  return getBlockText(block);
}

function getBlockText(block: InsightArticleBlock): string[] {
  switch (block.type) {
    case "paragraph":
    case "heading":
    case "quote":
      return [block.text, ...(block.type === "quote" && block.attribution ? [block.attribution] : [])];
    case "list":
      return block.items;
  }
}
