import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `The terms governing use of the ${site.name} website.`,
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="17 November 2026">
      <p>
        These terms govern your use of this website. They do not govern your use of the{" "}
        {site.name} platform, which has its own terms when you sign up.
      </p>

      <h2>Use of the site</h2>
      <p>
        You may browse and reference this site for lawful purposes. You may not attempt to gain
        unauthorised access to it, interfere with its operation, or use automated systems to submit
        its forms.
      </p>

      <h2>Content and intellectual property</h2>
      <p>
        The text, design, code and marks on this site are owned by {site.legalName} unless stated
        otherwise. You may quote short excerpts with attribution; wholesale reproduction requires
        our written permission.
      </p>

      <h2>The beta and the launch</h2>
      <p>
        Registering for the beta reserves your interest; it isn&apos;t a contract or an order, and
        it doesn&apos;t commit you to anything. We plan to launch on 1 January 2027 and to open beta
        places before then, in the order businesses register. Dates and features may change as we
        build. The early-registration discount and its conditions will be set out to registered
        businesses before launch.
      </p>

      <h2>No warranty</h2>
      <p>
        The content here is provided for general information. Descriptions of the platform and its
        features are of what we are building and may change before launch.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the extent permitted by law, {site.legalName} is not liable for indirect or consequential
        loss arising from your use of this website. Nothing in these terms limits liability that
        cannot lawfully be limited.
      </p>

      <h2>Third-party links</h2>
      <p>
        We are not responsible for the content or practices of external sites we link to.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms from time to time. The date at the top of this page reflects the
        most recent revision.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
