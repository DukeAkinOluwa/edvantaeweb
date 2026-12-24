import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { CheckboxField, FormInput } from "@/components/forms";
import { Button } from "@/components/ui/button";
import { PageContainer } from "@/components/ui/page-container";
import {
  company,
  contact,
  forms,
  getMediaAsset,
  industries,
  legal,
  media,
  navigation,
  services,
  socials,
} from "@/data";
import type { ContactEmailPurpose } from "@/constants/contact";
import styles from "./site-footer.module.css";

const logo = getMediaAsset(media.brand.logo, "site footer logo");
const footerNavigation = navigation.footer.itemIds.map(getFooterNavigationItem);
const footerProducts = navigation.footer.productSlugs.map(getFooterProduct);
const footerEmails = navigation.footer.contactEmailPurposes.map(
  getFooterContactEmail,
);
const legalEmails = footerEmails.filter(
  (email) =>
    email.purpose === "legal" ||
    email.purpose === legal.privacyPolicy.contactEmailPurpose,
);
const generalEmails = footerEmails.filter(
  (email) => !legalEmails.includes(email),
);
const footerSocials = socials.links.filter((social) =>
  contact.socialLinkIds.includes(social.id),
);
const newsletterEmailField = getNewsletterEmailField();
const newsletterConsentField = forms.newsletter.fields.find(
  (field) => field.type === "checkbox",
);

const newsletterReady =
  forms.newsletter.enabled &&
  forms.newsletter.deliveryConfigured &&
  Boolean(forms.newsletter.endpoint) &&
  Boolean(forms.newsletter.privacyReference) &&
  Boolean(newsletterConsentField?.consentText);

export async function SiteFooter() {
  const year = await getCopyrightYear();

  return (
    <footer className={styles.footer}>
      <PageContainer className={styles.container} width="wide">
        <h2 className="sr-only">Site footer</h2>
        <div className={styles.footerLead}>
          <div className={styles.identity}>
            <Link
              aria-label={`${company.name} home`}
              className={styles.brand}
              href="/"
            >
              <Image
                alt=""
                height={48}
                loading="lazy"
                src={logo.src}
                width={48}
              />
              <span>{company.name}</span>
            </Link>
            <p className={styles.tagline}>{company.tagline}</p>
            <p className={styles.description}>{company.about.overview}</p>
          </div>

          <section
            aria-labelledby="footer-newsletter-title"
            className={styles.newsletter}
          >
            <h3 id="footer-newsletter-title">{forms.newsletter.title}</h3>
            {forms.newsletter.description ? (
              <p className={styles.newsletterDescription}>
                {forms.newsletter.description}
              </p>
            ) : null}
            <form
              action={forms.newsletter.endpoint ?? undefined}
              aria-labelledby="footer-newsletter-title"
              className={styles.newsletterForm}
              method="post"
            >
              <FormInput
                disabled={!newsletterReady}
                hint={
                  newsletterReady
                    ? undefined
                    : forms.newsletter.unavailableMessage
                }
                id={`footer-${forms.newsletter.id}-${newsletterEmailField.id}`}
                label={newsletterEmailField.label}
                name={newsletterEmailField.id}
                required={newsletterEmailField.required}
                type="email"
              />
              {newsletterConsentField?.consentText ? (
                <CheckboxField
                  disabled={!newsletterReady}
                  id={`footer-${forms.newsletter.id}-${newsletterConsentField.id}`}
                  label={newsletterConsentField.consentText}
                  name={newsletterConsentField.id}
                  required={newsletterConsentField.required}
                />
              ) : null}
              <Button
                className={styles.subscribeButton}
                disabled={!newsletterReady}
                type="submit"
                variant="secondary"
              >
                {forms.newsletter.submitLabel}
              </Button>
            </form>
          </section>
        </div>

        <div className={styles.footerDirectory}>
          <nav aria-label="Footer main navigation" className={styles.column}>
            <h3 className={styles.columnHeading}>Explore</h3>
            <ul className={styles.linkList}>
              {footerNavigation.map((item) => (
                <li key={item.id}>
                  <Link className={styles.footerLink} href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            {footerProducts.length > 0 ? (
              <div className={styles.subsection}>
                <h4 className={styles.subsectionHeading}>Products</h4>
                <ul className={styles.linkList}>
                  {footerProducts.map((product) => (
                    <li key={product.id}>
                      <a
                        className={styles.footerLink}
                        href={product.url}
                        rel="noreferrer"
                        target="_blank"
                      >
                        {product.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </nav>

          <nav aria-label="Services" className={styles.column}>
            <h3 className={styles.columnHeading}>Services</h3>
            <ul className={styles.linkList}>
              {services.map((service) => (
                <li key={service.id}>
                  {service.seo.canonicalPath ? (
                    <Link
                      className={styles.footerLink}
                      href={service.seo.canonicalPath}
                    >
                      {service.title}
                    </Link>
                  ) : (
                    <span className={styles.footerText}>{service.title}</span>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Industries and audiences" className={styles.column}>
            <h3 className={styles.columnHeading}>Industries &amp; audiences</h3>
            <ul className={styles.linkList}>
              {industries.map((industry) => (
                <li key={industry.id}>
                  {industry.seo.canonicalPath ? (
                    <Link
                      className={styles.footerLink}
                      href={industry.seo.canonicalPath}
                    >
                      {industry.title}
                    </Link>
                  ) : (
                    <span className={styles.footerText}>{industry.title}</span>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <section aria-labelledby="footer-contact-title" className={styles.column}>
            <h3 className={styles.columnHeading} id="footer-contact-title">
              Contact
            </h3>
            <address className={styles.contactDetails}>
              <span>{contact.address.formatted}</span>
              <a href={`tel:${contact.telephone.replace(/[^\d+]/g, "")}`}>
                {contact.telephone}
              </a>
            </address>
            <ul className={styles.linkList}>
              {generalEmails.map((email) => (
                <li key={email.purpose}>
                  <a
                    className={`${styles.footerLink} ${styles.contactEmailLink}`}
                    href={`mailto:${email.address}`}
                  >
                    <span className={styles.emailLabel}>{email.label}</span>
                    <span>{email.address}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="footer-legal-title" className={styles.column}>
            <h3 className={styles.columnHeading} id="footer-legal-title">
              Legal &amp; privacy
            </h3>
            <ul className={styles.linkList}>
              {legalEmails.map((email) => (
                <li key={email.purpose}>
                  <a
                    className={`${styles.footerLink} ${styles.contactEmailLink}`}
                    href={`mailto:${email.address}`}
                  >
                    <span className={styles.emailLabel}>{email.label}</span>
                    <span>{email.address}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className={styles.footerBottom}>
          <p>
            © {year} {company.name}. All rights reserved.
          </p>
          {footerSocials.length > 0 ? (
            <nav aria-label="Social media" className={styles.socialLinks}>
              {footerSocials.map((social) => (
                <a
                  className={styles.footerLink}
                  href={social.url}
                  key={social.id}
                  rel="noreferrer"
                  target="_blank"
                >
                  {social.label}
                </a>
              ))}
            </nav>
          ) : null}
        </div>
      </PageContainer>
    </footer>
  );
}

async function getCopyrightYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

function getFooterNavigationItem(id: string) {
  const item = navigation.primary.find((navigationItem) => navigationItem.id === id);
  if (item) {
    return { id: item.id, label: item.label, href: item.href };
  }

  if (navigation.cta.id === id) {
    return {
      id: navigation.cta.id,
      label: navigation.cta.label,
      href: navigation.cta.href,
    };
  }

  throw new Error(`Unknown footer navigation item "${id}".`);
}

function getFooterProduct(slug: string) {
  const product = company.products.find((companyProduct) => companyProduct.slug === slug);
  if (!product) {
    throw new Error(`Unknown footer product "${slug}".`);
  }
  return product;
}

function getFooterContactEmail(purpose: ContactEmailPurpose) {
  const email = contact.emails.find(
    (contactEmail) => contactEmail.purpose === purpose,
  );
  if (!email) {
    throw new Error(`Missing footer contact email for "${purpose}".`);
  }
  return email;
}

function getNewsletterEmailField() {
  const emailField = forms.newsletter.fields.find(
    (field) => field.type === "email",
  );
  if (!emailField) {
    throw new Error("The newsletter form must define an email field.");
  }
  return emailField;
}
