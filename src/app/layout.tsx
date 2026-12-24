import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { siteConfig } from "@/config/site";
import { getMediaAsset, media } from "@/data";
import "./globals.css";

const faviconIcons = media.brand.favicon.map((reference) => {
  const asset = getMediaAsset(reference, "favicon metadata");
  return {
    url: asset.src,
    type: asset.mimeType,
    sizes: `${asset.width}x${asset.height}`,
  };
});
const appleTouchIcon = getMediaAsset(
  media.brand.appleTouchIcon,
  "Apple touch icon metadata",
);

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: siteConfig.metadataBase,
  title: {
    default: siteConfig.title,
    template: siteConfig.titleTemplate,
  },
  description: siteConfig.description,
  icons: {
    icon: faviconIcons,
    apple: [{ url: appleTouchIcon.src, type: appleTouchIcon.mimeType }],
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
