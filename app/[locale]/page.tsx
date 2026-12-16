import {
  CareersCard,
  ChairmanFeature,
  GlobalPresence,
  HomeHero,
  IndustriesList,
  LatestNews,
  PartnersCta,
  ValueBlocks,
  WhoWeAre,
} from "@/components/sections";
import { MotionScope } from "@/components/layout";

// Home page (brief §5.1). Content comes from lib/content until Sanity (phase 4).
export default function HomePage() {
  return (
    <MotionScope>
      <HomeHero />
      <WhoWeAre />
      <IndustriesList />
      <ValueBlocks />
      <ChairmanFeature />
      <GlobalPresence />
      <PartnersCta />
      <LatestNews />
      <CareersCard />
    </MotionScope>
  );
}
