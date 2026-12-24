import { company, seo } from "@/data";

const configuredSiteUrl = process.env.SITE_URL ?? seo.canonicalDomain;
const metadataBase = configuredSiteUrl
  ? new URL(configuredSiteUrl)
  : undefined;

if (
  metadataBase &&
  metadataBase.protocol !== "http:" &&
  metadataBase.protocol !== "https:"
) {
  throw new Error("SITE_URL must use the HTTP or HTTPS protocol.");
}

export const siteConfig = {
  name: company.name,
  title: seo.defaultTitle,
  titleTemplate: seo.titleTemplate,
  description: seo.defaultDescription,
  metadataBase,
} as const;
