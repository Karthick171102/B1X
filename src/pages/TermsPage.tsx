import { SiteLayout } from "../components/layout/SiteLayout";
import { LegalPage, LegalSection } from "../components/layout/LegalPage";

export function TermsPage() {
  return (
    <SiteLayout>
      <LegalPage
        eyebrow="Legal"
        title="Terms of Service"
        lead="The rules for using B1X Shooting."
        updated="20 July 2026"
      >
        <LegalSection title="1. Acceptance of Terms">
          <p>
            By downloading, installing, or using the B1X Shooting application or website (the “Service”), you agree to be bound by these Terms of Service (“Terms”). If you do not agree to these Terms, do not use the Service. These Terms constitute a legally binding agreement between you and B1X Shooting.
          </p>
        </LegalSection>

        <LegalSection title="2. Eligibility">
          <p>
            You must be at least 13 years of age to use the Service. By using the Service, you represent and warrant that you meet this age requirement. If you are under 18, you represent that you have your parent or guardian's permission to use the Service.
          </p>
        </LegalSection>

        <LegalSection title="3. Account Registration">
          <p>When you create an account, you agree to:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Provide accurate, current, and complete information.</li>
            <li>Maintain the security of your account credentials.</li>
            <li>Notify us immediately of any unauthorised access to your account.</li>
            <li>Be responsible for all activity that occurs under your account.</li>
          </ul>
          <p>We reserve the right to suspend or terminate accounts that violate these Terms.</p>
        </LegalSection>

        <LegalSection title="4. Use of the Service">
          <p>You agree not to:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Use the Service for any unlawful purpose or in violation of any regulations.</li>
            <li>Post content that is harmful, offensive, defamatory, or infringes on others' rights.</li>
            <li>Impersonate any person or entity or misrepresent your affiliation.</li>
            <li>Attempt to gain unauthorised access to any part of the Service.</li>
            <li>Use automated tools (bots, scrapers) to access or collect data from the Service.</li>
            <li>Interfere with or disrupt the integrity or performance of the Service.</li>
          </ul>
        </LegalSection>

        <LegalSection title="5. User-Generated Content">
          <p>
            You retain ownership of content you post on the Service (posts, comments, profile information). By posting content, you grant us a non-exclusive, worldwide, royalty-free licence to display, reproduce, and distribute that content within the Service.
          </p>
          <p>
            You are solely responsible for content you post. We reserve the right to remove any content that violates these Terms or our community guidelines without notice.
          </p>
        </LegalSection>

        <LegalSection title="6. Club Memberships">
          <p>
            Club membership features within the Service facilitate connections between athletes and shooting clubs. We are not a party to any agreement between athletes and clubs. Any membership fees, obligations, or disputes are solely between the athlete and the club. B1X Shooting bears no responsibility for club-athlete relationships or transactions.
          </p>
        </LegalSection>

        <LegalSection title="7. Intellectual Property">
          <p>
            The Service, including its design, logo, trademarks, and software, is owned by B1X Shooting and protected by intellectual property laws. You may not copy, modify, distribute, or create derivative works based on our intellectual property without our express written permission.
          </p>
        </LegalSection>

        <LegalSection title="8. Disclaimers">
          <p>
            The Service is provided “as is” and “as available” without warranties of any kind, either express or implied. We do not warrant that the Service will be uninterrupted, error-free, or free of viruses or other harmful components. Training data, scores, and performance statistics are provided for informational purposes only and should not be relied upon as professional coaching advice.
          </p>
        </LegalSection>

        <LegalSection title="9. Limitation of Liability">
          <p>
            To the maximum extent permitted by law, B1X Shooting shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the Service, even if we have been advised of the possibility of such damages. Our total liability shall not exceed the amount you paid us in the twelve months preceding the claim.
          </p>
        </LegalSection>

        <LegalSection title="10. Account Termination">
          <p>
            You may deactivate or delete your account at any time through the app's settings. We reserve the right to suspend or terminate your account if you violate these Terms, without notice or liability. Upon termination, your right to use the Service will immediately cease.
          </p>
        </LegalSection>

        <LegalSection title="11. Changes to Terms">
          <p>
            We reserve the right to modify these Terms at any time. We will notify you of material changes by updating the "Last updated" date. Continued use of the Service after changes constitutes acceptance of the updated Terms.
          </p>
        </LegalSection>

        <LegalSection title="12. Governing Law">
          <p>
            These Terms shall be governed by and construed in accordance with applicable laws. Any disputes arising from these Terms or the Service shall be resolved through good-faith negotiation, and if unresolved, through binding arbitration or the courts of the applicable jurisdiction.
          </p>
        </LegalSection>

        <LegalSection title="13. B1X Pro Subscription">
          <p>B1X Pro is an optional paid subscription available within the B1X Shooting app. By purchasing a subscription, you agree to the following terms.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-sm border border-line bg-surface p-4">
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-faint">Pricing</p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                <li>Monthly plan: ₹99 per month</li>
                <li>Annual plan: ₹699 per year (₹58/month)</li>
              </ul>
            </div>
            <div className="rounded-sm border border-line bg-surface p-4">
              <p className="text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-faint">Free trial</p>
              <p className="mt-3 text-sm text-muted">New subscribers may receive a free trial. If you do not cancel before the trial ends, you will be charged at the start of the next billing period.</p>
            </div>
          </div>
          <p><span className="font-medium text-paper">Auto-renewal.</span> Subscriptions automatically renew at the end of each billing period. Cancel at least 24 hours before your renewal date to avoid being charged.</p>
          <p><span className="font-medium text-paper">Payment.</span> Payment is charged to your Apple ID (iOS) or Google Play (Android) account upon confirmation of purchase or at the end of a free trial.</p>
          <p><span className="font-medium text-paper">Cancellation.</span> Cancel any time through your device account settings: iOS (Apple ID Settings → Subscriptions → B1X Shooting) or Android (Google Play → Subscriptions → B1X Shooting).</p>
          <p><span className="font-medium text-paper">Access after cancellation.</span> Pro features remain accessible until the end of the current paid billing period. Access reverts to the free tier at renewal.</p>
          <p><span className="font-medium text-paper">Restoring purchases.</span> If you reinstall the app or switch devices, tap “Restore purchases” on the subscription screen to recover your active subscription at no charge.</p>
          <p>
            <span className="font-medium text-paper">Refunds.</span> Refund requests are handled by Apple or Google per their policies. B1X Shooting does not process refunds directly. Contact Apple via{" "}
            <a href="https://reportaproblem.apple.com" className="accent-underline text-paper" target="_blank" rel="noreferrer noopener">reportaproblem.apple.com</a>{" "}
            or Google via Google Play support.
          </p>
        </LegalSection>

        <LegalSection title="14. Contact Us">
          <p>If you have any questions about these Terms, please contact us:</p>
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
