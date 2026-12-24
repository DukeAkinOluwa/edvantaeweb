import type { MetadataRoute } from "next";
import { seo } from "@/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.SITE_URL;

  if (!siteUrl) {
    return [];
  }

  return [seo.pages.homepage, seo.pages.about].flatMap((page) => {
    if (!page.indexable || !page.canonicalPath) {
      return [];
    }

    return [{ url: new URL(page.canonicalPath, siteUrl).toString() }];
  });
}