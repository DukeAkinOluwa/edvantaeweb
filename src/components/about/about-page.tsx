import Link from "next/link";
import {
  about,
  approach,
  company,
  contact,
  leadershipPage,
  seo,
  services,
  values,
} from "@/data";
import type {
  ApproachStage,
  CompanyAudience,
  CompanyCommitment,
  CoreValue,
  Service,
} from "@/types/content";
import {
  Breadcrumbs,
  PageContainer,
  Section,
  SectionHeading,
  TextLink,
} from "@/components/ui";
import styles from "./about-page.module.css";

type ServiceCapability = Readonly<{
  service: Service;
  href: string;
}>;

export function AboutPage() {
  const capabilities = resolveCapabilities();
  const audiences = resolveAudiences();
  const stages = resolveApproachStages();
  const generalEmail = contact.emails.find(
    (email) => email.purpose === "general",
  );
  const leadershipHref = seo.pages.leadership.canonicalPath;

  if (!generalEmail) {
    throw new Error("The About page requires a verified general contact email.");
  }
  if (!leadershipHref) {
    throw new Error("The About page requires a leadership page route.");
  }

  return (
    <>
      <Section
        aria-labelledby="about-page-title"
        className={styles.hero}
        spacing="standard"
        surface="white"
      >
        <PageContainer width="wide">
          <Breadcrumbs
            className={styles.breadcrumbs}
            items={[
              { label: "Home", href: "/" },
              { label: "About", current: true },
            ]}
          />
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>{about.hero.eyebrow}</p>
              <h1 className={styles.heroTitle} id="about-page-title">
                {about.hero.heading}
              </h1>
              <p className={styles.heroIntroduction}>{company.positioning}</p>
              <p className={styles.heroDetail}>{about.hero.detail}</p>
              <TextLink
                className={styles.leadershipLink}
                href={leadershipHref}
                trailingIcon={<ArrowIcon />}
              >
                {leadershipPage.labels.aboutLinkLabel}
              </TextLink>
            </div>
            <div className={styles.heroVisual}>
              <div aria-hidden="true" className={styles.orbit}>
                <span className={styles.orbitInner} />
                <span className={styles.orbitCore} />
              </div>
              <p className={styles.tagline}>{company.tagline}</p>
            </div>
          </div>
        </PageContainer>
      </Section>

      <Section
        aria-labelledby="about-capabilities-title"
        className={styles.capabilities}
        surface="tinted"
      >
        <PageContainer width="wide">
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.eyebrow}>{about.capabilities.eyebrow}</p>
              <SectionHeading
                className={styles.sectionTitle}
                id="about-capabilities-title"
                size="section"
                title={about.capabilities.heading}
              />
            </div>
            <p className={styles.sectionIntroduction}>
              {about.capabilities.description}
            </p>
          </div>
          <ol className={styles.capabilityList}>
            {capabilities.map(({ service, href }, index) => (
              <li className={styles.capability} key={service.id}>
                <span aria-hidden="true" className={styles.itemNumber}>
                  {formatNumber(index + 1)}
                </span>
                <div className={styles.capabilityCopy}>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
                <TextLink
                  aria-label={`Explore ${service.title}`}
                  className={styles.capabilityLink}
                  href={href}
                  trailingIcon={<ArrowIcon />}
                >
                  Explore capability
                </TextLink>
              </li>
            ))}
          </ol>
        </PageContainer>
      </Section>

      <Section
        aria-labelledby="about-purpose-title"
        className={styles.purpose}
        surface="transparent"
      >
        <PageContainer width="wide">
          <div className={styles.purposeGrid}>
            <div>
              <p className={styles.eyebrow}>{about.purpose.eyebrow}</p>
              <SectionHeading
                className={styles.purposeTitle}
                id="about-purpose-title"
                size="section"
                title={about.purpose.heading}
              />
            </div>
            <div className={styles.purposeStatements}>
              <article className={styles.purposeStatement}>
                <h3>{about.purpose.missionLabel}</h3>
                <p>{company.mission}</p>
              </article>
              <article className={styles.purposeStatement}>
                <h3>{about.purpose.visionLabel}</h3>
                <p>{company.vision}</p>
              </article>
            </div>
          </div>
        </PageContainer>
      </Section>

      <Section
        aria-labelledby="about-values-title"
        className={styles.values}
        surface="white"
      >
        <PageContainer width="wide">
          <div className={styles.valuesGrid}>
            <div>
              <p className={styles.eyebrow}>{about.values.eyebrow}</p>
              <SectionHeading
                className={styles.sectionTitle}
                id="about-values-title"
                size="section"
                title={about.values.heading}
              />
              <p className={styles.sectionIntroduction}>
                {about.values.description}
              </p>
            </div>
            <ol className={styles.valueList}>
              {values.map((value, index) => (
                <ValueEntry index={index} key={value.id} value={value} />
              ))}
            </ol>
          </div>
        </PageContainer>
      </Section>

      <Section
        aria-labelledby="about-audiences-title"
        className={styles.audiences}
        surface="tinted"
      >
        <PageContainer width="wide">
          <div className={styles.audienceLayout}>
            <div className={styles.audienceIntroduction}>
              <p className={styles.eyebrow}>{about.audiences.eyebrow}</p>
              <SectionHeading
                className={styles.sectionTitle}
                id="about-audiences-title"
                size="section"
                title={about.audiences.heading}
              />
              <p className={styles.sectionIntroduction}>
                {about.audiences.description}
              </p>
            </div>
            <ul className={styles.audienceList}>
              {audiences.map((audience) => (
                <li key={audience.id}>{audience.name}</li>
              ))}
            </ul>
          </div>
        </PageContainer>
      </Section>

      <Section
        aria-labelledby="about-approach-title"
        className={styles.approach}
        surface="white"
      >
        <PageContainer width="wide">
          <div className={styles.approachHeader}>
            <div>
              <p className={styles.eyebrow}>{about.approach.eyebrow}</p>
              <SectionHeading
                className={styles.sectionTitle}
                id="about-approach-title"
                size="section"
                title={about.approach.heading}
              />
            </div>
            <p className={styles.sectionIntroduction}>
              {about.approach.description}
            </p>
          </div>
          <ol className={styles.stageList}>
            {stages.map((stage) => (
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

      <Section
        aria-labelledby="about-commitments-title"
        className={styles.commitments}
        surface="tinted"
      >
        <PageContainer width="wide">
          <div className={styles.commitmentsGrid}>
            <div>
              <p className={styles.eyebrow}>{about.commitments.eyebrow}</p>
              <SectionHeading
                className={styles.sectionTitle}
                id="about-commitments-title"
                size="section"
                title={about.commitments.heading}
              />
              <p className={styles.sectionIntroduction}>
                {about.commitments.description}
              </p>
              <ul className={styles.commitmentList}>
                {company.about.commitments.map((commitment) => (
                  <CommitmentEntry
                    commitment={commitment}
                    key={commitment.id}
                  />
                ))}
              </ul>
            </div>
            <aside
              aria-labelledby="about-corporate-title"
              className={styles.corporateIdentity}
            >
              <p className={styles.eyebrow}>
                {about.corporateIdentity.eyebrow}
              </p>
              <h2 id="about-corporate-title">{company.name}</h2>
              <dl className={styles.corporateFacts}>
                <div>
                  <dt>{about.corporateIdentity.registrationLabel}</dt>
                  <dd>{company.registrationNumber}</dd>
                </div>
                <div>
                  <dt>{about.corporateIdentity.officeLabel}</dt>
                  <dd>{contact.address.formatted}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </PageContainer>
      </Section>

      <Section
        aria-labelledby="about-contact-title"
        className={styles.contactCta}
        surface="transparent"
      >
        <PageContainer width="wide">
          <div className={styles.contactLayout}>
            <div>
              <p className={styles.eyebrow}>{about.contact.eyebrow}</p>
              <SectionHeading
                className={styles.contactTitle}
                id="about-contact-title"
                size="section"
                title={about.contact.heading}
              />
              <p className={styles.contactDescription}>
                {about.contact.description}
              </p>
            </div>
            <div className={styles.contactActions}>
              <Link
                className={styles.primaryAction}
                href={company.about.contactAction.href}
              >
                {company.about.contactAction.label}
                <ArrowIcon />
              </Link>
              <a
                className={styles.secondaryAction}
                href={`mailto:${generalEmail.address}`}
              >
                {generalEmail.address}
              </a>
            </div>
          </div>
        </PageContainer>
      </Section>
    </>
  );
}

function ValueEntry({
  index,
  value,
}: Readonly<{ index: number; value: CoreValue }>) {
  return (
    <li className={styles.value}>
      <span aria-hidden="true" className={styles.itemNumber}>
        {formatNumber(index + 1)}
      </span>
      <div>
        <h3>{value.name}</h3>
        <p>{value.description}</p>
      </div>
    </li>
  );
}

function CommitmentEntry({
  commitment,
}: Readonly<{ commitment: CompanyCommitment }>) {
  return (
    <li className={styles.commitment}>
      <h3>{commitment.title}</h3>
      <p>{commitment.summary}</p>
    </li>
  );
}

function resolveCapabilities(): ServiceCapability[] {
  return services.map((service) => {
    const href = service.seo.canonicalPath;
    if (!href) {
      throw new Error(
        `The About page requires a route for "${service.slug}".`,
      );
    }

    return { service, href };
  });
}

function resolveAudiences(): CompanyAudience[] {
  return company.about.audienceSlugs.map((slug) => {
    const audience = company.audiences.find((entry) => entry.slug === slug);
    if (!audience) {
      throw new Error(`Unknown About page audience "${slug}".`);
    }

    return audience;
  });
}

function resolveApproachStages(): ApproachStage[] {
  return company.about.approachSlugs.map((slug) => {
    const stage = approach.stages.find((entry) => entry.slug === slug);
    if (!stage) {
      throw new Error(`Unknown About page approach stage "${slug}".`);
    }

    return stage;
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
