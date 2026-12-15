import Link from "next/link";
import type { Metadata } from "next";
import { Container, Section, SectionHeading, Pill } from "@/components/ui";
import { AuroraBackdrop } from "@/components/fx/Backdrop";
import { Icon, ArrowRight } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { CtaBanner } from "@/components/CtaBanner";
import { BetaSignup } from "@/components/sections/BetaSignup";
import { industryLabel, services } from "@/lib/services";
import { launch } from "@/lib/site";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "The AI business operating system with expertise in travel, health, education, e-commerce and security businesses. Build, run and grow on one platform.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const industries = services.filter((s) => s.slug !== "ai-chatbots");
  const vinya = services.find((s) => s.slug === "ai-chatbots");
  return (
    <>
      <section className="relative overflow-hidden border-b border-line pt-16 pb-16 sm:pt-24 sm:pb-20">
        <div className="grid-bg absolute inset-0" aria-hidden="true" />
        <AuroraBackdrop variant="brand" />
        <Container className="relative">
          <p className="mb-4 font-mono text-[11px] font-medium tracking-[0.22em] text-brand uppercase">
            Industries
          </p>
          <h1 className="display max-w-3xl text-5xl text-balance text-white sm:text-6xl lg:text-7xl">
            Expertise in your <span className="accent-word">industry</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted text-pretty">
            Generic tools hand you a template and a stack of apps to connect. Tech Vinya brings
            expertise in your industry, so Vinya AI already knows what your website, your daily
            operations and your growth need.
            Travel, health, education, e-commerce and security businesses are all in the beta,
            launching on {launch.label}, with more industries on the way.
          </p>
        </Container>
      </section>

      <Section id="industries">
        <SectionHeading
          eyebrow="Where Tech Vinya works"
          title="Choose your industry"
          body="Every industry here is being built at the same time, on the same platform. Register for the beta in yours."
        />

        <div className="mt-14 space-y-6">
          {[...industries, ...(vinya ? [vinya] : [])].map((service, i) => (
            <Reveal key={service.slug} delay={i * 60}>
              <Link
                href={`/services/${service.slug}`}
                className="card card-lit group grid gap-8 p-8 hover:border-brand/45 hover:bg-surface sm:p-10 lg:grid-cols-[auto_1fr_auto] lg:items-center"
              >
                <span className="inline-flex size-14 items-center justify-center rounded-xl border border-brand/25 bg-brand/10 text-brand">
                  <Icon name={service.icon} className="size-7" />
                </span>

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="display text-2xl text-white">{service.name}</h2>
                    <span className="rounded-full bg-brand px-3 py-1 text-xs font-medium text-ink">
                      {service.slug === "ai-chatbots" ? "The AI behind it all" : industryLabel}
                    </span>
                  </div>
                  <p className="mt-4 max-w-2xl leading-relaxed text-muted">{service.short}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.included.slice(0, 5).map((s) => (
                      <Pill key={s}>{s}</Pill>
                    ))}
                  </div>
                </div>

                <span className="inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap text-brand">
                  Learn more
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <BetaSignup />

      <CtaBanner
        title="Don't see your industry?"
        body="Register for the beta anyway and tell us what you do. The industries we add next are the ones businesses ask for."
      />
    </>
  );
}
