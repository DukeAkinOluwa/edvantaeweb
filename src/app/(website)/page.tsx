import { HomepageHero } from "@/components/homepage/homepage-hero";
import {
  HomepageCapabilities,
  HomepageIntroduction,
} from "@/components/homepage/homepage-content-sections";
import {
  HomepageApproach,
  HomepageIndustries,
} from "@/components/homepage/homepage-audience-approach-sections";
import { HomepageFeaturedPortfolio } from "@/components/homepage/homepage-featured-portfolio";

export default function Home() {
  return (
    <>
      <HomepageHero />
      <HomepageIntroduction />
      <HomepageCapabilities />
      <HomepageIndustries />
      <HomepageApproach />
      <HomepageFeaturedPortfolio />
    </>
  );
}
