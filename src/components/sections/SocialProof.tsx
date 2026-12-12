import { Reveal } from "../ui/Reveal";
import { Parallax } from "../ui/Parallax";
import { TargetIcon } from "../ui/Icons";

const CLUBS = [
  "North Ridge",
  "Pune Rifle Club",
  "Coastal Trap",
  "Capital Shooting",
  "Deccan Shooters",
  "Kochi Range",
];

const STATS: Array<[string, string]> = [
  ["12,400+", "Series logged this season"],
  ["38", "Clubs across 11 states"],
  ["4.8 / 5", "Average athlete rating"],
  ["Under 1 min", "To log a full series"],
];

export function SocialProof() {
  return (
    <section
      aria-labelledby="proof-title"
      className="theme-light relative overflow-hidden border-t border-line bg-ink py-16 sm:py-20 lg:py-24"
    >
      <Parallax
        speed={0.045}
        className="pointer-events-none absolute -right-4 bottom-0 hidden select-none font-display text-[13rem] font-semibold leading-none tracking-[-0.02em] text-paper/[0.035] sm:block sm:text-[18rem]"
      >
        <span aria-hidden="true">04</span>
      </Parallax>

      <div className="shell relative">
        <Reveal>
          <div className="mb-8 flex items-center gap-3 sm:mb-10 sm:gap-4">
            <span className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-accent">
              04
            </span>
            <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
            <h2
              id="proof-title"
              className="text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-muted"
            >
              On the range
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-7 lg:pr-10" variant="left">
            <figure>
              <TargetIcon
                size={26}
                className="text-accent"
                aria-hidden="true"
              />
              <blockquote className="mt-6 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-medium uppercase leading-[1.02] tracking-[-0.005em] text-paper">
                “I stopped keeping scores in my head. Seeing all six series
                side by side showed me exactly where I was giving away points.”
              </blockquote>
              <figcaption className="mt-6 text-xs leading-relaxed text-faint">
                <span className="text-paper-dim">Arjun R.</span> · 50m Rifle 3P
                · Bengaluru
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={80} variant="right">
            <dl className="grid h-full grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line">
              {STATS.map(([value, label]) => (
                <div
                  key={label}
                  className="group bg-surface px-5 py-6 transition-colors duration-200 hover:bg-surface-2 sm:px-6"
                >
                  <dt className="font-display text-[2rem] font-semibold leading-none text-paper tnum transition-colors duration-200 group-hover:text-accent">
                    {value}
                  </dt>
                  <dd className="mt-2.5 text-[0.625rem] uppercase leading-relaxed tracking-[0.1em] text-faint">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal className="mt-12 lg:mt-16">
          <div className="flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[0.5625rem] uppercase tracking-[0.2em] text-faint">
              Clubs already logging on B1X
            </p>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:gap-x-9">
              {CLUBS.map((club) => (
                <li
                  key={club}
                  className="font-display text-base font-medium uppercase tracking-[0.12em] text-faint transition-colors duration-200 hover:text-paper"
                >
                  {club}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
