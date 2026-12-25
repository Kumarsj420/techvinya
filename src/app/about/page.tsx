import type { Metadata } from "next";
import { Button, Container, Section, SectionHeading } from "@/components/ui";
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
    body: "A travel agency and a clinic need different websites and different tools. So we open one industry at a time, each with the expertise its businesses need.",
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
      <section className="pt-14 pb-16 sm:pt-20" aria-labelledby="page-title">
        <Container>
          <h1
            id="page-title"
            className="display-xl max-w-4xl text-5xl sm:text-6xl lg:text-7xl"
          >
            The AI partner we wished every business had
          </h1>
          <p className="measure mt-6 text-lg leading-relaxed text-pretty text-fg-2">
            {site.name} started in {site.founded} building software. We kept
            seeing the same thing: a business gets a website, and then it&apos;s
            on its own, juggling separate tools for everything else. So
            we&apos;re building an AI business operating system that stays: it
            builds your online presence, runs the daily work behind it, looks
            after it all and helps the business grow.
          </p>
        </Container>
      </section>

      <Section ink labelledBy="vinya-title">
        <div className="grid items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
          <SectionHeading
            id="vinya-title"
            title="Vinya AI"
            body={`Vinya AI is the AI at the heart of ${site.name}. You describe your business, and it builds your website in Vinya AI Studio and sets up Vinya Dashboard to run and grow it, then keeps changing both as you ask. It learns one industry at a time, starting with travel on ${launch.label}.`}
          />
          <div className="mx-auto w-full max-w-60">
            <VinyaMark className="h-auto w-full" label="Vinya AI" />
          </div>
        </div>
      </Section>

      <Section labelledBy="beliefs-title">
        <SectionHeading id="beliefs-title" title="How we build Tech Vinya" />
        <dl className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {beliefs.map((b) => (
            <div key={b.title} className="border-t border-fg pt-4">
              <dt className="font-semibold">{b.title}</dt>
              <dd className="mt-2 leading-relaxed text-fg-2">{b.body}</dd>
            </div>
          ))}
        </dl>
        <Button href="/beta" look="apply" className="mt-14">
          Apply for early access
        </Button>
      </Section>
    </>
  );
}
