import { Link } from "react-router-dom";
import { SiteLayout } from "../components/layout/SiteLayout";
import { LegalPage, LegalSection } from "../components/layout/LegalPage";
import { Mail, ArrowRight, Shield } from "../components/ui/Icons";

const FAQS = [
  {
    q: "How do I create an athlete profile?",
    a: "After signing in, you will be prompted to create your first athlete profile. Enter your name, select your sport discipline, and complete the setup steps. Your profile will be ready to use immediately.",
  },
  {
    q: "How do I join a club?",
    a: "Go to the Discover tab, search for your club by name, and tap 'Request to Join'. The club admin will review and approve your membership request.",
  },
  {
    q: "Can I log sessions without being part of a club?",
    a: "Yes. You can log personal training sessions independently at any time from the Sessions tab, regardless of club membership.",
  },
  {
    q: "How do I delete my account?",
    a: "You can delete your account from within the app: go to Settings → Account → Delete Account. Your account will be deactivated immediately with a 30-day window to reactivate before permanent deletion.",
  },
  {
    q: "I signed in with Apple and my name is missing. What should I do?",
    a: "Apple only shares your name on the very first sign-in. If your name did not appear, you can edit it manually on your profile page at any time after sign-in.",
  },
  {
    q: "I forgot my password. How do I reset it?",
    a: "On the sign-in screen, tap 'Forgot Password'. Enter your email address and we will send you a one-time code to verify your identity and set a new password.",
  },
];

export function SupportPage() {
  return (
    <SiteLayout>
      <LegalPage
        eyebrow="Support"
        title="How can we help?"
        lead="Get in touch with our support team or find answers below. We typically respond within 24 hours."
      >
        <LegalSection title="Contact us">
          <div className="grid gap-4 sm:grid-cols-2">
            <a
              href="mailto:support@b1xsport.com"
              className="group flex min-h-11 flex-col justify-between rounded-sm border border-line bg-surface p-5 transition-colors duration-200 hover:border-line-strong hover:bg-surface-2"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-line bg-ink-2 text-accent">
                  <Mail size={18} />
                </span>
                <div>
                  <p className="text-sm font-medium text-paper">Email support</p>
                  <p className="text-sm text-muted">support@b1xsport.com</p>
                </div>
              </div>
              <p className="mt-4 text-[0.6875rem] uppercase tracking-[0.1em] text-faint">
                Response within 24 hours
              </p>
            </a>

            <Link
              to="/delete-account"
              className="group flex min-h-11 flex-col justify-between rounded-sm border border-line bg-surface p-5 transition-colors duration-200 hover:border-line-strong hover:bg-surface-2"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-line bg-ink-2 text-accent">
                  <Shield size={18} />
                </span>
                <div>
                  <p className="text-sm font-medium text-paper">Delete account</p>
                  <p className="text-sm text-muted">Request account deletion</p>
                </div>
              </div>
              <p className="mt-4 flex items-center gap-2 text-[0.6875rem] uppercase tracking-[0.1em] text-faint">
                Permanent after 30 days
                <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-1" />
              </p>
            </Link>
          </div>
        </LegalSection>

        <LegalSection title="Frequently asked questions">
          <div className="divide-y divide-line border-y border-line">
            {FAQS.map((item) => (
              <details key={item.q} className="group py-4">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-paper">
                  <span>{item.q}</span>
                  <span className="shrink-0 text-faint transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="pr-8 pt-3 text-sm leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </LegalSection>

        <div className="rounded-sm border border-line bg-surface p-6">
          <p className="text-sm text-muted">Didn't find what you were looking for?</p>
          <a
            href="mailto:support@b1xsport.com"
            className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold uppercase tracking-[0.08em] text-paper transition-colors hover:text-accent"
          >
            Email us at support@b1xsport.com
            <ArrowRight size={15} />
          </a>
        </div>
      </LegalPage>
    </SiteLayout>
  );
}
