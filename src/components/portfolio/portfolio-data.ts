import { getMediaAsset } from "@/data";
import type {
  MediaAssetReference,
  PortfolioProject,
} from "@/types/content";

export type PortfolioMedia = Readonly<{
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  isPlaceholder: boolean;
}>;

export type PortfolioProjectMedia = Readonly<{
  covers: PortfolioMedia[];
  screenshots: PortfolioMedia[];
}>;

export function hasPortfolioDetailRoute(project: PortfolioProject): boolean {
  const canonicalPath = project.seo.canonicalPath;
  if (!canonicalPath || !project.seo.indexable) {
    return false;
  }

  const expectedPath = `/portfolio/${project.slug}`;
  if (canonicalPath !== expectedPath) {
    throw new Error(
      `Portfolio "${project.slug}" must use "${expectedPath}" as its canonical detail route.`,
    );
  }

  return true;
}

export function resolvePortfolioProjectMedia(
  project: PortfolioProject,
): PortfolioProjectMedia {
  return {
    covers: resolveImages(project.imageReferences, "cover", project),
    screenshots: resolveImages(
      project.screenshotReferences,
      "screenshot",
      project,
    ),
  };
}

function resolveImages(
  references: readonly MediaAssetReference[],
  kind: "cover" | "screenshot",
  project: PortfolioProject,
): PortfolioMedia[] {
  return references.map((reference) => {
    const asset = getMediaAsset(
      reference,
      `portfolio ${kind} ${project.slug}`,
    );

    if (
      asset.kind !== "image" ||
      asset.width === null ||
      asset.height === null
    ) {
      throw new Error(
        `Portfolio ${kind} "${asset.id}" for "${project.slug}" must be a sized image.`,
      );
    }

    return {
      id: asset.id,
      src: asset.src,
      width: asset.width,
      height: asset.height,
      alt: asset.alt ?? project.title,
      isPlaceholder: reference.isPlaceholder || asset.isPlaceholder,
    };
  });
}
