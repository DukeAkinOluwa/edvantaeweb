"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { getMediaAsset, homepage, services } from "@/data";
import type { MediaAsset, Service } from "@/types/content";
import { PageContainer, Section, SectionHeading, TextLink } from "@/components/ui";
import styles from "./homepage-content-sections.module.css";

type CapabilityImage = Readonly<{
  src: string;
  width: number;
  height: number;
  alt: string | null;
}>;

type HomepageCapability = Readonly<{
  service: Service;
  href: string;
  image: CapabilityImage | null;
}>;

export function HomepageCapabilities() {
  const section = homepage.sections.capabilities;
  const capabilities = resolveHomepageCapabilities();

  return (
    <Section
      aria-labelledby="homepage-capabilities-title"
      className={styles.capabilities}
      spacing="standard"
      surface="tinted"
    >
      <PageContainer className={styles.capabilitiesContainer} width="wide">
        <div className={styles.capabilitiesHeader}>
          <div>
            <p aria-hidden="true" className={styles.sectionNumber}>
              {formatSectionNumber(section.order)}
            </p>
            <SectionHeading
              className={styles.capabilitiesTitle}
              id="homepage-capabilities-title"
              size="section"
              title={section.heading}
            />
          </div>
          <p className={styles.capabilitiesSummary}>{section.summary}</p>
        </div>

        <CapabilityCards capabilities={capabilities} />
      </PageContainer>
    </Section>
  );
}

function CapabilityCards({
  capabilities,
}: Readonly<{ capabilities: HomepageCapability[] }>) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const mobileQuery = window.matchMedia("(max-width: 48rem)");
    if (!mobileQuery.matches) return;

    const cards = Array.from(
      track.querySelectorAll<HTMLElement>("[data-mobile-card]"),
    );
    if (cards.length === 0) return;

    const cycleCount = 3;
    const segmentWidth = track.scrollWidth / cycleCount;
    let isAdjustingScroll = false;
    let rafId = 0;

    if (segmentWidth > 0 && track.scrollLeft === 0) {
      isAdjustingScroll = true;
      track.scrollLeft = segmentWidth;
      requestAnimationFrame(() => {
        isAdjustingScroll = false;
      });
    }

    const updateScales = () => {
      rafId = 0;
      const trackRect = track.getBoundingClientRect();
      const trackCenter = trackRect.left + trackRect.width / 2;
      const maxDistance = Math.max(trackRect.width * 0.65, 1);

      for (const card of cards) {
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.left + rect.width / 2;
        const distance = Math.min(Math.abs(trackCenter - cardCenter), maxDistance);
        const proximity = 1 - distance / maxDistance;
        const scale = 0.92 + proximity * 0.08;
        card.style.setProperty("--card-scale", scale.toFixed(3));
      }
    };

    const handleScroll = () => {
      if (!isAdjustingScroll && segmentWidth > 0) {
        if (track.scrollLeft < segmentWidth * 0.35) {
          isAdjustingScroll = true;
          track.scrollLeft += segmentWidth;
          requestAnimationFrame(() => {
            isAdjustingScroll = false;
          });
        } else if (track.scrollLeft > segmentWidth * 1.65) {
          isAdjustingScroll = true;
          track.scrollLeft -= segmentWidth;
          requestAnimationFrame(() => {
            isAdjustingScroll = false;
          });
        }
      }

      if (!rafId) {
        rafId = requestAnimationFrame(updateScales);
      }
    };

    updateScales();
    track.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateScales, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      track.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateScales);
    };
  }, [capabilities.length]);

  const loopedCapabilities = [
    ...capabilities,
    ...capabilities,
    ...capabilities,
  ];

  const desktopCount = Math.min(Math.max(capabilities.length, 1), 3);

  return (
    <>
      {/* Desktop: flexible row (1, 2, or 3 cards) */}
      <div
        className={styles.capabilityGrid}
        data-count={desktopCount}
      >
        {capabilities.map((capability) => (
          <CapabilityCard
            capability={capability}
            key={capability.service.id}
          />
        ))}
      </div>

      {/* Mobile: infinitely looped side-scroll rail with peeking neighbors & center scaling */}
      <div
        aria-label="Capabilities carousel"
        className={styles.capabilityRail}
        ref={trackRef}
        role="region"
      >
        {loopedCapabilities.map((capability, index) => {
          const isClone =
            index < capabilities.length || index >= capabilities.length * 2;

          return (
            <CapabilityCard
              ariaHiddenClone={isClone}
              capability={capability}
              isMobileCard
              key={`${capability.service.id}-${index}`}
            />
          );
        })}
      </div>
    </>
  );
}

function CapabilityCard({
  capability,
  isMobileCard = false,
  ariaHiddenClone = false,
}: Readonly<{
  capability: HomepageCapability;
  isMobileCard?: boolean;
  ariaHiddenClone?: boolean;
}>) {
  const { service } = capability;
  const headingId = isMobileCard
    ? undefined
    : `homepage-capability-${service.slug}`;

  return (
    <article
      aria-hidden={ariaHiddenClone || undefined}
      aria-labelledby={headingId}
      className={styles.capabilityCard}
      data-mobile-card={isMobileCard ? "" : undefined}
    >
      {capability.image ? (
        <figure className={styles.capabilityVisual}>
          <Image
            alt={ariaHiddenClone ? "" : (capability.image.alt ?? service.title)}
            className={styles.capabilityImage}
            height={capability.image.height}
            loading="lazy"
            sizes="(max-width: 48rem) 76vw, (max-width: 80rem) 32vw, 26rem"
            src={capability.image.src}
            width={capability.image.width}
          />
        </figure>
      ) : null}

      <div className={styles.capabilityBody}>
        <h3 className={styles.capabilityTitle} id={headingId}>
          {service.title}
        </h3>
        <p className={styles.capabilityDescription}>{service.description}</p>

        <TextLink
          className={styles.serviceLink}
          href={capability.href}
          trailingIcon={
            <svg aria-hidden="true" viewBox="0 0 16 16">
              <path d="M2 8h11m-4-4 4 4-4 4" />
            </svg>
          }
        >
          Explore this capability
        </TextLink>
      </div>
    </article>
  );
}

function resolveHomepageCapabilities(): HomepageCapability[] {
  return homepage.sections.capabilities.serviceSlugs.map((slug) => {
    const service = services.find((entry) => entry.slug === slug);
    if (!service) {
      throw new Error(`Unknown homepage capability service "${slug}".`);
    }

    const href = service.seo.canonicalPath;
    if (!href) {
      throw new Error(`Homepage capability "${slug}" has no service route.`);
    }

    let image: CapabilityImage | null = null;
    if (service.imageReference) {
      const asset = getMediaAsset(
        service.imageReference,
        `homepage capability ${service.slug}`,
      );
      image = toCapabilityImage(asset, service);
    }

    return { service, href, image };
  });
}

function toCapabilityImage(
  asset: MediaAsset,
  service: Service,
): CapabilityImage {
  if (
    asset.kind !== "image" ||
    asset.width === null ||
    asset.height === null
  ) {
    throw new Error(
      `Homepage capability "${service.slug}" must reference a sized image.`,
    );
  }

  return {
    src: asset.src,
    width: asset.width,
    height: asset.height,
    alt: asset.alt,
  };
}

function formatSectionNumber(order: number): string {
  return String(order).padStart(2, "0");
}