import Image from "next/image";
import { getMediaAsset, homepage, portfolio } from "@/data";
import type {
  MediaAsset,
  MediaAssetReference,
  PortfolioProject,
} from "@/types/content";
import { PageContainer, Section, SectionHeading } from "@/components/ui";
import styles from "./homepage-featured-portfolio.module.css";

type PortfolioImage = Readonly<{
  asset: MediaAsset;
}>;

type FeaturedProject = Readonly<{
  project: PortfolioProject;
  primaryImage: PortfolioImage | null;
  genuineScreenshots: PortfolioImage[];
}>;

export function HomepageFeaturedPortfolio() {
  const section = homepage.sections.featuredPortfolio;
  const projects = resolveFeaturedProjects();

  return (
    <Section
      aria-labelledby="homepage-portfolio-title"
      className={styles.portfolio}
      spacing="standard"
      surface="white"
    >
      <PageContainer className={styles.portfolioContainer} width="wide">
        <header className={styles.portfolioHeader}>
          <div>
            <p aria-hidden="true" className={styles.sectionNumber}>
              {formatSectionNumber(section.order)}
            </p>
            <SectionHeading
              className={styles.portfolioHeading}
              id="homepage-portfolio-title"
              size="section"
              title={section.heading}
            />
          </div>
          <p className={styles.portfolioSummary}>{section.summary}</p>
        </header>

        <div className={styles.projectList}>
          {projects.map((featuredProject) => (
            <FeaturedProjectRow
              featuredProject={featuredProject}
              key={featuredProject.project.id}
            />
          ))}
        </div>
      </PageContainer>
    </Section>
  );
}

function FeaturedProjectRow({
  featuredProject,
}: Readonly<{ featuredProject: FeaturedProject }>) {
  const { project } = featuredProject;

  return (
    <article
      aria-labelledby={`homepage-portfolio-${project.slug}`}
      className={styles.project}
    >
      <div className={styles.projectMedia}>
        {featuredProject.primaryImage ? (
          <ProjectImage
            image={featuredProject.primaryImage}
            project={project}
          />
        ) : (
          <div className={styles.mediaUnavailable}>
            Product imagery will be added when approved assets are available.
          </div>
        )}

        {featuredProject.genuineScreenshots.length > 0 ? (
          <div
            aria-label={`${project.title} product screenshots`}
            className={styles.screenshotList}
          >
            {featuredProject.genuineScreenshots.map((image) => (
              <ProjectImage
                image={image}
                key={image.asset.id}
                project={project}
              />
            ))}
          </div>
        ) : null}
      </div>

      <div className={styles.projectCopy}>
        <p className={styles.projectEyebrow}>{project.category}</p>
        <h3 className={styles.projectTitle} id={`homepage-portfolio-${project.slug}`}>
          {project.title}
        </h3>
        <p className={styles.projectIntroduction}>
          {project.detailedDescription}
        </p>

        {project.capabilities.length > 0 ? (
          <ul
            aria-label={`${project.title} verified capabilities`}
            className={styles.capabilityList}
          >
            {project.capabilities.map((capability) => (
              <li key={capability}>{capability}</li>
            ))}
          </ul>
        ) : null}

        {project.externalUrl ? (
          <a
            aria-label={`Visit the official ${project.title} website (opens in a new tab)`}
            className={styles.projectLink}
            href={project.externalUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            Visit the official {project.title} website
            <svg aria-hidden="true" viewBox="0 0 16 16">
              <path d="M4 12 12 4M5 4h7v7" />
            </svg>
          </a>
        ) : null}
      </div>
    </article>
  );
}

function ProjectImage({
  image,
  project,
}: Readonly<{
  image: PortfolioImage;
  project: PortfolioProject;
}>) {
  const { asset } = image;

  if (asset.width === null || asset.height === null) {
    throw new Error(
      `Homepage portfolio image "${asset.id}" for "${project.slug}" must have dimensions.`,
    );
  }

  return (
    <figure
      className={[
        styles.projectFigure,
        asset.isPlaceholder ? styles.placeholderFigure : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Image
        alt={asset.alt ?? project.title}
        className={styles.projectImage}
        height={asset.height}
        loading="lazy"
        sizes="(max-width: 48rem) 100vw, (max-width: 80rem) 56vw, 52rem"
        src={asset.src}
        width={asset.width}
      />
    </figure>
  );
}

function resolveFeaturedProjects(): FeaturedProject[] {
  return homepage.sections.featuredPortfolio.projectIds.map((id) => {
    const project = portfolio.find((entry) => entry.id === id);
    if (!project) {
      throw new Error(`Unknown homepage featured portfolio project "${id}".`);
    }

    if (!project.featured) {
      throw new Error(
        `Homepage portfolio project "${id}" must be marked as featured.`,
      );
    }

    const images = resolveProjectImages(project);
    const genuineScreenshots = images.screenshots.filter(
      ({ asset }) => !asset.isPlaceholder,
    );

    return {
      project,
      primaryImage:
        genuineScreenshots[0] ??
        images.coverImages[0] ??
        images.screenshots[0] ??
        null,
      genuineScreenshots: genuineScreenshots.slice(1),
    };
  });
}

function resolveProjectImages(project: PortfolioProject): {
  coverImages: PortfolioImage[];
  screenshots: PortfolioImage[];
} {
  const resolveImages = (
    references: readonly MediaAssetReference[],
    type: "cover" | "screenshot",
  ) =>
    references.map((reference) => {
      const asset = getMediaAsset(
        reference,
        `homepage portfolio ${type} ${project.slug}`,
      );
      if (asset.kind !== "image") {
        throw new Error(
          `Homepage portfolio ${type} "${asset.id}" for "${project.slug}" must be an image.`,
        );
      }

      return { asset };
    });

  return {
    coverImages: resolveImages(project.imageReferences, "cover"),
    screenshots: resolveImages(project.screenshotReferences, "screenshot"),
  };
}

function formatSectionNumber(order: number): string {
  return String(order).padStart(2, "0");
}
