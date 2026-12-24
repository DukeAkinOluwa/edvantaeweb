import {
  Breadcrumbs,
  PageContainer,
  Section,
  TextLink,
} from "@/components/ui";
import { approach, careers, forms, navigation, values } from "@/data";
import type { CareerOpening, FormConfiguration } from "@/types/content";
import { getCareerVacancyPath } from "./careers-data";
import { CareersApplicationForm } from "./careers-application-form";
import styles from "./careers.module.css";

export function CareersPage() {
  const home = navigation.primary.find((item) => item.id === "home");
  const careersNavigation = navigation.primary.find(
    (item) => item.id === "careers",
  );

  if (!home || !careersNavigation) {
    throw new Error("The careers page requires configured home and careers navigation.");
  }

  const careerValues = careers.valueSlugs.map((slug) => {
    const value = values.find((entry) => entry.slug === slug);
    if (!value) {
      throw new Error(`Career page references unknown value "${slug}".`);
    }
    return value;
  });
  const workingPrinciples = careers.workingPrincipleSlugs.map((slug) => {
    const stage = approach.stages.find((entry) => entry.slug === slug);
    if (!stage) {
      throw new Error(`Career page references unknown approach stage "${slug}".`);
    }
    return stage;
  });
  const expressionForm = getExpressionForm();

  return (
    <>
      <Section
        aria-labelledby="careers-page-title"
        className={styles.hero}
        surface="white"
      >
        <PageContainer width="wide">
          <Breadcrumbs
            className={styles.breadcrumbs}
            items={[
              { label: home.label, href: home.href },
              { label: careersNavigation.label, current: true },
            ]}
          />
          <div className={styles.heroGrid}>
            <div>
              <p className={styles.eyebrow}>{careers.page.eyebrow}</p>
              <h1 className={styles.heroTitle} id="careers-page-title">
                {careers.page.heading}
              </h1>
            </div>
            <p className={styles.heroIntroduction}>{careers.introduction}</p>
          </div>
        </PageContainer>
      </Section>

      <Section
        aria-labelledby="careers-values-heading"
        className={styles.valuesSection}
        surface="tinted"
      >
        <PageContainer width="wide">
          <div className={styles.editorialGrid}>
            <h2 className={styles.sectionTitle} id="careers-values-heading">
              {careers.page.valuesHeading}
            </h2>
            <ol className={styles.valuesList}>
              {careerValues.map((value, index) => (
                <li key={value.id}>
                  <span aria-hidden="true" className={styles.listNumber}>
                    {formatNumber(index + 1)}
                  </span>
                  <div>
                    <h3>{value.name}</h3>
                    <p>{value.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </PageContainer>
      </Section>

      <Section
        aria-labelledby="careers-principles-heading"
        className={styles.principlesSection}
        surface="white"
      >
        <PageContainer width="wide">
          <div className={styles.principlesHeader}>
            <div>
              <h2
                className={styles.sectionTitle}
                id="careers-principles-heading"
              >
                {careers.page.principlesHeading}
              </h2>
            </div>
            <p>{careers.page.principlesIntroduction}</p>
          </div>
          <ol className={styles.principlesList}>
            {workingPrinciples.map((stage, index) => (
              <li key={stage.id}>
                <span aria-hidden="true" className={styles.listNumber}>
                  {formatNumber(index + 1)}
                </span>
                <div>
                  <h3>{stage.name}</h3>
                  <p>{stage.shortDescription}</p>
                </div>
              </li>
            ))}
          </ol>
        </PageContainer>
      </Section>

      <Section
        aria-labelledby="careers-vacancies-heading"
        className={styles.vacanciesSection}
        surface="tinted"
      >
        <PageContainer width="wide">
          <div className={styles.editorialGrid}>
            <h2 className={styles.sectionTitle} id="careers-vacancies-heading">
              {careers.page.vacanciesHeading}
            </h2>
            {careers.vacancies.length > 0 ? (
              <ol className={styles.vacancyList}>
                {careers.vacancies.map((opening, index) => (
                  <li key={opening.id}>
                    <VacancyRow opening={opening} index={index} />
                  </li>
                ))}
              </ol>
            ) : (
              <div className={styles.emptyVacancies}>
                <h3>{careers.page.noVacanciesHeading}</h3>
                <p>{careers.noCurrentVacanciesMessage}</p>
              </div>
            )}
          </div>
        </PageContainer>
      </Section>

      {careers.expressionOfInterest.enabled ? (
        <Section
          aria-labelledby="careers-expression-heading"
          className={styles.expressionSection}
          surface="white"
        >
          <PageContainer width="wide">
            <div className={styles.editorialGrid}>
              <h2
                className={styles.sectionTitle}
                id="careers-expression-heading"
              >
                {careers.page.expressionOfInterestHeading}
              </h2>
              <div>
                {careers.expressionOfInterest.instructions ? (
                  <p className={styles.expressionInstructions}>
                    {careers.expressionOfInterest.instructions}
                  </p>
                ) : null}
                {expressionForm ? (
                  <CareersApplicationForm
                    expressionOfInterest
                    copy={careers.page}
                    cvUpload={careers.cvUpload}
                    form={expressionForm}
                    openings={careers.vacancies}
                  />
                ) : (
                  <p role="status">
                    {careers.page.expressionOfInterestUnavailableMessage}
                  </p>
                )}
              </div>
            </div>
          </PageContainer>
        </Section>
      ) : null}
    </>
  );
}

function VacancyRow({
  opening,
  index,
}: Readonly<{ opening: CareerOpening; index: number }>) {
  const vacancyPath = getCareerVacancyPath(opening);

  return (
    <div className={styles.vacancyRow}>
      <span aria-hidden="true" className={styles.listNumber}>
        {formatNumber(index + 1)}
      </span>
      <div className={styles.vacancyCopy}>
        <h3>{opening.title}</h3>
        <p>{opening.description}</p>
        <div className={styles.vacancyFacts}>
          {opening.employmentType ? (
            <span>
              {careers.page.employmentTypeLabel}: {opening.employmentType}
            </span>
          ) : null}
          {opening.location ? (
            <span>
              {careers.page.locationLabel}: {opening.location}
            </span>
          ) : null}
        </div>
      </div>
      <TextLink
        aria-label={`${careers.page.vacancyLinkLabel}: ${opening.title}`}
        className={styles.vacancyLink}
        href={vacancyPath}
      >
        {careers.page.vacancyLinkLabel}
      </TextLink>
    </div>
  );
}

function getExpressionForm(): FormConfiguration | undefined {
  const formId = careers.expressionOfInterest.formId;
  return formId
    ? Object.values(forms).find((form) => form.id === formId)
    : undefined;
}

function formatNumber(value: number): string {
  return String(value).padStart(2, "0");
}
