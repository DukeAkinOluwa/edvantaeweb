import { HomepageHero } from "@/components/homepage/homepage-hero";
import {
  HomepageCapabilities,
  HomepageIntroduction,
} from "@/components/homepage/homepage-content-sections";
import {
  HomepageApproach,
  HomepageIndustries,
} from "@/components/homepage/homepage-audience-approach-sections";

export default function Home() {
  return (
    <>
      <HomepageHero />
      <HomepageIntroduction />
      <HomepageCapabilities />
      <HomepageIndustries />
      <HomepageApproach />
    </>
  );
}
