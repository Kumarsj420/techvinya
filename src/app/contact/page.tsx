import type { Metadata } from "next";
import { Container, Section } from "@/components/ui";
import { AuroraBackdrop } from "@/components/fx/Backdrop";
import Link from "next/link";
import { ContactForm, topics } from "@/components/ContactForm";
import { Check } from "@/components/Icons";
import { launch, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Questions about TechVinya, the beta or partnering with us. We reply within one business day.",
  alternates: { canonical: "/contact" },
};

const expectations = [
  "A reply from a person, within one business day",
  "Straight answers about the beta and what's ready",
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
      <section className="relative overflow-hidden border-b border-line pt-16 pb-16 sm:pt-24 sm:pb-20">
        <div className="grid-bg absolute inset-0" aria-hidden="true" />
        <AuroraBackdrop variant="emerald" />
        <Container className="relative">
          <p className="mb-4 font-mono text-[11px] font-medium tracking-[0.22em] text-brand uppercase">
            Contact
          </p>
          <h1 className="display max-w-3xl text-5xl text-balance text-white sm:text-6xl lg:text-7xl">
            Questions? <span className="accent-word">Ask</span> us.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted text-pretty">
            Ask about TechVinya, the beta or working with us. To join the beta,{" "}
            <Link href="/beta" className="text-brand hover:text-brand-soft">
              register here
            </Link>
            : it&apos;s quicker, and early registrants get a big discount at launch on{" "}
            {launch.label}.
          </p>
        </Container>
      </section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="order-2 lg:order-1">
            <ContactForm defaultTopic={preselected} />
          </div>

          <aside className="order-1 space-y-6 lg:order-2">
            <div className="card p-8">
              <h2 className="display text-lg text-white">What happens next</h2>
              <ul className="mt-5 space-y-3.5">
                {expectations.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-muted">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-8">
              <h2 className="display text-lg text-white">Reach us directly</h2>
              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="text-faint">Email</dt>
                  <dd>
                    <a href={`mailto:${site.email}`} className="text-brand hover:text-brand-soft">
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-faint">Phone</dt>
                  <dd>
                    <a href={site.phoneHref} className="text-body hover:text-brand">
                      {site.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-faint">Based</dt>
                  <dd className="text-body">{site.address}</dd>
                </div>
              </dl>
            </div>

          </aside>
        </div>
      </Section>
    </>
  );
}
