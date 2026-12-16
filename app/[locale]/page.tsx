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

// Home page (brief §5.1). Content comes from lib/content until Sanity (phase 4).
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <WhoWeAre />
      <IndustriesList />
      <ValueBlocks />
      <ChairmanFeature />
      <GlobalPresence />
      <PartnersCta />
      <LatestNews />
      <CareersCard />
    </>
  );
}
