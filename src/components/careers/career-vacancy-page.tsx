import {
  Breadcrumbs,
  PageContainer,
  Section,
  TextLink,
} from "@/components/ui";
import { careers, forms, navigation, seo } from "@/data";
import type { CareerOpening } from "@/types/content";
import { formatCareerDate, getCareerVacancyPath } from "./careers-data";
import { CareersApplicationForm } from "./careers-application-form";
import styles from "./career-vacancy.module.css";

export function CareerVacancyPage({
  opening,
}: Readonly<{ opening: CareerOpening }>) {
  const home = navigation.primary.find((item) => item.id === "home");
  const careersNavigation = navigation.primary.find(
    (item) => item.id === "careers",
  );
  const careersPath = seo.pages.careers.canonicalPath;
  getCareerVacancyPath(opening);

  if (!home || !careersNavigation || !careersPath) {
    throw new Error(
      `Career vacancy "${opening.slug}" requires configured home and careers routes.`,
    );
  }

  const labels = careers.page;

  return (
    <>
      <Section
        aria-labelledby={`career-vacancy-${opening.slug}`}
        className={styles.hero}
        surface="white"
      >
        <PageContainer width="wide">
          <Breadcrumbs
            className={styles.breadcrumbs}
            items={[
              { label: home.label, href: home.href },
              { label: careersNavigation.label, href: careersPath },
              { label: opening.title, current: true },
            ]}
          />
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{labels.vacanciesHeading}</p>
            <h1
              className={styles.title}
              id={`career-vacancy-${opening.slug}`}
            >
              {opening.title}
            </h1>
            <p className={styles.description}>{opening.description}</p>
            <VacancyFacts opening={opening} />
          </div>
        </PageContainer>
      </Section>

      <Section className={styles.detailSection} surface="tinted">
        <PageContainer width="wide">
          <div className={styles.detailLayout}>
            <div>
              <h2 className={styles.sectionTitle}>
                {labels.opportunityDetailsHeading}
              </h2>
              {opening.applicationInstructions ? (
                <div className={styles.instructions}>
                  <h3>{labels.applicationInstructionsLabel}</h3>
                  <p>{opening.applicationInstructions}</p>
                </div>
              ) : null}
              <VacancyList
                heading={labels.responsibilitiesLabel}
                items={opening.responsibilities}
              />
              <VacancyList
                heading={labels.requirementsLabel}
                items={opening.requirements}
              />
            </div>
            <TextLink className={styles.backLink} href={careersPath}>
              {careersNavigation.label}
            </TextLink>
          </div>
        </PageContainer>
      </Section>

      <Section
        aria-labelledby="career-application-heading"
        className={styles.applicationSection}
        surface="white"
      >
        <PageContainer width="wide">
          <div className={styles.detailLayout}>
            <h2
              className={styles.sectionTitle}
              id="career-application-heading"
            >
              {labels.applicationFormHeading}
            </h2>
            <CareersApplicationForm
              copy={labels}
              cvUpload={careers.cvUpload}
              expressionOfInterest={false}
              form={forms.careers}
              openings={careers.vacancies}
              selectedVacancySlug={opening.slug}
            />
          </div>
        </PageContainer>
      </Section>
    </>
  );
}

function VacancyFacts({
  opening,
}: Readonly<{ opening: CareerOpening }>) {
  const details = [
    opening.employmentType
      ? {
          label: careers.page.employmentTypeLabel,
          value: opening.employmentType,
        }
      : null,
    opening.location
      ? { label: careers.page.locationLabel, value: opening.location }
      : null,
    opening.applicationDeadline
      ? {
          label: careers.page.applicationDeadlineLabel,
          value: formatCareerDate(opening.applicationDeadline),
        }
      : null,
  ].filter(
    (detail): detail is Readonly<{ label: string; value: string }> =>
      detail !== null,
  );

  return details.length > 0 ? (
    <dl className={styles.facts}>
      {details.map(({ label, value }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  ) : null;
}

function VacancyList({
  heading,
  items,
}: Readonly<{ heading: string; items: readonly string[] }>) {
  return items.length > 0 ? (
    <section className={styles.vacancyList}>
      <h3>{heading}</h3>
      <ul>
        {items.map((item, index) => (
          <li key={`${heading}-${index}`}>{item}</li>
        ))}
      </ul>
    </section>
  ) : null;
}
