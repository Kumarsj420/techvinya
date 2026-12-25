import Link from "next/link";
import { Logo } from "./Logo";
import { app, site } from "@/lib/site";
import { industries } from "@/lib/services";

/** Only the networks with a URL configured are rendered. */
const socials = [
  {
    label: "LinkedIn",
    href: site.socials.linkedin,
    path: "M6.94 8.5V19H3.6V8.5zM5.27 3.5a1.94 1.94 0 1 1 0 3.88 1.94 1.94 0 0 1 0-3.88M20.4 19h-3.34v-5.5c0-1.4-.5-2.35-1.75-2.35-.95 0-1.52.64-1.77 1.27-.09.22-.11.53-.11.85V19H10.1s.04-9.5 0-10.5h3.33v1.49c.44-.69 1.24-1.67 3.02-1.67 2.2 0 3.85 1.44 3.85 4.54z",
  },
  {
    label: "X",
    href: site.socials.x,
    path: "M17.2 3h3.3l-7.2 8.2L21.7 21h-6.6l-4.3-5.6L5.7 21H2.4l7.7-8.8L2.6 3h6.8l3.9 5.2zm-1.2 16h1.8L8.1 4.9H6.2z",
  },
  {
    label: "GitHub",
    href: site.socials.github,
    path: "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48l-.01-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85l-.01 2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2",
  },
  {
    label: "Instagram",
    href: site.socials.instagram,
    // Drawn with holes (even-odd): the frame, the lens ring and the flash.
    evenOdd: true,
    path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.25-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z",
  },
  {
    label: "YouTube",
    href: site.socials.youtube,
    // The play button is a hole in the rounded screen (even-odd).
    evenOdd: true,
    path: "M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9A28 28 0 0 0 2 12a28 28 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.4-4.8zM10 15V9l5.2 3z",
  },
];

const socialLinks = socials.filter((s) => s.href);

const product = [
  { label: "Vinya AI Studio", href: "/#product" },
  { label: "Vinya Dashboard", href: "/#product" },
  { label: "Vinya AI", href: "/services/ai-chatbots" },
  { label: "How it works", href: "/work" },
  { label: "Roadmap", href: "/roadmap" },
  { label: "Docs", href: app.docs },
];

const company = [
  { label: "Apply for early access", href: "/beta" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export function Footer() {
  return (
    <footer className="band-ink">
      <div className="container-x py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-fg-2">
              The AI business operating system. {site.slogan}.
            </p>
            {socialLinks.length > 0 ? (
              <div className="mt-6 flex gap-2">
                {socialLinks.map((social) => (
                  <SocialLink
                    key={social.label}
                    href={social.href}
                    label={social.label}
                  >
                    <path
                      d={social.path}
                      fillRule={"evenOdd" in social ? "evenodd" : undefined}
                    />
                  </SocialLink>
                ))}
              </div>
            ) : null}
          </div>

          <FooterColumn title="Product">
            {product.map((p) => (
              <FooterLink key={p.label} href={p.href}>
                {p.label}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Industries">
            {industries.map((s) => (
              <FooterLink key={s.slug} href={`/services/${s.slug}`}>
                {s.name}
                {s.status !== "open" ? (
                  <span className="ml-1.5 text-xs text-fg-2/80">
                    ({s.status === "next" ? "next" : "later"})
                  </span>
                ) : null}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Company">
            {company.map((c) => (
              <FooterLink key={c.href} href={c.href}>
                {c.label}
              </FooterLink>
            ))}
            <li className="pt-2">
              <a
                href={`mailto:${site.email}`}
                className="text-sm text-fg-2 hover:text-fg"
              >
                {site.email}
              </a>
            </li>
          </FooterColumn>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-rule pt-7 text-sm text-fg-2 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}
          </p>
          <address className="not-italic">{site.address}</address>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-fg">{title}</h2>
      <ul className="mt-4 space-y-1">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const className =
    "inline-flex min-h-9 items-center text-sm text-fg-2 hover:text-fg";
  return (
    <li>
      {/^https?:/.test(href) ? (
        <a href={href} className={className}>
          {children}
        </a>
      ) : (
        <Link href={href} className={className}>
          {children}
        </Link>
      )}
    </li>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex size-11 items-center justify-center rounded-full border border-rule text-fg-2 hover:border-fg-2 hover:text-fg"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-4.5"
        aria-hidden="true"
      >
        {children}
      </svg>
    </a>
  );
}
