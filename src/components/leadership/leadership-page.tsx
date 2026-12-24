import Image from "next/image";
import {
  getMediaAsset,
  leadership,
  leadershipPage,
} from "@/data";
import type { Leader } from "@/types/content";
import { Breadcrumbs, PageContainer, Section } from "@/components/ui";
import styles from "./leadership-page.module.css";

type LeadershipPortrait = Readonly<{
  src: string;
  width: number;
  height: number;
  alt: string;
}>;

export function LeadershipPage() {
  const orderedLeaders = [...leadership].sort(
    (first, second) => first.displayOrder - second.displayOrder,
  );

  return (
    <>
      <Section
        aria-labelledby="leadership-page-title"
        className={styles.hero}
        spacing="standard"
        surface="white"
      >
        <PageContainer width="wide">
          <Breadcrumbs
            className={styles.breadcrumbs}
            items={[
              { label: leadershipPage.labels.breadcrumbHome, href: "/" },
              { label: leadershipPage.labels.breadcrumbAbout, href: "/about" },
              {
                label: leadershipPage.labels.breadcrumbCurrent,
                current: true,
              },
            ]}
          />
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{leadershipPage.eyebrow}</p>
            <h1 className={styles.heroTitle} id="leadership-page-title">
              {leadershipPage.heading}
            </h1>
            <p className={styles.heroIntroduction}>
              {leadershipPage.introduction}
            </p>
          </div>
        </PageContainer>
      </Section>

      <Section
        aria-label={leadershipPage.eyebrow}
        className={styles.leadership}
        spacing="none"
        surface="tinted"
      >
        <PageContainer width="wide">
          <ol className={styles.leaderList}>
            {orderedLeaders.map((leader) => (
              <li className={styles.leaderRow} key={leader.id}>
                <LeaderProfile leader={leader} />
              </li>
            ))}
          </ol>
        </PageContainer>
      </Section>
    </>
  );
}

function LeaderProfile({
  leader,
}: Readonly<{ leader: Leader }>) {
  const portrait = resolvePortrait(leader);

  return (
    <article
      aria-labelledby={`leader-${leader.slug}`}
      className={`${styles.profile}${portrait ? "" : ` ${styles.profileWithoutPortrait}`}`}
      id={leader.slug}
    >
      {portrait ? (
        <figure className={styles.portraitFrame}>
          <Image
            alt={portrait.alt}
            className={styles.portrait}
            height={portrait.height}
            loading="lazy"
            sizes="(max-width: 48rem) 100vw, (max-width: 80rem) 44vw, 36rem"
            src={portrait.src}
            width={portrait.width}
          />
          <span aria-hidden="true" className={styles.lightEdge} />
        </figure>
      ) : null}

      <div className={styles.profileCopy}>
        <p aria-hidden="true" className={styles.displayOrder}>
          {formatNumber(leader.displayOrder)}
        </p>
        <h2 className={styles.leaderName} id={`leader-${leader.slug}`}>
          {leader.name}
        </h2>
        <p className={styles.position}>{leader.position}</p>

        {leader.shortBiography ? (
          <p className={styles.shortBiography}>{leader.shortBiography}</p>
        ) : null}
        {leader.fullBiography ? (
          <p className={styles.fullBiography}>{leader.fullBiography}</p>
        ) : null}
        {leader.professionalBackground ? (
          <div className={styles.background}>
            <h3>{leadershipPage.labels.professionalBackground}</h3>
            <p>{leader.professionalBackground}</p>
          </div>
        ) : null}

        {leader.socialLinks.length > 0 ? (
          <ul aria-label={`${leader.name} social media`} className={styles.socialLinks}>
            {leader.socialLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.url}
                  rel="noreferrer"
                  target="_blank"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}

function resolvePortrait(leader: Leader): LeadershipPortrait | null {
  const reference = leader.portraitReference;
  if (!reference || reference.isPlaceholder) {
    return null;
  }

  const asset = getMediaAsset(reference, `leadership portrait ${leader.slug}`);
  if (asset.isPlaceholder) {
    return null;
  }

  if (
    asset.kind !== "image" ||
    asset.width === null ||
    asset.height === null
  ) {
    throw new Error(
      `Leader "${leader.slug}" must reference a sized portrait image.`,
    );
  }

  return {
    src: asset.src,
    width: asset.width,
    height: asset.height,
    alt: asset.alt ?? `Portrait of ${leader.name}`,
  };
}

function formatNumber(value: number): string {
  return String(value).padStart(2, "0");
}
