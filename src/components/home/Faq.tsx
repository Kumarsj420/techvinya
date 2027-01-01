import { Button, Section } from "@/components/ui";

export type Question = { q: string; a: string };

/** Questions as native disclosure rows (keyboard and screen readers for free), with their schema. */
export function Faq({ questions }: { questions: readonly Question[] }) {
  return (
    <Section
      id="faq"
      className="border-t border-rule bg-panel"
      labelledBy="faq-title"
    >
      <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 id="faq-title" className="display text-4xl sm:text-5xl">
            Questions
          </h2>
          <p className="measure mt-5 text-lg leading-relaxed text-fg-2">
            Something not covered here? Ask us. We answer plainly.
          </p>
          <Button href="/contact" look="secondary" className="mt-8">
            Ask a question
          </Button>
        </div>

        <div className="divide-y divide-rule border-y border-rule">
          {questions.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-lg font-medium marker:hidden [&::-webkit-details-marker]:hidden">
                {item.q}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="size-4 shrink-0 text-fg-2 transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p className="measure pb-6 leading-relaxed text-fg-2">{item.a}</p>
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
            mainEntity: questions.map((f) => ({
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
