"use client";

import Image from "next/image";
import { useState } from "react";
import trip from "../../../public/screens/trip-hero.png";
import tripPhone from "../../../public/screens/trip-phone.png";

/** The brief a real travel business typed; the trip page below was built from it. */
const BRIEF =
  "Blue Sky Holidays. A tour operator in Shimla planning Himalayan trips.";

/**
 * The page's one moment (docs/redesign-plan.md §5): a brief is typed, the real trip page built
 * from it rises, and an enquiry from that page arrives. CSS runs it, so it plays without scripts;
 * reduced motion shows the finished frame. Replay restarts it by remounting.
 */
export function HeroStage() {
  const [run, setRun] = useState(0);
  return (
    <div className="relative">
      <figure
        key={run}
        className="hero-run relative"
        aria-label="Vinya AI building a trip page"
      >
        <div className="step-rise rounded-2xl border border-rule bg-panel p-4 shadow-sm sm:max-w-md">
          <p className="text-xs font-medium text-fg-2">
            Describe your business
          </p>
          <p className="mt-2 text-sm leading-relaxed text-fg sm:text-base">
            <span
              className="step-type inline-block"
              style={{ animationDelay: "0.4s" }}
            >
              {BRIEF}
            </span>
            <span
              className="caret ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-fg"
              aria-hidden="true"
            />
          </p>
        </div>

        <div
          className="step-rise screen-frame relative mt-4 sm:-mt-6 sm:ml-12"
          style={{ animationDelay: "2.8s" }}
        >
          {/* The same page as a phone shows it on small screens, so its words stay readable. */}
          <div className="aspect-[4/5] overflow-hidden sm:hidden">
            <Image
              src={tripPhone}
              alt="The trip page Vinya AI built, on a phone: Kashmir houseboats, its price and dates"
              sizes="100vw"
              className="h-auto w-full"
              priority
            />
          </div>
          <Image
            src={trip}
            alt="The trip page Vinya AI built: Kashmir houseboats, its dates and prices, and an Enquire now button"
            sizes="(min-width: 1024px) 40rem, 100vw"
            className="hidden h-auto w-full sm:block"
            priority
          />
        </div>

        <div
          className="step-rise band-ink absolute -bottom-6 left-3 w-64 rounded-xl p-4 shadow-xl sm:left-0"
          style={{ animationDelay: "4.4s" }}
          role="img"
          aria-label="A new enquiry from Ravi Menon arrives in Vinya Dashboard"
        >
          <p className="flex items-center gap-2 text-xs font-medium text-signal">
            <span
              className="size-2 rounded-full bg-signal"
              aria-hidden="true"
            />
            New enquiry
          </p>
          <p className="mt-2 text-sm font-semibold">Ravi Menon</p>
          <p className="text-sm text-fg-2">Kashmir houseboats 2N/3D</p>
        </div>
      </figure>

      <button
        type="button"
        onClick={() => setRun((n) => n + 1)}
        className="mt-10 ml-auto flex min-h-11 items-center px-2 text-sm font-medium text-fg-2 underline-offset-4 hover:text-fg hover:underline"
      >
        Replay
      </button>
    </div>
  );
}
