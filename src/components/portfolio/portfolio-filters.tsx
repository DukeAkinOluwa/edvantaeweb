"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { PortfolioPageContent } from "@/types/content";
import type { PortfolioMedia } from "./portfolio-data";
import styles from "./portfolio.module.css";

type PortfolioLabels = PortfolioPageContent["labels"];

export type PortfolioListingEntry = Readonly<{
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  category: string;
  capabilities: string[];
  featured: boolean;
  detailPath: string | null;
  externalUrl: string | null;
  primaryImage: PortfolioMedia | null;
}>;

type PortfolioFiltersProps = Readonly<{
  categories: string[];
  entries: PortfolioListingEntry[];
  labels: PortfolioLabels;
}>;

export function PortfolioFilters({
  categories,
  entries,
  labels,
}: PortfolioFiltersProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const visibleEntries = activeCategory
    ? entries.filter((entry) => entry.category === activeCategory)
    : entries;
  const featuredEntries = visibleEntries.filter((entry) => entry.featured);
  const otherEntries = visibleEntries.filter((entry) => !entry.featured);

  return (
    <>
      <div className={styles.filterBar}>
        <p className={styles.filterLabel}>{labels.categoryFilter}</p>
        <div
          aria-label={labels.categoryFilter}
          className={styles.filterButtons}
          role="group"
        >
          <button
            aria-pressed={activeCategory === null}
            className={`${styles.filterButton}${activeCategory === null ? ` ${styles.filterButtonActive}` : ""}`}
            onClick={() => setActiveCategory(null)}
            type="button"
          >
            {labels.allCategories}
          </button>
          {categories.map((category) => (
            <button
              aria-pressed={activeCategory === category}
              className={`${styles.filterButton}${activeCategory === category ? ` ${styles.filterButtonActive}` : ""}`}
              key={category}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
        <p aria-live="polite" className={styles.resultCount}>
          {labels.showing} {visibleEntries.length}{" "}
          {visibleEntries.length === 1
            ? labels.entrySingular
            : labels.entryPlural}
        </p>
      </div>

      {visibleEntries.length > 0 ? (
        <div className={styles.projectResults}>
          {featuredEntries.map((entry) => (
            <FeaturedPortfolioEntry
              entry={entry}
              key={entry.id}
              labels={labels}
            />
          ))}
          {otherEntries.length > 0 ? (
            <ol className={styles.projectList}>
              {otherEntries.map((entry) => (
                <li key={entry.id}>
                  <PortfolioEntry entry={entry} labels={labels} />
                </li>
              ))}
            </ol>
          ) : null}
        </div>
      ) : (
        <p className={styles.emptyResults} role="status">
          {labels.emptyResults}
        </p>
      )}
    </>
  );
}

function FeaturedPortfolioEntry({
  entry,
  labels,
}: Readonly<{ entry: PortfolioListingEntry; labels: PortfolioLabels }>) {
  return (
    <article
      aria-labelledby={`portfolio-featured-${entry.slug}`}
      className={styles.featuredEntry}
    >
      <PortfolioVisual entry={entry} labels={labels} variant="featured" />
      <div className={styles.featuredCopy}>
        <div className={styles.entryEyebrow}>
          <span>{entry.category}</span>
          <span className={styles.featuredLabel}>{labels.featured}</span>
        </div>
        <h3 className={styles.featuredTitle} id={`portfolio-featured-${entry.slug}`}>
          {entry.title}
        </h3>
        <p className={styles.entryDescription}>{entry.shortDescription}</p>
        {entry.capabilities.length > 0 ? (
          <ul
            aria-label={`${entry.title} ${labels.capabilities.toLowerCase()}`}
            className={styles.capabilityList}
          >
            {entry.capabilities.map((capability) => (
              <li key={capability}>{capability}</li>
            ))}
          </ul>
        ) : null}
        <PortfolioEntryActions entry={entry} labels={labels} />
      </div>
    </article>
  );
}

function PortfolioEntry({
  entry,
  labels,
}: Readonly<{ entry: PortfolioListingEntry; labels: PortfolioLabels }>) {
  return (
    <article
      aria-labelledby={`portfolio-entry-${entry.slug}`}
      className={styles.portfolioEntry}
    >
      <PortfolioVisual entry={entry} labels={labels} variant="compact" />
      <div className={styles.compactCopy}>
        <p className={styles.categoryLabel}>{entry.category}</p>
        <h3 className={styles.compactTitle} id={`portfolio-entry-${entry.slug}`}>
          {entry.title}
        </h3>
        <p className={styles.entryDescription}>{entry.shortDescription}</p>
        <PortfolioEntryActions entry={entry} labels={labels} />
      </div>
    </article>
  );
}

function PortfolioVisual({
  entry,
  labels,
  variant,
}: Readonly<{
  entry: PortfolioListingEntry;
  labels: PortfolioLabels;
  variant: "featured" | "compact";
}>) {
  if (!entry.primaryImage) {
    return (
      <div
        className={`${styles.mediaUnavailable} ${variant === "compact" ? styles.mediaUnavailableCompact : ""}`}
      >
        {labels.mediaUnavailable}
      </div>
    );
  }

  const image = entry.primaryImage;
  return (
    <figure
      className={`${styles.projectVisual}${image.isPlaceholder ? ` ${styles.placeholderVisual}` : ""}${variant === "compact" ? ` ${styles.compactVisual}` : ""}`}
    >
      <Image
        alt={image.alt}
        height={image.height}
        loading="lazy"
        sizes={
          variant === "featured"
            ? "(max-width: 48rem) 100vw, (max-width: 80rem) 55vw, 50rem"
            : "(max-width: 48rem) 100vw, 24rem"
        }
        src={image.src}
        unoptimized={image.src.endsWith(".svg")}
        width={image.width}
      />
      {image.isPlaceholder ? (
        <figcaption>{labels.placeholderDisclosure}</figcaption>
      ) : null}
    </figure>
  );
}

function PortfolioEntryActions({
  entry,
  labels,
}: Readonly<{ entry: PortfolioListingEntry; labels: PortfolioLabels }>) {
  return (
    <div className={styles.entryActions}>
      {entry.detailPath ? (
        <Link className={styles.detailsLink} href={entry.detailPath}>
          {labels.viewDetails}
          <ArrowIcon />
        </Link>
      ) : null}
      {entry.externalUrl ? (
        <a
          className={styles.externalLink}
          href={entry.externalUrl}
          rel="noopener noreferrer"
          target="_blank"
        >
          {labels.officialWebsite}
          <ExternalIcon />
        </a>
      ) : null}
    </div>
  );
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16">
      <path d="M2 8h11m-4-4 4 4-4 4" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16">
      <path d="M4 12 12 4M5 4h7v7" />
    </svg>
  );
}
