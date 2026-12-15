import Link from "next/link";
import type { Metadata } from "next";
import { Container, Section, SectionHeading, Button, Badge, Eyebrow, Pill } from "@/components/ui";
import { Icon, Check, ArrowRight } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { CtaBanner } from "@/components/CtaBanner";
import { AuroraBackdrop, SectionBackdrop } from "@/components/fx/Backdrop";
import { SpotlightCard } from "@/components/fx/SpotlightCard";
import { StarField } from "@/components/fx/StarField";
import { StudioScreenshot } from "@/components/mockups/StudioScreenshot";
import { VinyaMark } from "@/components/VinyaMark";
import { BetaSignup } from "@/components/sections/BetaSignup";
import { industryLabel, pillars, services, steps } from "@/lib/services";
import { launch, site } from "@/lib/site";

export const metadata: Metadata = {
  // The home page sits in the layout's own segment, so the "| Tech Vinya" template doesn't apply.
  title: `${site.name}: AI business operating system to build, run and grow`,
  description: site.description,
  alternates: { canonical: "/" },
};

const vinyaPoints = [
  "Builds your website from one description",
  "Sets up Vinya Dashboard, where your team runs the day",
  "Knows how your industry works, whichever it is",
  "Drafts and suggests; nothing goes live without you",
];

const faqs = [
  {
    q: "What is an AI business operating system?",
    a: "One place where AI helps you build, run and grow your business online. Instead of a website builder, a CRM, spreadsheets and separate marketing tools, Tech Vinya gives you two apps on one platform: Vinya AI Studio builds your website, and Vinya Dashboard runs your daily operations (enquiries, follow-ups, quotes and bookings) and your growth, with the business apps you already use connected. Vinya AI brings expertise in your industry, and you approve everything before it goes live.",
  },
  {
    q: "Is Tech Vinya a website builder?",
    a: "It builds your website, but that's only the start. Tech Vinya also runs the work behind it, looks after it and helps you grow, so you don't have to stitch a stack of separate tools together.",
  },
  {
    q: "Which apps can I connect to Vinya Dashboard?",
    a: "The apps that help your business grow: Google Ads, Meta Ads, WhatsApp, Google Analytics, Google Search Console and more, so your enquiries, campaigns and results sit in one place. WhatsApp and email come first; the others roll out through the beta.",
  },
  {
    q: "When does Tech Vinya launch?",
    a: `On ${launch.label}. Businesses registered for the beta get early access before then, in the order they register.`,
  },
  {
    q: "What do early registrants get?",
    a: "A big discount when Tech Vinya launches, early access to the beta, and a direct line to the team building it. Register now to keep your place.",
  },
  {
    q: "Which businesses is it for?",
    a: "Tech Vinya is being built for several industries at once: travel businesses, health practices, schools and educators, online stores and security firms, with more on the way. If you run another kind of business, register anyway and tell us about it.",
  },
  {
    q: "Do I need technical skills?",
    a: "No. You describe your business in plain words and Vinya AI builds your website and sets up Vinya Dashboard. You change anything by asking, or by clicking on what you want to change.",
  },
  {
    q: "Is my business's information safe?",
    a: "Each business's data is kept apart in the database itself, every request is checked against who's asking, and nothing the AI writes goes live until you've checked it.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <LaunchStrip />
      <TwoApps />
      <MeetVinya />
      <Platform />
      <HowItWorks />
      <Industries />
      <BetaSignup />
      <Faq />
      <CtaBanner />
    </>
  );
}

/* -------------------------------------------------------------------- hero */

function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-24 sm:pt-20 sm:pb-32">
      <AuroraBackdrop />
      <div className="grid-bg absolute inset-0" aria-hidden="true" />

      <Container className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div>
            <Reveal>
              <Badge>Coming soon · launching {launch.label}</Badge>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="display mt-7 text-5xl text-balance text-white sm:text-6xl lg:text-7xl">
                The AI <span className="accent-word">operating system</span> for your business.
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted text-pretty">
                Tech Vinya is the AI partner that builds, runs and grows your business online.
                Describe your business and Vinya AI builds your website, then you run your daily
                operations and grow from the same place. For travel, health, education,
                e-commerce, security and more, from{" "}
                <span className="whitespace-nowrap">{launch.label}</span>.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href="/beta" withArrow>
                  Register for the beta
                </Button>
                <Button href="/#vinya-ai" variant="secondary">
                  Meet Vinya AI
                </Button>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <p className="mt-8 flex items-center gap-2.5 text-sm text-muted">
                <Check className="size-4 shrink-0 text-brand" />
                Register now: early registrants get a big discount at launch.
              </p>
            </Reveal>
          </div>

          <Reveal delay={200} className="lg:pl-6">
            <StudioScreenshot />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* ----------------------------------------------------------- launch strip */

function LaunchStrip() {
  const facts = [
    ["Launch", launch.label],
    ["Build, run and grow", "One AI platform"],
    ["Your AI partner", "Vinya AI"],
    ["Beta", "Registrations open"],
  ];
  return (
    <div className="relative border-y border-line bg-surface/20 py-8">
      <Container>
        <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {facts.map(([term, value]) => (
            <div key={term} className="flex flex-col-reverse border-l border-line pl-5">
              <dt className="mt-1.5 text-sm text-faint">{term}</dt>
              <dd className="display text-2xl text-white sm:text-3xl">{value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </div>
  );
}

/* ---------------------------------------------------------------- two apps */

/** The connections Vinya Dashboard is built to bring in. Names only: no third-party logos. */
const connections = [
  "Google Ads",
  "Meta Ads",
  "WhatsApp",
  "Google Analytics",
  "Google Search Console",
  "Email",
];

function TwoApps() {
  return (
    <Section id="apps">
      <SectionHeading
        eyebrow="Two apps, one operating system"
        title={
          <>
            Build in the Studio. Run and grow in the <span className="accent-word">Dashboard</span>.
          </>
        }
        body="Tech Vinya comes as two apps that share your business: one builds your online presence, the other runs your daily operations and growth."
        align="center"
      />

      <div className="mt-14 grid gap-5 lg:grid-cols-2">
        {apps.map((app, i) => (
          <Reveal key={app.name} delay={i * 80}>
            <SpotlightCard className="card card-lit flex h-full flex-col p-8 sm:p-10">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl border border-brand/20 bg-brand/10 text-brand">
                  {app.icon === "studio" ? (
                    <VinyaMark className="size-6" />
                  ) : (
                    <Icon name="chart" className="size-5" />
                  )}
                </span>
                <p className="font-mono text-[11px] tracking-[0.18em] text-brand uppercase">
                  {app.role}
                </p>
              </div>
              <h3 className="display mt-6 text-2xl text-white sm:text-3xl">{app.name}</h3>
              <p className="mt-3 leading-relaxed text-muted">{app.body}</p>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {app.points.map((point) => (
                  <li key={point} className="flex gap-2.5 text-sm text-muted">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                    {point}
                  </li>
                ))}
              </ul>
              {app.icon === "dashboard" ? (
                <div className="mt-8 border-t border-line pt-6">
                  <p className="text-sm font-medium text-white">Connect the apps that grow your business</p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Connections">
                    {connections.map((c) => (
                      <li key={c}>
                        <Pill>{c}</Pill>
                      </li>
                    ))}
                    <li>
                      <Pill>and more</Pill>
                    </li>
                  </ul>
                </div>
              ) : null}
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

const apps = [
  {
    icon: "studio",
    role: "Build",
    name: "Vinya AI Studio",
    body: "Describe your business and Vinya AI builds your website: pages, photos, offers and examples. Change anything by chat, or click it and edit it yourself.",
    points: [
      "A full website from one description",
      "Changes by chat, with one-click undo",
      "Click any text, photo or section to edit",
      "Publish on your own domain",
    ],
  },
  {
    icon: "dashboard",
    role: "Run · Operate · Grow",
    name: "Vinya Dashboard",
    body: "Where your business runs every day: enquiries, follow-ups, quotes and bookings, your team, and the campaigns and results that bring the next customer in.",
    points: [
      "Every enquiry in one inbox",
      "Follow-ups, quotes and bookings",
      "Your team with their own access",
      "See which campaigns bring business in",
    ],
  },
] as const;

/* ------------------------------------------------------------- vinya ai */

function MeetVinya() {
  return (
    <Section id="vinya-ai">
      <SectionBackdrop color="#01fff6" />
      <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-xs lg:max-w-sm">
          <div
            className="glow top-1/2 left-1/2 size-72 -translate-x-1/2 -translate-y-1/2 bg-brand"
            aria-hidden="true"
          />
          <div className="card card-lit relative flex aspect-square items-center justify-center overflow-hidden p-12">
            <StarField />
            {/* Neon glow: a cyan core and a blue halo, breathing slowly behind the mark. */}
            <div
              className="neon-breathe pointer-events-none absolute top-1/2 left-1/2 size-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(1,255,246,0.55)_0%,rgba(1,255,246,0.18)_45%,transparent_70%)] blur-2xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute top-1/2 left-1/2 size-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.35)_0%,transparent_65%)] blur-3xl"
              aria-hidden="true"
            />
            <VinyaMark
              className="relative h-auto w-full max-w-56 drop-shadow-[0_0_18px_rgba(1,255,246,0.65)]"
              label="Vinya AI"
            />
          </div>
        </Reveal>

        <div>
          <Eyebrow>Meet Vinya AI</Eyebrow>
          <h2 className="display text-4xl text-balance text-white sm:text-5xl">
            The AI partner that works <span className="accent-word">with</span> you
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted text-pretty">
            Vinya AI is the AI at the heart of Tech Vinya, with expertise in your industry, so it
            already knows how your business works. Tell it about your business, watch it build
            your website and set up your dashboard, and keep talking to change anything as you
            grow.
          </p>
          <ul className="mt-8 grid gap-3.5 sm:grid-cols-2">
            {vinyaPoints.map((point) => (
              <li key={point} className="flex gap-3 text-muted">
                <Check className="mt-1 size-4 shrink-0 text-brand" />
                {point}
              </li>
            ))}
          </ul>
          <Link
            href="/services/ai-chatbots"
            className="mt-9 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand hover:text-brand-soft"
          >
            More about Vinya AI
            <ArrowRight />
          </Link>
        </div>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- platform */

function Platform() {
  // A 6-column grid: the Studio wide beside Care, then Operate, Grow and Connect.
  const spans = [
    "lg:col-span-4",
    "lg:col-span-2",
    "lg:col-span-2",
    "lg:col-span-2",
    "lg:col-span-2",
  ];
  return (
    <Section id="platform" className="border-t border-line bg-ink-2/40">
      <SectionHeading
        eyebrow="One operating system"
        title={
          <>
            Build it, run it, look after it, <span className="accent-word">grow</span> it
          </>
        }
        body="Most tools do one job and stop. Tech Vinya is an AI business operating system: your online presence, the daily operations behind it, the care it needs and the growth it brings, in one place, with one AI that knows your business."
        align="center"
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {pillars.map((pillar, i) => (
          <Reveal
            key={pillar.id}
            delay={i * 60}
            className={`${spans[i]} ${i === 0 ? "sm:col-span-2" : ""}`}
          >
            <SpotlightCard className="card card-lit flex h-full flex-col p-7 transition hover:-translate-y-1 hover:border-brand/40 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-11 items-center justify-center rounded-2xl border border-brand/20 bg-brand/10 text-brand">
                  {pillar.id === "studio" ? (
                    <VinyaMark className="size-6" />
                  ) : (
                    <Icon name={pillar.icon} className="size-5" />
                  )}
                </span>
                <p className="font-mono text-[11px] tracking-[0.18em] text-brand uppercase">
                  {pillar.name}
                </p>
              </div>
              <h3
                className={`display mt-6 text-white ${i === 0 ? "text-2xl sm:text-3xl" : "text-xl"}`}
              >
                {pillar.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted">{pillar.body}</p>
              <ul className={`mt-6 grid gap-2.5 ${i === 0 ? "sm:grid-cols-2" : ""}`}>
                {pillar.points.map((point) => (
                  <li key={point} className="flex gap-2.5 text-sm text-muted">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                    {point}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------ how it works */

function HowItWorks() {
  return (
    <Section id="process" className="border-t border-line">
      <SectionBackdrop color="#6366f1" />
      <SectionHeading
        eyebrow="How it works"
        title={
          <>
            From a description to a <span className="accent-word">running</span> business
          </>
        }
        body="No templates to fill in, no developer to brief and no stack of tools to connect. You talk, Vinya AI builds, you decide what goes live, then you run and grow from the same place."
        align="center"
      />

      <ol className="mt-16 grid gap-4 lg:grid-cols-5">
        {steps.map((phase, i) => (
          <Reveal key={phase.step} as="li" delay={i * 70}>
            <SpotlightCard className="card group flex h-full flex-col p-6 transition hover:-translate-y-1 hover:border-brand/40">
              <span className="display text-3xl text-white/10 transition-colors duration-300 group-hover:text-brand/30">
                {phase.step}
              </span>
              <div className="mt-5 h-px w-full bg-linear-to-r from-brand/50 to-transparent" />
              <h3 className="display mt-5 text-xl text-white">{phase.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{phase.body}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </ol>

      <div className="mt-12 text-center">
        <Button href="/work" variant="secondary" withArrow>
          See how it works in detail
        </Button>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------- industries */

function Industries() {
  const industries = services.filter((s) => s.slug !== "ai-chatbots");
  return (
    <Section id="industries" className="border-t border-line bg-ink-2/40">
      <SectionHeading
        eyebrow="Expertise in your industry"
        title={
          <>
            Many industries. <span className="accent-word">One</span> platform.
          </>
        }
        body="Generic tools don't know your business. Tech Vinya brings expertise in each industry it serves, all on one operating system, so your website, your operations and your growth fit how you actually work."
      />

      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {industries.map((industry, i) => (
          <Reveal key={industry.slug} delay={i * 70}>
            <Link
              href={`/services/${industry.slug}`}
              className="card card-lit group flex h-full flex-col p-8 transition hover:-translate-y-1 hover:border-brand/40"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl border border-brand/20 bg-brand/10 text-brand">
                  <Icon name={industry.icon} className="size-5" />
                </span>
                <span className="rounded-full bg-brand px-3 py-1 text-xs font-medium text-ink">
                  {industryLabel}
                </span>
              </div>
              <h3 className="display mt-6 text-2xl text-white">{industry.name}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted">{industry.short}</p>
              <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                Learn more
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        ))}
        <Reveal delay={industries.length * 70}>
          <Link
            href="/beta"
            className="card group flex h-full flex-col justify-between border-dashed p-8 transition hover:-translate-y-1 hover:border-brand/40"
          >
            <div>
              <span className="inline-flex size-12 items-center justify-center rounded-2xl border border-line text-brand">
                <Icon name="spark" className="size-5" />
              </span>
              <h3 className="display mt-6 text-2xl text-white">Your industry</h3>
              <p className="mt-3 leading-relaxed text-muted">
                More industries are on the way. Register and tell us what you do: the ones
                businesses ask for come next.
              </p>
            </div>
            <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-brand">
              Register for the beta
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </Link>
        </Reveal>
      </div>
    </Section>
  );
}

/* --------------------------------------------------------------------- faq */

function Faq() {
  return (
    <Section id="faq" className="border-t border-line bg-ink-2/40">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="display text-4xl text-balance text-white sm:text-5xl">
            Questions about the <span className="accent-word">beta</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Something not covered here? Ask us directly. We answer plainly.
          </p>
          <Button href="/contact" variant="secondary" className="mt-8" withArrow>
            Ask a question
          </Button>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {faqs.map((faq) => (
            <details key={faq.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-lg font-medium text-white transition group-hover:text-brand-soft marker:hidden">
                {faq.q}
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-line text-muted transition duration-300 group-open:rotate-45 group-open:border-brand/50 group-open:bg-brand/10 group-open:text-brand">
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
              <p className="mt-4 max-w-2xl leading-relaxed text-muted">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </Section>
  );
}
