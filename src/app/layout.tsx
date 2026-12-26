import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { siteConfig } from "@/config/site";
import { company, contact, getMediaAsset, media, seo, socials } from "@/data";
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
const organizationLogo = getMediaAsset(
  media.brand.logo,
  "organization structured data logo",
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

const siteUrl = siteConfig.metadataBase?.origin;
const organizationId = siteUrl ? `${siteUrl}/#organization` : undefined;
const websiteId = siteUrl ? `${siteUrl}/#website` : undefined;

const structuredData = siteUrl
  ? {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": organizationId,
          name: company.name,
          url: siteUrl,
          description: seo.defaultDescription,
          logo: new URL(organizationLogo.src, siteUrl).toString(),
          email: contact.emails.find((item) => item.purpose === "general")?.address,
          telephone: contact.telephone || undefined,
          address: {
            "@type": "PostalAddress",
            streetAddress: contact.address.lines.slice(0, -1).join(", "),
            addressLocality: "Lagos",
            addressCountry: "NG",
          },
          contactPoint: contact.emails.map((item) => ({
            "@type": "ContactPoint",
            contactType: item.purpose,
            email: item.address,
          })),
          sameAs: socials.links.map((item) => item.url),
        },
        {
          "@type": "WebSite",
          "@id": websiteId,
          name: company.name,
          url: siteUrl,
          inLanguage: seo.language,
          publisher: { "@id": organizationId },
        },
      ],
    }
  : null;

export const metadata: Metadata = {
  metadataBase: siteConfig.metadataBase,
  applicationName: company.name,
  title: {
    default: siteConfig.title,
    template: siteConfig.titleTemplate,
  },
  description: siteConfig.description,
  keywords: seo.defaultKeywords,
  category: "technology",
  creator: company.name,
  publisher: company.name,
  referrer: "strict-origin-when-cross-origin",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: company.name,
    locale: seo.locale,
    url: siteUrl,
    title: siteConfig.title,
    description: siteConfig.description,
    images: seo.defaultOpenGraphImage
      ? [
          {
            url: getMediaAsset(
              seo.defaultOpenGraphImage,
              "default Open Graph image",
            ).src,
            alt: `${company.name} — ${company.tagline}`,
          },
        ]
      : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: seo.defaultTwitterImage
      ? [getMediaAsset(seo.defaultTwitterImage, "default Twitter image").src]
      : undefined,
  },
  icons: {
    icon: faviconIcons,
    apple: [{ url: appleTouchIcon.src, type: appleTouchIcon.mimeType }],
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={seo.language}
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        {structuredData ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
            }}
          />
        ) : null}
        {children}
      </body>
    </html>
  );
}
