import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms of Use | udoso Digital Marketing",
  description: "The terms for using the udoso Digital Marketing website, including the Christmas 20% offer terms.",
  path: "/terms/",
});

/**
 * TODO (legal review required before launch): add the registered business name and address,
 * the real Christmas offer end date, and your full client service agreement terms.
 */
export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" path="/terms/" updated="28 November 2026">
      <p>
        These terms apply to your use of the udoso Digital Marketing website. By using this website, you agree to these terms. Work for clients
        is covered by a separate written agreement that we confirm before any project starts.
      </p>

      <h2>Using this website</h2>
      <p>
        The content on this website is for general information about our services. We try to keep it accurate and up to date,
        but it does not form an offer or a contract.
      </p>

      <h2>Quotes and prices</h2>
      <p>
        Every project is priced after a short check of your needs. The final price, scope and timeline are confirmed in writing
        before work starts.
      </p>

      <h2>Christmas 20% offer</h2>
      <ul>
        <li>20% off applies to udoso Digital Marketing service fees only.</li>
        <li>Google and Meta ad spend is paid to the ad platforms and is not discounted.</li>
        <li>Final price depends on project scope and is confirmed in writing before work starts.</li>
        <li>The offer applies to new projects booked while the offer is running.</li>
      </ul>

      <h2>Ownership</h2>
      <p>
        The udoso Digital Marketing name, logo and website content belong to udoso. Please do not copy them without permission.
      </p>

      <h2>Links to other websites</h2>
      <p>This website may link to other websites. We are not responsible for their content.</p>

      <h2>Law</h2>
      <p>These terms are governed by the laws of the United Kingdom.</p>

      <h2>Questions</h2>
      <p>
        If you have a question about these terms, please <Link href="/contact/" className="link">contact us</Link>.
      </p>
    </LegalPage>
  );
}
