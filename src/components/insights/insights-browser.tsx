"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { InsightCategory, InsightsPageContent } from "@/types/content";
import type { InsightImage } from "./insights-data";
import styles from "./insights.module.css";

type InsightLabels = InsightsPageContent["labels"];

export type InsightListingEntry = Readonly<{
  id: string;
  title: string;
  slug: string;
  href: string;
  excerpt: string;
  category: string;
  categorySlug: string;
  author: string | null;
  publicationDate: string | null;
  publicationDateLabel: string | null;
  readingTimeMinutes: number | null;
  featured: boolean;
  tags: string[];
  searchText: string;
  cover: InsightImage;
}>;

type InsightsBrowserProps = Readonly<{
  categories: readonly InsightCategory[];
  entries: readonly InsightListingEntry[];
  labels: InsightLabels;
}>;

export function InsightsBrowser({
  categories,
  entries,
  labels,
}: InsightsBrowserProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const normalizedSearch = searchTerm.trim().toLocaleLowerCase();
  const visibleEntries = entries.filter((entry) => {
    const matchesCategory =
      activeCategory === null || entry.categorySlug === activeCategory;
    const searchableText = [
      entry.category,
      entry.categorySlug,
      entry.searchText,
    ]
      .join(" ")
      .toLocaleLowerCase();

    return (
      matchesCategory &&
      (!normalizedSearch || searchableText.includes(normalizedSearch))
    );
  });
  const featuredEntry = visibleEntries.find((entry) => entry.featured);
  const remainingEntries = visibleEntries.filter(
    (entry) => entry.id !== featuredEntry?.id,
  );
  const hasActiveFilters = activeCategory !== null || normalizedSearch.length > 0;

  return (
    <div className={styles.browser}>
      <div className={styles.browserControls}>
        <div className={styles.searchField}>
          <label className={styles.controlLabel} htmlFor="insights-search">
            {labels.searchLabel}
          </label>
          <input
            autoComplete="off"
            className={styles.searchInput}
            id="insights-search"
            onChange={(event) => setSearchTerm(event.currentTarget.value)}
            placeholder={labels.searchPlaceholder}
            type="search"
            value={searchTerm}
          />
        </div>

        <div className={styles.categoryNavigation}>
          <p className={styles.controlLabel}>{labels.categoryNavigation}</p>
          <div
            aria-label={labels.categoryNavigation}
            className={styles.categoryButtons}
            role="group"
          >
            <button
              aria-pressed={activeCategory === null}
              className={`${styles.categoryButton}${activeCategory === null ? ` ${styles.categoryButtonActive}` : ""}`}
              onClick={() => setActiveCategory(null)}
              type="button"
            >
              {labels.allCategories}
            </button>
            {categories.map((category) => (
              <button
                aria-pressed={activeCategory === category.slug}
                className={`${styles.categoryButton}${activeCategory === category.slug ? ` ${styles.categoryButtonActive}` : ""}`}
                key={category.id}
                onClick={() => setActiveCategory(category.slug)}
                type="button"
              >
                {category.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p aria-live="polite" className={styles.resultCount} role="status">
        {labels.showing} {visibleEntries.length}{" "}
        {visibleEntries.length === 1
          ? labels.articleSingular
          : labels.articlePlural}
      </p>

      {visibleEntries.length === 0 ? (
        <p className={styles.emptyState} role="status">
          {hasActiveFilters ? labels.emptySearch : labels.emptyArticles}
        </p>
      ) : (
        <div className={styles.articleResults}>
          {featuredEntry ? (
            <FeaturedArticle entry={featuredEntry} labels={labels} />
          ) : null}
          {remainingEntries.length > 0 ? (
            <ol
              aria-label={labels.articlesHeading}
              className={styles.articleList}
            >
              {remainingEntries.map((entry) => (
                <li key={entry.id}>
                  <ArticleRow entry={entry} labels={labels} />
                </li>
              ))}
            </ol>
          ) : null}
        </div>
      )}
    </div>
  );
}

function FeaturedArticle({
  entry,
  labels,
}: Readonly<{ entry: InsightListingEntry; labels: InsightLabels }>) {
  return (
    <article
      aria-labelledby={`insight-featured-${entry.slug}`}
      className={styles.featuredArticle}
    >
      <ArticleImage entry={entry} labels={labels} variant="featured" />
      <div className={styles.featuredCopy}>
        <p className={styles.articleEyebrow}>
          <span>{entry.category}</span>
          <span className={styles.featuredLabel}>{labels.featured}</span>
        </p>
        <h3 className={styles.featuredTitle} id={`insight-featured-${entry.slug}`}>
          <Link href={entry.href}>{entry.title}</Link>
        </h3>
        <p className={styles.articleExcerpt}>{entry.excerpt}</p>
        <ArticleMetadata entry={entry} labels={labels} />
      </div>
    </article>
  );
}

function ArticleRow({
  entry,
  labels,
}: Readonly<{ entry: InsightListingEntry; labels: InsightLabels }>) {
  return (
    <article
      aria-labelledby={`insight-row-${entry.slug}`}
      className={styles.articleRow}
    >
      <ArticleImage entry={entry} labels={labels} variant="row" />
      <div className={styles.rowCopy}>
        <p className={styles.categoryLabel}>{entry.category}</p>
        <h3 className={styles.rowTitle} id={`insight-row-${entry.slug}`}>
          <Link href={entry.href}>{entry.title}</Link>
        </h3>
        <p className={styles.articleExcerpt}>{entry.excerpt}</p>
        <ArticleMetadata entry={entry} labels={labels} />
      </div>
    </article>
  );
}

function ArticleImage({
  entry,
  labels,
  variant,
}: Readonly<{
  entry: InsightListingEntry;
  labels: InsightLabels;
  variant: "featured" | "row";
}>) {
  return (
    <figure
      className={`${styles.articleImage}${variant === "row" ? ` ${styles.articleImageRow}` : ""}${entry.cover.isPlaceholder ? ` ${styles.placeholderImage}` : ""}`}
    >
      <Image
        alt={entry.cover.alt}
        height={entry.cover.height}
        loading="lazy"
        sizes={
          variant === "featured"
            ? "(max-width: 48rem) 100vw, 55vw"
            : "(max-width: 48rem) 36vw, 18rem"
        }
        src={entry.cover.src}
        unoptimized={entry.cover.src.endsWith(".svg")}
        width={entry.cover.width}
      />
      {entry.cover.isPlaceholder ? (
        <figcaption>{labels.placeholderDisclosure}</figcaption>
      ) : null}
    </figure>
  );
}

function ArticleMetadata({
  entry,
  labels,
}: Readonly<{ entry: InsightListingEntry; labels: InsightLabels }>) {
  const hasMetadata =
    entry.author !== null ||
    entry.publicationDate !== null ||
    entry.readingTimeMinutes !== null;

  return hasMetadata ? (
    <p className={styles.articleMetadata}>
      {entry.author ? <span>{entry.author}</span> : null}
      {entry.publicationDate && entry.publicationDateLabel ? (
        <span>
          {labels.published}{" "}
          <time dateTime={entry.publicationDate}>
            {entry.publicationDateLabel}
          </time>
        </span>
      ) : null}
      {entry.readingTimeMinutes ? (
        <span>
          {entry.readingTimeMinutes} {labels.readingTimeSuffix}
        </span>
      ) : null}
    </p>
  ) : null;
}
