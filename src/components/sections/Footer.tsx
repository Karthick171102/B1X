import { Logo } from "../ui/Logo";
import { StoreBadges } from "../ui/StoreBadges";
import { Parallax } from "../ui/Parallax";
import { Reveal } from "../ui/Reveal";
import { ArrowRight, ArrowUp } from "../ui/Icons";

const FOOTER_LINKS = [
  {
    label: "Support",
    description: "FAQs, contact and account help.",
    href: "https://b1xshooting.com/support",
  },
  {
    label: "Privacy",
    description: "What we collect, and why.",
    href: "https://b1xshooting.com/privacy",
  },
  {
    label: "Terms",
    description: "The rules for using B1X.",
    href: "https://b1xshooting.com/terms",
  },
  {
    label: "Delete Account",
    description: "Remove your account and data.",
    href: "https://b1xshooting.com/delete-account",
  },
];

export function Footer() {
  return (
    <footer
      id="footer"
      aria-label="Site footer"
      className="theme-light relative overflow-hidden border-t border-line bg-ink-2"
    >
      <Parallax
        speed={0.04}
        className="pointer-events-none absolute -right-16 -top-16 hidden select-none font-display text-[18rem] font-semibold leading-none tracking-[0.04em] text-paper/[0.028] sm:block"
      >
        <span aria-hidden="true">B1X</span>
      </Parallax>

      <div className="shell relative">
        <div className="grid grid-cols-1 gap-10 py-14 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <Reveal className="lg:col-span-5">
            <a
              href="#top"
              className="inline-flex min-h-11 items-center"
            >
              <Logo className="h-12" />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              Sports-tech for India's shooting community. Built at the range,
              for the range — so every series counts.
            </p>

            <div className="mt-6">
              <StoreBadges size="sm" />
            </div>

            <p className="mt-6 flex items-center gap-2 text-[0.625rem] uppercase tracking-[0.12em] text-faint">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              All systems operational
            </p>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={60}>
            <nav aria-label="Support and legal">
              <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="group flex min-h-11 items-start justify-between gap-4 border-t border-line py-4 transition-colors duration-200 hover:border-line-strong"
                    >
                      <span>
                        <span className="block font-display text-lg font-medium uppercase tracking-wide text-paper transition-colors duration-200 group-hover:text-accent">
                          {link.label}
                        </span>
                        <span className="mt-1 block text-[0.6875rem] leading-relaxed text-faint">
                          {link.description}
                        </span>
                      </span>
                      <ArrowRight
                        size={15}
                        className="mt-1.5 shrink-0 text-faint transition-all duration-200 group-hover:translate-x-1 group-hover:text-accent"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>
        </div>

        <div className="flex flex-col gap-4 border-t border-line py-6 text-[0.625rem] leading-relaxed text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 Sathish Kumar P. All rights reserved.
            <span className="mx-2 hidden text-line-strong sm:inline">/</span>
            <span className="mt-1 block sm:mt-0 sm:inline">
              Made in India · Chennai
            </span>
          </p>

          <a
            href="#top"
            className="inline-flex min-h-11 items-center gap-1.5 text-[0.625rem] uppercase tracking-[0.1em] text-muted transition-colors hover:text-paper"
          >
            Back to top
            <ArrowUp size={13} />
          </a>
        </div>

        <p className="border-t border-line py-5 text-[0.5625rem] leading-relaxed text-faint">
          B1X is an independent sports-tech platform and is not affiliated with
          the National Rifle Association of India (NRAI) or the International
          Shooting Sport Federation (ISSF). Personal bests and match scores shown
          in product previews are illustrative.
        </p>
      </div>
    </footer>
  );
}
