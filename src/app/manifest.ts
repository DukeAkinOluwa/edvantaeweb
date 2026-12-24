import type { MetadataRoute } from "next";
import { company, getMediaAsset, media, seo } from "@/data";

export default function manifest(): MetadataRoute.Manifest {
  const icons = media.brand.applicationIcons.map((reference) => {
    const asset = getMediaAsset(reference, "web app manifest");

    return {
      src: asset.src,
      sizes: `${asset.width}x${asset.height}`,
      type: asset.mimeType,
    };
  });

  return {
    name: company.name,
    short_name: company.name,
    description: seo.defaultDescription,
    start_url: "/",
    display: "standalone",
    icons,
  };
}
