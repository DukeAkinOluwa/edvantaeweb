import {
  portfolio,
  portfolioPage,
} from "@/data";
import type { PortfolioProject } from "@/types/content";
import {
  Breadcrumbs,
  PageContainer,
  Section,
} from "@/components/ui";
import {
  hasPortfolioDetailRoute,
  resolvePortfolioProjectMedia,
} from "./portfolio-data";
import {
  PortfolioFilters,
  type PortfolioListingEntry,
} from "./portfolio-filters";
import styles from "./portfolio.module.css";

export function PortfolioOverviewPage() {
  const entries = [...portfolio]
    .sort((first, second) => Number(second.featured) - Number(first.featured))
    .map(toListingEntry);
  const categories = Array.from(new Set(portfolio.map(({ category }) => category)));

  return (
    <>
      <Section
        aria-labelledby="portfolio-page-title"
        className={styles.hero}
        spacing="standard"
        surface="white"
      >
        <PageContainer width="wide">
          <Breadcrumbs
            className={styles.breadcrumbs}
            items={[
              { label: portfolioPage.labels.breadcrumbHome, href: "/" },
              {
                label: portfolioPage.labels.breadcrumbCurrent,
                current: true,
              },
            ]}
          />
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{portfolioPage.eyebrow}</p>
            <h1 className={styles.heroTitle} id="portfolio-page-title">
              {portfolioPage.heading}
            </h1>
            <p className={styles.heroIntroduction}>
              {portfolioPage.introduction}
            </p>
          </div>
        </PageContainer>
      </Section>

      <Section
        aria-labelledby="portfolio-entries-title"
        className={styles.entriesSection}
        surface="tinted"
      >
        <PageContainer width="wide">
          <h2 className={styles.entriesHeading} id="portfolio-entries-title">
            {portfolioPage.labels.entriesHeading}
          </h2>
          <PortfolioFilters
            categories={categories}
            entries={entries}
            labels={portfolioPage.labels}
          />
        </PageContainer>
      </Section>
    </>
  );
}

function toListingEntry(project: PortfolioProject): PortfolioListingEntry {
  const media = resolvePortfolioProjectMedia(project);
  const primaryImage =
    media.covers.find((image) => !image.isPlaceholder) ??
    media.screenshots.find((image) => !image.isPlaceholder) ??
    media.covers[0] ??
    media.screenshots[0] ??
    null;

  return {
    id: project.id,
    title: project.title,
    slug: project.slug,
    shortDescription: project.shortDescription,
    category: project.category,
    capabilities: project.capabilities,
    featured: project.featured,
    detailPath: hasPortfolioDetailRoute(project)
      ? project.seo.canonicalPath
      : null,
    externalUrl: project.externalUrl,
    primaryImage,
  };
}
