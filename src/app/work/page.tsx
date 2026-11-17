import type { Metadata } from "next";
import { Container, Section, SectionHeading } from "@/components/ui";
import { AuroraBackdrop } from "@/components/fx/Backdrop";
import { Check } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { CtaBanner } from "@/components/CtaBanner";
import { StudioMockup } from "@/components/mockups/StudioMockup";
import { BetaSignup } from "@/components/sections/BetaSignup";
import { steps } from "@/lib/services";
import { launch } from "@/lib/site";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "How TechVinya works: describe your business, Vinya AI builds your website, you make it yours and publish, then run enquiries, quotes and bookings from the same workspace.",
  alternates: { canonical: "/work" },
};

/** One industry's day as an example (travel): from the website to the trip. */
const journey = [
  {
    title: "Website",
    body: "A traveller finds your trip on the website Vinya AI wrote.",
  },
  { title: "Enquiry", body: "They ask about it, on your form or WhatsApp." },
  {
    title: "Lead",
    body: "It lands in your inbox with where it came from, and someone follows up.",
  },
  {
    title: "Quote",
    body: "You send a quote from the itinerary, with taxes worked out.",
  },
  {
    title: "Booking",
    body: "They accept; the booking holds the travellers and their documents.",
  },
  {
    title: "Voucher",
    body: "Suppliers confirm, and the traveller gets their vouchers.",
  },
];

const principles = [
  {
    title: "You approve what goes live",
    body: "Vinya AI drafts and changes; nothing is published until you check it and say so.",
  },
  {
    title: "Examples are always marked",
    body: "Sample trips, reviews and enquiries show you the finished website. They're labelled, never go live, and wait for your real ones.",
  },
  {
    title: "The AI never sets your prices",
    body: "Prices, taxes and availability are always yours. Vinya AI only shows example prices on samples while you build.",
  },
  {
    title: "Each business kept apart",
    body: "Your data is separated from every other business in the database itself, and every request is checked against who's asking.",
  },
  {
    title: "Accessible and fast",
    body: "Websites built to be readable by everyone, on any phone, and by the search engines that bring customers.",
  },
  {
    title: "Plain words throughout",
    body: "No jargon in the Studio or your workspace. If something can't be done, it tells you why.",
  },
];

export default function WorkPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line pt-16 pb-16 sm:pt-24 sm:pb-20">
        <div className="grid-bg absolute inset-0" aria-hidden="true" />
        <AuroraBackdrop variant="brand" />
        <Container className="relative">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="mb-4 font-mono text-[11px] font-medium tracking-[0.22em] text-brand uppercase">
                How it works
              </p>
              <h1 className="display max-w-3xl text-5xl text-balance text-white sm:text-6xl">
                From a description to a <span className="accent-word">running</span> business
                website.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted text-pretty">
                You talk; Vinya AI builds. Then the same workspace looks after your website and runs
                the work it brings in. Here&apos;s the whole path, as the beta works today.
              </p>
            </div>
            <StudioMockup />
          </div>
        </Container>
      </section>

      <Section>
        <SectionHeading
          eyebrow="In Vinya AI Studio"
          title="Five steps, no templates"
          body="No forms to fill in, no developer to brief, and no blank page."
        />
        <ol className="mt-12 space-y-4">
          {steps.map((step, i) => (
            <Reveal key={step.step} as="li" delay={i * 60}>
              <div className="card grid gap-4 p-7 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8 sm:p-8">
                <span className="display text-4xl text-brand/40">{step.step}</span>
                <div>
                  <h2 className="display text-xl text-white">{step.title}</h2>
                  <p className="mt-2 leading-relaxed text-muted">{step.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section className="border-t border-line bg-ink-2/40">
        <SectionHeading
          eyebrow="Behind the website"
          title="For a travel business: from the first enquiry to the voucher"
          body="One example: what runs behind a travel business's website, in the same workspace. Health practices, educators, online stores and security firms get tools built for their own day."
          align="center"
        />
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {journey.map((stage, i) => (
            <Reveal key={stage.title} as="li" delay={i * 60}>
              <div className="card h-full p-6">
                <span className="font-mono text-xs text-brand">0{i + 1}</span>
                <h3 className="display mt-3 text-lg text-white">{stage.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{stage.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section className="border-t border-line">
        <SectionHeading
          eyebrow="How we build it"
          title="The rules Vinya AI works by"
          body={`These hold in the beta and at launch on ${launch.label}.`}
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.title} as="li" delay={i * 50}>
              <div className="card h-full p-7">
                <Check className="size-5 text-brand" />
                <h3 className="display mt-4 text-lg text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <BetaSignup />
      <CtaBanner />
    </>
  );
}
