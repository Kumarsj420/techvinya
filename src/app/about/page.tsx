import type { Metadata } from "next";
import { Container, Section, SectionHeading } from "@/components/ui";
import { AuroraBackdrop } from "@/components/fx/Backdrop";
import { Reveal } from "@/components/Reveal";
import { CtaBanner } from "@/components/CtaBanner";
import { VinyaMark } from "@/components/VinyaMark";
import { launch, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Tech Vinya is building the AI business operating system: one AI partner that builds, runs and grows businesses online. Meet the idea behind it and Vinya AI.",
  alternates: { canonical: "/about" },
};

const beliefs = [
  {
    title: "The website is only the start",
    body: "What businesses struggle with is everything after launch: answering enquiries, keeping the site current, knowing what's working. So Tech Vinya is built for all of it.",
  },
  {
    title: "Expertise, not generic",
    body: "A travel agency and a clinic need different websites and different tools. Vinya AI brings expertise in each industry it serves, so it already knows yours.",
  },
  {
    title: "You stay in charge",
    body: "The AI drafts; you decide. Nothing goes live without you, and the AI never sets your prices.",
  },
  {
    title: "Nothing made up",
    body: "Examples are clearly marked and never published. We don't invent customers, reviews or numbers, on your website or on ours.",
  },
  {
    title: "Your data, kept apart",
    body: "Each business's information is separated from every other's, and only the people you choose can see it.",
  },
  {
    title: "Plain words",
    body: "No jargon, in the product or from us. If something can't be done yet, we say so.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line pt-16 pb-16 sm:pt-24 sm:pb-20">
        <div className="grid-bg absolute inset-0" aria-hidden="true" />
        <AuroraBackdrop variant="amber" />
        <Container className="relative">
          <p className="mb-4 font-mono text-[11px] font-medium tracking-[0.22em] text-brand uppercase">
            About {site.name}
          </p>
          <h1 className="display max-w-3xl text-5xl text-balance text-white sm:text-6xl lg:text-7xl">
            The AI partner we wished every business <span className="accent-word">had</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted text-pretty">
            {site.name} started in {site.founded} building software. We kept seeing the same thing:
            a business gets a website, and then it&apos;s on its own, juggling separate tools for
            everything else. So we&apos;re building an AI business operating system that stays: it
            builds your online presence, runs the daily work behind it, looks after it all and
            helps the business grow.
          </p>
        </Container>
      </section>

      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <SectionHeading
            eyebrow="Vinya AI"
            title="Named for what it does"
            body={`Vinya AI is the AI partner at the heart of ${site.name}: you describe your business, and it builds your website in Vinya AI Studio and sets up Vinya Dashboard to run and grow the business, then keeps changing both as you grow. It brings expertise in travel, health, education, e-commerce and security businesses side by side, and it launches with ${site.name} on ${launch.label}.`}
          />
          <Reveal className="mx-auto w-full max-w-xs">
            <div className="card card-lit flex aspect-square items-center justify-center p-12">
              <VinyaMark className="h-auto w-full max-w-52" label="Vinya AI" />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="border-t border-line bg-ink-2/40">
        <SectionHeading eyebrow="What we believe" title="How we build Tech Vinya" />
        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {beliefs.map((b, i) => (
            <Reveal key={b.title} as="li" delay={i * 50}>
              <div className="card h-full p-7">
                <h2 className="display text-lg text-white">{b.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{b.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <CtaBanner />
    </>
  );
}
