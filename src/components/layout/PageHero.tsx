import type { ReactNode } from "react";
import { Reveal } from "../ui/Reveal";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
};

export function PageHero({ eyebrow, title, lead }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-ink pb-14 pt-28 sm:pb-16 sm:pt-32 lg:pb-20 lg:pt-36">
      <div className="range-grid pointer-events-none absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-32 top-20 -z-10 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(28,140,231,0.12),transparent_68%)]"
        aria-hidden="true"
      />
      <div className="shell relative">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display-lg mt-5 max-w-[14ch] text-paper">{title}</h1>
          {lead && <p className="lead mt-6 max-w-2xl text-paper-dim">{lead}</p>}
        </Reveal>
      </div>
    </section>
  );
}
