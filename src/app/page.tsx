import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  BentoTile,
  Button,
  Container,
  Section,
  SectionHeading,
  StatusTag,
} from "@/components/ui";
import { HeroStage } from "@/components/home/HeroStage";
import { Faq, type Question } from "@/components/home/Faq";
import { launch, offer, site } from "@/lib/site";
import studio from "../../public/screens/studio-keepwanders.png";
import leads from "../../public/screens/leads-keepwanders.png";
import studioMark from "../../public/brand/vinya-studio-mark.svg";
import dashboardMark from "../../public/brand/vinya-dashboard-mark.svg";

export const metadata: Metadata = {
  // The home page sits in the layout's own segment, so the "| Tech Vinya" template doesn't apply.
  title: `${site.name}: AI business operating system to build, run and grow`,
  description: site.description,
  alternates: { canonical: "/" },
};

const apps = [
  {
    id: "studio",
    name: "Vinya AI Studio",
    job: "Builds your website",
    mark: studioMark,
    image: studio,
    alt: "Vinya AI Studio: the chat on the left, the travel website it wrote on the right",
    points: [
      "A whole website from a description, while you watch",
      "Change it by asking in the chat, or click anything to edit",
      "Examples are marked, so you replace them with your own",
      "Publish when you're ready, on your own domain",
    ],
  },
  {
    id: "dashboard",
    name: "Vinya Dashboard",
    job: "Runs and grows your business",
    mark: dashboardMark,
    image: leads,
    alt: "Vinya Dashboard's Leads list: four enquiries by stage, with Vinya AI open beside it",
    points: [
      "Every enquiry from your website in one list",
      "Quotes, bookings and invoices, with totals worked out for you",
      "Campaign pages, reviews and a blog to bring the next customer",
      "Vinya AI to answer questions and prepare the work",
    ],
  },
] as const;

const facts = [
  {
    title: "Your own domain",
    body: "Connect the address you already own, or start on ours.",
  },
  {
    title: "Examples are marked",
    body: "Sample trips and reviews show the finished site until you replace them.",
  },
  {
    title: "Prices are always yours",
    body: "Vinya AI never sets prices, taxes or availability.",
  },
] as const;

const pillars = [
  {
    name: "Build",
    body: "Vinya AI writes your website and sets up the dashboard behind it.",
  },
  {
    name: "Run",
    body: "Enquiries, follow-ups, quotes, bookings and invoices in one place.",
  },
  {
    name: "Care",
    body: "Hosting, security and updates looked after, and your data kept apart.",
  },
  {
    name: "Grow",
    body: "Campaign pages, reviews and search basics, traced to the enquiries they bring.",
  },
] as const;

const roadmap = [
  {
    name: "Travel",
    status: "open",
    note: `From ${launch.label}`,
    href: "/services/travel",
  },
  {
    name: "Education",
    status: "next",
    note: "Schools, coaching and training",
    href: "/services/education",
  },
  {
    name: "Real estate, health and ecommerce",
    status: "later",
    note: "Through 2027",
    href: "/roadmap",
  },
] as const;

const questions: Question[] = [
  {
    q: "What is an AI business operating system?",
    a: "One place where AI helps you build, run and grow your business online. Vinya AI Studio builds your website; Vinya Dashboard runs the work behind it: enquiries, quotes, bookings, invoices and campaigns. You approve everything before it goes live.",
  },
  {
    q: "Which businesses can use it on 1 January?",
    a: "Travel businesses: agencies and tour operators. Tech Vinya opens industry by industry, and education is next. If you run another kind of business, apply anyway: we'll tell you when yours opens, and your answers help us decide what comes first.",
  },
  {
    q: "What does early access cost?",
    a: "Your first month is free and needs no card. If you stay on, you get a discount for your first six months.",
  },
  {
    q: "How do I get in?",
    a: "Apply on this site. A person at Tech Vinya reads every application and replies within two working days. Places are limited so that every early business gets real help.",
  },
  {
    q: "What happens to my data if I don't continue?",
    a: "During the beta (to 30 June 2027), a business that hasn't paid may have its data deleted after its free month ends: we give 14 days to choose a plan or download your data, and remind you before. Businesses that have paid keep their data.",
  },
  {
    q: "Do I need technical skills?",
    a: "No. You describe your business in plain words and Vinya AI builds the website. You change anything by asking, or by clicking on what you want to change.",
  },
  {
    q: "Which apps does it connect to?",
    a: "Today: chat buttons for WhatsApp, your own domain, and maps through your own Google or Mapbox account. More connections come in the monthly versions; the roadmap shows when.",
  },
  {
    q: "Is my business's information safe?",
    a: "Each business's data is kept apart in the database itself, every request is checked against who is asking, and nothing the AI writes goes live until you've checked it.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <TwoApps />
      <Pillars />
      <Industries />
      <Offer />
      <Faq questions={questions} />
      <Closing />
    </>
  );
}

function Hero() {
  return (
    <section
      className="overflow-hidden pt-14 pb-24 sm:pt-20 lg:pb-32"
      aria-labelledby="hero-title"
    >
      <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
        <div>
          <h1
            id="hero-title"
            className="display-xl text-5xl sm:text-6xl xl:text-7xl"
          >
            Describe your business.{" "}
            <span className="whitespace-nowrap">Vinya AI</span> builds it, runs
            it and grows it.
          </h1>
          <p className="measure mt-7 text-lg leading-relaxed text-pretty text-fg-2">
            Tech Vinya is the AI business operating system: your website, your
            enquiries and bookings, and the work that brings the next customer,
            in one place.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="/beta" look="apply">
              Apply now
            </Button>
            <Button href="/work" look="secondary">
              See how it works
            </Button>
          </div>
          <p className="mt-6 text-sm text-fg-2">
            Opens {launch.label}. {offer.short}.
          </p>
        </div>
        <HeroStage />
      </Container>
    </section>
  );
}

function TwoApps() {
  return (
    <section
      id="product"
      className="band-ink relative overflow-hidden py-20 sm:py-28"
      aria-labelledby="product-title"
    >
      <div
        aria-hidden="true"
        className="mesh-ink pointer-events-none absolute inset-0"
      />
      <Container className="relative">
        <SectionHeading
          id="product-title"
          title="Two apps that share one business"
          body="Use them together, or start with either. Everything you add in one is there in the other."
        />
        <div className="mt-14 grid gap-4 lg:grid-cols-6">
          <BentoTile
            ink
            as="article"
            className="flex flex-col lg:col-span-4 lg:row-span-2"
          >
            <div className="p-7 sm:p-8">
              <AppTitle app={apps[0]} />
              <p className="mt-1 text-fg-2">{apps[0].job}</p>
              <ul className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                {apps[0].points.map((point) => (
                  <Point key={point}>{point}</Point>
                ))}
              </ul>
            </div>
            <div className="mt-auto pl-7 sm:pl-8">
              <Image
                src={apps[0].image}
                alt={apps[0].alt}
                sizes="(min-width: 1024px) 46rem, 100vw"
                className="h-auto w-full rounded-tl-2xl border-t border-l border-white/10"
              />
            </div>
          </BentoTile>

          <BentoTile ink className="p-7 lg:col-span-2">
            <h3 className="display text-xl">Ask in your own words</h3>
            <p className="mt-1 text-sm text-fg-2">
              Vinya AI changes the website and prepares work in the dashboard.
            </p>
            <div className="mt-5 space-y-2 text-sm" aria-label="For example">
              <p className="ml-8 rounded-2xl rounded-br-md bg-white/10 px-3.5 py-2.5">
                Add a page for our Kashmir trips
              </p>
              <p className="mr-8 rounded-2xl rounded-bl-md border border-white/10 px-3.5 py-2.5 text-fg-2">
                Added &ldquo;Kashmir trips&rdquo; to the menu. Have a look in
                the preview; nothing is live until you publish.
              </p>
            </div>
          </BentoTile>

          <BentoTile ink className="p-7 lg:col-span-2">
            <h3 className="display text-xl">Every enquiry in one list</h3>
            <p className="mt-1 text-sm text-fg-2">
              With the trip it was about, from your website.
            </p>
            <ul className="mt-5 divide-y divide-white/10 text-sm">
              {["Sameer Khan", "Anjali Rao", "Ravi Menon"].map((name) => (
                <li
                  key={name}
                  className="flex items-center justify-between gap-3 py-2.5"
                >
                  <span className="font-medium">{name}</span>
                  <span className="rounded-full bg-signal/15 px-2 py-0.5 text-xs text-signal">
                    New
                  </span>
                </li>
              ))}
            </ul>
          </BentoTile>

          <BentoTile
            ink
            as="article"
            className="flex flex-col lg:col-span-4 lg:col-start-3 lg:row-start-3"
          >
            <div className="p-7 sm:p-8">
              <AppTitle app={apps[1]} />
              <p className="mt-1 text-fg-2">{apps[1].job}</p>
              <ul className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                {apps[1].points.map((point) => (
                  <Point key={point}>{point}</Point>
                ))}
              </ul>
            </div>
            <div className="mt-auto pr-7 sm:pr-8">
              <Image
                src={apps[1].image}
                alt={apps[1].alt}
                sizes="(min-width: 1024px) 46rem, 100vw"
                className="h-auto w-full rounded-tr-2xl border-t border-r border-white/10"
              />
            </div>
          </BentoTile>

          <div className="grid gap-4 lg:col-span-2 lg:col-start-1 lg:row-start-3">
            {facts.map((fact) => (
              <BentoTile key={fact.title} ink className="p-6">
                <h3 className="font-semibold">{fact.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-fg-2">
                  {fact.body}
                </p>
              </BentoTile>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function AppTitle({ app }: { app: (typeof apps)[number] }) {
  return (
    <h3 className="display flex items-center gap-3 text-2xl sm:text-3xl">
      <span
        aria-hidden="true"
        className="grid size-11 shrink-0 place-items-center rounded-lg border border-white/15 bg-white/5"
      >
        <Image src={app.mark} alt="" className="h-6 w-auto" />
      </span>
      {app.name}
    </h3>
  );
}

function Point({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3 text-sm leading-relaxed">
      <span
        className="mt-2 size-1.5 shrink-0 rounded-full bg-signal"
        aria-hidden="true"
      />
      {children}
    </li>
  );
}

function Pillars() {
  return (
    <section
      className="relative overflow-hidden py-20 sm:py-28"
      aria-labelledby="pillars-title"
    >
      <Container className="relative">
        <SectionHeading id="pillars-title" title="Build, run, care, grow" />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {pillars.map((p, i) => (
            <BentoTile
              key={p.name}
              as="li"
              className={`p-7 ${i === 0 || i === 3 ? "lg:col-span-4" : "lg:col-span-2"}`}
            >
              <h3 className="display text-3xl">{p.name}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-fg-2">
                {p.body}
              </p>
            </BentoTile>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function Industries() {
  return (
    <Section
      className="border-t border-rule bg-panel"
      labelledBy="industries-title"
    >
      <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <SectionHeading
          id="industries-title"
          title="Opening industry by industry"
          body="Every industry gets the expertise its businesses need: the right pages, records and ways of selling. Each opens when it's ready, not before."
        />
        <ol className="relative border-l border-rule">
          {roadmap.map((step) => (
            <li key={step.name} className="relative pb-10 pl-8 last:pb-0">
              <span
                className={`absolute top-1.5 -left-[7px] size-3.5 rounded-full border-2 ${
                  step.status === "open"
                    ? "border-signal bg-signal"
                    : "border-rule bg-panel"
                }`}
                aria-hidden="true"
              />
              <StatusTag status={step.status} />
              <h3 className="display mt-3 text-2xl">
                <Link href={step.href} className="hover:text-link">
                  {step.name}
                </Link>
              </h3>
              <p className="mt-1 text-fg-2">{step.note}</p>
            </li>
          ))}
        </ol>
      </div>
      <p className="mt-12 text-fg-2">
        A new version every month until mid-2027.{" "}
        <Link
          href="/roadmap"
          className="font-medium text-link underline underline-offset-4"
        >
          See the roadmap
        </Link>
      </p>
    </Section>
  );
}

function Offer() {
  return (
    <section
      className="relative overflow-hidden border-t border-rule py-20 sm:py-28"
      aria-labelledby="offer-title"
    >
      <Container className="relative grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <SectionHeading
            id="offer-title"
            title="What early access gives you"
            body="Places are limited so every early business gets real help. A person reads each application."
          />
          <Button href="/beta" look="apply" className="mt-8">
            Apply now
          </Button>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {offer.points.map((p) => (
            <BentoTile key={p.title} as="li" className="p-6">
              <h3 className="font-semibold">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-fg-2">{p.body}</p>
            </BentoTile>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function Closing() {
  return (
    <Section ink className="text-center" labelledBy="closing-title">
      <h2
        id="closing-title"
        className="display-xl mx-auto max-w-3xl text-4xl sm:text-6xl"
      >
        Tell us about your business.
      </h2>
      <p className="mx-auto mt-5 max-w-xl text-lg text-fg-2">
        Early access opens {launch.label}. {offer.short}.
      </p>
      <Button href="/beta" look="apply" className="mt-9">
        Apply now
      </Button>
    </Section>
  );
}
