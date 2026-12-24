import type {
  ContactEmailPurpose,
  FormFieldType,
  FormOptionSource,
} from "@/constants/contact";

export interface CallToAction {
  label: string;
  href: string;
}

export interface MediaAssetReference {
  assetId: string;
  isPlaceholder: boolean;
}

export interface MediaAsset {
  id: string;
  src: string;
  kind: "image" | "video" | "document";
  mimeType: string;
  width: number | null;
  height: number | null;
  alt: string | null;
  isPlaceholder: boolean;
  animation: "css" | null;
  source: string | null;
  license: string | null;
}

export interface MediaContent {
  assets: MediaAsset[];
  brand: {
    logo: MediaAssetReference;
    wordmark: MediaAssetReference;
    icon: MediaAssetReference;
    favicon: MediaAssetReference[];
    appleTouchIcon: MediaAssetReference;
    applicationIcons: MediaAssetReference[];
  };
}

export interface StructuredDataReference {
  type: string;
  sourceReferences: string[];
}

export interface SeoPageMetadata {
  title: string;
  description: string | null;
  canonicalPath: string | null;
  socialImage: MediaAssetReference | null;
  indexable: boolean;
  structuredData: StructuredDataReference | null;
}

export interface CompanyAudience {
  id: string;
  slug: string;
  name: string;
}

export interface CompanyProduct {
  id: string;
  slug: string;
  name: string;
  url: string;
}

export interface CompanyDifferentiator {
  id: string;
  title: string;
  summary: string;
}

export interface CompanyCommitment {
  id: string;
  title: string;
  summary: string;
}

export interface CompanyAbout {
  overview: string;
  backgroundStory: string | null;
  audienceSlugs: string[];
  approachSlugs: string[];
  commitments: CompanyCommitment[];
  contactAction: CallToAction;
}

export interface CompanyProfile {
  name: string;
  tagline: string;
  registrationNumber: string;
  positioning: string;
  mission: string;
  vision: string;
  about: CompanyAbout;
  products: CompanyProduct[];
  audiences: CompanyAudience[];
  differentiators: CompanyDifferentiator[];
}

export interface AboutPageContent {
  hero: {
    eyebrow: string;
    heading: string;
    detail: string;
  };
  capabilities: {
    eyebrow: string;
    heading: string;
    description: string;
  };
  purpose: {
    eyebrow: string;
    heading: string;
    missionLabel: string;
    visionLabel: string;
  };
  values: {
    eyebrow: string;
    heading: string;
    description: string;
  };
  audiences: {
    eyebrow: string;
    heading: string;
    description: string;
  };
  approach: {
    eyebrow: string;
    heading: string;
    description: string;
  };
  commitments: {
    eyebrow: string;
    heading: string;
    description: string;
  };
  corporateIdentity: {
    eyebrow: string;
    registrationLabel: string;
    officeLabel: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    description: string;
  };
}

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  menu: NavigationMegaMenu | null;
}

export interface NavigationMenuLink {
  id: string;
  label: string;
  href: string;
  description: string | null;
  visualReference: MediaAssetReference | null;
}

export interface NavigationMenuGroup {
  id: string;
  heading: string;
  description: string | null;
  links: NavigationMenuLink[];
}

export interface NavigationMegaMenu {
  heading: string;
  description: string;
  overview: NavigationMenuLink | null;
  groups: NavigationMenuGroup[];
  featured: NavigationMenuLink | null;
}

export interface NavigationContent {
  primary: NavigationItem[];
  cta: CallToAction & { id: string; mobileLabel: string };
  productSlugs: string[];
  footer: {
    itemIds: string[];
    productSlugs: string[];
    contactEmailPurposes: ContactEmailPurpose[];
  };
}

export interface HeroHeadlineState {
  id: string;
  text: string;
}

export interface HomepageHero {
  order: number;
  videoAsset: MediaAssetReference | null;
  posterImage: MediaAssetReference | null;
  mobileVideoAsset: MediaAssetReference | null;
  mobilePosterImage: MediaAssetReference | null;
  loopDurationSeconds: number;
  headlineStates: HeroHeadlineState[];
  supportingCopy: string;
  primaryAction: CallToAction;
  secondaryAction: CallToAction;
  scrollIndicator: {
    enabled: boolean;
    label: string | null;
  };
  fallback: {
    strategy: "css-animated-svg-placeholder" | "static-image";
    image: MediaAssetReference | null;
    reducedMotionImage: MediaAssetReference | null;
  };
  timing: {
    transitionDurationMilliseconds: number;
    headlineDistributionSeconds: number[];
  };
}

export interface HomepageContent {
  hero: HomepageHero;
  sections: {
    companyIntroduction: {
      order: number;
      heading: string;
      summary: string;
    };
    capabilities: {
      order: number;
      heading: string;
      summary: string;
      serviceSlugs: string[];
    };
    industriesAndAudiences: {
      order: number;
      heading: string;
      summary: string;
      industrySlugs: string[];
      audienceSlugs: string[];
    };
    approach: {
      order: number;
      heading: string;
      summary: string;
      stageSlugs: string[];
    };
    featuredPortfolio: {
      order: number;
      heading: string;
      summary: string;
      projectIds: string[];
    };
    whyEdvantae: {
      order: number;
      heading: string;
      partnershipStatement: string;
      differentiatorIds: string[];
    };
    corporateTrust: {
      order: number;
      heading: string;
      dataReferences: string[];
    };
    projectContactCta: {
      order: number;
      heading: string;
      primaryAction: CallToAction;
      secondaryAction: CallToAction;
    };
    faqs: {
      order: number;
      heading: string;
      categoryIds: string[];
    };
    newsletter: {
      order: number;
      heading: string;
      summary: string;
      formId: string;
    };
    footer: {
      order: number;
      navigationReference: string;
      contactReference: string;
      socialsReference: string;
    };
  };
}

export interface ServiceOffering {
  id: string;
  slug: string;
  title: string;
  summary: string;
}

export type ServicePresentationVariant = "product" | "systems" | "advisory";

export interface ServicesOverviewContent {
  eyebrow: string;
  heading: string;
  introduction: string;
  relationship: string;
}

export interface ServicePageLabels {
  detailEyebrow: string;
  allServices: string;
  exploreService: string;
  needsHeading: string;
  needsLabel: string;
  challengesLabel: string;
  offeringsHeading: string;
  applicationsHeading: string;
  audiencesHeading: string;
  approachHeading: string;
  relatedHeading: string;
  faqsHeading: string;
  contactHeading: string;
  contactDescription: string;
  overviewContactHeading: string;
  overviewContactDescription: string;
}

export interface Service {
  id: string;
  slug: string;
  presentationVariant: ServicePresentationVariant;
  title: string;
  summary: string;
  description: string;
  imageReference: MediaAssetReference | null;
  customerNeeds: string[];
  typicalChallenges: string[];
  offerings: ServiceOffering[];
  practicalApplications: string[];
  approachSlugs: string[];
  relatedServiceSlugs: string[];
  faqIds: string[];
  enquiryAction: CallToAction;
  seo: SeoPageMetadata;
}

export interface ServicesCatalogContent {
  overview: ServicesOverviewContent;
  pageLabels: ServicePageLabels;
  services: Service[];
}

export interface Industry {
  id: string;
  slug: string;
  title: string;
  introduction: string;
  audienceSlugs: string[];
  relevantNeeds: string[];
  typicalChallenges: string[];
  technologyOpportunities: string[];
  relevantServiceSlugs: string[];
  relatedContentIds: string[];
  contentReferences: string[];
  imageryReferences: MediaAssetReference[];
  seo: SeoPageMetadata;
}

export interface IndustriesPageContent {
  eyebrow: string;
  heading: string;
  introduction: string;
  scopeNote: string;
  labels: {
    breadcrumbHome: string;
    breadcrumbCurrent: string;
    pageNavigation: string;
    audiences: string;
    needs: string;
    challenges: string;
    opportunities: string;
    services: string;
    contactAction: string;
    contactHeading: string;
    contactDescription: string;
    emailLabel: string;
  };
}

export interface IndustriesCatalogContent {
  page: IndustriesPageContent;
  industries: Industry[];
}

export interface Leader {
  id: string;
  slug: string;
  name: string;
  position: string;
  portraitReference: MediaAssetReference | null;
  shortBiography: string | null;
  fullBiography: string | null;
  professionalBackground: string | null;
  socialLinks: SocialLink[];
  displayOrder: number;
}

export interface LeadershipPageContent {
  eyebrow: string;
  heading: string;
  introduction: string;
  labels: {
    breadcrumbHome: string;
    breadcrumbAbout: string;
    breadcrumbCurrent: string;
    aboutLinkLabel: string;
    professionalBackground: string;
  };
}

export interface LeadershipCatalogContent {
  page: LeadershipPageContent;
  leaders: Leader[];
}

export interface CoreValue {
  id: string;
  slug: string;
  name: string;
  description: string;
}

export interface ApproachStage {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  detailedExplanation: string;
  visualReference: MediaAssetReference | null;
  iconReference: MediaAssetReference | null;
  order: number;
}

export interface ApproachContent {
  description: string;
  stages: ApproachStage[];
}

export interface PortfolioProject {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  detailedDescription: string;
  category: string;
  projectType: string;
  clientName: string | null;
  imageReferences: MediaAssetReference[];
  screenshotReferences: MediaAssetReference[];
  capabilities: string[];
  verifiedOutcomes: string[];
  relatedProjectIds: string[];
  relevantServiceSlugs: string[];
  externalUrl: string | null;
  featured: boolean;
  publicationDate: string | null;
  completionDate: string | null;
  seo: SeoPageMetadata;
}

export interface PortfolioPageContent {
  eyebrow: string;
  heading: string;
  introduction: string;
  labels: {
    breadcrumbHome: string;
    breadcrumbPortfolio: string;
    breadcrumbCurrent: string;
    categoryFilter: string;
    allCategories: string;
    featured: string;
    entrySingular: string;
    entryPlural: string;
    showing: string;
    entriesHeading: string;
    mediaUnavailable: string;
    placeholderDisclosure: string;
    viewDetails: string;
    officialWebsite: string;
    capabilities: string;
    client: string;
    screenshots: string;
    screenshotsUnavailable: string;
    outcomes: string;
    services: string;
    relatedEntries: string;
    backToPortfolio: string;
    emptyResults: string;
  };
}

export interface PortfolioCatalogContent {
  page: PortfolioPageContent;
  projects: PortfolioProject[];
}

export interface FaqCategory {
  id: string;
  title: string;
  displayOrder: number;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
  categoryId: string;
  displayOrder: number;
  relatedServiceSlug: string | null;
}

export interface FaqContent {
  categories: FaqCategory[];
  entries: FaqEntry[];
}

export interface ContactEmail {
  purpose: ContactEmailPurpose;
  label: string;
  address: string;
}

export interface ContactContent {
  companyNameReference: string;
  address: {
    formatted: string;
    lines: string[];
  };
  telephone: string;
  emails: ContactEmail[];
  businessHours: {
    timezone: string | null;
    weeklySchedule: string[];
  } | null;
  map: {
    provider: string | null;
    url: string | null;
    latitude: number | null;
    longitude: number | null;
  };
  socialLinkIds: string[];
  page: {
    eyebrow: string;
    heading: string;
    introduction: string;
    communicationHeading: string;
    communicationIntroduction: string;
    officeHeading: string;
    addressLabel: string;
    telephoneLabel: string;
    hoursHeading: string;
    mapLinkLabel: string;
    socialHeading: string;
    projectEyebrow: string;
    projectHeading: string;
    projectIntroduction: string;
    projectFormHeading: string;
    projectFormDescription: string;
    projectAction: CallToAction;
    privacyLinkLabel: string;
  };
}

export interface SocialLink {
  id: string;
  platform: string;
  label: string;
  url: string;
}

export interface SocialContent {
  links: SocialLink[];
}

export interface InsightCategory {
  id: string;
  slug: string;
  title: string;
}

export interface InsightArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: InsightArticleBlock[] | null;
  categoryId: string;
  author: string | null;
  publicationDate: string | null;
  updatedDate: string | null;
  coverImage: MediaAssetReference | null;
  coverImageAlt: string | null;
  estimatedReadingTimeMinutes: number | null;
  featured: boolean;
  displayOrder: number;
  tags: string[];
  relatedArticleIds: string[];
  seo: SeoPageMetadata;
}

export type InsightArticleBlock =
  | Readonly<{ id: string; type: "paragraph"; text: string }>
  | Readonly<{ id: string; type: "heading"; level: 2 | 3; text: string }>
  | Readonly<{
      id: string;
      type: "list";
      ordered: boolean;
      items: string[];
    }>
  | Readonly<{
      id: string;
      type: "quote";
      text: string;
      attribution: string | null;
    }>;

export interface InsightsPageContent {
  eyebrow: string;
  heading: string;
  introduction: string;
  labels: {
    breadcrumbHome: string;
    breadcrumbInsights: string;
    breadcrumbCurrent: string;
    searchLabel: string;
    searchPlaceholder: string;
    categoryNavigation: string;
    allCategories: string;
    articlesHeading: string;
    showing: string;
    articleSingular: string;
    articlePlural: string;
    featured: string;
    published: string;
    updated: string;
    readingTimeSuffix: string;
    emptyArticles: string;
    emptySearch: string;
    placeholderDisclosure: string;
    articleBodyUnavailable: string;
    shareHeading: string;
    shareLinkedIn: string;
    shareX: string;
    copyLink: string;
    linkCopied: string;
    copyFailed: string;
    relatedHeading: string;
    backToInsights: string;
    category: string;
  };
}

export interface InsightContent {
  page: InsightsPageContent;
  categories: InsightCategory[];
  articles: InsightArticle[];
  defaultCoverImage: MediaAssetReference;
}

export interface CareerOpening {
  id: string;
  slug: string;
  title: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  employmentType: string | null;
  location: string | null;
  applicationInstructions: string | null;
  applicationDeadline: string | null;
  seo: SeoPageMetadata;
}

export interface CareersContent {
  introduction: string;
  valueSlugs: string[];
  workingPrincipleSlugs: string[];
  vacancies: CareerOpening[];
  noCurrentVacanciesMessage: string;
  page: {
    eyebrow: string;
    heading: string;
    valuesHeading: string;
    principlesHeading: string;
    principlesIntroduction: string;
    vacanciesHeading: string;
    vacancyLinkLabel: string;
    noVacanciesHeading: string;
    opportunityDetailsHeading: string;
    employmentTypeLabel: string;
    locationLabel: string;
    applicationDeadlineLabel: string;
    responsibilitiesLabel: string;
    requirementsLabel: string;
    applicationInstructionsLabel: string;
    positionPlaceholder: string;
    positionRequiredMessage: string;
    applicationFormHeading: string;
    applicationUnavailableMessage: string;
    expressionOfInterestHeading: string;
    expressionOfInterestUnavailableMessage: string;
    formUnavailableMessage: string;
    fileValidationNote: string;
    selectedFileLabel: string;
    fileTypeError: string;
    fileSizeError: string;
  };
  expressionOfInterest: {
    enabled: boolean;
    formId: string | null;
    instructions: string | null;
  };
  cvUpload: {
    enabled: boolean;
    acceptedFileTypes: string[];
    maximumFileSizeBytes: number | null;
  };
}

export interface PrivacyPolicyContent {
  title: string;
  effectiveDate: {
    value: string | null;
    status: string;
  };
  lastUpdatedDate: string | null;
  contactEmailPurpose: ContactEmailPurpose;
  tableOfContents: Array<{ id: string; title: string; href: string }>;
  sectionNavigation: Array<{ id: string; title: string; href: string }>;
  approvedContentReference: string | null;
  publicationStatus: string;
  scope: {
    applications: string[];
    controllerContexts: string[];
    processorContexts: string[];
  };
}

export interface LegalContent {
  privacyPolicy: PrivacyPolicyContent;
}

export interface SeoContent {
  siteNameReference: string;
  canonicalDomain: string | null;
  defaultTitle: string;
  titleTemplate: string;
  defaultDescription: string;
  defaultKeywords: string[];
  defaultOpenGraphImage: MediaAssetReference | null;
  defaultTwitterImage: MediaAssetReference | null;
  language: string;
  locale: string;
  indexabilityDefault: boolean;
  organization: {
    type: string;
    companyReference: string;
    contactReference: string;
  };
  pages: {
    homepage: SeoPageMetadata;
    about: SeoPageMetadata;
    services: SeoPageMetadata;
    industries: SeoPageMetadata;
    leadership: SeoPageMetadata;
    portfolio: SeoPageMetadata;
    insights: SeoPageMetadata;
    careers: SeoPageMetadata;
    contact: SeoPageMetadata;
    privacyPolicy: SeoPageMetadata;
  };
}

export interface FormValidationRule {
  type: string;
  value: number | string | null;
  message: string | null;
}

export interface FormOption {
  value: string;
  label: string;
}

export interface FormCondition {
  fieldId: string;
  operator: string;
  value: string;
}

interface FormFieldBase {
  id: string;
  label: string;
  placeholder: string | null;
  required: boolean;
  validation: FormValidationRule[];
  conditionalVisibility: FormCondition | null;
}

export interface TextFormField extends FormFieldBase {
  type: Extract<FormFieldType, "text" | "email" | "tel" | "textarea">;
}

export interface SelectFormField extends FormFieldBase {
  type: Extract<FormFieldType, "select">;
  options: FormOption[];
  optionsSource: FormOptionSource | null;
}

export interface CheckboxFormField extends FormFieldBase {
  type: Extract<FormFieldType, "checkbox">;
  consentText: string | null;
}

export interface FileFormField extends FormFieldBase {
  type: Extract<FormFieldType, "file">;
  acceptedFileTypes: string[];
  maximumFileSizeBytes: number | null;
}

export type FormField =
  | TextFormField
  | SelectFormField
  | CheckboxFormField
  | FileFormField;

export interface FormConfiguration {
  id: string;
  title: string;
  description?: string | null;
  submitLabel: string;
  submittingLabel: string;
  unavailableMessage?: string | null;
  developmentSimulationEnabled: boolean;
  developmentSimulationMessage: string;
  enabled: boolean;
  deliveryConfigured: boolean;
  endpoint: string | null;
  successMessage: string | null;
  errorMessage: string | null;
  privacyReference: string | null;
  privacyLinkLabel: string;
  validationMessages: {
    required: string;
    email: string;
    phone: string;
  };
  fields: FormField[];
}

export interface FormsContent {
  projectDiscovery: FormConfiguration;
  careers: FormConfiguration;
  newsletter: FormConfiguration;
}

export interface DownloadDocument {
  id: string;
  title: string;
  description: string;
  assetReference: MediaAssetReference;
  fileType: string;
  downloadFilename: string;
  availability: string;
}

export interface DownloadsContent {
  documents: DownloadDocument[];
}
