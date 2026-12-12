import { Reveal } from "../ui/Reveal";
import { Parallax } from "../ui/Parallax";
import { TargetIcon, Chart, Users, Shield } from "../ui/Icons";

const PILLARS = [
  {
    icon: TargetIcon,
    title: "Session Tracking",
    body: "Log scores series-by-series with equipment details and conditions. Every session is stored, searchable, and comparable.",
  },
  {
    icon: Chart,
    title: "Performance Analytics",
    body: "Trend charts, personal bests, and discipline breakdowns. B1X Pro unlocks a full analytics dashboard.",
  },
  {
    icon: Users,
    title: "Club Management",
    body: "Join your club, track your membership, check in via QR code, and stay updated on club activities.",
  },
  {
    icon: Shield,
    title: "Community",
    body: "Follow athletes and clubs, share training highlights, and stay connected with your shooting community.",
  },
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
              Built for the sport
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <Reveal className="lg:col-span-7">
            <p className="display-md max-w-[14ch] text-paper">
              Built for competitive shooters.
            </p>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={70} variant="right">
            <p className="lead max-w-md">
              Not adapted from a generic sports app — designed from the ground up
              for shooting sports.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
          {PILLARS.map(({ icon: Icon, title, body }, index) => (
            <Reveal key={title} delay={index * 45} className="h-full">
              <article className="group flex h-full flex-col bg-surface p-6 transition-colors duration-200 hover:bg-surface-2 sm:p-7">
                <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-line bg-ink-2 text-accent transition-colors duration-200 group-hover:border-accent/30 group-hover:bg-accent/8">
                  <Icon size={18} />
                </div>
                <h3 className="mt-6 font-display text-[1.45rem] font-medium uppercase leading-none tracking-wide text-paper">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5 text-[0.6875rem] uppercase tracking-[0.12em] text-faint">
            <span className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
              Free to download
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
              No credit card needed
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
              iOS &amp; Android
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
              Built for the sport
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
