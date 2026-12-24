import Link from "next/link";
import {
  contact,
  navigation,
  serviceOverview,
  servicePageLabels,
  services,
} from "@/data";
import type { Service } from "@/types/content";
import {
  Breadcrumbs,
  PageContainer,
  Section,
  SectionHeading,
  TextLink,
} from "@/components/ui";
import styles from "./services-overview.module.css";

type ServiceLink = Readonly<{
  service: Service;
  href: string;
}>;

export function ServicesOverviewPage() {
  const serviceLinks = resolveServiceLinks();
  const servicesNavigation = navigation.primary.find(
    (item) => item.id === "services",
  );
  const homeNavigation = navigation.primary.find((item) => item.id === "home");
  const generalEmail = contact.emails.find(
    (email) => email.purpose === "general",
  );

  if (!servicesNavigation || !homeNavigation || !generalEmail) {
    throw new Error(
      "The services overview requires configured home, services and general contact entries.",
    );
  }

  return (
    <>
      <Section
        aria-labelledby="services-overview-title"
        className={styles.hero}
        surface="white"
      >
        <PageContainer width="wide">
          <Breadcrumbs
            className={styles.breadcrumbs}
            items={[
              { label: homeNavigation.label, href: homeNavigation.href },
              { label: servicesNavigation.label, current: true },
            ]}
          />
          <div className={styles.heroGrid}>
            <div>
              <p className={styles.eyebrow}>{serviceOverview.eyebrow}</p>
              <h1 className={styles.heroTitle} id="services-overview-title">
                {serviceOverview.heading}
              </h1>
              <p className={styles.heroIntroduction}>
                {serviceOverview.introduction}
              </p>
            </div>
            <p className={styles.relationship}>
              {serviceOverview.relationship}
            </p>
          </div>
        </PageContainer>
      </Section>

      <Section
        aria-label={servicesNavigation.label}
        className={styles.serviceSection}
        surface="tinted"
      >
        <PageContainer width="wide">
          <ol className={styles.serviceList}>
            {serviceLinks.map(({ service, href }, index) => (
              <li className={styles.serviceRow} key={service.id}>
                <span aria-hidden="true" className={styles.serviceNumber}>
                  {formatNumber(index + 1)}
                </span>
                <div className={styles.serviceCopy}>
                  <h2>{service.title}</h2>
                  <p>{service.summary}</p>
                </div>
                <TextLink
                  aria-label={`${servicePageLabels.exploreService} ${service.title}`}
                  className={styles.serviceLink}
                  href={href}
                  trailingIcon={<ArrowIcon />}
                >
                  {servicePageLabels.exploreService}
                </TextLink>
              </li>
            ))}
          </ol>
        </PageContainer>
      </Section>

      <Section
        aria-labelledby="services-overview-contact-title"
        className={styles.contactSection}
        surface="transparent"
      >
        <PageContainer width="wide">
          <div className={styles.contactLayout}>
            <div>
              <SectionHeading
                className={styles.contactTitle}
                id="services-overview-contact-title"
                size="section"
                title={servicePageLabels.overviewContactHeading}
              />
              <p className={styles.contactDescription}>
                {servicePageLabels.overviewContactDescription}
              </p>
            </div>
            <div className={styles.contactActions}>
              <Link
                className={styles.primaryAction}
                href={navigation.cta.href}
              >
                {navigation.cta.label}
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
    </>
  );
}

function resolveServiceLinks(): ServiceLink[] {
  return services.map((service) => {
    const href = service.seo.canonicalPath;
    if (!href) {
      throw new Error(
        `The services overview requires a route for "${service.slug}".`,
      );
    }

    return { service, href };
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
