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
    "Tech Vinya is the AI business operating system that builds, runs and grows your business online, from your website to daily operations. Early access opens 1 January 2027.",
  url: env.siteUrl ?? "https://techvinya.com",

  email: env.email ?? "hello@example.com",
  salesEmail: env.salesEmail ?? "sales@example.com",
  /** The registered address. In code, not settings, so it's the same everywhere it's shown. */
  address:
    "Kurla Kainthi, Gaighat, Block Dharampur, Solan (H.P.) 173229, India",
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
    linkedin:
      env.linkedin || "https://www.linkedin.com/in/suraj-kumar-a01507441/",
    x: env.x ?? "",
    github: env.github ?? "",
    instagram: env.instagram || "https://www.instagram.com/tech.vinya/",
    youtube: env.youtube || "https://www.youtube.com/@tech-vinya",
  },
} as const;

/** The beta opens on this day (V1). */
export const launch = {
  iso: "2027-01-01",
  label: "1 January 2027",
  short: "1 Jan 2027",
} as const;

/**
 * The app: Vinya AI Studio, Vinya Dashboard and the docs live on one address, separate from this
 * site. Set NEXT_PUBLIC_APP_URL when it moves.
 */
const appUrl = (
  process.env.NEXT_PUBLIC_APP_URL ?? "https://app.techvinya.com"
).replace(/\/$/, "");
export const app = {
  signIn: `${appUrl}/sign-in`,
  docs: `${appUrl}/docs`,
} as const;

/** The early-access offer, word for word everywhere it appears. No prices, ever. */
export const offer = {
  short: "First month free, no card",
  points: [
    {
      title: "Your first month free",
      body: "Build your website and run your business for a month without paying or adding a card.",
    },
    {
      title: "A discount for six months",
      body: "Stay on after the free month and pay less for your first six months.",
    },
    {
      title: "Help from the people building it",
      body: "Talk to the Tech Vinya team directly, not a ticket queue.",
    },
    {
      title: "Your requests heard",
      body: "Tell us what your business needs. Requests shape what each monthly version brings.",
    },
  ],
} as const;

export const nav = [
  { label: "Product", href: "/#product" },
  { label: "Industries", href: "/services" },
  { label: "Roadmap", href: "/roadmap" },
  { label: "Docs", href: app.docs },
] as const;
