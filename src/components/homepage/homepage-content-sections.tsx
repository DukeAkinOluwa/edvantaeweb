import Image from "next/image";
import { company, getMediaAsset, homepage, services } from "@/data";
import type { MediaAsset, Service } from "@/types/content";
import { PageContainer, Section, SectionHeading, TextLink } from "@/components/ui";
import styles from "./homepage-content-sections.module.css";

type CapabilityImage = Readonly<{
  src: string;
  width: number;
  height: number;
  alt: string | null;
}>;

type HomepageCapability = Readonly<{
  service: Service;
  href: string;
  image: CapabilityImage | null;
}>;

export function HomepageIntroduction() {
  const introduction = homepage.sections.companyIntroduction;

  return (
    <Section
      aria-labelledby="homepage-introduction-title"
      className={styles.introduction}
      spacing="standard"
      surface="white"
    >
      <PageContainer className={styles.introductionContainer} width="wide">
        <div className={styles.introductionGrid}>
          <div className={styles.introductionHeading}>
            <p aria-hidden="true" className={styles.sectionNumber}>
              {formatSectionNumber(introduction.order)}
            </p>
            <SectionHeading
              className={styles.introductionTitle}
              id="homepage-introduction-title"
              size="section"
              title={introduction.heading}
            />
          </div>
          <div className={styles.introductionCopy}>
            <p className={styles.introductionSummary}>{introduction.summary}</p>
            <p className={styles.introductionVision}>{company.vision}</p>
          </div>
        </div>
      </PageContainer>
    </Section>
  );
}

export function HomepageCapabilities() {
  const section = homepage.sections.capabilities;
  const capabilities = resolveHomepageCapabilities();

  return (
    <Section
      aria-labelledby="homepage-capabilities-title"
      className={styles.capabilities}
      spacing="standard"
      surface="tinted"
    >
      <PageContainer className={styles.capabilitiesContainer} width="wide">
        <div className={styles.capabilitiesHeader}>
          <div>
            <p aria-hidden="true" className={styles.sectionNumber}>
              {formatSectionNumber(section.order)}
            </p>
            <SectionHeading
              className={styles.capabilitiesTitle}
              id="homepage-capabilities-title"
              size="section"
              title={section.heading}
            />
          </div>
          <p className={styles.capabilitiesSummary}>{section.summary}</p>
        </div>

        <div className={styles.capabilityList}>
          {capabilities.map((capability, index) => (
            <CapabilityRow
              capability={capability}
              index={index}
              key={capability.service.id}
            />
          ))}
        </div>
      </PageContainer>
    </Section>
  );
}

function CapabilityRow({
  capability,
  index,
}: Readonly<{ capability: HomepageCapability; index: number }>) {
  const { service } = capability;

  return (
    <article
      aria-labelledby={`homepage-capability-${service.slug}`}
      className={styles.capability}
    >
      <div className={styles.capabilityCopy}>
        <div className={styles.capabilityHeading}>
          <span aria-hidden="true" className={styles.capabilityNumber}>
            {formatSectionNumber(index + 1)}
          </span>
          <h3
            className={styles.capabilityTitle}
            id={`homepage-capability-${service.slug}`}
          >
            {service.title}
          </h3>
        </div>
        <p className={styles.capabilitySummary}>{service.summary}</p>
        <p className={styles.capabilityDescription}>{service.description}</p>

        {service.customerNeeds[0] ? (
          <div className={styles.relevance}>
            <p className={styles.detailLabel}>Relevant when</p>
            <p>{service.customerNeeds[0]}</p>
          </div>
        ) : null}

        {service.practicalApplications.length > 0 ? (
          <div className={styles.offerings}>
            <p className={styles.detailLabel}>Selected applications</p>
            <ul className={styles.applicationList}>
              {service.practicalApplications.map((application) => (
                <li key={application}>{application}</li>
              ))}
            </ul>
          </div>
        ) : null}

        <TextLink
          className={styles.serviceLink}
          href={capability.href}
          trailingIcon={
            <svg aria-hidden="true" viewBox="0 0 16 16">
              <path d="M2 8h11m-4-4 4 4-4 4" />
            </svg>
          }
        >
          Explore this capability
        </TextLink>
      </div>

      {capability.image ? (
        <figure className={styles.capabilityVisual}>
          <Image
            alt={capability.image.alt ?? service.title}
            className={styles.capabilityImage}
            height={capability.image.height}
            loading="lazy"
            sizes="(max-width: 48rem) 100vw, (max-width: 80rem) 48vw, 40rem"
            src={capability.image.src}
            width={capability.image.width}
          />
        </figure>
      ) : null}
    </article>
  );
}

function resolveHomepageCapabilities(): HomepageCapability[] {
  return homepage.sections.capabilities.serviceSlugs.map((slug) => {
    const service = services.find((entry) => entry.slug === slug);
    if (!service) {
      throw new Error(`Unknown homepage capability service "${slug}".`);
    }

    const href = service.seo.canonicalPath;
    if (!href) {
      throw new Error(`Homepage capability "${slug}" has no service route.`);
    }

    let image: CapabilityImage | null = null;
    if (service.imageReference) {
      const asset = getMediaAsset(
        service.imageReference,
        `homepage capability ${service.slug}`,
      );
      image = toCapabilityImage(asset, service);
    }

    return { service, href, image };
  });
}

function toCapabilityImage(
  asset: MediaAsset,
  service: Service,
): CapabilityImage {
  if (
    asset.kind !== "image" ||
    asset.width === null ||
    asset.height === null
  ) {
    throw new Error(
      `Homepage capability "${service.slug}" must reference a sized image.`,
    );
  }

  return {
    src: asset.src,
    width: asset.width,
    height: asset.height,
    alt: asset.alt,
  };
}

function formatSectionNumber(order: number): string {
  return String(order).padStart(2, "0");
}
