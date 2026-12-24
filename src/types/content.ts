import type {
  ContactEmailPurpose,
  ContactFormFieldType,
} from "@/constants/contact";

export interface ContentEntry {
  slug: string;
  title: string;
  summary: string;
}

export interface CompanyAudience {
  slug: string;
  name: string;
}

export interface CompanyProduct {
  slug: string;
  name: string;
  url: string;
}

export interface CompanyProfile {
  name: string;
  tagline: string;
  registrationNumber: string;
  description: string;
  mission: string;
  vision: string;
  products: CompanyProduct[];
  audiences: CompanyAudience[];
}

export interface NavigationItem {
  label: string;
  href: string;
}

export interface NavigationContent {
  primary: NavigationItem[];
  productSlugs: string[];
}

export interface HomepageContent {
  hero: {
    eyebrow: string;
    title: string;
    summary: string;
    primaryAction: NavigationItem;
    secondaryAction: NavigationItem;
  };
  sections: {
    services: {
      title: string;
      summary: string;
    };
    audiences: {
      title: string;
      summary: string;
    };
    products: {
      title: string;
      summary: string;
    };
  };
  featuredServiceSlugs: string[];
  audienceSlugs: string[];
  productSlugs: string[];
}

export interface ServiceOffering {
  slug: string;
  title: string;
  summary: string;
}

export interface Service extends ContentEntry {
  description: string;
  offerings: ServiceOffering[];
}

export interface Industry extends ContentEntry {
  audienceSlugs: string[];
}

export interface Leader {
  slug: string;
  name: string;
  title: string;
  biography?: string;
  portrait?: string;
}

export interface CoreValue {
  slug: string;
  name: string;
  description: string;
}

export interface ApproachPrinciple {
  slug: string;
  title: string;
  summary: string;
}

export type PortfolioProject = ContentEntry;

export interface Faq {
  question: string;
  answer: string;
}

export interface ContactEmail {
  purpose: ContactEmailPurpose;
  label: string;
  address: string;
}

export interface ContactContent {
  address: string;
  telephone: string;
  emails: ContactEmail[];
}

export interface SocialLink {
  platform: string;
  url: string;
}

export interface Insight extends ContentEntry {
  publishedAt: string;
}

export interface CareerOpening {
  slug: string;
  title: string;
  location: string;
  description: string;
}

export interface LegalPolicy {
  slug: string;
  title: string;
  summary: string;
  href: string;
}

export interface SeoContent {
  defaultTitle: string;
  titleTemplate: string;
  description: string;
}

export interface ContactFormField {
  name: string;
  label: string;
  type: ContactFormFieldType;
  required: boolean;
}

export interface FormsContent {
  contact: {
    title: string;
    submitLabel: string;
    recipientPurpose: ContactEmailPurpose;
    deliveryConfigured: boolean;
    fields: ContactFormField[];
  };
}

export interface Download {
  slug: string;
  title: string;
  description: string;
  url: string;
}
