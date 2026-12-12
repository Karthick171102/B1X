import { Hero } from "../components/sections/Hero";
import { ValueSplit } from "../components/sections/ValueSplit";
import { Features } from "../components/sections/Features";
import { Pricing } from "../components/sections/Pricing";
import { FoundingBanner } from "../components/sections/FoundingBanner";
import { SocialProof } from "../components/sections/SocialProof";
import { FinalCta } from "../components/sections/FinalCta";

export function HomePage() {
  return (
    <>
      <Hero />
      <ValueSplit />
      <Features />
      <Pricing />
      <FoundingBanner />
      <SocialProof />
      <FinalCta />
    </>
  );
}
