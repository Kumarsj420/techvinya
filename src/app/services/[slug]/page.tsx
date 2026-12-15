import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container, Section, SectionHeading, Button, Badge } from "@/components/ui";
import { AuroraBackdrop } from "@/components/fx/Backdrop";
import { Icon, ArrowRight, Check } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { CtaBanner } from "@/components/CtaBanner";
import { VinyaMark } from "@/components/VinyaMark";
import { BetaSignup } from "@/components/sections/BetaSignup";
import { businessTypes } from "@/lib/beta";
import { industryLabel, services, getService } from "@/lib/services";
import { launch, site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

/** What a page's search title calls it: the industry's AI business operating system, or Vinya AI. */
const seoTitle = (slug: string, name: string) =>
  slug === "ai-chatbots"
    ? "Vinya AI: your AI partner to build, run and grow"
    : `AI business operating system for ${name.toLowerCase()}`;

/** The beta form's kind of business for each industry, so the page starts the form on it. */
const formType: Record<string, (typeof businessTypes)[number]> = {
  travel: "Travel agency or tour operator",
  medical: "Health practice or wellness studio",
  education: "School, coaching or training institute",
  ecommerce: "Online store or brand (e-commerce)",
  cybersecurity: "Cybersecurity firm",
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) return { title: "Not found" };

  const title = seoTitle(service.slug, service.name);
  return {
    title,
    description: service.short,
    alternates: { canonical: `/services/${service.slug}` },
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

  const others = services.filter((s) => s.slug !== service.slug);
  const isVinya = service.slug === "ai-chatbots";

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line pt-14 pb-16 sm:pt-20 sm:pb-20">
        <div className="grid-bg absolute inset-0" aria-hidden="true" />
        <AuroraBackdrop variant="brand" />

        <Container className="relative">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-faint">
            <Link href="/" className="transition hover:text-brand">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/services" className="transition hover:text-brand">
              Industries
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-muted">{service.name}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-4">
            {isVinya ? (
              <VinyaMark className="size-14" priority />
            ) : (
              <span className="inline-flex size-14 items-center justify-center rounded-xl border border-brand/25 bg-brand/10 text-brand">
                <Icon name={service.icon} className="size-7" />
              </span>
            )}
            <Badge>{`${industryLabel} · launching ${launch.label}`}</Badge>
          </div>

          <h1 className="display mt-7 max-w-3xl text-4xl text-balance text-white sm:text-5xl lg:text-6xl">
            {service.tagline}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted text-pretty">
            {service.intro}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="#beta" withArrow>
              Register for the beta
            </Button>
            <Button href="/work" variant="secondary">
              See how it works
            </Button>
          </div>
          <p className="mt-6 flex items-center gap-2.5 text-sm text-muted">
            <Check className="size-4 shrink-0 text-brand" />
            Launching {launch.label}. Early registrants get a big discount.
          </p>
        </Container>
      </section>

      {/* Problems */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHeading
            eyebrow={isVinya ? "Why it's different" : "Sound familiar?"}
            title={isVinya ? "What other tools leave to you" : "What gets in the way today"}
            body={
              isVinya
                ? "Vinya AI was built for the parts that usually take the longest."
                : "If two or three of these sound like your week, Tech Vinya is built for you."
            }
          />
          <ul className="space-y-4">
            {service.problems.map((problem, i) => (
              <Reveal key={problem} as="li" delay={i * 60}>
                <div className="card flex gap-4 p-5">
                  <span className="font-mono text-sm text-brand">0{i + 1}</span>
                  <p className="text-body">{problem}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      {/* What Tech Vinya does */}
      <Section className="border-t border-line bg-surface/20">
        <SectionHeading
          eyebrow={isVinya ? "What Vinya AI does" : "What Tech Vinya does for you"}
          title={
            isVinya
              ? "Your business, from a conversation"
              : `Built for ${service.name.toLowerCase()}`
          }
          body={`In the beta now, launching ${launch.label}, and shaped by the businesses that register.`}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {service.features.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 50}>
              <div className="card h-full p-7 hover:border-brand/35">
                <span className="font-mono text-xs text-brand">0{i + 1}</span>
                <h3 className="display mt-3 text-lg text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{feature.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="card mt-10 p-8 sm:p-10">
          <h2 className="display text-2xl text-white">What&apos;s included</h2>
          <ul className="mt-6 grid gap-x-8 gap-y-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {service.included.map((item) => (
              <li key={item} className="flex items-center gap-3 text-body">
                <Check className="size-4 shrink-0 text-brand" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="border-t border-line">
        <SectionHeading
          eyebrow="FAQ"
          title={`Questions about ${isVinya ? "Vinya AI" : service.name.toLowerCase()}`}
        />

        <div className="mt-10 max-w-3xl divide-y divide-line border-y border-line">
          {service.faqs.map((faq) => (
            <details key={faq.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium text-white">
                {faq.q}
                <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-line text-muted transition group-open:rotate-45 group-open:border-brand/50 group-open:text-brand">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="size-3.5"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <p className="mt-4 leading-relaxed text-muted">{faq.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <BetaSignup {...(formType[service.slug] ? { defaultType: formType[service.slug] } : {})} />

      {/* Others */}
      <Section className="border-t border-line">
        <h2 className="display text-2xl text-white">
          {isVinya ? "Industries" : "More from Tech Vinya"}
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {others.map((other) => (
            <Link
              key={other.slug}
              href={`/services/${other.slug}`}
              className="card group p-6 hover:border-brand/45 hover:bg-surface"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <Icon name={other.icon} className="size-5" />
              </span>
              <h3 className="display mt-4 text-lg text-white">{other.name}</h3>
              <p className="mt-1 text-xs text-faint">
                {other.slug === "ai-chatbots" ? "The AI behind it all" : industryLabel}
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm text-brand">
                Learn more
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <CtaBanner />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: isVinya ? "Vinya AI" : `${site.name} for ${service.name.toLowerCase()}`,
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
