import { Breadcrumbs, PageContainer, Section } from "@/components/ui";
import { insights, navigation, seo } from "@/data";
import {
  formatInsightDate,
  getInsightReadingTime,
  getInsightSearchText,
  resolveInsightImage,
} from "./insights-data";
import { InsightsBrowser, type InsightListingEntry } from "./insights-browser";
import styles from "./insights.module.css";

export function InsightsOverviewPage() {
  const home = navigation.primary.find((item) => item.id === "home");
  const insightsNavigation = navigation.primary.find(
    (item) => item.id === "insights",
  );
  const insightsPath = seo.pages.insights.canonicalPath;

  if (!home || !insightsNavigation || !insightsPath) {
    throw new Error(
      "The insights page requires configured home and insights navigation routes.",
    );
  }

  const categoryById = new Map(
    insights.categories.map((category) => [category.id, category]),
  );
  const entries: InsightListingEntry[] = [...insights.articles]
    .sort((left, right) => left.displayOrder - right.displayOrder)
    .map((article) => {
      const category = categoryById.get(article.categoryId);
      if (!category) {
        throw new Error(
          `Insight "${article.slug}" references an unknown category.`,
        );
      }

      const cover = resolveInsightImage(article);
      return {
        id: article.id,
        title: article.title,
        slug: article.slug,
        href: article.seo.canonicalPath ?? `/insights/${article.slug}`,
        excerpt: article.excerpt,
        category: category.title,
        categorySlug: category.slug,
        author: article.author,
        publicationDate: article.publicationDate,
        publicationDateLabel: article.publicationDate
          ? formatInsightDate(article.publicationDate)
          : null,
        readingTimeMinutes: getInsightReadingTime(article),
        featured: article.featured,
        tags: article.tags,
        searchText: getInsightSearchText(article),
        cover,
      };
    });

  return (
    <>
      <Section
        aria-labelledby="insights-page-title"
        className={styles.hero}
        surface="white"
      >
        <PageContainer width="wide">
          <Breadcrumbs
            className={styles.breadcrumbs}
            items={[
              { label: home.label, href: home.href },
              { label: insightsNavigation.label, current: true },
            ]}
          />
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{insights.page.eyebrow}</p>
            <h1 className={styles.heroTitle} id="insights-page-title">
              {insights.page.heading}
            </h1>
            <p className={styles.heroIntroduction}>
              {insights.page.introduction}
            </p>
          </div>
        </PageContainer>
      </Section>

      <Section
        aria-labelledby="insights-articles-heading"
        className={styles.publicationsSection}
        surface="tinted"
      >
        <PageContainer width="wide">
          <h2 className={styles.sectionTitle} id="insights-articles-heading">
            {insights.page.labels.articlesHeading}
          </h2>
          <InsightsBrowser
            categories={insights.categories}
            entries={entries}
            labels={insights.page.labels}
          />
        </PageContainer>
      </Section>
    </>
  );
}
