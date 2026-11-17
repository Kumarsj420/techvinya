/**
 * Products TechVinya builds and runs itself, alongside client work.
 *
 * Every claim here is taken from the product's own site and codebase. Keep it
 * that way: no user counts, ratings or revenue figures unless they are real.
 */

export type Product = {
  slug: "crymeart" | "soundeffectpro";
  name: string;
  /** Bare domain, shown in the mock browser bar and on the link. */
  domain: string;
  url: string;
  /** The product's own favicon, copied into public/products. */
  icon: string;
  kind: string;
  tagline: string;
  body: string;
  points: string[];
  stack: string[];
  accent: "cyber" | "ai";
  /** SpotlightCard highlight as an "r, g, b" triplet, matching `accent`. */
  spot: string;
};

export const products: Product[] = [
  {
    slug: "crymeart",
    name: "Cry Me Art",
    domain: "crymeart.com",
    url: "https://crymeart.com",
    icon: "/products/crymeart.svg",
    kind: "Design software",
    tagline: "Personalised art from the moments people never want to lose.",
    body: "Pick a date, a time and a place, and a live editor draws the real night sky for that moment. Star maps are the first collection, built for people buying a gift and for print businesses selling them.",
    points: [
      "Live editor with print-ready 300 DPI PNG and PDF export",
      "Phone and desktop wallpapers from the same designs",
      "Commercial licence for print shops and online sellers",
    ],
    stack: ["Next.js", "PostgreSQL", "Prisma", "D3", "Dodo Payments"],
    accent: "cyber",
    spot: "167, 139, 250",
  },
  {
    slug: "soundeffectpro",
    name: "SoundEffectPro",
    domain: "soundeffectpro.com",
    url: "https://soundeffectpro.com",
    icon: "/products/soundeffectpro.png",
    kind: "Community project",
    tagline: "Meme and viral sound effects, one tap away.",
    body: "A free library of meme, gaming and anime sounds for creators and streamers. Play a sound instantly, download the MP3, or collect favourites into a soundboard to share.",
    points: [
      "Instant playback and free MP3 downloads",
      "Shareable soundboards and an embeddable player",
      "Community uploads, reviewed through moderation",
    ],
    stack: ["Next.js", "MongoDB", "Meilisearch", "Cloudflare R2", "FFmpeg"],
    accent: "ai",
    spot: "251, 191, 36",
  },
];
