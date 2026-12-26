import type { MetadataRoute } from "next";
import { hasInsightDetailRoute } from "@/components/insights/insights-data";
import { hasPortfolioDetailRoute } from "@/components/portfolio/portfolio-data";
import { siteConfig } from "@/config/site";
import { careers, insights, portfolio, seo, services } from "@/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = siteConfig.metadataBase;

  if (!siteUrl) {
    return [];
  }

  const pages = [
    seo.pages.homepage,
    seo.pages.about,
    seo.pages.leadership,
    seo.pages.contact,
    seo.pages.industries,
    seo.pages.portfolio,
    seo.pages.insights,
    seo.pages.careers,
    ...services.map((service) => service.seo),
    ...portfolio
      .filter(hasPortfolioDetailRoute)
      .map((project) => project.seo),
    ...insights.articles
      .filter(hasInsightDetailRoute)
      .map((article) => article.seo),
    ...careers.vacancies.map((opening) => opening.seo),
  ];

  const seenUrls = new Set<string>();

  return pages.flatMap((page) => {
    if (!page.indexable || !page.canonicalPath) {
      return [];
    }

    const url = new URL(page.canonicalPath, siteUrl).toString();

    if (seenUrls.has(url)) {
      return [];
    }

    seenUrls.add(url);
    return [{ url }];
  });
}
