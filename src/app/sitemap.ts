import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { careers, insights, portfolio, seo, services } from "@/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = siteConfig.metadataBase;

  if (!siteUrl) {
    return [];
  }

  return [
    seo.pages.homepage,
    seo.pages.about,
    seo.pages.leadership,
    seo.pages.contact,
    seo.pages.industries,
    seo.pages.portfolio,
    seo.pages.insights,
    seo.pages.careers,
    ...services.map((service) => service.seo),
    ...portfolio.map((project) => project.seo),
    ...insights.articles.map((article) => article.seo),
    ...careers.vacancies.map((opening) => opening.seo),
  ].flatMap((page) => {
    if (!page.indexable || !page.canonicalPath) {
      return [];
    }

    return [{ url: new URL(page.canonicalPath, siteUrl).toString() }];
  });
}