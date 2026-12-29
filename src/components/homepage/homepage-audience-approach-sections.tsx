
"use client";

import Image from "next/image";
import { useState } from "react";
import {
  approach,
  getMediaAsset,
  homepage,
  industries,
} from "@/data";
import type { ApproachStage, Industry, MediaAsset } from "@/types/content";
import { PageContainer, Section, SectionHeading } from "@/components/ui";
import styles from "./homepage-audience-approach-sections.module.css";

type IndustryImage = Readonly<{
  src: string;
  width: number;
  height: number;
  alt: string | null;
}>;

export function HomepageIndustries() {
  const section = homepage.sections.industriesAndAudiences;
  const entries = resolveHomepageIndustries();
  const image = resolveIndustryImage(entries[0]);

  const [openIndustry, setOpenIndustry] = useState<string | null>(null);

  function toggleIndustry(id: string) {
    setOpenIndustry((current) => current === id ? null : id);
  }

  return (
    <Section
      aria-labelledby="homepage-industries-title"
      className={styles.industries}
      spacing="standard"
      surface="white"
    >
      <PageContainer className={styles.industriesContainer} width="wide">
        <div className={styles.industriesLayout}>
          <div className={styles.industriesIntroduction}>
            <p aria-hidden="true" className={styles.sectionNumber}>
              {formatSectionNumber(section.order)}
            </p>

            <SectionHeading
              className={styles.industriesHeading}
              id="homepage-industries-title"
              size="section"
              title={section.heading}
            />

            <p className={styles.industriesSummary}>
              {section.summary}
            </p>

            {image ? (
              <figure className={styles.industryVisual}>
                <Image
                  alt={image.alt ?? entries[0].title}
                  className={styles.industryImage}
                  height={image.height}
                  loading="lazy"
                  sizes="(max-width: 48rem) 100vw, (max-width: 80rem) 40vw, 32rem"
                  src={image.src}
                  width={image.width}
                />
              </figure>
            ) : null}
          </div>

          <div className={styles.industryList}>
            {entries.map((industry, index) => (
              <IndustryEntry
                index={index}
                industry={industry}
                isOpen={openIndustry === industry.id}
                key={industry.id}
                onToggle={() => toggleIndustry(industry.id)}
              />
            ))}
          </div>
        </div>
      </PageContainer>
    </Section>
  );
}

export function HomepageApproach() {
  const section = homepage.sections.approach;
  const stages = resolveHomepageStages();

  return (
    <Section
      aria-labelledby="homepage-approach-title"
      className={styles.approach}
      spacing="standard"
      surface="tinted"
    >
      <PageContainer className={styles.approachContainer} width="wide">
        <div className={styles.approachHeader}>
          <div>
            <p aria-hidden="true" className={styles.sectionNumber}>
              {formatSectionNumber(section.order)}
            </p>

            <SectionHeading
              className={styles.approachHeading}
              id="homepage-approach-title"
              size="section"
              title={section.heading}
            />
          </div>

          <p className={styles.approachSummary}>
            {approach.description}
          </p>
        </div>

        <ol className={styles.stageList}>
          {stages.map((stage) => (
            <ApproachStageEntry
              key={stage.id}
              stage={stage}
            />
          ))}
        </ol>
      </PageContainer>
    </Section>
  );
}

function IndustryEntry({
  index,
  industry,
  isOpen,
  onToggle,
}: Readonly<{
  index: number;
  industry: Industry;
  isOpen: boolean;
  onToggle: () => void;
}>) {
  const contentId = `homepage-industry-content-${industry.slug}`;
  const headingId = `homepage-industry-${industry.slug}`;

  return (
    <article
      aria-labelledby={headingId}
      className={`${styles.industry} ${isOpen ? styles.industryOpen : ""}`}
    >
      <button
        aria-controls={contentId}
        aria-expanded={isOpen}
        className={styles.industryTrigger}
        onClick={onToggle}
        type="button"
      >
        <span aria-hidden="true" className={styles.industryNumber}>
          {formatSectionNumber(index + 1)}
        </span>

        <span className={styles.industryTitle} id={headingId}>
          {industry.title}
        </span>

        <span
          aria-hidden="true"
          className={styles.industryIndicator}
        >
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </button>

      <div
        aria-hidden={!isOpen}
        className={styles.industryPanel}
        id={contentId}
        inert={!isOpen}
      >
        <div className={styles.industryPanelInner}>
          <div className={styles.industryCopy}>
            <p className={styles.industryIntroduction}>
              {industry.introduction}
            </p>

            {industry.relevantNeeds.length > 0 ? (
              <ul
                aria-label={`Relevant needs for ${industry.title}`}
                className={styles.industryNeeds}
              >
                {industry.relevantNeeds.map((need) => (
                  <li key={need}>{need}</li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

function ApproachStageEntry({
  stage,
}: Readonly<{
  stage: ApproachStage;
}>) {
  return (
    <li className={styles.stage}>
      <span aria-hidden="true" className={styles.stageNumber}>
        {formatSectionNumber(stage.order)}
      </span>

      <div className={styles.stageCopy}>
        <h3 className={styles.stageName}>
          {stage.name}
        </h3>

        <p>{stage.shortDescription}</p>
      </div>
    </li>
  );
}

function resolveHomepageIndustries(): Industry[] {
  return homepage.sections.industriesAndAudiences.industrySlugs.map((slug) => {
    const industry = industries.find((entry) => entry.slug === slug);

    if (!industry) {
      throw new Error(`Unknown homepage industry "${slug}".`);
    }

    return industry;
  });
}

function resolveIndustryImage(
  industry: Industry | undefined,
): IndustryImage | null {
  const reference = industry?.imageryReferences[0];

  if (!reference || !industry) {
    return null;
  }

  const asset = getMediaAsset(
    reference,
    `homepage industry ${industry.slug}`,
  );

  return toIndustryImage(asset, industry);
}

function toIndustryImage(
  asset: MediaAsset,
  industry: Industry,
): IndustryImage {
  if (
    asset.kind !== "image" ||
    asset.width === null ||
    asset.height === null
  ) {
    throw new Error(
      `Homepage industry "${industry.slug}" must reference a sized image.`,
    );
  }

  return {
    src: asset.src,
    width: asset.width,
    height: asset.height,
    alt: asset.alt,
  };
}

function resolveHomepageStages(): ApproachStage[] {
  return homepage.sections.approach.stageSlugs.map((slug) => {
    const stage = approach.stages.find((entry) => entry.slug === slug);

    if (!stage) {
      throw new Error(`Unknown homepage approach stage "${slug}".`);
    }

    return stage;
  });
}

function formatSectionNumber(order: number): string {
  return String(order).padStart(2, "0");
}