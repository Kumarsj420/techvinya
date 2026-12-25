import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";

/*
 * Fonts are self-hosted from src/fonts rather than pulled with
 * `next/font/google`. The Google loader downloads font files at build time, so
 * any machine or CI runner without egress to fonts.gstatic.com fails the build
 * with "Can't resolve @vercel/turbopack-next/internal/font/google/font".
 * Serving them from the repo makes the build hermetic — and removes a
 * third-party request at runtime.
 */

const geistSans = localFont({
  src: "../fonts/Geist-Variable.woff2",
  variable: "--font-brand-sans",
  weight: "100 900",
  display: "swap",
});

/* Headlines: Bricolage Grotesque, set large and tight (docs/redesign-plan.md §3). */
const display = localFont({
  src: "../fonts/BricolageGrotesque-Variable.woff2",
  variable: "--font-brand-display",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "AI business operating system",
    "AI business OS",
    "AI operating system for business",
    "run your business with AI",
    "grow your business with AI",
    "AI business operations",
    "AI CRM",
    "AI website builder",
    "AI for travel agencies",
    "Vinya AI",
    "Tech Vinya",
    "TechVinya",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#f6f8fa",
  colorScheme: "light",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  description: site.description,
  email: site.email,
  foundingDate: String(site.founded),
  address: { "@type": "PostalAddress", ...site.postalAddress },
  sameAs: Object.values(site.socials).filter(Boolean),
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: site.email,
    availableLanguage: ["English", "Hindi"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${display.variable}`}>
      <body className="relative font-sans antialiased">
        {/* The brand light behind the top of every page, for the glass to refract. */}
        <div
          aria-hidden="true"
          className="mesh pointer-events-none absolute inset-x-0 top-0 -z-10 h-[56rem]"
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-action focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-on-action"
        >
          Skip to content
        </a>

        <Header />
        <main id="main" className="pt-17">
          {children}
        </main>
        <Footer />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </body>
    </html>
  );
}
