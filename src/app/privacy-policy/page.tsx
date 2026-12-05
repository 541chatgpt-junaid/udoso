import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy | udoso Digital Marketing",
  description: "How udoso Digital Marketing collects, uses and protects personal information when you use our website or contact us.",
  path: "/privacy-policy/",
});

/**
 * TODO (legal review required before launch): add the registered business name,
 * company number (if any), registered address, ICO registration number (if any),
 * a real contact email, and the form provider / hosting / analytics tools you actually use.
 */
export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy-policy/" updated="28 November 2026">
      <p>
        This policy explains how udoso Digital Marketing collects and uses personal information when you visit our website or contact us. We
        follow UK data protection law, including the UK GDPR and the Data Protection Act 2018.
      </p>

      <h2>Information we collect</h2>
      <p>When you send us a message through our contact form, we collect:</p>
      <ul>
        <li>your name and email address</li>
        <li>your phone number, if you choose to give it</li>
        <li>the service you are interested in</li>
        <li>the message you send us</li>
      </ul>

      <h2>How we use your information</h2>
      <p>We use this information to reply to your enquiry, prepare a quote and provide the services you ask for.</p>
      <p>
        Our lawful basis is our legitimate interest in responding to enquiries, or steps taken at your request before entering
        into a contract.
      </p>

      <h2>Sharing your information</h2>
      <p>
        We do not sell your personal information. We only share it with service providers that help us run our website and
        handle enquiries, and only when needed for that purpose.
      </p>

      <h2>How long we keep it</h2>
      <p>We keep enquiry details only for as long as needed to respond and manage our relationship with you.</p>

      <h2>Cookies</h2>
      <p>
        We use necessary storage to run this website and to remember your cookie choice. With your consent, we use Google Tag
        Manager to load analytics and marketing tools (such as Google Analytics, Google Ads or Meta), which may set cookies.
        These stay off until you choose &ldquo;Accept All&rdquo; or turn them on in Cookie Settings. You can change your choice
        at any time using the Cookie Settings link in the footer.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask to see, correct or delete the personal information we hold about you, or object to how we use it. To make a
        request, please <Link href="/contact/" className="link">contact us</Link> or email{" "}
        <a href="mailto:info@udoso.co.uk" className="link">info@udoso.co.uk</a>.
      </p>
      <p>
        If you are unhappy with how we handle your information, you can complain to the Information Commissioner’s Office (ICO)
        at{" "}
        <a href="https://ico.org.uk" className="link" rel="noopener">
          ico.org.uk
        </a>
        .
      </p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy from time to time. The date at the top of this page shows when it was last changed.</p>
    </LegalPage>
  );
}
