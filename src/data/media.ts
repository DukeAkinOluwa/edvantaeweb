import type {
  MediaAsset,
  MediaAssetReference,
  MediaContent,
} from "@/types/content";
import mediaJson from "./media.json";

export const media: MediaContent = {
  ...mediaJson,
  assets: mediaJson.assets.map((asset) => ({
    ...asset,
    kind: parseMediaKind(asset.kind),
    animation: parseMediaAnimation(asset.animation),
  })),
};

const assetsById = new Map(
  media.assets.map((asset) => [asset.id, asset] as const),
);

export function getMediaAsset(
  reference: MediaAssetReference,
  context = "content",
): MediaAsset {
  const asset = assetsById.get(reference.assetId);

  if (!asset) {
    throw new Error(
      `Unknown media asset "${reference.assetId}" referenced by ${context}.`,
    );
  }

  if (asset.isPlaceholder !== reference.isPlaceholder) {
    throw new Error(
      `Placeholder status mismatch for media asset "${reference.assetId}" referenced by ${context}.`,
    );
  }

  return asset;
}

for (const reference of [
  media.brand.logo,
  media.brand.wordmark,
  media.brand.icon,
  ...media.brand.favicon,
  media.brand.appleTouchIcon,
  ...media.brand.applicationIcons,
]) {
  getMediaAsset(reference, "brand configuration");
}

function parseMediaKind(value: string): MediaAsset["kind"] {
  if (value === "image" || value === "video" || value === "document") {
    return value;
  }

  throw new Error(`Unsupported media kind: ${value}`);
}

function parseMediaAnimation(value: string | null): MediaAsset["animation"] {
  if (value === null || value === "css") {
    return value;
  }

  throw new Error(`Unsupported media animation: ${value}`);
}
