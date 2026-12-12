import { Nav } from "./components/layout/Nav";
import { Hero } from "./components/sections/Hero";
import { ValueSplit } from "./components/sections/ValueSplit";
import { Features } from "./components/sections/Features";
import { Pricing } from "./components/sections/Pricing";
import { FoundingBanner } from "./components/sections/FoundingBanner";
import { SocialProof } from "./components/sections/SocialProof";
import { FinalCta } from "./components/sections/FinalCta";
import { Footer } from "./components/sections/Footer";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only-focusable fixed left-4 top-4 z-[90] inline-flex min-h-11 items-center rounded-sm bg-paper px-4 text-xs font-semibold uppercase tracking-[0.08em] text-ink"
      >
        Skip to content
      </a>

      <Nav />

      <main id="main" tabIndex={-1}>
        <Hero />
        <ValueSplit />
        <Features />
        <Pricing />
        <FoundingBanner />
        <SocialProof />
        <FinalCta />
      </main>

      <Footer />
    </>
  );
}
