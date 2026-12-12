import type { ReactNode } from "react";
import { Reveal } from "../ui/Reveal";
import { Parallax } from "../ui/Parallax";
import { SectionHeading } from "../ui/SectionHeading";
import { Check, Offline } from "../ui/Icons";
import { PhoneShot } from "../mockups/PhoneShot";
import { ClubDashboardPhone } from "../mockups/ClubDashboardPhone";
import homeShot from "../../assets/app/home.webp";
import sessionSummaryShot from "../../assets/app/session-summary.webp";
import timerListShot from "../../assets/app/timer-list.webp";
import timerActiveShot from "../../assets/app/timer-active.webp";

type FeatureRowProps = {
  id?: string;
  index: string;
  eyebrow: string;
  title: string;
  body: string;
  bullets: string[];
  plan: string;
  visual: ReactNode;
  reverse?: boolean;
  label: string;
};

function FeatureRow({
  id,
  index,
  eyebrow,
  title,
  body,
  bullets,
  plan,
  visual,
  reverse = false,
  label,
}: FeatureRowProps) {
  return (
    <div
      id={id}
      className="grid grid-cols-1 items-center gap-10 border-t border-line pt-12 lg:grid-cols-12 lg:gap-8 lg:pt-20"
      aria-label={label}
    >
      <Reveal
        className={`lg:col-span-5 ${reverse ? "lg:order-2 lg:pl-8" : "lg:pr-8"}`}
        variant={reverse ? "right" : "left"}
      >
        <div className="flex items-center gap-3">
          <span className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-accent">
            {index}
          </span>
          <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
          <span className="eyebrow">{eyebrow}</span>
        </div>

        <h3 className="display-md mt-5 max-w-[15ch] text-paper">{title}</h3>

        <p className="mt-5 max-w-[40ch] text-[0.9375rem] leading-relaxed text-muted">
          {body}
        </p>

        <ul className="mt-7 space-y-3">
          {bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3">
              <span className="mt-[3px] flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-accent/25 bg-accent/10 text-accent-soft">
                <Check size={9} />
              </span>
              <span className="text-sm leading-relaxed text-paper-dim">
                {bullet}
              </span>
            </li>
          ))}
        </ul>

        <span className="mt-7 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[0.5625rem] font-medium uppercase tracking-[0.13em] text-faint">
          <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
          {plan}
        </span>
      </Reveal>

      <Reveal
        className={`lg:col-span-7 ${reverse ? "lg:order-1" : ""}`}
        variant={reverse ? "left" : "right"}
        delay={90}
      >
        <Parallax speed={0.018}>
          <div className="lift tick-corners relative overflow-hidden rounded-sm border border-line bg-[linear-gradient(160deg,rgba(255,255,255,0.03),transparent_45%),#141c26] px-5 py-10 hover:border-line-strong hover:shadow-[0_30px_80px_-60px_rgba(0,0,0,0.9)] sm:px-10 sm:py-14">
            <div
              className="range-grid pointer-events-none absolute inset-0 opacity-60"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-paper/[0.04]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-paper/[0.03]"
              aria-hidden="true"
            />
            <div className="relative">{visual}</div>
          </div>
        </Parallax>
      </Reveal>
    </div>
  );
}

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="theme-light relative overflow-hidden border-t border-line bg-ink py-20 sm:py-24 lg:py-32"
    >
      <Parallax
        speed={0.045}
        className="pointer-events-none absolute -right-8 top-10 hidden select-none font-display text-[15rem] font-semibold leading-none tracking-[-0.02em] text-paper/[0.025] sm:block sm:text-[20rem]"
      >
        <span aria-hidden="true">02</span>
      </Parallax>

      <div className="shell relative">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <SectionHeading
              index="02"
              label="Inside B1X"
              title="Built around the way you actually shoot."
              id="features-title"
            />
          </Reveal>
          <Reveal className="lg:col-span-4 lg:pb-2" delay={80} variant="right">
            <p className="lead max-w-sm">
              No dashboards for the sake of dashboards. Four views that map to a
              real range day: the home screen, the series summary, the timer and
              the club office.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 space-y-16 sm:mt-20 lg:space-y-28">
          <FeatureRow
            id="athlete-tools"
            index="01"
            eyebrow="Athlete · Home"
            title="Your whole week, on one screen."
            body="Open B1X and your last session is already there: score, accuracy and how it compares with your average. Career totals and your current streak sit underneath, so consistency is visible before you reach the range."
            bullets={[
              "Last session score and accuracy on open",
              "Career sessions, shots and best streak",
              "Weekly streak and check-in history",
              "One tap to log a new session",
            ]}
            plan="Included in the free plan"
            label="Home dashboard feature"
            visual={
              <PhoneShot
                src={homeShot}
                alt="B1X home screen showing the last session score, accuracy, career sessions, shots and a four-day streak."
              />
            }
          />

          <FeatureRow
            index="02"
            eyebrow="Athlete · Session summary"
            title="Every series. Every shot. Accounted for."
            body="Finish a series and B1X breaks it down: series scores, the target plot, group size and group centre. You can see exactly which series gave points away — and whether the group drifted high left or low right."
            bullets={[
              "Series-by-series scores with inner tens",
              "Shot plot on a regulation target",
              "Group size and group centre (MPI)",
              "Heatmap for shot concentration",
            ]}
            plan="B1X Pro · target analysis"
            label="Session summary feature"
            reverse
            visual={
              <PhoneShot
                src={sessionSummaryShot}
                alt="B1X session summary showing S1 to S4 scores, a target plot with shot markers, group size and group centre."
              />
            }
          />

          <FeatureRow
            index="03"
            eyebrow="Athlete · Training timer"
            title="Every stage, on the clock."
            body="Run ISSF formats without a second screen. Choose 25m Standard, Sport & Centre Fire or Rapid Fire, and B1X calls prep, sighting, series and shot timings. The live timer shows the series and rounds left, with stop, pause and next within thumb reach."
            bullets={[
              "25m Standard, Sport & Centre Fire and Rapid Fire",
              "Prep, sighting and series phases built in",
              "Full-screen countdown with stop, pause and next",
              "Works offline at the firing point",
            ]}
            plan="Included in the free plan"
            label="Training timer feature"
            visual={
              <div className="relative mx-auto flex w-full max-w-[430px] items-center justify-center py-2">
                <PhoneShot
                  src={timerListShot}
                  alt="B1X training timer list with 25m Standard, Sport & Centre Fire and Rapid Fire formats."
                  className="w-[43%] max-w-none -mr-8 translate-y-6 rotate-[-7deg] opacity-85"
                />
                <PhoneShot
                  src={timerActiveShot}
                  alt="B1X live training timer counting down a series with stop, pause and next controls."
                  className="z-10 w-[55%] max-w-none -ml-6"
                />
              </div>
            }
          />

          <FeatureRow
            id="clubs"
            index="04"
            eyebrow="Club · Range control"
            title="Run the range without the paperwork."
            body="See who's booked, who's checked in and which bays are free before you open the gates. Members, fees and match entries stay in step — without a single paper register."
            bullets={[
              "Live bay and slot availability across every range",
              "Member records, memberships and renewals",
              "Fee collection with instant digital receipts",
              "Role-based access for coaches and range staff",
            ]}
            plan="B1X Clubs · founding programme"
            label="Club dashboard feature"
            reverse
            visual={<ClubDashboardPhone />}
          />
        </div>

        <Reveal className="mt-14 border-t border-line pt-6">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.6875rem] leading-relaxed text-faint">
            <Offline size={16} className="text-accent" />
            <span className="text-paper-dim">
              Every feature works at the range.
            </span>
            Score without signal; B1X syncs when you are back online.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
