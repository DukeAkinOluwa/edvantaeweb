import { company, seo } from "@/data";

export const siteConfig = {
  name: company.name,
  title: seo.defaultTitle,
  titleTemplate: seo.titleTemplate,
  description: seo.defaultDescription,
} as const;
