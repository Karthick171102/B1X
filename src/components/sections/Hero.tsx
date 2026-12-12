import type { CSSProperties } from "react";
import { HeroConsole } from "../hero/HeroConsole";
import { ArrowDown, ArrowRight, Shield, TargetIcon } from "../ui/Icons";
import { Parallax } from "../ui/Parallax";

const delay = (ms: number) => ({ "--intro-delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="theme-light relative overflow-hidden bg-ink pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36"
    >
      <Parallax
        speed={0.02}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div
          className="range-grid h-[112%] w-full opacity-70"
          aria-hidden="true"
        />
      </Parallax>
      <Parallax
        speed={0.07}
        className="pointer-events-none absolute -left-40 top-1/3 -z-10"
      >
        <div
          className="glow-drift h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(28,140,231,0.10)_0%,rgba(28,140,231,0.04)_42%,transparent_70%)]"
          aria-hidden="true"
        />
      </Parallax>

      <div className="shell">
        <div className="grid grid-cols-1 items-center gap-y-16 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6 xl:col-span-6">
            <a
              href="#founding"
              className="intro-item group inline-flex min-h-11 items-center gap-2.5 rounded-full border border-line bg-surface/60 py-1.5 pl-2 pr-4 text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-paper-dim transition-colors duration-200 hover:border-line-strong hover:text-paper"
              style={delay(0)}
            >
              <span className="relative flex h-6 items-center gap-2 whitespace-nowrap rounded-full bg-accent/10 px-2.5 text-accent-soft">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-40" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                <span className="text-[0.625rem] tracking-[0.16em]">
                  Founding cohort
                </span>
              </span>
              <span className="whitespace-nowrap">25 spots open</span>
              <ArrowRight
                size={13}
                className="text-faint transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-paper"
              />
            </a>

            <h1
              id="hero-title"
              aria-label="Track. Compete. Improve."
              className="display-xl mt-6 text-paper"
            >
              <span className="intro-rise block" style={delay(40)}>
                Track<span className="text-accent">.</span>
              </span>
              <span className="intro-rise block" style={delay(90)}>
                Compete<span className="text-accent">.</span>
              </span>
              <span className="intro-rise block" style={delay(140)}>
                Improve<span className="text-accent">.</span>
              </span>
            </h1>

            <p
              className="intro-rise lead mt-7 max-w-lg text-pretty text-paper-dim"
              style={delay(200)}
            >
              Log every series and never lose a score again. B1X turns range days
              into a training record you can use — built for Indian shooters,
              from 10m air rifle to 50m three-position.
            </p>

            <div
              className="intro-item mt-9 flex flex-wrap items-center gap-3"
              style={delay(250)}
            >
              <a
                href="#download"
                className="btn btn-primary btn-sheen group"
              >
                Download the app
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>
              <a href="#features" className="btn btn-secondary group">
                See how it works
                <ArrowDown
                  size={15}
                  className="text-muted transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-paper"
                />
              </a>
            </div>

            <div
              className="intro-item mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-[0.6875rem] text-muted"
              style={delay(300)}
            >
              <span className="inline-flex items-center gap-2">
                <TargetIcon size={14} className="text-faint" />
                Free to start
              </span>
              <span className="hidden h-3 w-px bg-line-strong sm:block" />
              <span className="inline-flex items-center gap-2">
                <Shield size={14} className="text-faint" />
                Offline-first
              </span>
              <span className="hidden h-3 w-px bg-line-strong sm:block" />
              <span>iOS &amp; Android</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Parallax speed={0.045}>
              <div className="intro-item" style={delay(220)}>
                <HeroConsole />
              </div>
            </Parallax>
            <p className="mt-4 text-center text-[0.5625rem] uppercase tracking-[0.16em] text-faint">
              Interactive preview · tap a series
            </p>
          </div>
        </div>

        <dl
          className="intro-item mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-4 lg:mt-24"
          style={delay(360)}
        >
          {[
            ["Series-level logging", "Every one of your 60 shots"],
            ["10m–50m + trap", "ISSF and NRAI formats"],
            ["Offline at the range", "Sync when you're back"],
            ["Clubs paperless", "Slots, members, payments"],
          ].map(([term, detail]) => (
            <div
              key={term}
              className="group bg-ink px-4 py-5 transition-colors duration-200 hover:bg-surface sm:px-6"
            >
              <dt className="flex items-center gap-2 text-[0.625rem] font-medium uppercase tracking-[0.14em] text-paper">
                <span
                  className="h-1 w-1 rounded-full bg-accent transition-transform duration-200 group-hover:scale-150"
                  aria-hidden="true"
                />
                {term}
              </dt>
              <dd className="mt-2 text-[0.6875rem] leading-relaxed text-faint">
                {detail}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
