import { ProjectDiscoveryForm } from "@/components/contact/project-discovery-form";
import {
  Breadcrumbs,
  PageContainer,
  Section,
  TextLink,
} from "@/components/ui";
import type { ContactEmailPurpose } from "@/constants/contact";
import {
  company,
  contact,
  forms,
  navigation,
  services,
  socials,
} from "@/data";
import type { FormOption } from "@/types/content";
import styles from "./contact.module.css";

export function ContactPage() {
  const home = navigation.primary.find((item) => item.id === "home");
  const contactItem = navigation.cta;
  const emails = contact.emails;

  if (!home || !contactItem) {
    throw new Error("The contact page requires configured home and contact navigation.");
  }

  const configuredSocials = socials.links.filter((social) =>
    contact.socialLinkIds.includes(social.id),
  );
  const mapUrl = getValidMapUrl();
  const optionsByFieldId = resolveProjectFormOptions();
  const { page } = contact;

  return (
    <>
      <Section
        aria-labelledby="contact-page-title"
        className={styles.hero}
        surface="white"
      >
        <PageContainer width="wide">
          <Breadcrumbs
            className={styles.breadcrumbs}
            items={[
              { label: home.label, href: home.href },
              { label: contactItem.mobileLabel, current: true },
            ]}
          />
          <div className={styles.heroLayout}>
            <div>
              <p className={styles.eyebrow}>{page.eyebrow}</p>
              <h1 className={styles.heroTitle} id="contact-page-title">
                {page.heading}
              </h1>
            </div>
            <div className={styles.heroAside}>
              <p className={styles.introduction}>{company.about.overview}</p>
              <p className={styles.contactIntroduction}>
                {page.introduction}
              </p>
              <TextLink href={page.projectAction.href}>
                {page.projectAction.label}
              </TextLink>
            </div>
          </div>
        </PageContainer>
      </Section>

      <Section
        aria-labelledby="contact-channels-title"
        className={styles.channels}
        surface="tinted"
      >
        <PageContainer width="wide">
          <div className={styles.editorialLayout}>
            <header className={styles.sectionIntroduction}>
              <p className={styles.eyebrow}>{page.eyebrow}</p>
              <h2 className={styles.sectionTitle} id="contact-channels-title">
                {page.communicationHeading}
              </h2>
              <p>{page.communicationIntroduction}</p>
            </header>
            <ul className={styles.channelList}>
              {emails.map((email, index) => (
                <li className={styles.channel} key={email.purpose}>
                  <span aria-hidden="true" className={styles.channelNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className={styles.channelCopy}>
                    <h3>{email.label}</h3>
                    <a href={`mailto:${email.address}`}>{email.address}</a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </PageContainer>
      </Section>

      <Section
        aria-labelledby="contact-office-title"
        className={styles.office}
        surface="white"
      >
        <PageContainer width="wide">
          <div className={styles.officeLayout}>
            <header className={styles.sectionIntroduction}>
              <p className={styles.eyebrow}>{company.name}</p>
              <h2 className={styles.sectionTitle} id="contact-office-title">
                {page.officeHeading}
              </h2>
            </header>
            <div className={styles.officeDetails}>
              <div className={styles.officeBlock}>
                <h3>{page.addressLabel}</h3>
                <address>
                  <span>{company.name}</span>
                  {contact.address.lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              </div>
              <div className={styles.officeBlock}>
                <h3>{page.telephoneLabel}</h3>
                <a href={`tel:${contact.telephone.replace(/[^\d+]/g, "")}`}>
                  {contact.telephone}
                </a>
              </div>
              {contact.businessHours?.weeklySchedule.length ? (
                <div className={styles.officeBlock}>
                  <h3>{page.hoursHeading}</h3>
                  {contact.businessHours.timezone ? (
                    <p>{contact.businessHours.timezone}</p>
                  ) : null}
                  <ul className={styles.hoursList}>
                    {contact.businessHours.weeklySchedule.map((entry) => (
                      <li key={entry}>{entry}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {mapUrl ? (
                <div className={styles.officeBlock}>
                  <h3>{page.mapLinkLabel}</h3>
                  <a href={mapUrl} rel="noreferrer" target="_blank">
                    {page.mapLinkLabel}
                  </a>
                </div>
              ) : null}
              {configuredSocials.length > 0 ? (
                <nav
                  aria-label={page.socialHeading}
                  className={styles.officeBlock}
                >
                  <h3>{page.socialHeading}</h3>
                  <ul className={styles.socialList}>
                    {configuredSocials.map((social) => (
                      <li key={social.id}>
                        <a
                          href={social.url}
                          rel="noreferrer"
                          target="_blank"
                        >
                          {social.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ) : null}
            </div>
          </div>
        </PageContainer>
      </Section>

      <Section
        aria-labelledby="contact-project-title"
        className={styles.projectSection}
        id="project-enquiry"
        surface="tinted"
      >
        <PageContainer width="wide">
          <div className={styles.projectLayout}>
            <header className={styles.projectIntroduction}>
              <p className={styles.eyebrow}>{page.projectEyebrow}</p>
              <h2 className={styles.sectionTitle} id="contact-project-title">
                {page.projectHeading}
              </h2>
              <p>{page.projectIntroduction}</p>
              <TextLink href={getEmailHref("consulting")}>
                {getEmailLabel("consulting")}
              </TextLink>
            </header>
            <div className={styles.projectFormColumn}>
              <h3 className={styles.formTitle} id="project-discovery-title">
                {page.projectFormHeading}
              </h3>
              <p className={styles.formDescription}>
                {page.projectFormDescription}
              </p>
              <ProjectDiscoveryForm
                configuration={forms.projectDiscovery}
                labelledBy="project-discovery-title"
                optionsByFieldId={optionsByFieldId}
                privacyLinkLabel={page.privacyLinkLabel}
              />
            </div>
          </div>
        </PageContainer>
      </Section>
    </>
  );
}

function getEmailHref(purpose: ContactEmailPurpose): string {
  const email = contact.emails.find((entry) => entry.purpose === purpose);
  if (!email) {
    throw new Error(`Missing contact email for "${purpose}".`);
  }
  return `mailto:${email.address}`;
}

function getEmailLabel(purpose: ContactEmailPurpose): string {
  const email = contact.emails.find((entry) => entry.purpose === purpose);
  if (!email) {
    throw new Error(`Missing contact email for "${purpose}".`);
  }
  return `${email.label}: ${email.address}`;
}

function getValidMapUrl(): string | null {
  return contact.map.url;
}

function resolveProjectFormOptions(): Readonly<
  Record<string, readonly FormOption[]>
> {
  return Object.fromEntries(
    forms.projectDiscovery.fields.flatMap((field) => {
      if (field.type !== "select") {
        return [];
      }

      if (field.optionsSource === "company.audiences") {
        return [
          [
            field.id,
            company.audiences.map((audience) => ({
              value: audience.slug,
              label: audience.name,
            })),
          ],
        ];
      }

      if (field.optionsSource === "services") {
        return [
          [
            field.id,
            services.map((service) => ({
              value: service.slug,
              label: service.title,
            })),
          ],
        ];
      }

      return [[field.id, field.options]];
    }),
  );
}
