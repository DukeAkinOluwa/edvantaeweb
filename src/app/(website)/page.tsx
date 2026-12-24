import { HomepageHero } from "@/components/homepage/homepage-hero";
import {
  HomepageCapabilities,
  HomepageIntroduction,
} from "@/components/homepage/homepage-content-sections";

export default function Home() {
  return (
    <>
      <HomepageHero />
      <HomepageIntroduction />
      <HomepageCapabilities />
    </>
  );
}
