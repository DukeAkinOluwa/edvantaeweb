import Image from "next/image";
import Link from "next/link";
import {
  company,
  contact,
  getMediaAsset,
  industries,
  industriesPage,
  services,
} from "@/data";
import type {
  CompanyAudience,
  Industry,
  Service,
} from "@/types/content";
import {
  Breadcrumbs,
  PageContainer,
  Section,
  TextLink,
} from "@/components/ui";
import styles from "./industries-page.module.css";

type IndustryImage = Readonly<{
  src: string;
  width: number;
  height: number;
  alt: string;
}>;

type IndustryEntry = Readonly<{
  industry: Industry;
  audiences: CompanyAudience[];
  services: Service[];
  image: IndustryImage | null;
}>;

export function IndustriesPage() {
  const entries = industries.map(resolveIndustryEntry);
  const generalEmail = contact.emails.find(
    (email) => email.purpose === "general",
  );

  if (!generalEmail) {
    throw new Error(
      "The industries page requires a verified general contact email.",
    );
  }

  return (
    <>
      <Section
        aria-labelledby="industries-page-title"
        className={styles.hero}
        spacing="standard"
        surface="white"
      >
        <PageContainer width="wide">
          <Breadcrumbs
            className={styles.breadcrumbs}
            items={[
              {
                label: industriesPage.labels.breadcrumbHome,
                href: "/",
              },
              {
                label: industriesPage.labels.breadcrumbCurrent,
                current: true,
              },
            ]}
          />
          <div className={styles.heroLayout}>
            <div>
              <p className={styles.eyebrow}>{industriesPage.eyebrow}</p>
              <h1 className={styles.heroTitle} id="industries-page-title">
                {industriesPage.heading}
              </h1>
              <p className={styles.heroIntroduction}>
                {industriesPage.introduction}
              </p>
            </div>
            <aside className={styles.scopeNote}>
              <p>{industriesPage.scopeNote}</p>
            </aside>
          </div>

          <nav
            aria-label={industriesPage.labels.pageNavigation}
            className={styles.sectorNavigation}
          >
            <ol>
              {entries.map(({ industry }, index) => (
                <li key={industry.id}>
                  <a href={`#${industry.slug}`}>
                    <span aria-hidden="true">{formatNumber(index + 1)}</span>
                    {industry.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </PageContainer>
      </Section>

      <Section
        aria-label={industriesPage.labels.pageNavigation}
        className={styles.sectors}
        spacing="none"
        surface="tinted"
      >
        <PageContainer width="wide">
          <ol className={styles.industryList}>
            {entries.map((entry, index) => (
              <IndustrySection
                entry={entry}
                index={index}
                key={entry.industry.id}
              />
            ))}
          </ol>
        </PageContainer>
      </Section>

      <Section
        aria-labelledby="industries-contact-title"
        className={styles.contactSection}
        surface="transparent"
      >
        <PageContainer width="wide">
          <div className={styles.contactLayout}>
            <div>
              <p className={styles.eyebrow}>{industriesPage.eyebrow}</p>
              <h2 className={styles.contactTitle} id="industries-contact-title">
                {industriesPage.labels.contactHeading}
              </h2>
              <p className={styles.contactDescription}>
                {industriesPage.labels.contactDescription}
              </p>
            </div>
            <div className={styles.contactActions}>
              <Link
                className={styles.contactButton}
                href={company.about.contactAction.href}
              >
                {company.about.contactAction.label}
                <ArrowIcon />
              </Link>
              <a
                className={styles.emailLink}
                href={`mailto:${generalEmail.address}`}
              >
                {industriesPage.labels.emailLabel}: {generalEmail.address}
              </a>
            </div>
          </div>
        </PageContainer>
      </Section>
    </>
  );
}

function IndustrySection({
  entry,
  index,
}: Readonly<{ entry: IndustryEntry; index: number }>) {
  const { industry, audiences: audienceEntries, services: serviceEntries, image } =
    entry;
  const labels = industriesPage.labels;

  return (
    <li className={styles.industryRow}>
      <section
        aria-labelledby={`industry-${industry.slug}`}
        className={styles.industrySection}
        id={industry.slug}
      >
        <div className={styles.industryIntroduction}>
          <p aria-hidden="true" className={styles.industryNumber}>
            {formatNumber(index + 1)}
          </p>
          <h2 className={styles.industryTitle} id={`industry-${industry.slug}`}>
            {industry.title}
          </h2>
          <p className={styles.industrySummary}>{industry.introduction}</p>

          {audienceEntries.length > 0 ? (
            <div className={styles.audienceBlock}>
              <h3>{labels.audiences}</h3>
              <ul>
                {audienceEntries.map((audience) => (
                  <li key={audience.id}>{audience.name}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {image ? (
            <figure className={styles.industryImage}>
              <Image
                alt={image.alt}
                height={image.height}
                loading="lazy"
                sizes="(max-width: 48rem) calc(100vw - 2rem), (max-width: 80rem) 40vw, 32rem"
                src={image.src}
                unoptimized={image.src.endsWith(".svg")}
                width={image.width}
              />
            </figure>
          ) : null}
        </div>

        <div className={styles.industryDetail}>
          <div className={styles.detailColumns}>
            <ContentList
              heading={labels.needs}
              items={industry.relevantNeeds}
            />
            <ContentList
              heading={labels.challenges}
              items={industry.typicalChallenges}
            />
            <ContentList
              heading={labels.opportunities}
              items={industry.technologyOpportunities}
            />
          </div>

          {serviceEntries.length > 0 ? (
            <div className={styles.services}>
              <h3>{labels.services}</h3>
              <ul>
                {serviceEntries.map((service) => {
                  const href = service.seo.canonicalPath;
                  if (!href) {
                    throw new Error(
                      `Industry "${industry.slug}" links to service "${service.slug}" without a route.`,
                    );
                  }

                  return (
                    <li key={service.id}>
                      <TextLink href={href}>{service.title}</TextLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}

          <Link
            className={styles.industryAction}
            href={company.about.contactAction.href}
          >
            {labels.contactAction}
            <span className={styles.visuallyHidden}>: {industry.title}</span>
            <ArrowIcon />
          </Link>
        </div>
      </section>
    </li>
  );
}

function ContentList({
  heading,
  items,
}: Readonly<{ heading: string; items: string[] }>) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div className={styles.contentList}>
      <h3>{heading}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function resolveIndustryEntry(industry: Industry): IndustryEntry {
  const audiences = industry.audienceSlugs.map((slug) => {
    const audience = company.audiences.find((entry) => entry.slug === slug);
    if (!audience) {
      throw new Error(
        `Industry "${industry.slug}" references unknown audience "${slug}".`,
      );
    }

    return audience;
  });
  const relatedServices = industry.relevantServiceSlugs.map((slug) => {
    const service = services.find((entry) => entry.slug === slug);
    if (!service) {
      throw new Error(
        `Industry "${industry.slug}" references unknown service "${slug}".`,
      );
    }

    return service;
  });

  return {
    industry,
    audiences,
    services: relatedServices,
    image: resolveIndustryImage(industry),
  };
}

function resolveIndustryImage(industry: Industry): IndustryImage | null {
  const reference = industry.imageryReferences[0];
  if (!reference || reference.isPlaceholder) {
    return null;
  }

  const asset = getMediaAsset(reference, `industry page ${industry.slug}`);
  if (asset.isPlaceholder) {
    return null;
  }

  const { width, height } = asset;
  if (
    asset.kind !== "image" ||
    width === null ||
    height === null
  ) {
    throw new Error(
      `Industry "${industry.slug}" must reference a sized image.`,
    );
  }

  return {
    src: asset.src,
    width,
    height,
    alt: asset.alt ?? industry.title,
  };
}

function formatNumber(value: number): string {
  return String(value).padStart(2, "0");
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16">
      <path d="M2 8h11m-4-4 4 4-4 4" />
    </svg>
  );
}
