import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dataDirectory = join(projectRoot, "src", "data");
const publicDirectory = resolve(projectRoot, "public");
const media = JSON.parse(
  readFileSync(join(dataDirectory, "media.json"), "utf8"),
);
const assetsById = new Map();

for (const asset of media.assets) {
  if (assetsById.has(asset.id)) {
    throw new Error(`Duplicate media asset ID: ${asset.id}`);
  }

  assetsById.set(asset.id, asset);
  validateAssetFile(asset);
}

let referenceCount = 0;
for (const filename of readdirSync(dataDirectory)) {
  if (!filename.endsWith(".json")) continue;
  const content = JSON.parse(
    readFileSync(join(dataDirectory, filename), "utf8"),
  );
  validateReferences(content, filename);
}

console.log(
  `Validated ${assetsById.size} media assets and ${referenceCount} media references.`,
);

function validateReferences(value, filename) {
  if (Array.isArray(value)) {
    for (const entry of value) validateReferences(entry, filename);
    return;
  }

  if (!value || typeof value !== "object") return;

  if (
    typeof value.assetId === "string" &&
    typeof value.isPlaceholder === "boolean"
  ) {
    referenceCount += 1;
    const asset = assetsById.get(value.assetId);
    if (!asset) {
      throw new Error(
        `Unknown media asset "${value.assetId}" in ${filename}.`,
      );
    }
    if (asset.isPlaceholder !== value.isPlaceholder) {
      throw new Error(
        `Placeholder flag mismatch for "${value.assetId}" in ${filename}.`,
      );
    }
  }

  for (const child of Object.values(value)) {
    validateReferences(child, filename);
  }
}

function validateAssetFile(asset) {
  if (!asset.src.startsWith("/") || asset.src.includes("\\")) {
    throw new Error(`Media asset "${asset.id}" has an invalid public path.`);
  }

  const filePath = resolve(publicDirectory, `.${asset.src}`);
  if (!filePath.startsWith(`${publicDirectory}${sep}`)) {
    throw new Error(`Media asset "${asset.id}" escapes the public directory.`);
  }
  if (!statSync(filePath, { throwIfNoEntry: false })?.isFile()) {
    throw new Error(
      `Media asset "${asset.id}" is missing its file: ${asset.src}`,
    );
  }

  if (asset.kind === "image") {
    if (!Number.isInteger(asset.width) || !Number.isInteger(asset.height)) {
      throw new Error(`Image "${asset.id}" needs configured dimensions.`);
    }

    const bytes = readFileSync(filePath);
    const actual = readImageDimensions(asset.mimeType, bytes);
    if (actual.width !== asset.width || actual.height !== asset.height) {
      throw new Error(
        `Image dimensions do not match for "${asset.id}": expected ${asset.width}x${asset.height}, found ${actual.width}x${actual.height}.`,
      );
    }
  }

  if (asset.kind === "document" && asset.mimeType === "application/pdf") {
    if (!readFileSync(filePath).subarray(0, 5).equals(Buffer.from("%PDF-"))) {
      throw new Error(`PDF asset "${asset.id}" has an invalid file header.`);
    }
  }
}

function readImageDimensions(mimeType, bytes) {
  if (
    mimeType === "image/png" &&
    bytes.length >= 24 &&
    bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
  ) {
    return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
  }

  if (mimeType === "image/jpeg") {
    return readJpegDimensions(bytes);
  }

  if (mimeType === "image/svg+xml") {
    const svg = bytes.toString("utf8");
    const viewBox = svg.match(/viewBox=["']([^"']+)["']/i);
    if (viewBox) {
      const [, , width, height] = viewBox[1]
        .trim()
        .split(/[\s,]+/)
        .map(Number);
      if (Number.isFinite(width) && Number.isFinite(height)) {
        return { width, height };
      }
    }

    const width = svg.match(/\bwidth=["']([\d.]+)(?:px)?["']/i);
    const height = svg.match(/\bheight=["']([\d.]+)(?:px)?["']/i);
    if (width && height) {
      return { width: Number(width[1]), height: Number(height[1]) };
    }
  }

  throw new Error(`Unable to read dimensions for ${mimeType} media.`);
}

function readJpegDimensions(bytes) {
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) {
    throw new Error("Invalid JPEG image header.");
  }

  const startOfFrameMarkers = new Set([
    0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce,
    0xcf,
  ]);
  let offset = 2;

  while (offset < bytes.length) {
    if (bytes[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    while (bytes[offset] === 0xff) offset += 1;
    const marker = bytes[offset];
    offset += 1;
    if (marker === 0xd9 || marker === 0xda) break;
    if (
      marker === 0x01 ||
      (marker >= 0xd0 && marker <= 0xd8)
    ) {
      continue;
    }

    const segmentLength = bytes.readUInt16BE(offset);
    if (startOfFrameMarkers.has(marker)) {
      return {
        height: bytes.readUInt16BE(offset + 3),
        width: bytes.readUInt16BE(offset + 5),
      };
    }
    offset += segmentLength;
  }

  throw new Error("Unable to read JPEG dimensions.");
}
