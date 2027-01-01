import { Container } from "./ui";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <section
        className="border-b border-rule py-14 sm:py-20"
        aria-labelledby="page-title"
      >
        <Container>
          <h1 id="page-title" className="display-xl text-5xl sm:text-6xl">
            {title}
          </h1>
          <p className="mt-4 text-sm text-fg-2">Last updated {updated}</p>
        </Container>
      </section>

      <Container>
        <div className="max-w-3xl space-y-8 py-14 sm:py-20 [&_a]:text-link [&_a]:underline [&_a]:underline-offset-2 [&_h2]:scroll-mt-24 [&_h2]:text-xl [&_h2]:font-semibold [&_li]:text-fg-2 [&_p]:leading-relaxed [&_p]:text-fg-2 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
          {children}
        </div>
      </Container>
    </>
  );
}
