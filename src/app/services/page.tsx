import Link from "next/link";
import type { Metadata } from "next";
import { Button, Container, Section, StatusTag } from "@/components/ui";
import { industries } from "@/lib/services";
import { launch } from "@/lib/site";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Tech Vinya opens industry by industry, each with the expertise its businesses need. Travel opens first, then education, real estate, health and ecommerce.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="pt-14 pb-12 sm:pt-20" aria-labelledby="page-title">
        <Container>
          <h1
            id="page-title"
            className="display-xl max-w-4xl text-5xl sm:text-6xl"
          >
            Expertise in your industry, one industry at a time
          </h1>
          <p className="measure mt-6 text-lg leading-relaxed text-pretty text-fg-2">
            Each industry gets what its businesses need: the right website
            pages, the right records in the dashboard and the right ways of
            selling. We open an industry when it&apos;s ready. Travel opens on{" "}
            {launch.label}.
          </p>
        </Container>
      </section>

      <Section className="pt-0 sm:pt-0" labelledBy="list-title">
        <h2 id="list-title" className="sr-only">
          Industries
        </h2>
        <ul className="divide-y divide-rule border-y border-rule">
          {industries.map((industry) => (
            <li key={industry.slug}>
              <Link
                href={`/services/${industry.slug}`}
                className="grid gap-3 py-8 hover:text-link sm:grid-cols-[1fr_2fr_auto] sm:items-center sm:gap-8"
              >
                <span className="display text-2xl">{industry.name}</span>
                <span className="leading-relaxed text-fg-2">
                  {industry.short}
                </span>
                <StatusTag status={industry.status} />
              </Link>
            </li>
          ))}
          <li className="grid gap-3 py-8 sm:grid-cols-[1fr_2fr_auto] sm:items-center sm:gap-8">
            <span className="display text-2xl">Real estate</span>
            <span className="leading-relaxed text-fg-2">
              Listings, viewings and the enquiries that come from them.
            </span>
            <StatusTag status="later" />
          </li>
        </ul>
        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <Button href="/beta" look="apply">
            Apply for early access
          </Button>
          <Button href="/roadmap" look="secondary">
            See the roadmap
          </Button>
        </div>
      </Section>
    </>
  );
}
