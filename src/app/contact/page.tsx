import type { Metadata } from "next";
import { Container, Section } from "@/components/ui";
import Link from "next/link";
import { ContactForm, topics } from "@/components/ContactForm";
import { launch, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Questions about Tech Vinya, early access or working with us. A person replies within one working day.",
  alternates: { canonical: "/contact" },
};

const expectations = [
  "A reply from a person, within one working day",
  "Straight answers about what's ready and what isn't yet",
  "No pressure, no drip campaign, no reselling your details",
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  // Older links carried ?service=<industry>; those visitors were asking about joining.
  const { service } = await searchParams;
  const preselected = service ? topics[0] : "";

  return (
    <>
      <section className="pt-14 pb-12 sm:pt-20" aria-labelledby="page-title">
        <Container>
          <h1 id="page-title" className="display-xl text-5xl sm:text-6xl">
            Questions? Ask us.
          </h1>
          <p className="measure mt-6 text-lg leading-relaxed text-pretty text-fg-2">
            Ask about Tech Vinya, early access or working with us. To join,{" "}
            <Link
              href="/beta"
              className="text-link underline underline-offset-2"
            >
              apply for early access
            </Link>
            : it&apos;s quicker. Early access opens on {launch.label}.
          </p>
        </Container>
      </section>

      <Section className="pt-0 sm:pt-0" labelledBy="form-title">
        <h2 id="form-title" className="sr-only">
          Send us a message
        </h2>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <ContactForm defaultTopic={preselected} />

          <aside className="space-y-10">
            <div className="border-t border-fg pt-4">
              <h2 className="font-semibold">What happens next</h2>
              <ul className="mt-4 space-y-2.5">
                {expectations.map((item) => (
                  <li key={item} className="leading-relaxed text-fg-2">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-fg pt-4">
              <h2 className="font-semibold">Reach us directly</h2>
              <p className="mt-4">
                <a
                  href={`mailto:${site.email}`}
                  className="text-link underline underline-offset-2"
                >
                  {site.email}
                </a>
              </p>
              <address className="mt-3 leading-relaxed text-fg-2 not-italic">
                {site.address}
              </address>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
