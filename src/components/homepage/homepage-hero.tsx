import { getMediaAsset, homepage } from "@/data";
import type { MediaAsset, MediaAssetReference } from "@/types/content";
import { HomepageHeroClient } from "./homepage-hero-client";

type HeroImage = Readonly<{
  src: string;
  width: number;
  height: number;
  alt: string | null;
  isPlaceholder: boolean;
}>;
type HeroVideo = Pick<MediaAsset, "src" | "mimeType">;

function resolveImage(
  reference: MediaAssetReference | null,
  context: string,
): HeroImage | null {
  if (!reference) {
    return null;
  }

  const asset = getMediaAsset(reference, context);
  if (
    asset.kind !== "image" ||
    asset.width === null ||
    asset.height === null
  ) {
    throw new Error(`Homepage hero image "${asset.id}" is not a sized image.`);
  }

  return {
    src: asset.src,
    width: asset.width,
    height: asset.height,
    alt: asset.alt,
    isPlaceholder: asset.isPlaceholder,
  };
}

function resolveVideo(
  reference: MediaAssetReference | null,
  context: string,
): HeroVideo | null {
  if (!reference) {
    return null;
  }

  const asset = getMediaAsset(reference, context);
  if (asset.kind !== "video") {
    throw new Error(`Homepage hero media "${asset.id}" is not a video.`);
  }

  return { src: asset.src, mimeType: asset.mimeType };
}

export function HomepageHero() {
  const { hero } = homepage;
  const poster = resolveImage(hero.posterImage, "homepage hero poster");
  const mobilePoster = resolveImage(
    hero.mobilePosterImage,
    "homepage mobile hero poster",
  );

  return (
    <HomepageHeroClient
      content={hero}
      fallbackImage={resolveImage(hero.fallback.image, "homepage hero fallback")}
      mobilePoster={mobilePoster}
      mobileVideo={resolveVideo(
        hero.mobileVideoAsset,
        "homepage mobile hero video",
      )}
      poster={poster}
      reducedMotionImage={resolveImage(
        hero.fallback.reducedMotionImage,
        "homepage reduced-motion hero image",
      )}
      video={resolveVideo(hero.videoAsset, "homepage hero video")}
    />
  );
}
