"use client";

import { useState } from "react";
import Link from "next/link";
import {
  PageContainer,
  Section,
  SectionHeading,
} from "@/components/ui";
import { NewsletterForm } from "@/components/forms";
import { faqs, forms, homepage } from "@/data";
import styles from "./homepage-engagement-sections.module.css";

type FaqItem = Readonly<{
  id: string;
  title: string;
  content: string;
}>;

const MAX_HOMEPAGE_FAQS = 6;

export function HomepageFaqs() {
  const section = homepage.sections.faqs;
  const allItems = resolveHomepageFaqItems();
  const visibleItems = allItems.slice(0, MAX_HOMEPAGE_FAQS);
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <Section
      aria-labelledby="homepage-faq-title"
      className={styles.faqs}
      spacing="compact"
      surface="white"
    >
      <PageContainer width="wide">
        <div className={styles.faqLayout}>
          <header className={styles.faqIntroduction}>
            <p aria-hidden="true" className={styles.sectionNumber}>
              {formatSectionNumber(section.order)}
            </p>
            <SectionHeading
              className={styles.faqHeading}
              id="homepage-faq-title"
              size="section"
              title={section.heading}
            />
          </header>

          <div className={styles.faqContent}>
            <div className={styles.faqAccordion}>
              {visibleItems.map((item) => {
                const isOpen = openId === item.id;

                return (
                  <details
                    className={styles.faqItem}
                    key={item.id}
                    open={isOpen}
                  >
                    <summary
                      className={styles.faqTrigger}
                      onClick={(event) => {
                        event.preventDefault();
                        setOpenId(isOpen ? null : item.id);
                      }}
                    >
                      <span className={styles.faqQuestion}>{item.title}</span>
                      <span aria-hidden="true" className={styles.faqChevron}>
                        <svg viewBox="0 0 24 24">
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </span>
                    </summary>
                    <div className={styles.faqAnswer}>{item.content}</div>
                  </details>
                );
              })}
            </div>

            <Link className={styles.faqViewAll} href="/faqs">
              <span>View all FAQs</span>
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </PageContainer>
    </Section>
  );
}

export function HomepageNewsletter() {
  const section = homepage.sections.newsletter;

  return (
    <Section
      aria-labelledby="homepage-newsletter-title"
      className={styles.newsletter}
      spacing="compact"
      surface="tinted"
    >
      <PageContainer width="wide">
        <div className={styles.newsletterLayout}>
          <div className={styles.newsletterIntroduction}>
            <p aria-hidden="true" className={styles.sectionNumber}>
              {formatSectionNumber(section.order)}
            </p>
            <SectionHeading
              className={styles.newsletterHeading}
              id="homepage-newsletter-title"
              size="section"
              title={section.heading}
            />
            <p className={styles.newsletterSummary}>{section.summary}</p>
          </div>

          <NewsletterForm
            configuration={forms.newsletter}
            className={styles.newsletterForm}
            descriptionClassName={styles.formDescription}
            idPrefix="homepage-newsletter"
            labelledBy="homepage-newsletter-form-title"
          />
        </div>
      </PageContainer>
    </Section>
  );
}

function resolveHomepageFaqItems(): FaqItem[] {
  return homepage.sections.faqs.categoryIds.flatMap((categoryId) => {
    const category = faqs.categories.find((entry) => entry.id === categoryId);
    if (!category) {
      throw new Error(`Unknown homepage FAQ category "${categoryId}".`);
    }

    return faqs.entries
      .filter((entry) => entry.categoryId === category.id)
      .sort((left, right) => left.displayOrder - right.displayOrder)
      .map((entry) => ({
        id: entry.id,
        title: entry.question,
        content: entry.answer,
      }));
  });
}

function formatSectionNumber(order: number): string {
  return String(order).padStart(2, "0");
}