import type { MetadataRoute } from "next";
import { portfolio, seo, services } from "@/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.SITE_URL;

  if (!siteUrl) {
    return [];
  }

  return [
    seo.pages.homepage,
    seo.pages.about,
    seo.pages.leadership,
    seo.pages.industries,
    seo.pages.portfolio,
    ...services.map((service) => service.seo),
    ...portfolio.map((project) => project.seo),
  ].flatMap((page) => {
    if (!page.indexable || !page.canonicalPath) {
      return [];
    }

    return [{ url: new URL(page.canonicalPath, siteUrl).toString() }];
  });
}