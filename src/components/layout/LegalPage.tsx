import type { ReactNode } from "react";
import { PageHero } from "./PageHero";
import { Reveal } from "../ui/Reveal";

type LegalPageProps = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  updated?: string;
  children: ReactNode;
};

export function LegalPage({
  eyebrow,
  title,
  lead,
  updated,
  children,
}: LegalPageProps) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} lead={lead} />
      <section className="theme-light border-t border-line bg-ink py-14 sm:py-16 lg:py-20">
        <div className="shell">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-3">
              <div className="border-t border-line pt-4 lg:sticky lg:top-24">
                <p className="text-[0.5625rem] font-semibold uppercase tracking-[0.18em] text-faint">
                  Document
                </p>
                {updated && (
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    Last updated
                    <span className="mt-1 block font-medium text-paper">
                      {updated}
                    </span>
                  </p>
                )}
                <p className="mt-6 text-sm leading-relaxed text-muted">
                  Questions?{" "}
                  <a
                    href="mailto:support@b1xsport.com"
                    className="accent-underline text-paper"
                  >
                    support@b1xsport.com
                  </a>
                </p>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-8 lg:col-start-5" delay={60}>
              <div className="space-y-10">{children}</div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="border-t border-line pt-6">
      <h2 className="font-display text-[1.6rem] font-medium uppercase leading-[0.95] tracking-wide text-paper sm:text-[1.9rem]">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-[0.9375rem] leading-relaxed text-muted">
        {children}
      </div>
    </div>
  );
}
