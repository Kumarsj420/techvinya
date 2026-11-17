import type { Metadata } from "next";
import { BetaSignup } from "@/components/sections/BetaSignup";
import { launch, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Register for the beta",
  description: `Register your business for the ${site.name} beta. Launching ${launch.label}; early registrants get early access and a big launch discount.`,
  alternates: { canonical: "/beta" },
};

export default function BetaPage() {
  return <BetaSignup id="register" heading="h1" />;
}
