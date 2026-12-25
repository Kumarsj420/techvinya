import { Button, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-36" aria-labelledby="page-title">
      <Container>
        <h1 id="page-title" className="display-xl text-5xl sm:text-6xl">
          That page doesn&apos;t exist
        </h1>
        <p className="measure mt-5 text-lg text-fg-2">
          The link may be out of date. Start from the home page, or see which
          industries are open.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button href="/">Go to the home page</Button>
          <Button href="/services" look="secondary">
            See industries
          </Button>
        </div>
      </Container>
    </section>
  );
}
