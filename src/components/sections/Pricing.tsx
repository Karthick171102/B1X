import { useId, useState, type ReactNode } from "react";
import { Reveal } from "../ui/Reveal";
import { Parallax } from "../ui/Parallax";
import { BorderBeam } from "../ui/BorderBeam";
import { ArrowRight, Check, Shield, Spark, Users } from "../ui/Icons";

type Billing = "monthly" | "yearly";

type Plan = {
  id: string;
  name: string;
  tagline: string;
  price?: string;
  priceMonthly?: string;
  priceYearly?: string;
  cadence?: string;
  detail?: string;
  detailMonthly?: string;
  detailYearly?: string;
  cta: string;
  href: string;
  featured: boolean;
  badge: string | null;
  features: string[];
};

const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    tagline: "For shooters building the habit.",
    price: "₹0",
    cadence: "forever",
    detail: "No card. No trial clock.",
    cta: "Start free",
    href: "#download",
    featured: false,
    badge: null,
    features: [
      "Unlimited series logging",
      "3 active disciplines",
      "Personal best tracking",
      "PDF scorecards",
      "Community support",
    ],
  },
  {
    id: "pro",
    name: "B1X Pro",
    tagline: "For competitors chasing the next cut-off.",
    priceMonthly: "₹58",
    priceYearly: "₹699",
    detailMonthly: "Billed monthly. Cancel any time.",
    detailYearly: "₹58/mo effective. Save ₹489.",
    cta: "Get B1X Pro",
    href: "#download",
    featured: true,
    badge: "Most popular",
    features: [
      "Everything in Free",
      "Full progress analytics",
      "Shot-group insights",
      "Coach sharing & verified cards",
      "Offline range mode",
      "Priority support",
    ],
  },
  {
    id: "clubs",
    name: "Clubs",
    tagline: "For clubs ready to go paperless.",
    price: "Free",
    cadence: "founding",
    detail: "Through the 2027 season. 25 spots.",
    cta: "Apply for founding",
    href: "mailto:clubs@b1xshooting.com?subject=B1X%20founding%20club%20application",
    featured: false,
    badge: "Founding",
    features: [
      "Up to 250 members",
      "Range slots & bay booking",
      "Payments, receipts & GST reports",
      "Staff roles & permissions",
      "Match-day check-in",
      "Onboarding & data migration",
    ],
  },
];

function PlanCta({
  href,
  children,
  featured,
}: {
  href: string;
  children: ReactNode;
  featured: boolean;
}) {
  const external = href.startsWith("mailto:");
  return (
    <a
      href={href}
      className={`btn btn-sheen mt-8 w-full ${
        featured ? "btn-primary" : "btn-secondary"
      } group`}
    >
      {children}
      <ArrowRight
        size={15}
        className="transition-transform duration-200 group-hover:translate-x-0.5"
      />
      {external && <span className="sr-only"> (opens email)</span>}
    </a>
  );
}

export function Pricing() {
  const [billing, setBilling] = useState<Billing>("monthly");
  const billingLabelId = useId();

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="theme-light relative overflow-hidden border-t border-line bg-ink py-20 sm:py-24 lg:py-32"
    >
      <Parallax
        speed={0.06}
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[30rem]"
      >
        <div
          className="h-full w-full bg-[radial-gradient(ellipse_60%_70%_at_50%_0%,rgba(11,107,191,0.10),transparent_70%)]"
          aria-hidden="true"
        />
      </Parallax>
      <Parallax
        speed={0.04}
        className="pointer-events-none absolute -left-8 top-16 hidden select-none font-display text-[14rem] font-semibold leading-none tracking-[-0.02em] text-paper/[0.03] sm:block sm:text-[19rem]"
      >
        <span aria-hidden="true">03</span>
      </Parallax>

      <div className="shell relative">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-6 flex items-center justify-center gap-3 sm:gap-4">
            <span className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-accent">
              03
            </span>
            <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
            <span className="eyebrow">Pricing</span>
          </div>
          <h2 id="pricing-title" className="display-lg text-paper">
            Simple plans.
            <br />
            Serious intent.
          </h2>
          <p className="lead mx-auto mt-6 max-w-md">
            Start free and stay free. Upgrade when the data starts paying for
            itself.
          </p>

          <div className="mt-9 flex flex-col items-center gap-3">
            <div
              className="seg"
              role="group"
              aria-labelledby={billingLabelId}
            >
              <span id={billingLabelId} className="sr-only">
                Billing period
              </span>
              <button
                type="button"
                onClick={() => setBilling("monthly")}
                aria-pressed={billing === "monthly"}
                className="seg-btn"
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBilling("yearly")}
                aria-pressed={billing === "yearly"}
                className="seg-btn"
              >
                Yearly
                <span className="rounded-full bg-accent/15 px-1.5 py-0.5 text-[0.5rem] font-semibold tracking-[0.06em] text-accent-soft">
                  Save ₹489
                </span>
              </button>
            </div>
            <p className="sr-only" role="status" aria-live="polite">
              Showing {billing} pricing.
            </p>
            <p className="text-[0.625rem] uppercase tracking-[0.12em] text-faint">
              {billing === "monthly"
                ? "Monthly billing · switch or cancel any time"
                : "Annual billing · one payment, 12 months of Pro"}
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 md:grid-cols-3 lg:gap-5">
          {PLANS.map((plan, index) => {
            const isPro = plan.id === "pro";
            const price = isPro
              ? billing === "monthly"
                ? plan.priceMonthly
                : plan.priceYearly
              : plan.price;
            const cadence = isPro
              ? billing === "monthly"
                ? "per month"
                : "per year"
              : plan.cadence;
            const detail = isPro
              ? billing === "monthly"
                ? plan.detailMonthly
                : plan.detailYearly
              : plan.detail;

            return (
              <Reveal key={plan.id} delay={index * 60} className="h-full">
                <article
                  className={`lift relative flex h-full flex-col overflow-hidden rounded-sm border p-6 sm:p-7 lg:p-8 ${
                    plan.featured
                      ? "border-accent/45 bg-[linear-gradient(180deg,rgba(11,107,191,0.10),var(--color-surface)_32%)] shadow-[0_30px_80px_-50px_rgba(11,107,191,0.55)] hover:border-accent/70 hover:shadow-[0_36px_90px_-50px_rgba(11,107,191,0.6)]"
                      : "border-line bg-surface/55 hover:border-line-strong hover:shadow-[0_24px_60px_-50px_rgba(10,14,19,0.35)]"
                  }`}
                >
                  {plan.featured && (
                    <BorderBeam
                      duration={8}
                      size={140}
                      colorFrom="#6cb9f6"
                      colorTo="#1c8ce7"
                      borderWidth={1.5}
                    />
                  )}
                  {plan.featured && (
                    <span
                      className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent"
                      aria-hidden="true"
                    />
                  )}

                  <div className="flex min-h-7 items-center justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold uppercase tracking-[0.08em] text-paper">
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <span
                        className={`rounded-full border px-2.5 py-1 text-[0.5rem] font-semibold uppercase tracking-[0.12em] ${
                          plan.featured
                            ? "border-accent/40 bg-accent/10 text-accent-soft"
                            : "border-line text-faint"
                        }`}
                      >
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 min-h-10 text-xs leading-relaxed text-muted">
                    {plan.tagline}
                  </p>

                  <div className="mt-6 border-t border-line pt-6">
                    <div className="flex items-end gap-2">
                      <span
                        key={`${plan.id}-${billing}`}
                        className="price-swap font-display text-[3.4rem] font-semibold leading-[0.8] tracking-tight text-paper tnum"
                      >
                        {price}
                      </span>
                      <span className="pb-1.5 text-[0.625rem] uppercase tracking-[0.12em] text-faint">
                        {cadence}
                      </span>
                    </div>
                    <p className="mt-3 min-h-8 text-[0.6875rem] leading-relaxed text-faint">
                      {detail}
                    </p>
                  </div>

                  <ul className="mt-6 flex-1 space-y-2.5 border-t border-line pt-6">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-[0.8125rem] leading-snug"
                      >
                        <Check
                          size={13}
                          className={`mt-0.5 shrink-0 ${
                            plan.featured ? "text-accent" : "text-muted"
                          }`}
                        />
                        <span className="text-paper-dim">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <PlanCta href={plan.href} featured={plan.featured}>
                    {plan.cta}
                  </PlanCta>

                  {isPro && (
                    <p className="mt-3 text-center text-[0.625rem] text-faint">
                      7-day free trial. No card needed.
                    </p>
                  )}
                  {plan.id === "clubs" && (
                    <p className="mt-3 text-center text-[0.625rem] text-faint">
                      No card. No lock-in. Onboarding included.
                    </p>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-line pt-6 text-[0.6875rem] text-faint">
          <span className="inline-flex items-center gap-2">
            <Shield size={14} className="text-muted" />
            Prices in INR, inclusive of GST
          </span>
          <span className="inline-flex items-center gap-2">
            <Users size={14} className="text-muted" />
            Under 21? 40% off Pro with a verified NRAI ID
          </span>
          <span className="inline-flex items-center gap-2">
            <Spark size={14} className="text-muted" />
            Questions?{" "}
            <a
              href="mailto:support@b1xshooting.com"
              className="accent-underline inline-flex min-h-11 items-center text-paper-dim"
            >
              Talk to support
            </a>
          </span>
        </Reveal>
      </div>
    </section>
  );
}
