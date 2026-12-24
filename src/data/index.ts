import type {
  AboutPageContent,
  ApproachContent,
  CareersContent,
  CompanyProfile,
  ContactContent,
  CoreValue,
  DownloadsContent,
  FaqContent,
  FormCondition,
  FormConfiguration,
  FormField,
  FormOption,
  FormValidationRule,
  FormsContent,
  HomepageContent,
  IndustriesCatalogContent,
  IndustriesPageContent,
  Industry,
  LeadershipCatalogContent,
  LeadershipPageContent,
  InsightContent,
  Leader,
  LegalContent,
  MediaAssetReference,
  NavigationContent,
  PortfolioCatalogContent,
  PortfolioPageContent,
  PortfolioProject,
  Service,
  ServicePageLabels,
  ServicePresentationVariant,
  ServicesCatalogContent,
  ServicesOverviewContent,
  SeoContent,
  SeoPageMetadata,
  SocialContent,
} from "@/types/content";
import {
  CONTACT_EMAIL_PURPOSES,
  FORM_FIELD_TYPES,
  FORM_OPTION_SOURCES,
  type ContactEmailPurpose,
  type FormFieldType,
  type FormOptionSource,
} from "@/constants/contact";
import approachJson from "./approach.json";
import aboutJson from "./about.json";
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
import { getMediaAsset, media } from "./media";

interface RawFormField {
  id: string;
  label: string;
  type: string;
  placeholder: string | null;
  required: boolean;
  validation: FormValidationRule[];
  conditionalVisibility: FormCondition | null;
  options?: FormOption[];
  optionsSource?: string | null;
  consentText?: string | null;
  acceptedFileTypes?: string[];
  maximumFileSizeBytes?: number | null;
}

interface RawFormConfiguration {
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
  validationMessages: FormConfiguration["validationMessages"];
  fields: RawFormField[];
}

type RawService = Omit<Service, "presentationVariant"> & {
  presentationVariant: string;
};

interface RawServicesCatalog extends Omit<ServicesCatalogContent, "services"> {
  services: RawService[];
}

const rawIndustriesCatalog: IndustriesCatalogContent = industriesJson;
const rawLeadershipCatalog: LeadershipCatalogContent = leadershipJson;
const rawPortfolioCatalog: PortfolioCatalogContent = portfolioJson;
const rawServicesCatalog: RawServicesCatalog = servicesJson;

export const approach: ApproachContent = approachJson;
export const about: AboutPageContent = aboutJson;
export const careers: CareersContent = careersJson;
export const company: CompanyProfile = companyJson;
export const contact: ContactContent = {
  ...contactJson,
  address: {
    lines: contactJson.address.lines,
    formatted: contactJson.address.lines.join(", "),
  },
  emails: contactJson.emails.map((email) => ({
    ...email,
    purpose: parseContactEmailPurpose(email.purpose),
  })),
};
export const downloads: DownloadsContent = downloadsJson;
export const faqs: FaqContent = faqsJson;
export const forms: FormsContent = {
  projectDiscovery: parseFormConfiguration(formsJson.projectDiscovery),
  careers: parseFormConfiguration(formsJson.careers),
  newsletter: parseFormConfiguration(formsJson.newsletter),
};
export const homepage: HomepageContent = {
  ...homepageJson,
  hero: {
    ...homepageJson.hero,
    fallback: {
      ...homepageJson.hero.fallback,
      strategy: parseHeroFallbackStrategy(homepageJson.hero.fallback.strategy),
    },
  },
};
export const industriesPage: IndustriesPageContent = rawIndustriesCatalog.page;
export const industries: readonly Industry[] = rawIndustriesCatalog.industries;
export const insights: InsightContent = insightsJson;
export const leadershipPage: LeadershipPageContent = rawLeadershipCatalog.page;
export const leadership: readonly Leader[] = rawLeadershipCatalog.leaders;
export const legal: LegalContent = {
  ...legalJson,
  privacyPolicy: {
    ...legalJson.privacyPolicy,
    contactEmailPurpose: parseContactEmailPurpose(
      legalJson.privacyPolicy.contactEmailPurpose,
    ),
  },
};
export { getMediaAsset, media };
export const navigation: NavigationContent = {
  ...navigationJson,
  footer: {
    ...navigationJson.footer,
    contactEmailPurposes: navigationJson.footer.contactEmailPurposes.map(
      parseContactEmailPurpose,
    ),
  },
};
export const portfolioPage: PortfolioPageContent = rawPortfolioCatalog.page;
export const portfolio: readonly PortfolioProject[] = rawPortfolioCatalog.projects;
export const serviceOverview: ServicesOverviewContent =
  rawServicesCatalog.overview;
export const servicePageLabels: ServicePageLabels =
  rawServicesCatalog.pageLabels;
export const services: readonly Service[] = rawServicesCatalog.services.map(
  (service) => ({
    ...service,
    presentationVariant: parseServicePresentationVariant(
      service.presentationVariant,
    ),
  }),
);
export const seo: SeoContent = seoJson;
export const socials: SocialContent = socialsJson;
export const values: readonly CoreValue[] = valuesJson;

assertKnownSlugs("company audience", company.about.audienceSlugs, company.audiences);
assertKnownSlugs("company approach", company.about.approachSlugs, approach.stages);
assertKnownSlugs("homepage service", homepage.sections.capabilities.serviceSlugs, services);
assertKnownSlugs(
  "homepage industry",
  homepage.sections.industriesAndAudiences.industrySlugs,
  industries,
);
assertKnownSlugs(
  "homepage audience",
  homepage.sections.industriesAndAudiences.audienceSlugs,
  company.audiences,
);
assertKnownSlugs("homepage approach", homepage.sections.approach.stageSlugs, approach.stages);
assertKnownIds("homepage portfolio project", homepage.sections.featuredPortfolio.projectIds, portfolio);
assertKnownIds(
  "homepage differentiator",
  homepage.sections.whyEdvantae.differentiatorIds,
  company.differentiators,
);
assertKnownIds("homepage FAQ category", homepage.sections.faqs.categoryIds, faqs.categories);
assertKnownSlugs("navigation product", navigation.productSlugs, company.products);
assertKnownSlugs("footer product", navigation.footer.productSlugs, company.products);
assertKnownIds("footer navigation item", navigation.footer.itemIds, [
  ...navigation.primary,
  navigation.cta,
]);
assertKnownIds("contact social link", contact.socialLinkIds, socials.links);
assertKnownSlugs("career value", careers.valueSlugs, values);
assertKnownSlugs(
  "career working principle",
  careers.workingPrincipleSlugs,
  approach.stages,
);
assertKnownIds("homepage form", [homepage.sections.newsletter.formId], Object.values(forms));
assertKnownIds(
  "career expression-of-interest form",
  careers.expressionOfInterest.formId ? [careers.expressionOfInterest.formId] : [],
  Object.values(forms),
);
assertReference("contact company name", contact.companyNameReference, "company.name");
assertReference("SEO site name", seo.siteNameReference, "company.name");
assertUniqueValues("contact email purpose", contact.emails.map((email) => email.purpose));
assertCompleteContactDetails();
const navigationMenuLinks = navigation.primary.flatMap((item) =>
  item.menu
    ? [
        ...(item.menu.overview ? [item.menu.overview] : []),
        ...item.menu.groups.flatMap((group) => group.links),
        ...(item.menu.featured ? [item.menu.featured] : []),
      ]
    : [],
);
assertUniqueIdentifiers("navigation element", [
  ...navigation.primary,
  navigation.cta,
  ...navigationMenuLinks,
]);
assertMediaReferences(
  "navigation menu visual",
  navigationMenuLinks.map((link) => link.visualReference),
);
assertUniqueIdentifiers("company audience", company.audiences);
assertUniqueIdentifiers("company product", company.products);
assertUniqueIdentifiers("company differentiator", company.differentiators);
assertUniqueIdentifiers("approach stage", approach.stages);
assertUniqueIdentifiers("service", services);
assertUniqueIdentifiers("service offering", services.flatMap((service) => service.offerings));
assertUniqueIdentifiers("industry", industries);
assertUniqueIdentifiers("core value", values);
assertUniqueIdentifiers("portfolio project", portfolio);
assertUniqueValues("portfolio slug", portfolio.map((project) => project.slug));
assertUniqueIdentifiers("career opening", careers.vacancies);
assertUniqueValues(
  "career vacancy slug",
  careers.vacancies.map((opening) => opening.slug),
);
assertUniqueIdentifiers("FAQ category", faqs.categories);
assertUniqueIdentifiers("FAQ entry", faqs.entries);
assertUniqueValues(
  "insight category slug",
  insights.categories.map((category) => category.slug),
);
assertUniqueValues(
  "insight article slug",
  insights.articles.map((article) => article.slug),
);
assertUniqueIdentifiers("leader", leadership);
assertUniqueIdentifiers("insight category", insights.categories);
assertUniqueIdentifiers("insight article", insights.articles);
assertUniqueIdentifiers("social link", socials.links);
assertUniqueIdentifiers("download document", downloads.documents);
assertUniqueIdentifiers("media asset", media.assets);
assertSeoMetadata("insights page", seo.pages.insights);
assertCanonicalPath("insights page", seo.pages.insights, "/insights");
assertSeoMetadata("careers page", seo.pages.careers);
assertCanonicalPath("careers page", seo.pages.careers, "/careers");

assertMediaReferences("homepage hero", [
  homepage.hero.videoAsset,
  homepage.hero.posterImage,
  homepage.hero.mobileVideoAsset,
  homepage.hero.mobilePosterImage,
  homepage.hero.fallback.image,
  homepage.hero.fallback.reducedMotionImage,
]);
assertMediaReferences(
  "service image",
  services.map((service) => service.imageReference),
);
assertMediaReferences(
  "industry imagery",
  industries.flatMap((industry) => industry.imageryReferences),
);
assertMediaReferences(
  "leadership portrait",
  leadership.map((leader) => leader.portraitReference),
);
assertMediaReferences(
  "portfolio image",
  portfolio.flatMap((project) => [
    ...project.imageReferences,
    ...project.screenshotReferences,
  ]),
);
assertMediaReferences("insights default cover", [insights.defaultCoverImage]);
assertMediaReferences(
  "insight cover",
  insights.articles.flatMap((article) => [
    article.coverImage,
    article.seo.socialImage,
  ]),
);
assertMediaReferences(
  "career vacancy social image",
  careers.vacancies.map((opening) => opening.seo.socialImage),
);
assertMediaReferences(
  "company profile download",
  downloads.documents.map((document) => document.assetReference),
);
assertMediaReferences("default social image", [
  seo.defaultOpenGraphImage,
  seo.defaultTwitterImage,
]);
assertMediaReferences(
  "page social image",
  Object.values(seo.pages).map((page) => page.socialImage),
);
assertMediaReferences(
  "approach visual",
  approach.stages.flatMap((stage) => [
    stage.visualReference,
    stage.iconReference,
  ]),
);

for (const form of Object.values(forms)) {
  assertUniqueIdentifiers(`form ${form.id} field`, form.fields);
  assertFormConfiguration(form);
}

assertCareerFormConfiguration();

for (const industry of industries) {
  assertKnownSlugs(`industry ${industry.slug} audience`, industry.audienceSlugs, company.audiences);
  assertKnownSlugs(
    `industry ${industry.slug} service`,
    industry.relevantServiceSlugs,
    services,
  );
  assertKnownIds(
    `industry ${industry.slug} related content`,
    industry.relatedContentIds,
    portfolio,
  );
}

for (const project of portfolio) {
  assertKnownIds(
    `portfolio project ${project.slug} related entry`,
    project.relatedProjectIds,
    portfolio,
  );
}

for (const service of services) {
  assertKnownSlugs(`service ${service.slug} approach`, service.approachSlugs, approach.stages);
  assertKnownSlugs(
    `service ${service.slug} related service`,
    service.relatedServiceSlugs,
    services,
  );
  assertKnownIds(`service ${service.slug} FAQ`, service.faqIds, faqs.entries);
}

for (const project of portfolio) {
  assertKnownSlugs(
    `portfolio ${project.slug} service`,
    project.relevantServiceSlugs,
    services,
  );
}

for (const faq of faqs.entries) {
  assertKnownIds(`FAQ ${faq.id} category`, [faq.categoryId], faqs.categories);
  if (faq.relatedServiceSlug) {
    assertKnownSlugs(`FAQ ${faq.id} service`, [faq.relatedServiceSlug], services);
  }
}

for (const article of insights.articles) {
  assertKnownIds(
    `insight ${article.id} category`,
    [article.categoryId],
    insights.categories,
  );
  assertKnownIds(
    `insight ${article.id} related article`,
    article.relatedArticleIds,
    insights.articles,
  );
  assertSeoMetadata(`insight article ${article.slug}`, article.seo);
  assertCanonicalPath(
    `insight article ${article.slug}`,
    article.seo,
    `/insights/${article.slug}`,
  );
  assertIsoDate(
    `insight article ${article.slug} publication date`,
    article.publicationDate,
  );
  assertIsoDate(
    `insight article ${article.slug} updated date`,
    article.updatedDate,
  );
  if (
    article.estimatedReadingTimeMinutes !== null &&
    (!Number.isInteger(article.estimatedReadingTimeMinutes) ||
      article.estimatedReadingTimeMinutes < 1)
  ) {
    throw new Error(
      `Invalid estimated reading time for insight article "${article.slug}".`,
    );
  }
  if (article.content) {
    assertUniqueIdentifiers(
      `insight article ${article.slug} content block`,
      article.content,
    );
  }
}

for (const vacancy of careers.vacancies) {
  assertSeoMetadata(`career vacancy ${vacancy.slug}`, vacancy.seo);
  assertCanonicalPath(
    `career vacancy ${vacancy.slug}`,
    vacancy.seo,
    `/careers/${vacancy.slug}`,
  );
  assertIsoDate(
    `career vacancy ${vacancy.slug} application deadline`,
    vacancy.applicationDeadline,
  );
}

const privacyEmail = contact.emails.find((email) => email.purpose === "privacy");
if (!privacyEmail || legal.privacyPolicy.contactEmailPurpose !== privacyEmail.purpose) {
  throw new Error("The privacy policy must reference the verified privacy email.");
}

const oneCampusProduct = company.products.find((product) => product.slug === "onecampus");
const oneCampusProject = portfolio.find((project) => project.id === "onecampus");
if (
  !oneCampusProduct ||
  !oneCampusProject ||
  oneCampusProject.title !== oneCampusProduct.name ||
  oneCampusProject.externalUrl !== oneCampusProduct.url ||
  !oneCampusProject.featured
) {
  throw new Error("OneCampus must remain a featured Edvantae product.");
}

for (const service of services) {
  assertSeoMetadata(`service ${service.slug}`, service.seo);
}

for (const industry of industries) {
  assertSeoMetadata(`industry ${industry.slug}`, industry.seo);
}

for (const project of portfolio) {
  assertSeoMetadata(`portfolio project ${project.slug}`, project.seo);
}

assertHomepageOrder();

export const content = {
  about,
  approach,
  careers,
  company,
  contact,
  downloads,
  faqs,
  forms,
  homepage,
  industries,
  industriesPage,
  insights,
  leadership,
  leadershipPage,
  legal,
  media,
  navigation,
  portfolio,
  portfolioPage,
  serviceOverview,
  servicePageLabels,
  services,
  seo,
  socials,
  values,
} as const;

function parseServicePresentationVariant(
  value: string,
): ServicePresentationVariant {
  if (value === "product" || value === "systems" || value === "advisory") {
    return value;
  }

  throw new Error(`Unsupported service presentation variant: ${value}`);
}

function parseFormConfiguration(raw: RawFormConfiguration): FormConfiguration {
  return {
    ...raw,
    fields: raw.fields.map(parseFormField),
  };
}

function parseHeroFallbackStrategy(
  value: string,
): HomepageContent["hero"]["fallback"]["strategy"] {
  if (value === "css-animated-svg-placeholder" || value === "static-image") {
    return value;
  }

  throw new Error(`Unsupported homepage hero fallback strategy: ${value}`);
}

function parseFormField(raw: RawFormField): FormField {
  const type = parseFormFieldType(raw.type);
  const base = {
    id: raw.id,
    label: raw.label,
    placeholder: raw.placeholder,
    required: raw.required,
    validation: raw.validation,
    conditionalVisibility: raw.conditionalVisibility,
  };

  switch (type) {
    case "text":
    case "email":
    case "tel":
    case "textarea":
      return { ...base, type };
    case "select":
      return {
        ...base,
        type: "select",
        options: raw.options ?? [],
        optionsSource: parseFormOptionSource(raw.optionsSource),
      };
    case "checkbox":
      return { ...base, type: "checkbox", consentText: raw.consentText ?? null };
    case "file":
      return {
        ...base,
        type: "file",
        acceptedFileTypes: raw.acceptedFileTypes ?? [],
        maximumFileSizeBytes: raw.maximumFileSizeBytes ?? null,
      };
  }
}

function parseContactEmailPurpose(value: string): ContactEmailPurpose {
  if (isContactEmailPurpose(value)) {
    return value;
  }

  throw new Error(`Unknown contact email purpose: ${value}`);
}

function isContactEmailPurpose(value: string): value is ContactEmailPurpose {
  return CONTACT_EMAIL_PURPOSES.some((purpose) => purpose === value);
}

function parseFormFieldType(value: string): FormFieldType {
  if (isFormFieldType(value)) {
    return value;
  }

  throw new Error(`Unknown form field type: ${value}`);
}

function isFormFieldType(value: string): value is FormFieldType {
  return FORM_FIELD_TYPES.some((fieldType) => fieldType === value);
}

function parseFormOptionSource(value: string | null | undefined): FormOptionSource | null {
  if (value === undefined || value === null) {
    return null;
  }

  if (isFormOptionSource(value)) {
    return value;
  }

  throw new Error(`Unknown form option source: ${value}`);
}

function isFormOptionSource(value: string): value is FormOptionSource {
  return FORM_OPTION_SOURCES.some((source) => source === value);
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

function assertKnownIds<T extends { id: string }>(
  relationship: string,
  references: readonly string[],
  entries: readonly T[],
): void {
  const knownIds = new Set(entries.map((entry) => entry.id));
  const unknownIds = references.filter((id) => !knownIds.has(id));

  if (unknownIds.length > 0) {
    throw new Error(`Unknown ${relationship} ID(s): ${unknownIds.join(", ")}`);
  }
}

function assertUniqueIdentifiers<T extends { id: string }>(
  collection: string,
  entries: readonly T[],
): void {
  assertUniqueValues(`${collection} ID`, entries.map((entry) => entry.id));
}

function assertUniqueValues(collection: string, values: readonly string[]): void {
  const seenValues = new Set<string>();
  const duplicates = values.filter((value) => {
    if (seenValues.has(value)) {
      return true;
    }

    seenValues.add(value);
    return false;
  });

  if (duplicates.length > 0) {
    throw new Error(`Duplicate ${collection}(s): ${duplicates.join(", ")}`);
  }
}

function assertReference(
  relationship: string,
  actualReference: string,
  expectedReference: string,
): void {
  if (actualReference !== expectedReference) {
    throw new Error(
      `Invalid ${relationship} reference: expected ${expectedReference}, received ${actualReference}`,
    );
  }
}

function assertMediaReferences(
  context: string,
  references: readonly (MediaAssetReference | null)[],
): void {
  for (const reference of references) {
    if (reference) {
      getMediaAsset(reference, context);
    }
  }
}

function assertSeoMetadata(
  entry: string,
  metadata: { title: string; description: string | null },
): void {
  if (!metadata.title.trim() || !metadata.description?.trim()) {
    throw new Error(`Missing SEO title or description for ${entry}.`);
  }
}

function assertCanonicalPath(
  entry: string,
  metadata: SeoPageMetadata,
  expectedPath: string,
): void {
  if (metadata.canonicalPath !== expectedPath) {
    throw new Error(
      `Invalid canonical path for ${entry}: expected ${expectedPath}.`,
    );
  }
}

function assertIsoDate(entry: string, value: string | null): void {
  if (value === null) {
    return;
  }

  const timestamp = Date.parse(`${value}T00:00:00.000Z`);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
    !Number.isFinite(timestamp) ||
    new Date(timestamp).toISOString().slice(0, 10) !== value
  ) {
    throw new Error(`Invalid ISO date for ${entry}: ${value}.`);
  }
}

function assertCareerFormConfiguration(): void {
  const privacyAcknowledgement = forms.careers.fields.find(
    (field) => field.id === "privacyAcknowledgement",
  );

  if (!privacyAcknowledgement || privacyAcknowledgement.type !== "checkbox") {
    throw new Error(
      "The careers form requires a privacy acknowledgement checkbox.",
    );
  }

  if (
    careers.expressionOfInterest.enabled &&
    !careers.expressionOfInterest.formId
  ) {
    throw new Error(
      "An enabled careers expression of interest requires a configured form.",
    );
  }

  if (
    careers.cvUpload.enabled &&
    (careers.cvUpload.acceptedFileTypes.length === 0 ||
      (careers.cvUpload.maximumFileSizeBytes !== null &&
        careers.cvUpload.maximumFileSizeBytes <= 0))
  ) {
    throw new Error(
      "Enabled CV uploads require accepted file types and a positive size limit or no limit.",
    );
  }

  if (
    forms.careers.deliveryConfigured &&
    (!forms.careers.endpoint || !forms.careers.privacyReference)
  ) {
    throw new Error(
      "Careers delivery requires an endpoint and a privacy reference.",
    );
  }
}

function assertFormConfiguration(form: FormConfiguration): void {
  if (
    form.enabled &&
    (!form.deliveryConfigured || !form.endpoint || !form.privacyReference)
  ) {
    throw new Error(
      `Enabled form "${form.id}" requires a configured endpoint and privacy reference.`,
    );
  }

  if (form.enabled && form.endpoint && !isSecureFormEndpoint(form.endpoint)) {
    throw new Error(`Enabled form "${form.id}" must use a same-origin or HTTPS endpoint.`);
  }

  if (form.enabled) {
    const requiredConsentFields = form.fields.flatMap((field) =>
      field.type === "checkbox" && field.required ? [field] : [],
    );
    if (
      requiredConsentFields.length === 0 ||
      requiredConsentFields.some(
        (field) =>
          !field.consentText ||
          field.consentText.toLowerCase().includes("development preview"),
      )
    ) {
      throw new Error(
        `Enabled form "${form.id}" requires approved consent copy for its privacy acknowledgement.`,
      );
    }
  }

  if (
    form.developmentSimulationEnabled &&
    !form.developmentSimulationMessage.trim()
  ) {
    throw new Error(
      `Development simulation for form "${form.id}" requires an explicit notice.`,
    );
  }

  const fieldIds = new Set(form.fields.map((field) => field.id));
  for (const field of form.fields) {
    if (
      field.conditionalVisibility &&
      !fieldIds.has(field.conditionalVisibility.fieldId)
    ) {
      throw new Error(
        `Conditional field "${field.id}" in form "${form.id}" references a missing field.`,
      );
    }

    if (
      field.conditionalVisibility &&
      field.conditionalVisibility.operator !== "equals" &&
      field.conditionalVisibility.operator !== "notEquals"
    ) {
      throw new Error(
        `Conditional field "${field.id}" in form "${form.id}" has an unsupported operator.`,
      );
    }

    for (const rule of field.validation) {
      if (
        rule.type !== "email" &&
        rule.type !== "tel" &&
        rule.type !== "minLength" &&
        rule.type !== "maxLength"
      ) {
        throw new Error(
          `Unsupported validation rule "${rule.type}" in form "${form.id}".`,
        );
      }

      if (
        (rule.type === "minLength" || rule.type === "maxLength") &&
        (typeof rule.value !== "number" ||
          !Number.isInteger(rule.value) ||
          rule.value < 0)
      ) {
        throw new Error(
          `Validation rule "${rule.type}" in form "${form.id}" requires a non-negative integer.`,
        );
      }
    }
  }
}

function isSecureFormEndpoint(endpoint: string): boolean {
  if (endpoint.startsWith("/") && !endpoint.startsWith("//")) {
    return true;
  }

  try {
    return new URL(endpoint).protocol === "https:";
  } catch {
    return false;
  }
}

function assertCompleteContactDetails(): void {
  const missingPurposes = CONTACT_EMAIL_PURPOSES.filter(
    (purpose) => !contact.emails.some((email) => email.purpose === purpose),
  );
  if (missingPurposes.length > 0) {
    throw new Error(
      `Missing contact email purpose(s): ${missingPurposes.join(", ")}.`,
    );
  }

  if (contact.address.lines.length === 0) {
    throw new Error("The contact page requires at least one office address line.");
  }

  const { latitude, longitude, provider, url } = contact.map;
  if (
    (latitude === null) !== (longitude === null) ||
    (latitude !== null && (latitude < -90 || latitude > 90)) ||
    (longitude !== null && (longitude < -180 || longitude > 180))
  ) {
    throw new Error("Contact map coordinates must be a valid latitude/longitude pair.");
  }

  if (url) {
    if (!provider) {
      throw new Error("A configured map URL requires a map provider.");
    }

    let parsedUrl: URL;
    try {
      parsedUrl = new URL(url);
    } catch {
      throw new Error("The configured contact map URL is invalid.");
    }

    if (parsedUrl.protocol !== "https:") {
      throw new Error("The configured contact map URL must use HTTPS.");
    }
  }
}

function assertHomepageOrder(): void {
  const orders = [
    homepage.hero.order,
    ...Object.values(homepage.sections).map((section) => section.order),
  ];
  const sortedOrders = [...orders].sort((left, right) => left - right);
  const expectedOrders = Array.from({ length: 12 }, (_, index) => index + 1);

  if (
    orders.length !== expectedOrders.length ||
    new Set(orders).size !== orders.length ||
    sortedOrders.some((order, index) => order !== expectedOrders[index]) ||
    homepage.hero.headlineStates.length !== 5 ||
    homepage.hero.timing.headlineDistributionSeconds.length !== 5 ||
    homepage.hero.timing.headlineDistributionSeconds.some((seconds) => seconds <= 0) ||
    homepage.hero.timing.headlineDistributionSeconds.reduce(
      (total, seconds) => total + seconds,
      0,
    ) !== homepage.hero.loopDurationSeconds
  ) {
    throw new Error("Homepage section ordering or hero timing is invalid.");
  }
}
