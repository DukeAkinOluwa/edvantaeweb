import { HomepageHero } from "@/components/homepage/homepage-hero";
import {
  HomepageCapabilities,
  HomepageIntroduction,
} from "@/components/homepage/homepage-content-sections";
import {
  HomepageApproach,
  HomepageIndustries,
} from "@/components/homepage/homepage-audience-approach-sections";
import {
  HomepageFaqs,
  HomepageNewsletter,
} from "@/components/homepage/homepage-engagement-sections";
import { HomepageFeaturedPortfolio } from "@/components/homepage/homepage-featured-portfolio";
import {
  HomepageCorporateInformation,
  HomepageProjectContactCta,
  HomepageWhyEdvantae,
} from "@/components/homepage/homepage-trust-sections";

export default function Home() {
  return (
    <>
      <HomepageHero />
      <HomepageIntroduction />
      <HomepageCapabilities />
      <HomepageIndustries />
      <HomepageApproach />
      <HomepageFeaturedPortfolio />
      <HomepageWhyEdvantae />
      <HomepageCorporateInformation />
      <HomepageProjectContactCta />
      <HomepageFaqs />
      <HomepageNewsletter />
    </>
  );
}
