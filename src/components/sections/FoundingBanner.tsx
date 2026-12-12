import { ArrowRight, Close, Mail, Spark } from "../ui/Icons";
import { Parallax } from "../ui/Parallax";
import { TargetRings } from "../ui/TargetRings";
import { useCountdown, useInView, useLocalDismiss } from "../../lib/hooks";

const UNITS = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hrs" },
  { key: "minutes", label: "Min" },
  { key: "seconds", label: "Sec" },
] as const;

export function FoundingBanner() {
  const [sectionRef, inView] = useInView<HTMLElement>({
    rootMargin: "240px 0px",
    threshold: 0,
    once: false,
  });
  const timeLeft = useCountdown(inView);
  const { dismissed, dismiss, restore } = useLocalDismiss(
    "b1x:founding-banner",
  );

  if (dismissed) {
    return (
      <section
        ref={sectionRef}
        id="founding"
        aria-label="Founding programme"
        className="theme-light border-t border-line bg-ink-2"
      >
        <div className="shell">
          <div className="flex flex-wrap items-center justify-between gap-4 py-5">
            <p className="flex items-center gap-2.5 text-xs text-faint">
              <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
              Founding programme banner hidden.
            </p>
            <button
              type="button"
              onClick={restore}
              className="btn btn-ghost"
            >
              Show founding details
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="founding"
      aria-labelledby="founding-title"
      className="theme-light relative overflow-hidden border-t border-line bg-ink py-14 sm:py-16 lg:py-20"
    >
      <div className="shell">
        <div className="tick-corners relative overflow-hidden rounded-sm border border-line bg-[linear-gradient(120deg,rgba(28,140,231,0.08),transparent_38%),var(--color-surface)] p-6 sm:p-9 lg:p-12">
          <Parallax
            speed={0.035}
            className="pointer-events-none absolute -right-48 -top-40 w-[44rem] opacity-[0.07]"
          >
            <TargetRings className="h-auto w-full" strokeOpacity={1} accent />
          </Parallax>
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
            aria-hidden="true"
          />

          <div className="relative mb-5 flex items-start justify-between gap-4">
            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 pt-1.5 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-accent-soft">
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-40" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              <span>
                Founding programme{" "}
                <span className="text-faint">· 2026 cohort · 25 spots</span>
              </span>
            </p>
            <button
              type="button"
              onClick={dismiss}
              className="icon-btn relative z-20 shrink-0 bg-ink/90"
              aria-label="Dismiss founding programme banner"
            >
              <Close size={16} />
            </button>
          </div>

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
            <div className="lg:col-span-7">
              <h2
                id="founding-title"
                className="display-lg max-w-[16ch] text-paper"
              >
                25 clubs. Free until 2027.
              </h2>

              <p className="mt-5 max-w-lg text-[0.9375rem] leading-relaxed text-muted">
                We're onboarding a small founding cohort of Indian shooting
                clubs. You get B1X Clubs free through the 2027 season, plus
                hands-on setup, member migration and match-day support.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="mailto:clubs@b1xshooting.com?subject=B1X%20founding%20club%20application"
                  className="btn btn-primary group"
                >
                  Apply for a founding spot
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </a>
                <a
                  href="mailto:clubs@b1xshooting.com?subject=Talk%20to%20B1X%20Clubs"
                  className="btn btn-secondary"
                >
                  <Mail size={15} />
                  Talk to us
                </a>
              </div>

              <p className="mt-4 flex items-center gap-2 text-[0.625rem] text-faint">
                <Spark size={12} className="text-accent" />
                No card required. No lock-in. Onboarding included.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-sm border border-paper/10 bg-ink/90 p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[0.625rem] font-medium uppercase tracking-[0.14em] text-muted">
                      Applications close
                    </p>
                    <p className="mt-1.5 text-sm text-paper">
                      31 December 2026
                    </p>
                  </div>
                  <span className="rounded-full border border-line px-2.5 py-1 text-[0.5rem] uppercase tracking-[0.12em] text-faint">
                    IST
                  </span>
                </div>

                <div
                  className="mt-5 grid grid-cols-4 gap-1.5 sm:gap-2"
                  role="timer"
                  aria-label="Time remaining until 31 December 2026"
                >
                  {UNITS.map((unit) => (
                    <div
                      key={unit.key}
                      className="rounded-sm border border-paper/10 bg-paper/[0.025] px-1 py-3 text-center"
                    >
                      <span
                        className="block font-display text-[clamp(1.6rem,4vw,2.4rem)] font-semibold leading-none text-paper tnum"
                        aria-hidden="true"
                      >
                        {String(timeLeft[unit.key]).padStart(2, "0")}
                      </span>
                      <span
                        className="mt-2 block text-[0.5rem] font-medium uppercase tracking-[0.14em] text-faint"
                        aria-hidden="true"
                      >
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-[0.625rem] leading-relaxed text-faint">
                  {timeLeft.expired
                    ? "Applications for the 2026 cohort are now closed. Join the waitlist for the next intake."
                    : "We review applications weekly and onboard clubs in batches."}
                </p>

                <p className="sr-only">
                  Countdown to 31 December 2026, 11:59 pm India Standard Time.
                  Applications close on that date.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
