import Image from "next/image";
import Link from "next/link";
import { portfolio, portfolioPage, seo, services } from "@/data";
import type {
  PortfolioPageContent,
  PortfolioProject,
  Service,
} from "@/types/content";
import {
  Breadcrumbs,
  PageContainer,
  Section,
  TextLink,
} from "@/components/ui";
import {
  hasPortfolioDetailRoute,
  resolvePortfolioProjectMedia,
  type PortfolioMedia,
} from "./portfolio-data";
import styles from "./portfolio-detail.module.css";

export function PortfolioDetailPage({
  project,
}: Readonly<{ project: PortfolioProject }>) {
  const labels = portfolioPage.labels;
  const portfolioPath = seo.pages.portfolio.canonicalPath;
  if (!portfolioPath) {
    throw new Error("Portfolio detail pages require an overview route.");
  }

  const projectMedia = resolvePortfolioProjectMedia(project);
  const primaryImage =
    projectMedia.covers.find((image) => !image.isPlaceholder) ??
    projectMedia.screenshots.find((image) => !image.isPlaceholder) ??
    projectMedia.covers[0] ??
    projectMedia.screenshots[0] ??
    null;
  const screenshots = projectMedia.screenshots.filter(
    (image) => !image.isPlaceholder && image.id !== primaryImage?.id,
  );
  const relevantServices = resolveServices(project);
  const relatedProjects = resolveRelatedProjects(project);

  return (
    <>
      <Section
        aria-labelledby={`portfolio-project-${project.slug}`}
        className={styles.hero}
        spacing="standard"
        surface="white"
      >
        <PageContainer width="wide">
          <Breadcrumbs
            className={styles.breadcrumbs}
            items={[
              { label: labels.breadcrumbHome, href: "/" },
              { label: labels.breadcrumbPortfolio, href: portfolioPath },
              { label: project.title, current: true },
            ]}
          />
          <div className={styles.heroLayout}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>{project.category}</p>
              <h1
                className={styles.heroTitle}
                id={`portfolio-project-${project.slug}`}
              >
                {project.title}
              </h1>
              <p className={styles.projectIntroduction}>
                {project.shortDescription}
              </p>
              <p className={styles.projectDescription}>
                {project.detailedDescription}
              </p>
              {project.externalUrl ? (
                <a
                  aria-label={`${labels.officialWebsite}: ${project.title} (opens in a new tab)`}
                  className={styles.officialLink}
                  href={project.externalUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {labels.officialWebsite}
                  <ExternalIcon />
                </a>
              ) : null}
            </div>

            {project.clientName ? (
              <aside aria-label={labels.client} className={styles.clientNote}>
                <span>{labels.client}</span>
                <p>{project.clientName}</p>
              </aside>
            ) : null}
          </div>
        </PageContainer>
      </Section>

      <Section className={styles.mediaSection} spacing="compact" surface="tinted">
        <PageContainer width="wide">
          {primaryImage ? (
            <PortfolioImage
              image={primaryImage}
              labels={labels}
              variant="primary"
            />
          ) : (
            <p className={styles.mediaUnavailable}>
              {labels.mediaUnavailable}
            </p>
          )}
        </PageContainer>
      </Section>

      {project.capabilities.length > 0 ? (
        <Section
          aria-labelledby="portfolio-capabilities-title"
          className={styles.capabilitiesSection}
          surface="white"
        >
          <PageContainer width="wide">
            <div className={styles.editorialGrid}>
              <h2
                className={styles.sectionTitle}
                id="portfolio-capabilities-title"
              >
                {labels.capabilities}
              </h2>
              <ol className={styles.capabilityList}>
                {project.capabilities.map((capability, index) => (
                  <li key={capability}>
                    <span aria-hidden="true">{formatNumber(index + 1)}</span>
                    <p>{capability}</p>
                  </li>
                ))}
              </ol>
            </div>
          </PageContainer>
        </Section>
      ) : null}

      {project.verifiedOutcomes.length > 0 ? (
        <Section
          aria-labelledby="portfolio-outcomes-title"
          className={styles.outcomesSection}
          surface="tinted"
        >
          <PageContainer width="wide">
            <div className={styles.editorialGrid}>
              <h2 className={styles.sectionTitle} id="portfolio-outcomes-title">
                {labels.outcomes}
              </h2>
              <ul className={styles.outcomeList}>
                {project.verifiedOutcomes.map((outcome) => (
                  <li key={outcome}>{outcome}</li>
                ))}
              </ul>
            </div>
          </PageContainer>
        </Section>
      ) : null}

      {relevantServices.length > 0 ? (
        <Section
          aria-labelledby="portfolio-services-title"
          className={styles.servicesSection}
          surface={project.verifiedOutcomes.length > 0 ? "white" : "tinted"}
        >
          <PageContainer width="wide">
            <div className={styles.editorialGrid}>
              <h2 className={styles.sectionTitle} id="portfolio-services-title">
                {labels.services}
              </h2>
              <ul className={styles.serviceList}>
                {relevantServices.map((service) => {
                  const href = service.seo.canonicalPath;
                  if (!href) {
                    throw new Error(
                      `Portfolio "${project.slug}" references service "${service.slug}" without a route.`,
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
          </PageContainer>
        </Section>
      ) : null}

      {project.screenshotReferences.length > 0 ? (
        <Section
          aria-labelledby="portfolio-screenshots-title"
          className={styles.screenshotsSection}
          surface="white"
        >
          <PageContainer width="wide">
            <h2
              className={styles.sectionTitle}
              id="portfolio-screenshots-title"
            >
              {labels.screenshots}
            </h2>
            {screenshots.length > 0 ? (
              <div className={styles.screenshotGrid}>
                {screenshots.map((image) => (
                  <PortfolioImage
                    image={image}
                    key={image.id}
                    labels={labels}
                    variant="screenshot"
                  />
                ))}
              </div>
            ) : (
              <p className={styles.screenshotsUnavailable}>
                {labels.screenshotsUnavailable}
              </p>
            )}
          </PageContainer>
        </Section>
      ) : null}

      {relatedProjects.length > 0 ? (
        <Section
          aria-labelledby="portfolio-related-title"
          className={styles.relatedSection}
          surface="tinted"
        >
          <PageContainer width="wide">
            <h2 className={styles.sectionTitle} id="portfolio-related-title">
              {labels.relatedEntries}
            </h2>
            <ul className={styles.relatedList}>
              {relatedProjects.map((relatedProject) => {
                const href = hasPortfolioDetailRoute(relatedProject)
                  ? relatedProject.seo.canonicalPath
                  : null;

                return (
                  <li key={relatedProject.id}>
                    {href ? (
                      <Link href={href}>
                        <span>{relatedProject.category}</span>
                        <strong>{relatedProject.title}</strong>
                        <span>{relatedProject.shortDescription}</span>
                      </Link>
                    ) : (
                      <div>
                        <span>{relatedProject.category}</span>
                        <strong>{relatedProject.title}</strong>
                        <span>{relatedProject.shortDescription}</span>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </PageContainer>
        </Section>
      ) : null}

      <Section className={styles.returnSection} spacing="compact" surface="white">
        <PageContainer width="wide">
          <TextLink href={portfolioPath}>{labels.backToPortfolio}</TextLink>
        </PageContainer>
      </Section>
    </>
  );
}

function PortfolioImage({
  image,
  labels,
  variant,
}: Readonly<{
  image: PortfolioMedia;
  labels: PortfolioPageContent["labels"];
  variant: "primary" | "screenshot";
}>) {
  return (
    <figure
      className={[
        styles.projectImage,
        variant === "screenshot" ? styles.screenshotImage : "",
        image.isPlaceholder ? styles.placeholderImage : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Image
        alt={image.alt}
        height={image.height}
        loading="lazy"
        sizes={
          variant === "primary"
            ? "(max-width: 48rem) 100vw, 90vw"
            : "(max-width: 48rem) 100vw, 45vw"
        }
        src={image.src}
        unoptimized={image.src.endsWith(".svg")}
        width={image.width}
      />
      {image.isPlaceholder ? (
        <figcaption>{labels.placeholderDisclosure}</figcaption>
      ) : null}
    </figure>
  );
}

function resolveServices(project: PortfolioProject): Service[] {
  return project.relevantServiceSlugs.map((slug) => {
    const service = services.find((entry) => entry.slug === slug);
    if (!service) {
      throw new Error(
        `Portfolio "${project.slug}" references unknown service "${slug}".`,
      );
    }

    return service;
  });
}

function resolveRelatedProjects(project: PortfolioProject): PortfolioProject[] {
  return project.relatedProjectIds.map((id) => {
    const relatedProject = portfolio.find((entry) => entry.id === id);
    if (!relatedProject) {
      throw new Error(
        `Portfolio "${project.slug}" references unknown related entry "${id}".`,
      );
    }

    return relatedProject;
  });
}

function formatNumber(value: number): string {
  return String(value).padStart(2, "0");
}

function ExternalIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16">
      <path d="M4 12 12 4M5 4h7v7" />
    </svg>
  );
}
