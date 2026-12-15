/**
 * Site-wide configuration.
 *
 * Email addresses and social links are read from NEXT_PUBLIC_* environment
 * variables so they can be changed without a code change. No phone number is
 * published. The postal address is set here, so every page shows the same one.
 *
 * These values are NOT secrets. Anything prefixed NEXT_PUBLIC_ is inlined into
 * the JavaScript bundle and rendered into the HTML — that is the point, since
 * the site publishes them. Genuine secrets (RESEND_API_KEY) are read server-side
 * only, in src/app/api/contact/route.ts, and must never gain that prefix.
 *
 * Fallbacks are deliberately obvious placeholders: a missing variable should be
 * visible on the page, not silently wrong.
 */

const env = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
  salesEmail: process.env.NEXT_PUBLIC_SALES_EMAIL,
  linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN,
  x: process.env.NEXT_PUBLIC_SOCIAL_X,
  github: process.env.NEXT_PUBLIC_SOCIAL_GITHUB,
  instagram: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM,
  youtube: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE,
};

export const site = {
  name: "Tech Vinya",
  legalName: "TechVinya Technologies",
  /** The category we name. Used in page titles. */
  tagline: "The AI business operating system",
  /** The line for buyers. */
  slogan: "The AI partner that builds, runs and grows your business online",
  description:
    "Tech Vinya is the AI business operating system that builds, runs and grows your business online, from your website to daily operations. Beta opens 1 January 2027.",
  url: env.siteUrl ?? "https://techvinya.com",

  email: env.email ?? "hello@example.com",
  salesEmail: env.salesEmail ?? "sales@example.com",
  /** The registered address. In code, not settings, so it's the same everywhere it's shown. */
  address: "Kurla Kainthi, Gaighat, Block Dharampur, Solan (H.P.) 173229, India",
  postalAddress: {
    streetAddress: "Kurla Kainthi, Gaighat, Block Dharampur",
    addressLocality: "Solan",
    addressRegion: "Himachal Pradesh",
    postalCode: "173229",
    addressCountry: "IN",
  },

  founded: 2026,
  /*
   * Empty string means "no account yet" — the footer hides the icon and the
   * schema.org sameAs list drops it. Set the matching NEXT_PUBLIC_SOCIAL_*
   * variable and the link reappears with no code change.
   */
  socials: {
    // The founder's own profile until Tech Vinya has a company page.
    linkedin: env.linkedin || "https://www.linkedin.com/in/suraj-kumar-a01507441/",
    x: env.x ?? "",
    github: env.github ?? "",
    instagram: env.instagram || "https://www.instagram.com/tech.vinya/",
    youtube: env.youtube || "https://www.youtube.com/@tech-vinya",
  },
} as const;

/** The public launch. Beta registrants hear first and get the early-registration discount. */
export const launch = {
  iso: "2027-01-01",
  label: "1 January 2027",
} as const;

export const nav = [
  { label: "Platform", href: "/#platform" },
  { label: "Vinya AI", href: "/services/ai-chatbots" },
  { label: "Industries", href: "/services" },
  { label: "How it works", href: "/work" },
  { label: "About", href: "/about" },
] as const;
