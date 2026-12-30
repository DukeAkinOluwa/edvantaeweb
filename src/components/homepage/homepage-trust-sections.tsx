import Link from "next/link";
import {
  company,
  contact,
  downloads,
  getMediaAsset,
  homepage,
} from "@/data";
import type {
  ContactEmail,
  MediaAsset,
} from "@/types/content";
import { PageContainer, Section, SectionHeading } from "@/components/ui";
import styles from "./homepage-trust-sections.module.css";

type CorporateFact =
  | Readonly<{
      id: string;
      label: string;
      kind: "text";
      value: string;
    }>
  | Readonly<{
      id: string;
      label: string;
      kind: "telephone";
      value: string;
    }>
  | Readonly<{
      id: string;
      label: string;
      kind: "emails";
      value: readonly ContactEmail[];
    }>;

type AvailableDocument = Readonly<{
  id: string;
  title: string;
  filename: string;
  asset: MediaAsset;
}>;

export function HomepageWhyEdvantae() {
  const section = homepage.sections.whyEdvantae;
  const differentiators = section.differentiatorIds.map((id) => {
    const differentiator = company.differentiators.find(
      (entry) => entry.id === id,
    );
    if (!differentiator) {
      throw new Error(`Unknown homepage differentiator "${id}".`);
    }

    return differentiator;
  });

  return (
    <Section
      aria-labelledby="homepage-why-title"
      className={styles.why}
      spacing="standard"
      surface="tinted"
    >
      <PageContainer width="wide">
        <div className={styles.whyLayout}>
          <ol className={styles.differentiatorList}>
            {differentiators.map((differentiator, index) => (
              <li className={styles.differentiator} key={differentiator.id}>
                <span
                  aria-hidden="true"
                  className={styles.differentiatorNumber}
                >
                  {formatSectionNumber(index + 1)}
                </span>
                <div className={styles.differentiatorCopy}>
                  <h3>{differentiator.title}</h3>
                  <p>{differentiator.summary}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className={styles.whyIntroduction}>
            <p aria-hidden="true" className={styles.sectionNumber}>
              {formatSectionNumber(section.order)}
            </p>
            <SectionHeading
              className={styles.whyHeading}
              id="homepage-why-title"
              size="section"
              title={section.heading}
            />
            <p className={styles.partnershipStatement}>
              {section.partnershipStatement}
            </p>
          </div>
        </div>
      </PageContainer>
    </Section>
  );
}

export function HomepageCorporateInformation() {
  const section = homepage.sections.corporateTrust;
  const facts = section.dataReferences.map(resolveCorporateFact);
  const availableDocuments = resolveAvailableDocuments();

  return (
    <Section
      aria-labelledby="homepage-corporate-title"
      className={styles.corporate}
      spacing="standard"
      surface="white"
    >
      <PageContainer width="wide">
        <div className={styles.corporateLayout}>
          <dl className={styles.corporateFacts}>
            {facts.map((fact, index) => (
              <div className={styles.corporateFact} key={fact.id}>
                <span
                  aria-hidden="true"
                  className={styles.corporateFactNumber}
                >
                  {formatSectionNumber(index + 1)}
                </span>
                <div className={styles.corporateFactCopy}>
                  <dt>{fact.label}</dt>
                  <dd>{renderCorporateFact(fact)}</dd>
                </div>
              </div>
            ))}
            {availableDocuments.map((document, index) => (
              <div className={styles.corporateFact} key={document.id}>
                <span
                  aria-hidden="true"
                  className={styles.corporateFactNumber}
                >
                  {formatSectionNumber(facts.length + index + 1)}
                </span>
                <div className={styles.corporateFactCopy}>
                  <dt>{document.title}</dt>
                  <dd>
                    <a
                      className={styles.profileDownload}
                      download={document.filename}
                      href={document.asset.src}
                    >
                      Download company profile
                    </a>
                  </dd>
                </div>
              </div>
            ))}
          </dl>

          <div className={styles.corporateIntroduction}>
            <p aria-hidden="true" className={styles.sectionNumber}>
              {formatSectionNumber(section.order)}
            </p>
            <SectionHeading
              className={styles.corporateHeading}
              id="homepage-corporate-title"
              size="section"
              title={section.heading}
            />
          </div>
        </div>
      </PageContainer>
    </Section>
  );
}

export function HomepageProjectContactCta() {
  const section = homepage.sections.projectContactCta;

  return (
    <Section
      aria-labelledby="homepage-project-cta-title"
      className={styles.projectCta}
      spacing="standard"
      surface="transparent"
    >
      <PageContainer className={styles.projectCtaContainer} width="wide">
        <p aria-hidden="true" className={styles.ctaEyebrow}>
          {formatSectionNumber(section.order)}
        </p>
        <div className={styles.projectCtaLayout}>
          <SectionHeading
            className={styles.projectCtaHeading}
            id="homepage-project-cta-title"
            size="section"
            title={section.heading}
          />
          <div className={styles.projectCtaActions}>
            <Link
              className={styles.primaryAction}
              href={section.primaryAction.href}
            >
              {section.primaryAction.label}
              <ArrowIcon />
            </Link>
            <Link
              className={styles.secondaryAction}
              href={section.secondaryAction.href}
            >
              {section.secondaryAction.label}
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </PageContainer>
    </Section>
  );
}

function resolveCorporateFact(reference: string): CorporateFact {
  switch (reference) {
    case "company.name":
      return {
        id: reference,
        label: "Registered company name",
        kind: "text",
        value: company.name,
      };
    case "company.registrationNumber":
      return {
        id: reference,
        label: "Company registration",
        kind: "text",
        value: company.registrationNumber,
      };
    case "contact.address":
      return {
        id: reference,
        label: "Lagos office",
        kind: "text",
        value: contact.address.formatted,
      };
    case "contact.telephone":
      return {
        id: reference,
        label: "Telephone",
        kind: "telephone",
        value: contact.telephone,
      };
    case "contact.emails":
      return {
        id: reference,
        label: "Email channels",
        kind: "emails",
        value: contact.emails,
      };
    default:
      throw new Error(`Unsupported homepage corporate reference "${reference}".`);
  }
}

function renderCorporateFact(fact: CorporateFact) {
  if (fact.kind === "telephone") {
    return (
      <a href={`tel:${fact.value.replace(/[^\d+]/g, "")}`}>{fact.value}</a>
    );
  }

  if (fact.kind === "emails") {
    return (
      <ul className={styles.emailList}>
        {fact.value.map((email) => (
          <li key={email.purpose}>
            <a href={`mailto:${email.address}`}>{email.address}</a>
            <span>{email.label}</span>
          </li>
        ))}
      </ul>
    );
  }

  return fact.value;
}

function resolveAvailableDocuments(): AvailableDocument[] {
  return downloads.documents.flatMap((document) => {
    const asset = getMediaAsset(
      document.assetReference,
      `homepage document ${document.id}`,
    );
    if (document.availability !== "available") {
      return [];
    }
    if (asset.isPlaceholder) {
      throw new Error(
        `Homepage document "${document.id}" is marked available but references a placeholder.`,
      );
    }
    if (asset.kind !== "document") {
      throw new Error(
        `Homepage document "${document.id}" must reference a document asset.`,
      );
    }

    return [
      {
        id: document.id,
        title: document.title,
        filename: document.downloadFilename,
        asset,
      },
    ];
  });
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16">
      <path d="M2 8h11m-4-4 4 4-4 4" />
    </svg>
  );
}

function formatSectionNumber(order: number): string {
  return String(order).padStart(2, "0");
}