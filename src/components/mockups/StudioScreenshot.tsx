import Image from "next/image";
import { BrowserChrome } from "./Screens";

/** Vinya AI Studio as it really looks: the chat beside the website it's writing. */
export function StudioScreenshot() {
  return (
    <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
      <div
        className="glow -bottom-10 left-1/2 size-80 -translate-x-1/2 bg-brand"
        aria-hidden="true"
      />
      <p className="relative mb-3 inline-flex items-center gap-2.5 rounded-full border border-brand/30 bg-brand/8 py-1.5 pr-3.5 pl-3 font-mono text-[11px] tracking-[0.16em] text-brand-soft uppercase backdrop-blur-sm">
        <span
          className="relative inline-flex size-2 rounded-full bg-brand text-brand pulse-ring"
          aria-hidden="true"
        />
        Currently in development
      </p>
      <BrowserChrome label="Vinya AI Studio" className="relative">
        <Image
          src="/screens/vinya-ai-studio.jpg"
          alt="Vinya AI Studio: the chat on the left, and on the right the travel website it wrote, headed “Kerala backwaters and hill stations, from Kochi”."
          width={2000}
          height={1094}
          sizes="(min-width: 1024px) 640px, 100vw"
          priority
          className="h-auto w-full"
        />
      </BrowserChrome>
    </div>
  );
}
