/**
 * The browser frame mockups sit in. Pure markup and CSS, so it stays crisp at any size and
 * restyles with the design tokens.
 */

/* --------------------------------------------------------- browser chrome */

export function BrowserChrome({
  children,
  label = "app.techvinya.com",
  className = "",
  accent = "brand",
}: {
  children: React.ReactNode;
  label?: string;
  className?: string;
  accent?: "brand" | "medical" | "cyber" | "ai";
}) {
  const dot = {
    brand: "bg-brand",
    medical: "bg-medical",
    cyber: "bg-cyber",
    ai: "bg-ai",
  }[accent];

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-line bg-ink-2/95 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.85)] backdrop-blur-xl ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-line bg-surface/60 px-4 py-3">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <span className={`size-2.5 rounded-full ${dot} opacity-70`} />
        </div>
        <div className="flex-1 rounded-md bg-ink/70 px-3 py-1 text-center font-mono text-[10px] text-faint">
          {label}
        </div>
      </div>
      {children}
    </div>
  );
}
