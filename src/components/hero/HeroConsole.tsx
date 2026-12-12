import { useState, type CSSProperties } from "react";
import { Check, Spark } from "../ui/Icons";

type SeriesEntry = {
  id: number;
  score: number;
  innerTens: number;
  shots: number[];
};

const SERIES: SeriesEntry[] = [
  {
    id: 1,
    score: 96.8,
    innerTens: 5,
    shots: [9.6, 9.7, 9.5, 9.8, 9.6, 9.9, 9.7, 9.8, 9.9, 9.3],
  },
  {
    id: 2,
    score: 97.2,
    innerTens: 5,
    shots: [9.8, 9.7, 9.9, 9.6, 9.8, 10.1, 9.7, 9.6, 9.9, 9.1],
  },
  {
    id: 3,
    score: 95.9,
    innerTens: 4,
    shots: [9.5, 9.6, 9.4, 9.7, 9.8, 9.5, 9.6, 9.7, 9.9, 9.2],
  },
  {
    id: 4,
    score: 97.6,
    innerTens: 6,
    shots: [9.9, 9.8, 9.7, 10.0, 9.6, 9.9, 10.1, 9.7, 9.8, 9.1],
  },
  {
    id: 5,
    score: 97.4,
    innerTens: 5,
    shots: [9.7, 9.9, 9.6, 9.8, 10.0, 9.7, 9.9, 9.8, 9.6, 9.4],
  },
  {
    id: 6,
    score: 97.5,
    innerTens: 5,
    shots: [9.8, 9.6, 10.2, 9.9, 9.5, 10.1, 9.7, 9.4, 9.9, 9.4],
  },
];

const MATCH_TOTAL = SERIES.reduce((total, series) => total + series.score, 0);

const barDelay = (index: number) =>
  ({ "--bar-delay": `${index * 24}ms` }) as CSSProperties;

export function HeroConsole() {
  const [activeId, setActiveId] = useState(6);
  const active = SERIES.find((series) => series.id === activeId) ?? SERIES[5];
  const lastShot = active.shots[active.shots.length - 1];
  const bestShot = Math.max(...active.shots);

  return (
    <div className="relative mx-auto w-full max-w-[540px]">
      <div
        className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-[radial-gradient(circle,rgba(28,140,231,0.14),rgba(28,140,231,0.04)_45%,transparent_70%)] blur-2xl"
        aria-hidden="true"
      />

      <div
        className="panel tick-corners relative overflow-hidden rounded-sm border border-line p-5 shadow-[0_40px_100px_-50px_rgba(0,0,0,0.9)] sm:p-6"
        aria-label="Interactive session preview"
      >
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(160deg,rgba(28,140,231,0.10),transparent_38%)]"
          aria-hidden="true"
        />
        <div
          className="range-grid pointer-events-none absolute inset-0 -z-10 opacity-60"
          aria-hidden="true"
        />

        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-40" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            <span className="whitespace-nowrap text-[0.5625rem] font-semibold uppercase tracking-[0.18em] text-paper">
              Live session
            </span>
            <span
              className="hidden h-3 w-px bg-line-strong sm:block"
              aria-hidden="true"
            />
            <span className="hidden whitespace-nowrap text-[0.5625rem] uppercase tracking-[0.12em] text-muted sm:inline">
              10m Air Rifle
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-accent/25 bg-accent/10 px-2.5 py-1 text-[0.5rem] font-medium uppercase tracking-[0.12em] text-accent-soft">
            <Check size={10} />
            Offline saved
          </span>
        </div>

        <div className="mt-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-muted">
              Series {String(active.id).padStart(2, "0")} score
            </p>
            <p className="mt-2 flex items-baseline gap-2">
              <span
                key={`score-${active.id}`}
                className="price-swap font-display text-[3.6rem] font-semibold leading-[0.8] tracking-tight text-paper tnum sm:text-[4.4rem]"
              >
                {active.score.toFixed(1)}
              </span>
              <span className="pb-2 text-[0.625rem] uppercase tracking-[0.12em] text-faint">
                / 109
              </span>
            </p>
          </div>
          <div className="pb-1 text-right">
            <p className="text-[0.5625rem] uppercase tracking-[0.14em] text-faint">
              Last shot
            </p>
            <p
              key={`last-${active.id}`}
              className="price-swap mt-1 font-display text-2xl font-semibold leading-none text-paper tnum"
            >
              {lastShot.toFixed(1)}
            </p>
            <p className="mt-2 text-[0.5625rem] uppercase tracking-[0.12em] text-accent-soft">
              Best {bestShot.toFixed(1)}
            </p>
          </div>
        </div>

        <div
          className="mt-6 grid grid-cols-3 gap-1.5 sm:grid-cols-6"
          role="group"
          aria-label="Choose a series"
        >
          {SERIES.map((series) => (
            <button
              key={series.id}
              type="button"
              onClick={() => setActiveId(series.id)}
              aria-pressed={series.id === activeId}
              aria-label={`View series ${series.id}, score ${series.score.toFixed(1)}`}
              className={`flex min-h-11 items-center justify-between gap-1 rounded-sm border px-2 text-left transition-colors duration-150 ${
                series.id === activeId
                  ? "border-accent/60 bg-accent/10 text-paper"
                  : "border-line bg-surface/70 text-muted hover:border-line-strong hover:text-paper"
              }`}
            >
              <span className="text-[0.5625rem] font-semibold uppercase tracking-[0.1em]">
                S{series.id}
              </span>
              <span className="text-[0.6875rem] font-medium tnum">
                {series.score.toFixed(1)}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between text-[0.5625rem] uppercase tracking-[0.14em] text-faint">
            <span>Shot group · {active.shots.length} shots</span>
            <span className="text-paper-dim">ISSF 10m</span>
          </div>
          <div
            key={`bars-${active.id}`}
            className="mt-2.5 flex h-28 items-end gap-1.5 border-b border-line pb-px"
            aria-hidden="true"
          >
            {active.shots.map((shot, index) => (
              <span
                key={`${active.id}-${index}`}
                className={`bar-rise w-full rounded-[1px] ${
                  index === active.shots.length - 1
                    ? "bg-accent"
                    : shot >= 10
                      ? "bg-paper/45"
                      : "bg-paper/22"
                }`}
                style={{
                  height: `${Math.max(14, ((shot - 8.8) / 2.1) * 100).toFixed(1)}%`,
                  ...barDelay(index),
                }}
              />
            ))}
          </div>
          <div className="mt-1.5 flex justify-between text-[0.5rem] uppercase tracking-[0.1em] text-faint">
            <span>1</span>
            <span>5</span>
            <span>10</span>
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-3 divide-x divide-line border-t border-line pt-4">
          <div className="pr-3">
            <dt className="text-[0.5rem] uppercase tracking-[0.12em] text-faint">
              Match total
            </dt>
            <dd className="mt-1 font-display text-xl font-semibold leading-none text-paper tnum">
              {MATCH_TOTAL.toFixed(1)}
            </dd>
          </div>
          <div className="px-3">
            <dt className="text-[0.5rem] uppercase tracking-[0.12em] text-faint">
              Inner tens
            </dt>
            <dd className="mt-1 font-display text-xl font-semibold leading-none text-paper tnum">
              {active.innerTens}
              <span className="font-sans text-[0.625rem] font-medium text-faint">
                /10
              </span>
            </dd>
          </div>
          <div className="pl-3">
            <dt className="text-[0.5rem] uppercase tracking-[0.12em] text-faint">
              Versus PB
            </dt>
            <dd className="mt-1 inline-flex items-center gap-1 font-display text-xl font-semibold leading-none text-accent-soft tnum">
              <Spark size={11} />
              +2.4
            </dd>
          </div>
        </dl>

        <p className="sr-only" role="status" aria-live="polite">
          Showing series {active.id}, score {active.score.toFixed(1)} out of 109,
          inner tens {active.innerTens}, last shot {lastShot.toFixed(1)}.
        </p>
      </div>

      <div
        className="pointer-events-none absolute -left-5 -top-5 hidden items-center gap-2 rounded-sm border border-line bg-ink/90 px-3 py-2 text-[0.5625rem] uppercase tracking-[0.12em] text-paper-dim shadow-lg backdrop-blur sm:flex"
        aria-hidden="true"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        Syncs at the gate
      </div>

      <div
        className="pointer-events-none absolute -right-3 bottom-20 hidden items-center gap-2 rounded-sm border border-line bg-ink/90 px-3 py-2 text-[0.5625rem] uppercase tracking-[0.12em] text-paper-dim shadow-lg backdrop-blur sm:flex"
        aria-hidden="true"
      >
        <span className="font-display text-sm font-semibold text-accent-soft">
          +2.4
        </span>
        New personal best
      </div>
    </div>
  );
}
