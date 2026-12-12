import { SiteLayout } from "../components/layout/SiteLayout";
import { LegalPage, LegalSection } from "../components/layout/LegalPage";

export function PrivacyPage() {
  return (
    <SiteLayout>
      <LegalPage
        eyebrow="Legal"
        title="Privacy Policy"
        lead="What we collect, why we collect it, and how you stay in control."
        updated="20 July 2026"
      >
        <LegalSection title="1. Introduction">
          <p>
            B1X Shooting ("we", "us", or "our") operates the B1X Shooting mobile application and website (collectively, the “Service”). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our Service. Please read this policy carefully. If you disagree with its terms, please discontinue use of the Service.
          </p>
        </LegalSection>

        <LegalSection title="2. Information We Collect">
          <p>We collect the following types of information:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li><span className="font-medium text-paper">Account information:</span> name, email address, phone number, date of birth, and profile photo when you register.</li>
            <li><span className="font-medium text-paper">Athlete profile data:</span> sport discipline, training sessions, scores, equipment details, and performance statistics.</li>
            <li><span className="font-medium text-paper">Club data:</span> club name, location, facilities, membership details, and associated documents.</li>
            <li><span className="font-medium text-paper">Community content:</span> posts, comments, likes, and mentions you create on the platform.</li>
            <li><span className="font-medium text-paper">Device information:</span> device type, operating system, and push notification tokens for delivering notifications.</li>
            <li><span className="font-medium text-paper">Usage data:</span> how you interact with the app, features used, and session duration (via PostHog analytics).</li>
            <li><span className="font-medium text-paper">Crash reports:</span> error logs and crash diagnostics to improve app stability (via Sentry).</li>
            <li><span className="font-medium text-paper">Subscription and purchase data:</span> subscription status, plan type, entitlement, and transaction identifiers when you purchase B1X Pro (processed via Apple App Store or Google Play, managed by RevenueCat).</li>
          </ul>
        </LegalSection>

        <LegalSection title="3. How We Use Your Information">
          <ul className="list-disc space-y-2 pl-5">
            <li>To provide, operate, and maintain the Service.</li>
            <li>To create and manage your athlete profile or club workspace.</li>
            <li>To facilitate club membership, coaching feedback, and session tracking.</li>
            <li>To send transactional notifications (membership updates, coach feedback, community activity).</li>
            <li>To improve the Service through analytics and crash reporting.</li>
            <li>To comply with legal obligations.</li>
          </ul>
        </LegalSection>

        <LegalSection title="4. Sharing of Information">
          <p>We do not sell your personal information. We may share your information with:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li><span className="font-medium text-paper">Backend infrastructure provider:</span> for secure data storage and authentication.</li>
            <li><span className="font-medium text-paper">Push notification service:</span> for delivering in-app and device notifications.</li>
            <li>
              <span className="font-medium text-paper">RevenueCat:</span> for subscription and in-app purchase processing. RevenueCat receives your app user ID and subscription transaction data to manage entitlements. See{" "}
              <a href="https://www.revenuecat.com/privacy" className="accent-underline text-paper" target="_blank" rel="noreferrer noopener">RevenueCat's Privacy Policy</a>.
            </li>
            <li><span className="font-medium text-paper">Error monitoring service:</span> for crash diagnostics and app stability improvements.</li>
            <li><span className="font-medium text-paper">Product analytics provider:</span> for anonymised usage data to improve the Service.</li>
            <li><span className="font-medium text-paper">Club administrators:</span> when you join a club, your profile information is visible to that club's owners and coaches.</li>
            <li><span className="font-medium text-paper">Other users:</span> public profile information (name, username, sport, public posts) is visible to other users of the platform.</li>
          </ul>
        </LegalSection>

        <LegalSection title="5. Data Retention">
          <p>
            We retain your personal data for as long as your account is active. If you request deletion of your account, we will anonymise your personal data within 30 days. Some data may be retained longer where required by law or for legitimate business purposes (e.g. transaction records).
          </p>
        </LegalSection>

        <LegalSection title="6. Your Rights">
          <p>Depending on your location, you may have the right to:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Access the personal data we hold about you.</li>
            <li>Request correction of inaccurate data.</li>
            <li>Request deletion of your account and associated data.</li>
            <li>Object to or restrict certain processing of your data.</li>
            <li>Data portability (where applicable under GDPR).</li>
          </ul>
          <p>
            To exercise these rights, contact us at{" "}
            <a href="mailto:support@b1xsport.com" className="accent-underline text-paper">support@b1xsport.com</a>.
          </p>
        </LegalSection>

        <LegalSection title="7. Children's Privacy">
          <p>
            Our Service is not directed to children under the age of 13. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us and we will delete such information.
          </p>
        </LegalSection>

        <LegalSection title="8. Security">
          <p>
            We implement industry-standard security measures including encrypted data transmission (TLS), row-level security on our database, and access controls. However, no method of transmission over the internet is 100% secure and we cannot guarantee absolute security.
          </p>
        </LegalSection>

        <LegalSection title="9. Third-Party Links">
          <p>
            The Service may contain links to third-party websites or services. We are not responsible for the privacy practices of those third parties and encourage you to review their privacy policies.
          </p>
        </LegalSection>

        <LegalSection title="10. Changes to This Policy">
          <p>
            We may update this Privacy Policy from time to time. We will notify you of material changes by updating the "Last updated" date at the top of this page. Continued use of the Service after changes constitutes acceptance of the updated policy.
          </p>
        </LegalSection>

        <LegalSection title="11. Contact Us">
          <p>If you have any questions about this Privacy Policy, please contact us:</p>
          <div className="rounded-sm border border-line bg-surface p-5 text-sm">
            <p className="font-medium text-paper">Sathish Kumar P</p>
            <p className="mt-1 text-muted">Trading as: B1X Shooting</p>
            <p className="mt-3 text-muted">
              Email: <a href="mailto:support@b1xsport.com" className="accent-underline text-paper">support@b1xsport.com</a>
            </p>
            <p className="mt-1 text-muted">
              Website: <a href="https://b1xshooting.com" className="accent-underline text-paper" target="_blank" rel="noreferrer noopener">b1xshooting.com</a>
            </p>
          </div>
        </LegalSection>
      </LegalPage>
    </SiteLayout>
  );
}
