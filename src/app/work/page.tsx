import Image from "next/image";
import type { Metadata } from "next";
import { Button, Container, Section, SectionHeading } from "@/components/ui";
import { steps } from "@/lib/services";
import start from "../../../public/screens/start.png";
import studio from "../../../public/screens/studio.png";
export const metadata: Metadata = {
  title: "How it works",
  description:
    "Describe your business, Vinya AI builds it, you publish, then run enquiries, quotes and bookings and grow, all from one AI business operating system.",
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
    body: "No jargon in Vinya AI Studio or Vinya Dashboard. If something can't be done, it tells you why.",
  },
];

export default function WorkPage() {
  return (
    <>
      <section className="pt-14 pb-16 sm:pt-20" aria-labelledby="page-title">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h1 id="page-title" className="display-xl text-5xl sm:text-6xl">
              From a description to a running business
            </h1>
            <p className="measure mt-6 text-lg leading-relaxed text-pretty text-fg-2">
              You describe your business and Vinya AI builds your website in
              Vinya AI Studio. Vinya Dashboard then runs the work it brings in
              and helps you grow. This is the whole path, as it works on 1
              January.
            </p>
          </div>
          <div className="screen-frame">
            <Image
              src={start}
              alt="Vinya AI Studio's first screen: a box to describe your business, with a travel brief typed in"
              sizes="(min-width: 1024px) 36rem, 100vw"
              className="h-auto w-full"
              priority
            />
          </div>
        </Container>
      </section>

      <Section className="border-t border-rule" labelledBy="steps-title">
        <SectionHeading
          id="steps-title"
          title="In Vinya AI Studio"
          body="No forms to fill in, no developer to brief, and no blank page."
        />
        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <ol className="space-y-8">
            {steps.map((step, i) => (
              <li key={step.step} className="grid grid-cols-[2.5rem_1fr] gap-4">
                <span className="display text-2xl text-fg-2" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1 leading-relaxed text-fg-2">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="screen-frame self-start">
            <Image
              src={studio}
              alt="Vinya AI Studio: the chat beside the website it wrote"
              sizes="(min-width: 1024px) 40rem, 100vw"
              className="h-auto w-full"
            />
          </div>
        </div>
      </Section>

      <Section ink labelledBy="journey-title">
        <SectionHeading
          id="journey-title"
          title="Behind a travel website: from the first enquiry to the voucher"
          body="What runs in Vinya Dashboard for a travel business, the first industry to open. Each industry that follows gets the tools its own day needs."
        />
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {journey.map((stage, i) => (
            <li key={stage.title} className="border-t border-rule pt-4">
              <p className="text-sm text-fg-2">Step {i + 1}</p>
              <h3 className="display mt-1 text-xl">{stage.title}</h3>
              <p className="mt-2 leading-relaxed text-fg-2">{stage.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="rules-title">
        <SectionHeading id="rules-title" title="The rules Vinya AI works by" />
        <dl className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {principles.map((p) => (
            <div key={p.title} className="border-t border-fg pt-4">
              <dt className="font-semibold">{p.title}</dt>
              <dd className="mt-2 leading-relaxed text-fg-2">{p.body}</dd>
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
