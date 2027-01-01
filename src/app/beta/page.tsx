import type { Metadata } from "next";
import Link from "next/link";
import { BetaForm } from "@/components/BetaForm";
import { Container } from "@/components/ui";
import { launch, offer, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Apply for early access",
  description: `Apply for early access to ${site.name}, opening ${launch.label}. ${offer.short}, then a discount for six months.`,
  alternates: { canonical: "/beta" },
};

export default function BetaPage() {
  return (
    <section className="py-14 sm:py-20" aria-labelledby="apply-title">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <h1 id="apply-title" className="display-xl text-5xl sm:text-6xl">
            Apply for early access
          </h1>
          <p className="measure mt-6 text-lg leading-relaxed text-pretty text-fg-2">
            Tech Vinya opens on {launch.label}, starting with travel businesses.
            Places are limited so that every early business gets real help: a
            person reads each application and replies within two working days.
          </p>

          <dl className="mt-10 space-y-6">
            {offer.points.map((p) => (
              <div key={p.title} className="border-t border-rule pt-4">
                <dt className="font-semibold">{p.title}</dt>
                <dd className="mt-1 leading-relaxed text-fg-2">{p.body}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-10 text-sm leading-relaxed text-fg-2">
            Not a travel business? Apply anyway: we&apos;ll tell you when your
            industry opens. See the{" "}
            <Link
              href="/roadmap"
              className="text-link underline underline-offset-2"
            >
              roadmap
            </Link>
            . During the beta, free accounts that don&apos;t continue may be
            deleted after the free month; the{" "}
            <Link
              href="/terms#beta"
              className="text-link underline underline-offset-2"
            >
              terms
            </Link>{" "}
            explain how.
          </p>
        </div>

        <BetaForm />
      </Container>
    </section>
  );
}
