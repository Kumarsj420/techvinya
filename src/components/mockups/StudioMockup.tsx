import { VinyaMark } from "../VinyaMark";

/**
 * Vinya AI Studio, drawn in markup: the chat on one side and the website it's writing on the
 * other. Pure HTML and CSS, so it stays crisp at any size and restyles with the tokens. Decorative:
 * the copy around it says what it shows.
 */
export function StudioMockup() {
  return (
    <div
      className="relative mx-auto w-full max-w-md pb-14 sm:max-w-lg lg:max-w-none"
      aria-hidden="true"
    >
      <div className="glow -bottom-10 left-1/2 size-80 -translate-x-1/2 bg-brand" />

      <div className="sweep relative overflow-hidden rounded-2xl border border-line bg-ink-2/95 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.85)]">
        <div className="flex items-center gap-3 border-b border-line bg-surface/60 px-4 py-3">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-line" />
            <span className="size-2.5 rounded-full bg-line" />
            <span className="size-2.5 rounded-full bg-brand opacity-70" />
          </div>
          <div className="flex-1 rounded-md bg-ink/70 px-3 py-1 text-center font-mono text-[10px] text-faint">
            Vinya AI Studio
          </div>
        </div>

        <div className="grid grid-cols-[0.95fr_1.05fr]">
          {/* the chat */}
          <div className="flex flex-col gap-3 border-r border-line p-3.5">
            <p className="ml-auto max-w-[92%] rounded-xl rounded-br-sm bg-brand/12 px-3 py-2 text-[10.5px] leading-relaxed text-body">
              We&apos;re a Shimla travel agency. Himalayan treks, Spiti road trips, honeymoons in
              Manali.
            </p>
            <div className="flex items-start gap-2">
              <VinyaMark className="mt-0.5 size-5 shrink-0" />
              <div className="flex-1 rounded-xl rounded-tl-sm border border-line bg-surface/60 px-3 py-2">
                <p className="text-[10.5px] leading-relaxed text-body">
                  Building your website now.
                </p>
                <ul className="mt-2 space-y-1.5">
                  {[
                    ["Planning your pages", "done"],
                    ["Writing your home page", "done"],
                    ["Drafting sample packages", "now"],
                    ["Finding free photos", "next"],
                  ].map(([step, state]) => (
                    <li key={step} className="flex items-center gap-1.5 text-[9.5px]">
                      <span
                        className={`inline-flex size-3 items-center justify-center rounded-full ${
                          state === "done"
                            ? "bg-brand/20 text-brand"
                            : state === "now"
                              ? "border border-brand/60"
                              : "border border-line"
                        }`}
                      >
                        {state === "done" ? (
                          <svg
                            viewBox="0 0 24 24"
                            className="size-2"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                          >
                            <path d="m4.5 12.5 5 5 10-11" />
                          </svg>
                        ) : state === "now" ? (
                          <span className="size-1 rounded-full bg-brand pulse-ring text-brand" />
                        ) : null}
                      </span>
                      <span className={state === "next" ? "text-faint" : "text-muted"}>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-auto rounded-xl border border-line bg-ink/60 px-3 py-2 text-[10px] text-faint">
              Make the header teal and add a reviews section…
            </div>
          </div>

          {/* the website it's writing */}
          <div className="bg-[#f6f3ee] p-3">
            <div className="flex items-center justify-between">
              <span className="font-serif text-[11px] text-[#1f2a2e] italic">Himalaya Trails</span>
              <span className="rounded-full bg-[#0f5c57] px-2 py-0.5 text-[7.5px] font-semibold text-white">
                Enquire
              </span>
            </div>
            <div className="mt-2.5 rounded-lg bg-linear-to-br from-[#0f5c57] to-[#2c8a7c] p-3">
              <p className="display text-[13px] leading-tight text-white">
                Treks from Shimla, planned by locals
              </p>
              <p className="mt-1 text-[8px] text-white/80">Spiti · Kinnaur · Manali</p>
            </div>
            <p className="mt-3 text-[9px] font-semibold text-[#1f2a2e]">Popular trips</p>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              {[
                ["Spiti road trip", "7 days"],
                ["Hampta Pass trek", "5 days"],
              ].map(([trip, days]) => (
                <div
                  key={trip}
                  className="overflow-hidden rounded-md border border-[#e4ddd2] bg-white"
                >
                  <div className="h-9 bg-linear-to-br from-[#c9b79c] to-[#8aa39b]" />
                  <div className="p-1.5">
                    <span className="rounded-sm bg-[#fde68a] px-1 text-[6.5px] font-semibold text-[#713f12]">
                      Sample
                    </span>
                    <p className="mt-1 text-[8px] font-semibold text-[#1f2a2e]">{trip}</p>
                    <p className="text-[7px] text-[#5f6b6d]">{days}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* hanging card: what happens after launch */}
      <div
        className="animate-float absolute right-0 -bottom-2 w-56 sm:-right-6"
        style={{ animationDelay: "1.2s" }}
      >
        <div className="card card-lit p-3.5 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.95)]">
          <p className="font-mono text-[9px] tracking-[0.16em] text-brand uppercase">New enquiry</p>
          <p className="mt-1.5 text-[11px] font-medium text-white">
            Spiti road trip · 4 travellers
          </p>
          <p className="mt-0.5 text-[10px] text-faint">From your Spiti campaign page</p>
        </div>
      </div>
    </div>
  );
}
