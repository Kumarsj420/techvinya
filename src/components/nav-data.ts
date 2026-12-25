import {
  Airplane,
  BookOpen,
  GraduationCap,
  Heartbeat,
  MapTrifold,
  MagicWand,
  Path,
  Sparkle,
  SquaresFour,
  Storefront,
  type Icon,
} from "@phosphor-icons/react";
import { industries } from "@/lib/services";
import { app } from "@/lib/site";

export type NavItem = {
  label: string;
  href: string;
  description: string;
  icon: Icon;
  status?: "open" | "next" | "later";
};

/** The header's Product menu. */
export const productItems: NavItem[] = [
  {
    label: "Vinya AI Studio",
    href: "/#product",
    description: "Builds your website from a description",
    icon: MagicWand,
  },
  {
    label: "Vinya Dashboard",
    href: "/#product",
    description: "Runs enquiries, quotes, bookings and growth",
    icon: SquaresFour,
  },
  {
    label: "Vinya AI",
    href: "/services/ai-chatbots",
    description: "The AI inside both apps",
    icon: Sparkle,
  },
  {
    label: "How it works",
    href: "/work",
    description: "From a description to a running business",
    icon: Path,
  },
];

const industryIcons: Record<string, Icon> = {
  travel: Airplane,
  education: GraduationCap,
  medical: Heartbeat,
  ecommerce: Storefront,
};

/** The header's Industries menu, in roadmap order, from the same data as the pages. */
export const industryItems: NavItem[] = industries.map((industry) => ({
  label: industry.name,
  href: `/services/${industry.slug}`,
  description:
    industry.status === "open"
      ? "Open from 1 January 2027"
      : industry.status === "next"
        ? "The next industry to open"
        : "Opens later in 2027",
  icon: industryIcons[industry.slug] ?? Storefront,
  status: industry.status,
}));

/** Plain links beside the menus. */
export const plainLinks = [
  { label: "Roadmap", href: "/roadmap", icon: MapTrifold },
  { label: "Docs", href: app.docs, icon: BookOpen },
] as const;
