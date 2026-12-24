import type {
  ApproachPrinciple,
  CareerOpening,
  CompanyProfile,
  ContactContent,
  CoreValue,
  Download,
  Faq,
  FormsContent,
  HomepageContent,
  Industry,
  Insight,
  Leader,
  LegalPolicy,
  NavigationContent,
  PortfolioProject,
  Service,
  SeoContent,
  SocialLink,
} from "@/types/content";
import {
  CONTACT_EMAIL_PURPOSES,
  CONTACT_FORM_FIELD_TYPES,
  type ContactEmailPurpose,
  type ContactFormFieldType,
} from "@/constants/contact";
import approachJson from "./approach.json";
import careersJson from "./careers.json";
import companyJson from "./company.json";
import contactJson from "./contact.json";
import downloadsJson from "./downloads.json";
import faqsJson from "./faqs.json";
import formsJson from "./forms.json";
import homepageJson from "./homepage.json";
import industriesJson from "./industries.json";
import insightsJson from "./insights.json";
import leadershipJson from "./leadership.json";
import legalJson from "./legal.json";
import navigationJson from "./navigation.json";
import portfolioJson from "./portfolio.json";
import servicesJson from "./services.json";
import seoJson from "./seo.json";
import socialsJson from "./socials.json";
import valuesJson from "./values.json";

export const approach: readonly ApproachPrinciple[] = approachJson;
export const careers: readonly CareerOpening[] = careersJson;
export const company: CompanyProfile = companyJson;
export const contact: ContactContent = {
  ...contactJson,
  emails: contactJson.emails.map((email) => ({
    ...email,
    purpose: parseContactEmailPurpose(email.purpose),
  })),
};
export const downloads: readonly Download[] = downloadsJson;
export const faqs: readonly Faq[] = faqsJson;
export const forms: FormsContent = {
  contact: {
    ...formsJson.contact,
    recipientPurpose: parseContactEmailPurpose(
      formsJson.contact.recipientPurpose,
    ),
    fields: formsJson.contact.fields.map((field) => ({
      ...field,
      type: parseContactFormFieldType(field.type),
    })),
  },
};
export const homepage: HomepageContent = homepageJson;
export const industries: readonly Industry[] = industriesJson;
export const insights: readonly Insight[] = insightsJson;
export const leadership: readonly Leader[] = leadershipJson;
export const legal: readonly LegalPolicy[] = legalJson;
export const navigation: NavigationContent = navigationJson;
export const portfolio: readonly PortfolioProject[] = portfolioJson;
export const services: readonly Service[] = servicesJson;
export const seo: SeoContent = seoJson;
export const socials: readonly SocialLink[] = socialsJson;
export const values: readonly CoreValue[] = valuesJson;

assertKnownSlugs("homepage service", homepage.featuredServiceSlugs, services);
assertKnownSlugs("homepage audience", homepage.audienceSlugs, company.audiences);
assertKnownSlugs("homepage product", homepage.productSlugs, company.products);
assertKnownSlugs("navigation product", navigation.productSlugs, company.products);

for (const industry of industries) {
  assertKnownSlugs(
    `industry ${industry.slug} audience`,
    industry.audienceSlugs,
    company.audiences,
  );
}

export const content = {
  approach,
  careers,
  company,
  contact,
  downloads,
  faqs,
  forms,
  homepage,
  industries,
  insights,
  leadership,
  legal,
  navigation,
  portfolio,
  services,
  seo,
  socials,
  values,
} as const;

function parseContactEmailPurpose(value: string): ContactEmailPurpose {
  if (isContactEmailPurpose(value)) {
    return value;
  }

  throw new Error(`Unknown contact email purpose: ${value}`);
}

function isContactEmailPurpose(value: string): value is ContactEmailPurpose {
  return CONTACT_EMAIL_PURPOSES.some((purpose) => purpose === value);
}

function parseContactFormFieldType(value: string): ContactFormFieldType {
  if (isContactFormFieldType(value)) {
    return value;
  }

  throw new Error(`Unknown contact form field type: ${value}`);
}

function isContactFormFieldType(value: string): value is ContactFormFieldType {
  return CONTACT_FORM_FIELD_TYPES.some((fieldType) => fieldType === value);
}

function assertKnownSlugs<T extends { slug: string }>(
  relationship: string,
  references: readonly string[],
  entries: readonly T[],
): void {
  const knownSlugs = new Set(entries.map((entry) => entry.slug));
  const unknownSlugs = references.filter((slug) => !knownSlugs.has(slug));

  if (unknownSlugs.length > 0) {
    throw new Error(
      `Unknown ${relationship} slug(s): ${unknownSlugs.join(", ")}`,
    );
  }
}
