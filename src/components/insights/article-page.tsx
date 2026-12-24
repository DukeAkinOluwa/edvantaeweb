import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, PageContainer, Section, TextLink } from "@/components/ui";
import { insights, navigation, seo } from "@/data";
import type { InsightArticle, InsightArticleBlock } from "@/types/content";
import {
  formatInsightDate,
  getInsightReadingTime,
  resolveInsightImage,
} from "./insights-data";
import { ArticleSharing } from "./article-sharing";
import styles from "./article.module.css";

export function InsightArticlePage({
  article,
}: Readonly<{ article: InsightArticle }>) {
  const home = navigation.primary.find((item) => item.id === "home");
  const insightsNavigation = navigation.primary.find(
    (item) => item.id === "insights",
  );
  const insightsPath = seo.pages.insights.canonicalPath;
  const category = insights.categories.find(
    (entry) => entry.id === article.categoryId,
  );

  if (!home || !insightsNavigation || !insightsPath || !category) {
    throw new Error(
      `Insight "${article.slug}" requires home, insights and category configuration.`,
    );
  }

  const cover = resolveInsightImage(article);
  const readingTime = getInsightReadingTime(article);
  const relatedArticles = article.relatedArticleIds
    .map((id) => insights.articles.find((entry) => entry.id === id))
    .filter((entry): entry is InsightArticle => entry !== undefined);
  const labels = insights.page.labels;

  return (
    <>
      <Section
        aria-labelledby={`insight-title-${article.slug}`}
        className={styles.hero}
        surface="white"
      >
        <PageContainer width="wide">
          <Breadcrumbs
            className={styles.breadcrumbs}
            items={[
              { label: home.label, href: home.href },
              { label: insightsNavigation.label, href: insightsPath },
              { label: article.title, current: true },
            ]}
          />
          <div className={styles.articleHeader}>
            <p className={styles.eyebrow}>{category.title}</p>
            <h1
              className={styles.title}
              id={`insight-title-${article.slug}`}
            >
              {article.title}
            </h1>
            <p className={styles.excerpt}>{article.excerpt}</p>
            <ArticleByline
              article={article}
              readingTime={readingTime}
              labels={labels}
            />
          </div>
        </PageContainer>
      </Section>

      <Section className={styles.coverSection} spacing="compact" surface="tinted">
        <PageContainer width="wide">
          <figure
            className={`${styles.cover}${cover.isPlaceholder ? ` ${styles.placeholderCover}` : ""}`}
          >
            <Image
              alt={cover.alt}
              className={styles.coverImage}
              height={cover.height}
              sizes="(max-width: 48rem) 100vw, 82rem"
              src={cover.src}
              unoptimized={cover.src.endsWith(".svg")}
              width={cover.width}
            />
            {cover.isPlaceholder ? (
              <figcaption>{labels.placeholderDisclosure}</figcaption>
            ) : null}
          </figure>
        </PageContainer>
      </Section>

      <Section className={styles.articleSection} surface="white">
        <PageContainer width="wide">
          <div className={styles.articleLayout}>
            <aside className={styles.articleAside}>
              <p className={styles.asideLabel}>{labels.category}</p>
              <p className={styles.asideCategory}>{category.title}</p>
              <ArticleSharing
                labels={{
                  heading: labels.shareHeading,
                  linkedin: labels.shareLinkedIn,
                  x: labels.shareX,
                  copy: labels.copyLink,
                  copied: labels.linkCopied,
                  copyFailed: labels.copyFailed,
                }}
                title={article.title}
              />
            </aside>
            <div className={styles.articleBody}>
              {article.content?.length ? (
                article.content.map((block) => (
                  <ArticleBlock block={block} key={block.id} />
                ))
              ) : (
                <p className={styles.bodyUnavailable}>
                  {labels.articleBodyUnavailable}
                </p>
              )}
              <Link className={styles.backLink} href={insightsPath}>
                {labels.backToInsights}
              </Link>
            </div>
          </div>
        </PageContainer>
      </Section>

      {relatedArticles.length > 0 ? (
        <Section
          aria-labelledby="related-insights-heading"
          className={styles.relatedSection}
          surface="tinted"
        >
          <PageContainer width="wide">
            <div className={styles.relatedHeader}>
              <h2 id="related-insights-heading">{labels.relatedHeading}</h2>
              <TextLink href={insightsPath}>{labels.backToInsights}</TextLink>
            </div>
            <ol className={styles.relatedList}>
              {relatedArticles.map((relatedArticle) => {
                const relatedCategory = insights.categories.find(
                  (entry) => entry.id === relatedArticle.categoryId,
                );
                if (!relatedCategory || !relatedArticle.seo.canonicalPath) {
                  throw new Error(
                    `Related insight "${relatedArticle.slug}" has incomplete route data.`,
                  );
                }

                return (
                  <li key={relatedArticle.id}>
                    <article>
                      <p className={styles.relatedCategory}>
                        {relatedCategory.title}
                      </p>
                      <h3>
                        <Link href={relatedArticle.seo.canonicalPath}>
                          {relatedArticle.title}
                        </Link>
                      </h3>
                      <p>{relatedArticle.excerpt}</p>
                    </article>
                  </li>
                );
              })}
            </ol>
          </PageContainer>
        </Section>
      ) : null}
    </>
  );
}

function ArticleByline({
  article,
  readingTime,
  labels,
}: Readonly<{
  article: InsightArticle;
  readingTime: number | null;
  labels: (typeof insights.page)["labels"];
}>) {
  return (
    <div className={styles.byline}>
      {article.author ? <p>{article.author}</p> : null}
      {article.publicationDate ? (
        <p>
          <span>{labels.published} </span>
          <time dateTime={article.publicationDate}>
            {formatInsightDate(article.publicationDate)}
          </time>
        </p>
      ) : null}
      {article.updatedDate ? (
        <p>
          <span>{labels.updated} </span>
          <time dateTime={article.updatedDate}>
            {formatInsightDate(article.updatedDate)}
          </time>
        </p>
      ) : null}
      {readingTime ? (
        <p>
          {readingTime} {labels.readingTimeSuffix}
        </p>
      ) : null}
    </div>
  );
}

function ArticleBlock({
  block,
}: Readonly<{ block: InsightArticleBlock }>) {
  switch (block.type) {
    case "paragraph":
      return <p>{block.text}</p>;
    case "heading":
      return block.level === 2 ? (
        <h2>{block.text}</h2>
      ) : (
        <h3>{block.text}</h3>
      );
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List>
          {block.items.map((item, index) => (
            <li key={`${block.id}-${index}`}>{item}</li>
          ))}
        </List>
      );
    }
    case "quote":
      return (
        <figure className={styles.quote}>
          <blockquote>{block.text}</blockquote>
          {block.attribution ? <figcaption>{block.attribution}</figcaption> : null}
        </figure>
      );
  }
}
