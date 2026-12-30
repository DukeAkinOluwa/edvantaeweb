"use client";

import { approach, company, homepage } from "@/data";
import type { CSSProperties } from "react";
import type { ApproachStage } from "@/types/content";
import { PageContainer, Section, SectionHeading } from "@/components/ui";
import styles from "./homepage-audience-approach-sections.module.css";

export function HomepageAudiences() {
  const section = homepage.sections.audiences;
  const audiences = section.audienceSlugs.map((slug) => {
    const audience = company.audiences.find((entry) => entry.slug === slug);
    if (!audience) throw new Error(`Unknown homepage audience "${slug}".`);
    return audience;
  });

  return (
    <Section
      aria-labelledby="homepage-audiences-title"
      className={styles.audiences}
      spacing="standard"
      surface="white"
    >
      <PageContainer width="wide">
        <div className={styles.audiencesLayout}>
          <div className={styles.audiencesIntroduction}>
            <div className={styles.audiencesIntroductionInner}>
              <p aria-hidden="true" className={styles.sectionNumber}>
                {formatSectionNumber(section.order)}
              </p>
              <SectionHeading
                className={styles.audiencesHeading}
                id="homepage-audiences-title"
                size="section"
                title={section.heading}
              />
              <p className={styles.audiencesSummary}>{section.summary}</p>
            </div>
          </div>
          <ol className={styles.audienceList}>
            {audiences.map((audience, index) => (
              <li className={styles.audience} key={audience.id}>
                <span aria-hidden="true" className={styles.audienceNumber}>
                  {formatSectionNumber(index + 1)}
                </span>
                <span className={styles.audienceTitle}>{audience.name}</span>
                <span className={styles.audienceDescription}>{audience.description}</span>
              </li>
            ))}
          </ol>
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
      <PageContainer width="wide">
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
          {stages.map((stage, index) => {
            const progress = stages.length > 1 ? index / (stages.length - 1) : 0;

            return (
              <li
                className={styles.stage}
                key={stage.id}
                style={{ "--stage-progress": progress } as CSSProperties}
              >
                <span aria-hidden="true" className={styles.stageNumber}>
                  {formatSectionNumber(stage.order)}
                </span>
                <div className={styles.stageCopy}>
                  <h3 className={styles.stageName}>{stage.name}</h3>
                  <p>{stage.shortDescription}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </PageContainer>
    </Section>
  );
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