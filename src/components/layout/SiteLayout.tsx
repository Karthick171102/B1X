import type { ReactNode } from "react";
import { Nav } from "./Nav";
import { Footer } from "../sections/Footer";

export function SiteLayout({ children }: { children: ReactNode }) {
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
        {children}
      </main>
      <Footer />
    </>
  );
}
