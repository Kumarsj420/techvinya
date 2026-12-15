import { BetaForm } from "@/components/BetaForm";
import { Check } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { Eyebrow, Section } from "@/components/ui";
import { SectionBackdrop } from "@/components/fx/Backdrop";
import { perks } from "@/lib/beta";
import { launch } from "@/lib/site";

/** The beta registration: why to register now, and the form. On the home page and /beta. */
export function BetaSignup({
  id = "beta",
  heading = "h2",
  defaultType,
}: {
  id?: string;
  heading?: "h1" | "h2";
  defaultType?: string;
}) {
  const Heading = heading;
  return (
    <Section id={id} className="border-t border-line">
      <SectionBackdrop color="#01fff6" />
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <Eyebrow>Beta registration</Eyebrow>
          <Heading className="display text-4xl text-balance text-white sm:text-5xl">
            Register now. Launching <span className="accent-word">{launch.label}</span>.
          </Heading>
          <p className="mt-5 text-lg leading-relaxed text-muted text-pretty">
            Tech Vinya opens on {launch.label}. Register your business for the beta today: early
            registrants get early access and a big discount at launch.
          </p>
          <ul className="mt-9 space-y-5">
            {perks.map((perk, i) => (
              <Reveal key={perk.title} as="li" delay={i * 60} className="flex gap-4">
                <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-brand/30 bg-brand/10 text-brand">
                  <Check className="size-4" />
                </span>
                <div>
                  <p className="font-medium text-white">{perk.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{perk.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal delay={120}>
          <BetaForm {...(defaultType ? { defaultType } : {})} />
        </Reveal>
      </div>
    </Section>
  );
}
