import Link from "next/link";

/*
 * The site's few building blocks (docs/redesign-plan.md §3). Colours are roles (fg, fg-2, rule,
 * action), so each part works on the paper page and inside an ink band.
 */

export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`container-x ${className}`}>{children}</div>;
}

export function Section({
  children,
  className = "",
  id,
  ink = false,
  labelledBy,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  /** Shown on ink, where the product itself is on display. */
  ink?: boolean;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`py-20 sm:py-28 ${ink ? "band-ink" : ""} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  id,
  title,
  body,
  className = "",
}: {
  id?: string;
  title: React.ReactNode;
  body?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`measure ${className}`}>
      <h2 id={id} className="display text-4xl sm:text-5xl">
        {title}
      </h2>
      {body ? (
        <p className="mt-5 text-lg leading-relaxed text-pretty text-fg-2">
          {body}
        </p>
      ) : null}
    </div>
  );
}

const buttonBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors duration-200";

const buttonLooks = {
  primary: "bg-action text-on-action hover:opacity-90",
  /** Every "Apply for early access": white with the gradient ring (owner, 2026-12-25). */
  apply: "apply-ring",
  secondary: "border border-rule text-fg hover:border-fg",
} as const;

export function Button({
  href,
  children,
  look = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  look?: keyof typeof buttonLooks;
  className?: string;
}) {
  const classes = `${buttonBase} ${buttonLooks[look]} ${className}`;
  // Links to the app are another site: a plain anchor, no client navigation.
  if (/^https?:/.test(href))
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

/** "Open from 1 Jan 2027", "Next", "Later": where something stands on the roadmap. */
export function StatusTag({ status }: { status: "open" | "next" | "later" }) {
  const words = {
    open: "Open in the beta",
    next: "Next",
    later: "Later",
  } as const;
  const look =
    status === "open"
      ? "bg-action text-on-action"
      : status === "next"
        ? "border border-fg text-fg"
        : "border border-rule text-fg-2";
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${look}`}
    >
      {words[status]}
    </span>
  );
}

/**
 * One bento tile: a soft grey card on the white page, liquid glass inside an ink band. Spans come from the
 * grid's caller, so each layout chooses its own rhythm.
 */
export function BentoTile({
  children,
  className = "",
  ink = false,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  ink?: boolean;
  as?: "div" | "article" | "li";
}) {
  return (
    <Tag
      className={`overflow-hidden rounded-3xl ${ink ? "glass-ink" : "border border-rule/70 bg-paper"} ${className}`}
    >
      {children}
    </Tag>
  );
}
