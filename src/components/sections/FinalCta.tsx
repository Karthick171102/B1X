import { StoreBadges } from "../ui/StoreBadges";
import { Reveal } from "../ui/Reveal";
import { Globe } from "../ui/Globe";
import { Check } from "../ui/Icons";

export function FinalCta() {
  return (
    <section
      id="download"
      aria-labelledby="download-title"
      className="theme-light relative overflow-hidden border-t border-line bg-ink py-20 sm:py-24 lg:py-32"
    >
      <div className="shell relative">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
          <Reveal className="lg:col-span-7" variant="left">
            <p className="eyebrow">Ready when you are</p>
            <h2
              id="download-title"
              className="display-lg mt-5 max-w-[12ch] text-paper"
            >
              Ready to train smarter?
            </h2>
            <p className="lead mt-6 max-w-lg">
              Put a real system behind your next season. Log every series, see
              your progress and give your club a front desk that runs itself.
            </p>

            <p className="mt-6 flex items-center gap-2.5 text-[0.6875rem] uppercase tracking-[0.14em] text-muted">
              <span
                className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                aria-hidden="true"
              />
              Live across India · free to start
            </p>

            <div className="mt-8">
              <StoreBadges />
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.6875rem] text-faint">
              <span className="inline-flex items-center gap-2">
                <Check size={13} className="text-accent" />
                No credit card
              </span>
              <span className="inline-flex items-center gap-2">
                <Check size={13} className="text-accent" />
                iOS &amp; Android
              </span>
              <span className="inline-flex items-center gap-2">
                <Check size={13} className="text-accent" />
                Built for 10m–50m
              </span>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" variant="right" delay={90}>
            <div className="relative mx-auto flex aspect-square w-full max-w-[520px] items-center justify-center">
              <div
                className="pointer-events-none absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(28,140,231,0.16),rgba(28,140,231,0.02)_58%,transparent_72%)] blur-2xl"
                aria-hidden="true"
              />
              <Globe />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-ink to-transparent" />
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
                <p className="font-display text-[1.1rem] font-medium uppercase tracking-[0.18em] text-paper/80">
                  Made in India
                </p>
                <p className="mt-1 text-[0.5625rem] uppercase tracking-[0.2em] text-faint">
                  Chennai
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
