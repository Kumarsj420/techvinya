import type { Metadata } from "next";
import { Button, Container, Section, StatusTag } from "@/components/ui";
import { versions } from "@/lib/roadmap";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Roadmap",
  description: `What each monthly version of ${site.name} brings, from early access on 1 January 2027 to mid-2027.`,
  alternates: { canonical: "/roadmap" },
};

export default function RoadmapPage() {
  return (
    <>
      <section className="pt-14 pb-12 sm:pt-20" aria-labelledby="page-title">
        <Container>
          <h1 id="page-title" className="display-xl text-5xl sm:text-6xl">
            Roadmap
          </h1>
          <p className="measure mt-6 text-lg leading-relaxed text-pretty text-fg-2">
            A new version every month. Fixes and improvements ship all the time
            in between. This is our plan, not a promise: dates and contents can
            change, and we update this page each month. What you tell us when
            you apply shapes it.
          </p>
        </Container>
      </section>

      <Section className="pt-0 sm:pt-0" labelledBy="versions-title">
        <h2 id="versions-title" className="sr-only">
          Versions
        </h2>
        <ol className="relative ml-1.5 border-l border-rule">
          {versions.map((v) => (
            <li key={v.name} className="relative pb-14 pl-8 last:pb-0 sm:pl-12">
              <span
                className={`absolute top-1.5 -left-[7px] size-3.5 rounded-full border-2 ${
                  v.status === "open"
                    ? "border-signal bg-signal"
                    : "border-rule bg-page"
                }`}
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-sm font-medium text-fg-2">
                  {v.name}, {v.when}
                </p>
                <StatusTag status={v.status} />
              </div>
              <h3 className="display mt-3 text-2xl sm:text-3xl">{v.title}</h3>
              <ul className="measure mt-4 space-y-2">
                {v.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 leading-relaxed text-fg-2"
                  >
                    <span
                      className="mt-2.5 size-1.5 shrink-0 rounded-full bg-fg-2"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <div className="mt-16 flex flex-col gap-3 sm:flex-row">
          <Button href="/beta" look="apply">
            Apply for early access
          </Button>
          <Button href="/contact" look="secondary">
            Request a feature
          </Button>
        </div>
      </Section>
    </>
  );
}
