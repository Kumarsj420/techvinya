import Link from "next/link";
import type { Metadata } from "next";
import { Container, Section, SectionHeading, Button, Badge, Eyebrow } from "@/components/ui";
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
  title: `${site.name}: ${site.tagline}`,
  description: site.description,
  alternates: { canonical: "/" },
};

const vinyaPoints = [
  "Writes your whole website from one description",
  "Changes anything you ask, in your own words",
  "Knows how your industry works, whichever it is",
  "Marks every example, and never publishes without you",
];

const faqs = [
  {
    q: "When does TechVinya launch?",
    a: `On ${launch.label}. Businesses registered for the beta get early access before then, in the order they register.`,
  },
  {
    q: "What do early registrants get?",
    a: "A big discount when TechVinya launches, early access to the beta, and a direct line to the team building it. Register now to keep your place.",
  },
  {
    q: "Which businesses is it for?",
    a: "TechVinya is being built for several industries at once: travel businesses, health practices, schools and educators, online stores and security firms, with more on the way. If you run another kind of business, register anyway and tell us about it.",
  },
  {
    q: "Do I need technical skills?",
    a: "No. You describe your business in plain words and Vinya AI builds the website. You change it by asking, or by clicking on what you want to change.",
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
                Something <span className="accent-word">big</span> is coming for your business
                website.
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted text-pretty">
                We&apos;re putting the finishing touches on TechVinya: describe your business and
                Vinya AI builds your website, then keeps it healthy, runs your daily work and helps
                you grow. For travel, health, education, e-commerce, security and more, from{" "}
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
    ["Travel, health, education, e-commerce and more", "Multi-industry"],
    ["Built by", "Vinya AI"],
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
            The AI that builds your website <span className="accent-word">with</span> you
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted text-pretty">
            Vinya AI is the assistant at the heart of TechVinya. It&apos;s trained for specific
            industries, so it already knows what your website needs. Tell it about your business,
            watch it plan, write and fill in your pages, and keep talking to change anything.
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
        eyebrow="One platform"
        title={
          <>
            Build it, look after it, run it, <span className="accent-word">grow</span> it
          </>
        }
        body="Most websites stop at launch. TechVinya is built for everything after: the website, the care it needs, the daily work behind it, and the growth it brings."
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
            From a description to a <span className="accent-word">live</span> website
          </>
        }
        body="No templates to fill in and no developer to brief. You talk, Vinya AI builds, and you decide what goes live."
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
        eyebrow="Trained for your industry"
        title={
          <>
            Many industries. <span className="accent-word">One</span> platform.
          </>
        }
        body="A generic website builder doesn't know your business. TechVinya is trained for each industry it serves, all on one platform, so the website and the tools behind it fit how you actually work."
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
                businesses ask for are trained next.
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
