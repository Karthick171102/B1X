import { SiteLayout } from "../components/layout/SiteLayout";
import { LegalPage, LegalSection } from "../components/layout/LegalPage";
import { Mail } from "../components/ui/Icons";

export function DeleteAccountPage() {
  return (
    <SiteLayout>
      <LegalPage
        eyebrow="Account"
        title="Delete your account"
        lead="You can delete your B1X Shooting account from inside the app, or request deletion by email if you can't access the app."
      >
        <LegalSection title="How to delete your account">
          <p>You can delete your account directly from within the B1X Shooting app at any time.</p>
          <ol className="space-y-3">
            {[
              <>Open the <span className="font-medium text-paper">B1X Shooting</span> app.</>,
              <>Go to <span className="font-medium text-paper">Settings</span> (tap your profile icon).</>,
              <>Scroll down and tap <span className="font-medium text-paper">"Delete Account"</span>.</>,
              <>Read the confirmation and tap <span className="font-medium text-paper">"Confirm Delete"</span>.</>,
            ].map((step, index) => (
              <li key={index} className="flex gap-4 rounded-sm border border-line bg-surface p-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-ink-2 font-display text-sm font-semibold text-accent">
                  {index + 1}
                </span>
                <span className="pt-0.5 text-sm leading-relaxed text-muted">{step}</span>
              </li>
            ))}
          </ol>
          <div className="rounded-sm border border-accent/25 bg-accent/6 p-4 text-sm leading-relaxed text-muted">
            <span className="font-medium text-paper">What happens next.</span> Your account will be deactivated immediately. You have a <span className="font-medium text-paper">30-day window</span> to reactivate your account by signing back in. After 30 days, your account and all associated data will be permanently deleted and cannot be recovered.
          </div>
        </LegalSection>

        <LegalSection title="Can't access the app?">
          <p>
            If you are unable to access the app, you can request account deletion by emailing us with the subject line <span className="font-medium text-paper">"Account Deletion Request"</span> and the email address associated with your account. We will process your request within 7 business days.
          </p>
          <a
            href="mailto:support@b1xsport.com?subject=Account%20Deletion%20Request"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-line bg-surface px-4 py-2 text-sm font-semibold uppercase tracking-[0.08em] text-paper transition-colors hover:border-line-strong hover:bg-surface-2"
          >
            <Mail size={16} className="text-accent" />
            Email deletion request
          </a>
        </LegalSection>

        <LegalSection title="What data is deleted">
          <p>After the 30-day reactivation window expires, the following data is permanently and irreversibly deleted:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Your account credentials and profile information</li>
            <li>Athlete profile (name, bio, sport, discipline details)</li>
            <li>Training sessions and performance data</li>
            <li>Community posts and comments you have made</li>
            <li>Profile photos and uploaded images</li>
            <li>Club memberships and associated records</li>
            <li>Notification preferences and app settings</li>
          </ul>
        </LegalSection>

        <LegalSection title="What data is retained">
          <p>
            Anonymised or aggregated data that cannot be used to identify you may be retained for platform analytics and improvement purposes. Any data we are legally required to retain (e.g. for tax or compliance purposes) will be held for the legally required period and then deleted.
          </p>
        </LegalSection>

        <LegalSection title="Contact us">
          <p>
            For any questions about account deletion or your data, contact us at{" "}
            <a href="mailto:support@b1xsport.com" className="accent-underline text-paper">support@b1xsport.com</a>.
          </p>
        </LegalSection>
      </LegalPage>
    </SiteLayout>
  );
}
