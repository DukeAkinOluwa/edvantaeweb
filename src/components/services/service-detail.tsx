import Image from "next/image";
import Link from "next/link";
import { Accordion } from "@/components/ui/accordion";
import {
  approach,
  company,
  contact,
  faqs,
  getMediaAsset,
  industries,
  navigation,
  servicePageLabels,
  services,
} from "@/data";
import type {
  ApproachStage,
  CompanyAudience,
  FaqEntry,
  Service,
  ServiceOffering,
} from "@/types/content";
import {
  Breadcrumbs,
  PageContainer,
  Section,
  SectionHeading,
  TextLink,
} from "@/components/ui";
import styles from "./service-detail.module.css";

type ServiceDetailProps = Readonly<{
  service: Service;
}>;

type RelatedService = Readonly<{
  service: Service;
  href: string;
}>;

export function ServiceDetailPage({ service }: ServiceDetailProps) {
  const serviceStages = resolveApproachStages(service);
  const relevantAudiences = resolveRelevantAudiences(service);
  const relatedServices = resolveRelatedServices(service);
  const relatedFaqs = resolveFaqs(service);
  const homeLink = navigation.primary.find((item) => item.id === "home");
  const servicesLink = navigation.primary.find(
    (item) => item.id === "services",
  );
  const generalEmail = contact.emails.find(
    (email) => email.purpose === "general",
  );

  if (!homeLink || !servicesLink || !generalEmail) {
    throw new Error(
      "A service detail page requires configured home, services and general contact entries.",
    );
  }

  return (
    <div className={styles.detail} data-layout={service.presentationVariant}>
      <Section
        aria-labelledby="service-page-title"
        className={styles.hero}
        surface="white"
      >
        <PageContainer width="wide">
          <Breadcrumbs
            className={styles.breadcrumbs}
            items={[
              { label: homeLink.label, href: homeLink.href },
              {
                label: servicePageLabels.allServices,
                href: servicesLink.href,
              },
              { label: service.title, current: true },
            ]}
          />
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>
                {servicePageLabels.detailEyebrow}
              </p>
              <h1 className={styles.heroTitle} id="service-page-title">
                {service.title}
              </h1>
              <p className={styles.heroSummary}>{service.summary}</p>
              <p className={styles.heroDescription}>{service.description}</p>
            </div>
            <ServiceArtwork service={service} />
          </div>
        </PageContainer>
      </Section>

      <Section
        aria-labelledby="service-needs-title"
        className={styles.needs}
        surface="tinted"
      >
        <PageContainer width="wide">
          <SectionHeading
            className={styles.sectionTitle}
            id="service-needs-title"
            size="section"
            title={servicePageLabels.needsHeading}
          />
          <div className={styles.needsGrid}>
            <ServiceTextList
              entries={service.customerNeeds}
              heading={servicePageLabels.needsLabel}
              id={`service-needs-${service.slug}`}
            />
            <ServiceTextList
              entries={service.typicalChallenges}
              heading={servicePageLabels.challengesLabel}
              id={`service-challenges-${service.slug}`}
            />
          </div>
        </PageContainer>
      </Section>

      {service.offerings.length > 0 ? (
        <Section
          aria-labelledby="service-offerings-title"
          className={styles.offerings}
          surface="white"
        >
          <PageContainer width="wide">
            <div className={styles.sectionHeader}>
              <p className={styles.eyebrow}>
                {servicePageLabels.detailEyebrow}
              </p>
              <SectionHeading
                className={styles.sectionTitle}
                id="service-offerings-title"
                size="section"
                title={servicePageLabels.offeringsHeading}
              />
            </div>
            <ol className={styles.offeringList}>
              {service.offerings.map((offering, index) => (
                <OfferingEntry
                  index={index}
                  key={offering.id}
                  offering={offering}
                />
              ))}
            </ol>
          </PageContainer>
        </Section>
      ) : null}

      <Section
        aria-labelledby="service-applications-title"
        className={styles.applications}
        surface="tinted"
      >
        <PageContainer width="wide">
          <div className={styles.applicationsGrid}>
            {service.practicalApplications.length > 0 ? (
              <div>
                <SectionHeading
                  className={styles.sectionTitle}
                  id="service-applications-title"
                  size="section"
                  title={servicePageLabels.applicationsHeading}
                />
                <ul className={styles.applicationList}>
                  {service.practicalApplications.map((application) => (
                    <li key={application}>{application}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            {relevantAudiences.length > 0 ? (
              <div>
                <SectionHeading
                  className={styles.sectionTitle}
                  id="service-audiences-title"
                  size="section"
                  title={servicePageLabels.audiencesHeading}
                />
                <ul className={styles.audienceList}>
                  {relevantAudiences.map((audience) => (
                    <li key={audience.id}>{audience.name}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </PageContainer>
      </Section>

      <Section
        aria-labelledby="service-approach-title"
        className={styles.approach}
        surface="white"
      >
        <PageContainer width="wide">
          <div className={styles.approachHeader}>
            <SectionHeading
              className={styles.sectionTitle}
              id="service-approach-title"
              size="section"
              title={servicePageLabels.approachHeading}
            />
            <p>{approach.description}</p>
          </div>
          <ol className={styles.stageList}>
            {serviceStages.map((stage) => (
              <li className={styles.stage} key={stage.id}>
                <span aria-hidden="true" className={styles.stageNumber}>
                  {formatNumber(stage.order)}
                </span>
                <h3>{stage.name}</h3>
                <p>{stage.detailedExplanation}</p>
              </li>
            ))}
          </ol>
        </PageContainer>
      </Section>

      {relatedServices.length > 0 || relatedFaqs.length > 0 ? (
        <Section
          aria-label={`${servicePageLabels.relatedHeading} and ${servicePageLabels.faqsHeading}`}
          className={styles.related}
          surface="tinted"
        >
          <PageContainer width="wide">
            <div className={styles.relatedGrid}>
              {relatedServices.length > 0 ? (
                <div>
                  <SectionHeading
                    className={styles.sectionTitle}
                    id={`service-related-${service.slug}`}
                    size="section"
                    title={servicePageLabels.relatedHeading}
                  />
                  <ul className={styles.relatedList}>
                    {relatedServices.map(({ service: related, href }) => (
                      <li key={related.id}>
                        <TextLink
                          aria-label={`Explore ${related.title}`}
                          href={href}
                          trailingIcon={<ArrowIcon />}
                        >
                          {related.title}
                        </TextLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {relatedFaqs.length > 0 ? (
                <div>
                  <SectionHeading
                    className={styles.sectionTitle}
                    id={`service-faqs-${service.slug}`}
                    size="section"
                    title={servicePageLabels.faqsHeading}
                  />
                  <Accordion
                    className={styles.faqAccordion}
                    items={relatedFaqs.map((faq) => ({
                      id: `service-${service.slug}-${faq.id}`,
                      title: faq.question,
                      content: <p>{faq.answer}</p>,
                    }))}
                  />
                </div>
              ) : null}
            </div>
          </PageContainer>
        </Section>
      ) : null}

      <Section
        aria-labelledby="service-contact-title"
        className={styles.contact}
        surface="transparent"
      >
        <PageContainer width="wide">
          <div className={styles.contactLayout}>
            <div>
              <p className={styles.eyebrow}>
                {servicePageLabels.detailEyebrow}
              </p>
              <SectionHeading
                className={styles.contactTitle}
                id="service-contact-title"
                size="section"
                title={servicePageLabels.contactHeading}
              />
              <p className={styles.contactDescription}>
                {servicePageLabels.contactDescription}
              </p>
            </div>
            <div className={styles.contactActions}>
              <Link
                className={styles.primaryAction}
                href={service.enquiryAction.href}
              >
                {service.enquiryAction.label}
                <ArrowIcon />
              </Link>
              <a
                className={styles.emailLink}
                href={`mailto:${generalEmail.address}`}
              >
                {generalEmail.address}
              </a>
            </div>
          </div>
        </PageContainer>
      </Section>
    </div>
  );
}

function ServiceTextList({
  entries,
  heading,
  id,
}: Readonly<{ entries: readonly string[]; heading: string; id: string }>) {
  return (
    <div>
      <h3 className={styles.listHeading} id={id}>
        {heading}
      </h3>
      <ol aria-labelledby={id} className={styles.detailList}>
        {entries.map((entry, index) => (
          <li key={entry}>
            <span aria-hidden="true">{formatNumber(index + 1)}</span>
            <p>{entry}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function OfferingEntry({
  index,
  offering,
}: Readonly<{ index: number; offering: ServiceOffering }>) {
  return (
    <li className={styles.offering}>
      <span aria-hidden="true" className={styles.offeringNumber}>
        {formatNumber(index + 1)}
      </span>
      <div>
        <h3>{offering.title}</h3>
        <p>{offering.summary}</p>
      </div>
    </li>
  );
}

function ServiceArtwork({ service }: ServiceDetailProps) {
  const asset = service.imageReference
    ? getMediaAsset(service.imageReference, `service ${service.slug}`)
    : null;

  if (
    asset &&
    !asset.isPlaceholder &&
    asset.kind === "image" &&
    asset.width !== null &&
    asset.height !== null
  ) {
    return (
      <figure className={styles.artworkFrame}>
        <Image
          alt={asset.alt ?? service.title}
          className={styles.serviceImage}
          fill
          preload
          sizes="(max-width: 48rem) 100vw, (max-width: 80rem) 42vw, 38rem"
          src={asset.src}
        />
      </figure>
    );
  }

  if (
    asset &&
    !asset.isPlaceholder &&
    (asset.kind !== "image" || asset.width === null || asset.height === null)
  ) {
    throw new Error(
      `Service "${service.slug}" must reference a sized image for its artwork.`,
    );
  }

  return <ServiceDiagram variant={service.presentationVariant} />;
}

function ServiceDiagram({
  variant,
}: Readonly<{ variant: Service["presentationVariant"] }>) {
  return (
    <div aria-hidden="true" className={styles.diagram} data-variant={variant}>
      <span className={styles.diagramShapeOne} />
      <span className={styles.diagramShapeTwo} />
      <span className={styles.diagramShapeThree} />
      <span className={styles.diagramShapeFour} />
      <span className={styles.diagramCore} />
    </div>
  );
}

function resolveApproachStages(service: Service): ApproachStage[] {
  return service.approachSlugs.map((slug) => {
    const stage = approach.stages.find((entry) => entry.slug === slug);
    if (!stage) {
      throw new Error(
        `Unknown approach stage "${slug}" for service "${service.slug}".`,
      );
    }

    return stage;
  });
}

function resolveRelevantAudiences(service: Service): CompanyAudience[] {
  const relevantSlugs = new Set(
    industries
      .filter((industry) => industry.relevantServiceSlugs.includes(service.slug))
      .flatMap((industry) => industry.audienceSlugs),
  );

  return company.audiences.filter((audience) =>
    relevantSlugs.has(audience.slug),
  );
}

function resolveRelatedServices(service: Service): RelatedService[] {
  return service.relatedServiceSlugs.map((slug) => {
    const relatedService = services.find((entry) => entry.slug === slug);
    if (!relatedService) {
      throw new Error(
        `Unknown related service "${slug}" for service "${service.slug}".`,
      );
    }

    const href = relatedService.seo.canonicalPath;
    if (!href) {
      throw new Error(
        `Related service "${slug}" has no canonical route.`,
      );
    }

    return { service: relatedService, href };
  });
}

function resolveFaqs(service: Service): FaqEntry[] {
  return service.faqIds.map((id) => {
    const faq = faqs.entries.find((entry) => entry.id === id);
    if (!faq) {
      throw new Error(
        `Unknown FAQ "${id}" for service "${service.slug}".`,
      );
    }

    return faq;
  });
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
