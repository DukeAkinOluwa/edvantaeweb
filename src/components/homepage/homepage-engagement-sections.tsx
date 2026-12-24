import {
  Accordion,
  PageContainer,
  Section,
  SectionHeading,
  Button,
} from "@/components/ui";
import { CheckboxField, FormInput } from "@/components/forms";
import type { AccordionItemData } from "@/components/ui";
import { faqs, forms, homepage } from "@/data";
import { getNewsletterFormState } from "@/utils/newsletter-form";
import styles from "./homepage-engagement-sections.module.css";

const newsletterState = getNewsletterFormState(forms.newsletter);

type FaqGroup = Readonly<{
  id: string;
  title: string;
  items: AccordionItemData[];
}>;

export function HomepageFaqs() {
  const section = homepage.sections.faqs;
  const groups = resolveHomepageFaqGroups();

  return (
    <Section
      aria-labelledby="homepage-faq-title"
      className={styles.faqs}
      spacing="standard"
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

          <div className={styles.faqGroups}>
            {groups.map((group) => (
              <section
                aria-labelledby={`homepage-faq-category-${group.id}`}
                className={styles.faqGroup}
                key={group.id}
              >
                <h3 id={`homepage-faq-category-${group.id}`}>{group.title}</h3>
                <Accordion className={styles.faqAccordion} items={group.items} />
              </section>
            ))}
          </div>
        </div>
      </PageContainer>
    </Section>
  );
}

export function HomepageNewsletter() {
  const section = homepage.sections.newsletter;
  const { emailField, consentField, ready } = newsletterState;

  return (
    <Section
      aria-labelledby="homepage-newsletter-title"
      className={styles.newsletter}
      spacing="standard"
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

          <form
            action={forms.newsletter.endpoint ?? undefined}
            aria-labelledby="homepage-newsletter-form-title"
            className={styles.newsletterForm}
            method="post"
          >
            <h3 id="homepage-newsletter-form-title">
              {forms.newsletter.title}
            </h3>
            {forms.newsletter.description ? (
              <p className={styles.formDescription}>
                {forms.newsletter.description}
              </p>
            ) : null}
            <FormInput
              disabled={!ready}
              hint={
                ready
                  ? undefined
                  : (forms.newsletter.unavailableMessage ??
                    "Newsletter sign-up is not available yet.")
              }
              id={`homepage-${forms.newsletter.id}-${emailField.id}`}
              label={emailField.label}
              name={emailField.id}
              required={emailField.required}
              type="email"
            />
            {consentField?.consentText ? (
              <CheckboxField
                disabled={!ready}
                id={`homepage-${forms.newsletter.id}-${consentField.id}`}
                label={consentField.consentText}
                name={consentField.id}
                required={consentField.required}
              />
            ) : null}
            <Button
              className={styles.newsletterButton}
              disabled={!ready}
              type="submit"
              variant="primary"
            >
              {forms.newsletter.submitLabel}
            </Button>
          </form>
        </div>
      </PageContainer>
    </Section>
  );
}

function resolveHomepageFaqGroups(): FaqGroup[] {
  return homepage.sections.faqs.categoryIds.flatMap((categoryId) => {
    const category = faqs.categories.find((entry) => entry.id === categoryId);
    if (!category) {
      throw new Error(`Unknown homepage FAQ category "${categoryId}".`);
    }

    const entries = faqs.entries
      .filter((entry) => entry.categoryId === category.id)
      .sort((left, right) => left.displayOrder - right.displayOrder);

    if (entries.length === 0) {
      return [];
    }

    return [
      {
        id: category.id,
        title: category.title,
        items: entries.map((entry) => ({
          id: entry.id,
          title: entry.question,
          content: entry.answer,
        })),
      },
    ];
  });
}

function formatSectionNumber(order: number): string {
  return String(order).padStart(2, "0");
}
