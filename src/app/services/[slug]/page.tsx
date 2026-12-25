import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BetaForm } from "@/components/BetaForm";
import {
  Button,
  Container,
  Section,
  SectionHeading,
  StatusTag,
} from "@/components/ui";
import { industries as formIndustries } from "@/lib/beta";
import { getService, industries, services, type Service } from "@/lib/services";
import { launch, site } from "@/lib/site";
import tripFull from "../../../../public/screens/trip-phone.png";
import leads from "../../../../public/screens/leads.png";
import studio from "../../../../public/screens/studio.png";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

/** What a page's search title calls it: the industry's AI business operating system, or Vinya AI. */
const seoTitle = (slug: string, name: string) =>
  slug === "ai-chatbots"
    ? "Vinya AI: your AI partner to build, run and grow"
    : `AI business operating system for ${name.toLowerCase()}`;

/** The application form's industry for each page, so the form starts on it. */
const formIndustry: Record<string, (typeof formIndustries)[number]> = {
  travel: "Travel agency or tour operator",
  medical: "Health or wellness",
  education: "School, coaching or training",
  ecommerce: "Online store or brand",
};

/** What the page says about when this industry can start. */
function whenWords(service: Service) {
  switch (service.status) {
    case "open":
      return `Open in the beta from ${launch.label}.`;
    case "next":
      return "The next industry to open, after travel. Apply now and we'll tell you when.";
    case "later":
      return "Opens later in 2027. Apply now and we'll tell you when; the roadmap shows the order.";
    case "hidden":
      return "Not on the roadmap for now. Tell us about your business: requests shape what comes next.";
    default:
      return `The AI in every industry, from ${launch.label}.`;
  }
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Not found" };
  const title = seoTitle(service.slug, service.name);
  return {
    title,
    description: service.short,
    alternates: { canonical: `/services/${service.slug}` },
    // Hidden industries stay reachable for old links but aren't offered to search engines.
    ...(service.status === "hidden"
      ? { robots: { index: false, follow: true } }
      : {}),
    openGraph: {
      title: `${title} | ${site.name}`,
      description: service.short,
      url: `${site.url}/services/${service.slug}`,
    },
  };
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const isOpen = service.status === "open" || service.status === undefined;
  const others = industries.filter((s) => s.slug !== service.slug);

  return (
    <>
      <section
        className="pt-10 pb-16 sm:pt-14 sm:pb-20"
        aria-labelledby="page-title"
      >
        <Container>
          <nav aria-label="Breadcrumb" className="text-sm text-fg-2">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-fg">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/services" className="hover:text-fg">
                  Industries
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-fg">
                {service.name}
              </li>
            </ol>
          </nav>

          {service.status && service.status !== "hidden" ? (
            <div className="mt-8">
              <StatusTag status={service.status} />
            </div>
          ) : null}
          <h1
            id="page-title"
            className="display-xl mt-4 max-w-4xl text-4xl sm:text-6xl"
          >
            {service.tagline}
          </h1>
          <p className="measure mt-6 text-lg leading-relaxed text-pretty text-fg-2">
            {service.intro}
          </p>
          <p className="mt-5 font-medium">{whenWords(service)}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#apply" look="apply">
              Apply for early access
            </Button>
            <Button href={isOpen ? "/work" : "/roadmap"} look="secondary">
              {isOpen ? "See how it works" : "See the roadmap"}
            </Button>
          </div>
        </Container>
      </section>

      {service.slug === "travel" ? <TravelScreens /> : null}

      <Section className="border-t border-rule" labelledBy="problems-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeading
            id="problems-title"
            title="What gets in the way today"
          />
          <ul className="divide-y divide-rule border-y border-rule">
            {service.problems.map((problem) => (
              <li key={problem} className="py-4 text-lg leading-relaxed">
                {problem}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section
        className="border-t border-rule bg-panel"
        labelledBy="features-title"
      >
        <SectionHeading
          id="features-title"
          title={
            isOpen
              ? "What Tech Vinya does for you"
              : `What we're planning for ${service.name.toLowerCase()}`
          }
          body={
            isOpen
              ? undefined
              : "Planned, not built yet. What businesses tell us when they apply changes this list."
          }
        />
        <dl className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {service.features.map((feature) => (
            <div key={feature.title} className="border-t border-fg pt-4">
              <dt className="display text-lg">{feature.title}</dt>
              <dd className="mt-2 leading-relaxed text-fg-2">{feature.body}</dd>
            </div>
          ))}
        </dl>
        {isOpen ? (
          <div className="mt-14">
            <h3 className="font-semibold">Included</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {service.included.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-rule px-3 py-1 text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </Section>

      <Section className="border-t border-rule" labelledBy="questions-title">
        <h2 id="questions-title" className="display text-3xl sm:text-4xl">
          Questions
        </h2>
        <div className="mt-8 max-w-3xl divide-y divide-rule border-y border-rule">
          {service.faqs.map((faq) => (
            <details key={faq.q} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {faq.q}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="size-4 shrink-0 text-fg-2 transition-transform group-open:rotate-45"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p className="measure pb-6 leading-relaxed text-fg-2">{faq.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section
        id="apply"
        className="border-t border-rule bg-panel"
        labelledBy="apply-title"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading
            id="apply-title"
            title="Apply for early access"
            body="A person reads every application and replies within two working days."
          />
          <BetaForm
            {...(formIndustry[service.slug]
              ? { defaultIndustry: formIndustry[service.slug] }
              : {})}
          />
        </div>
      </Section>

      <Section className="border-t border-rule" labelledBy="others-title">
        <h2 id="others-title" className="display text-2xl">
          Other industries
        </h2>
        <ul className="mt-6 divide-y divide-rule border-y border-rule">
          {others.map((other) => (
            <li key={other.slug}>
              <Link
                href={`/services/${other.slug}`}
                className="flex min-h-14 items-center justify-between gap-4 py-3 hover:text-link"
              >
                <span className="text-lg font-medium">{other.name}</span>
                <StatusTag status={other.status} />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name:
              service.slug === "ai-chatbots"
                ? "Vinya AI"
                : `${site.name} for ${service.name.toLowerCase()}`,
            applicationSubCategory: "AI business operating system",
            description: service.short,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            publisher: {
              "@type": "Organization",
              name: site.name,
              url: site.url,
            },
            releaseDate: launch.iso,
          }),
        }}
      />
    </>
  );
}

/** Travel is open, so its page shows the real thing: the Studio, a trip page and the leads it brings. */
function TravelScreens() {
  return (
    <Section ink labelledBy="screens-title">
      <SectionHeading
        id="screens-title"
        title="From a description to bookings"
        body="A real travel website built in Vinya AI Studio, one of its trip pages on a phone, and the enquiries it brought into Vinya Dashboard."
      />
      <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.6fr_1fr]">
        <figure>
          <div className="screen-frame">
            <Image
              src={studio}
              alt="Vinya AI Studio with the travel website it wrote from a short description"
              sizes="(min-width: 1024px) 44rem, 100vw"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-3 text-sm text-fg-2">
            The website, written from a description.
          </figcaption>
        </figure>
        <figure className="row-span-2 mx-auto w-full max-w-xs">
          <div className="screen-frame aspect-[9/16]">
            <Image
              src={tripFull}
              alt="A trip page on a phone: Kashmir houseboats, its price, dates and seats left"
              sizes="20rem"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-3 text-sm text-fg-2">
            A trip with its dates, prices and seats left.
          </figcaption>
        </figure>
        <figure>
          <div className="screen-frame">
            <Image
              src={leads}
              alt="Leads in Vinya Dashboard: three new enquiries about the Kashmir trip"
              sizes="(min-width: 1024px) 44rem, 100vw"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-3 text-sm text-fg-2">
            Every enquiry in one list, with the trip it was about.
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}
