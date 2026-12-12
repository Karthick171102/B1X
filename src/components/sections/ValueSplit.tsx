import type { ReactNode } from "react";
import { Reveal } from "../ui/Reveal";
import { Parallax } from "../ui/Parallax";
import { SectionHeading } from "../ui/SectionHeading";
import { TargetRings } from "../ui/TargetRings";
import {
  ArrowDown,
  Calendar,
  Chart,
  Check,
  Shield,
  TargetIcon,
  Users,
  Wallet,
} from "../ui/Icons";

type ValuePanelProps = {
  side: string;
  number: string;
  title: string;
  body: string;
  bullets: Array<{ icon: ReactNode; text: string }>;
  metrics: Array<[string, string]>;
  href: string;
  linkLabel: string;
  accent?: boolean;
};

function ValuePanel({
  side,
  number,
  title,
  body,
  bullets,
  metrics,
  href,
  linkLabel,
  accent = false,
}: ValuePanelProps) {
  return (
    <article
      className="group relative flex flex-col overflow-hidden bg-ink p-7 transition-colors duration-200 hover:bg-surface sm:p-10 lg:p-12"
    >
      <span
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-28 -top-28 w-[22rem] opacity-[0.055] transition-opacity duration-200 group-hover:opacity-[0.09]"
        aria-hidden="true"
      >
        <TargetRings className="h-auto w-full" strokeOpacity={1} accent={accent} />
      </div>

      <div className="relative flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-accent">
          <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
          {side}
        </span>
        <span className="font-display text-sm tracking-[0.14em] text-faint">
          {number}
        </span>
      </div>

      <h3 className="display-md relative mt-8 max-w-[14ch] text-paper">
        {title}
      </h3>

      <p className="relative mt-5 max-w-[38ch] text-[0.9375rem] leading-relaxed text-muted">
        {body}
      </p>

      <ul className="relative mt-8 space-y-3.5">
        {bullets.map((bullet) => (
          <li key={bullet.text} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-accent">
              {bullet.icon}
            </span>
            <span className="text-sm leading-relaxed text-paper-dim">
              {bullet.text}
            </span>
          </li>
        ))}
      </ul>

      <dl className="relative mt-9 grid grid-cols-2 gap-4 border-t border-line pt-6">
        {metrics.map(([label, value]) => (
          <div key={label}>
            <dt className="text-[0.5625rem] uppercase tracking-[0.14em] text-faint">
              {label}
            </dt>
            <dd className="mt-1 font-display text-xl font-medium uppercase leading-none text-paper">
              {value}
            </dd>
          </div>
        ))}
      </dl>

      <a
        href={href}
        className="relative mt-8 inline-flex min-h-11 items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.1em] text-paper transition-colors duration-200 hover:text-accent"
      >
        {linkLabel}
        <ArrowDown
          size={15}
          className="text-faint transition-transform duration-200 group-hover:translate-y-0.5"
        />
      </a>
    </article>
  );
}

export function ValueSplit() {
  return (
    <section
      id="athletes"
      aria-labelledby="value-title"
      className="theme-light relative overflow-hidden border-t border-line bg-ink py-20 sm:py-24 lg:py-32"
    >
      <div
        className="range-grid pointer-events-none absolute inset-0 opacity-50"
        aria-hidden="true"
      />
      <Parallax
        speed={0.05}
        className="pointer-events-none absolute -right-6 top-6 hidden select-none font-display text-[13rem] font-semibold leading-none tracking-[-0.02em] text-paper/[0.035] sm:block sm:text-[18rem]"
      >
        <span aria-hidden="true">01</span>
      </Parallax>

      <div className="shell relative">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-6">
          <Reveal className="lg:col-span-7">
            <SectionHeading
              index="01"
              label="Two sides of the range"
              title={
                <>
                  One platform.
                  <br />
                  Both ends of the
                  <br className="hidden sm:block" /> firing line.
                </>
              }
              id="value-title"
            />
          </Reveal>
          <Reveal className="lg:col-span-5 lg:pb-2" delay={80} variant="right">
            <p className="lead max-w-md">
              Athletes get a record worth training on. Clubs get a front desk
              that never closes. Built together, so nobody is copying scores
              out of a notebook at the end of the day.
            </p>
            <p className="mt-4 flex items-center gap-2 text-[0.6875rem] uppercase tracking-[0.12em] text-faint">
              <Shield size={14} className="text-accent" />
              Your data stays yours. Export it any time.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-12 sm:mt-16" delay={60}>
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-2">
            <ValuePanel
              side="For athletes"
              number="01 / 02"
              title="Your entire shooting career, in one place."
              body="From your first 10m club match to your fiftieth state trial, every series, score and personal best lives in a single, searchable record."
              bullets={[
                {
                  icon: <TargetIcon size={12} />,
                  text: "Log 60-shot and 40-shot matches in under a minute.",
                },
                {
                  icon: <Chart size={12} />,
                  text: "Track personal bests by discipline, event and range.",
                },
                {
                  icon: <Users size={12} />,
                  text: "Share verified scorecards with coaches and selectors.",
                },
                {
                  icon: <Calendar size={12} />,
                  text: "Keep equipment, conditions and range notes attached.",
                },
              ]}
              metrics={[
                ["Current PB", "582.4"],
                ["Series logged", "1,248"],
              ]}
              href="#athlete-tools"
              linkLabel="Explore athlete tools"
              accent
            />
            <ValuePanel
              side="For clubs"
              number="02 / 02"
              title="Go paperless. Run your club from your phone."
              body="Members, range slots, coaching fees and match entries — handled. B1X Clubs replaces registers, spreadsheets and WhatsApp groups with one calm dashboard."
              bullets={[
                {
                  icon: <Calendar size={12} />,
                  text: "Live range occupancy and bay-by-bay slot booking.",
                },
                {
                  icon: <Users size={12} />,
                  text: "Member records, memberships and renewals in one place.",
                },
                {
                  icon: <Wallet size={12} />,
                  text: "Fee collection, receipts and GST-ready reports.",
                },
                {
                  icon: <Check size={12} />,
                  text: "Announcements and match-day check-in without the queue.",
                },
              ]}
              metrics={[
                ["Founding price", "Free to 2027"],
                ["Range slots today", "46 / 64"],
              ]}
              href="#clubs"
              linkLabel="Explore club tools"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
