import Image from "next/image";
import { Section, SectionHeading, Pill } from "@/components/ui";
import { ArrowRight, Check } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SectionBackdrop } from "@/components/fx/Backdrop";
import { SpotlightCard } from "@/components/fx/SpotlightCard";
import { BrowserChrome } from "@/components/mockups/Screens";
import { products, type Product } from "@/lib/products";

const accentText = { cyber: "text-cyber", ai: "text-ai" } as const;
const accentBorder = { cyber: "hover:border-cyber/40", ai: "hover:border-ai/40" } as const;

const screens = { crymeart: StarMapScreen, soundeffectpro: SoundboardScreen } as const;

export function Products() {
  return (
    <Section id="products" className="border-b border-line">
      <SectionBackdrop color="#a78bfa" />
      <SectionHeading
        eyebrow="Made in-house"
        title={
          <>
            Fresh out of the TechVinya <span className="accent-word">lab</span>
          </>
        }
        body={
          <>
            <span className="font-medium text-white">Imagined. Engineered. Unleashed.</span> The
            ideas we couldn&apos;t stop thinking about, so we built them ourselves.
          </>
        }
        align="center"
      />

      <div className="mt-14 space-y-5">
        {products.map((product, i) => (
          <Reveal key={product.slug} delay={i * 80}>
            <ProductCard product={product} flip={i % 2 === 1} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function ProductCard({ product, flip }: { product: Product; flip: boolean }) {
  const Screen = screens[product.slug];

  return (
    <SpotlightCard
      as="article"
      color={product.spot}
      className={`card grid items-center gap-8 p-6 transition hover:-translate-y-1 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10 ${accentBorder[product.accent]}`}
    >
      {/* Alternate sides on desktop so the two rows don't read as a table. */}
      <a
        href={product.url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className={`block ${flip ? "lg:order-last" : ""}`}
      >
        <BrowserChrome label={product.domain} accent={product.accent}>
          <Screen />
        </BrowserChrome>
      </a>

      <div>
        <a
          href={product.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group/name inline-flex items-center gap-4"
        >
          <span className="inline-flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-line bg-ink/70 p-2">
            <Image
              src={product.icon}
              alt=""
              width={40}
              height={40}
              unoptimized
              className="size-full object-contain"
            />
          </span>
          <span>
            <span
              className={`block font-mono text-[11px] tracking-[0.18em] uppercase ${accentText[product.accent]}`}
            >
              {product.kind}
            </span>
            <h3 className="display mt-1 text-2xl text-white transition-colors group-hover/name:text-brand-soft sm:text-3xl">
              {product.name}
            </h3>
          </span>
          <span className="sr-only">(opens in a new tab)</span>
        </a>

        <p className="mt-6 text-lg text-body text-pretty">{product.tagline}</p>
        <p className="mt-3 leading-relaxed text-muted">{product.body}</p>

        <ul className="mt-6 space-y-3">
          {product.points.map((point) => (
            <li key={point} className="flex gap-3 text-sm text-muted">
              <Check className={`mt-0.5 size-4 shrink-0 ${accentText[product.accent]}`} />
              {point}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap gap-2">
          {product.stack.map((tech) => (
            <Pill key={tech}>{tech}</Pill>
          ))}
        </div>

        <a
          href={product.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-line bg-surface/50 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/50 hover:bg-surface"
        >
          Visit {product.domain}
          <ArrowRight className="size-4 transition-transform duration-300 group-hover/link:translate-x-1" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </SpotlightCard>
  );
}

/* ---------------------------------------------------------------- screens */

// Fixed positions so the server and client render the same sky.
const stars = [
  [22, 30, 1.1], [34, 18, 0.7], [47, 26, 1.4], [61, 16, 0.8], [72, 31, 1.2],
  [80, 46, 0.7], [69, 58, 1.5], [55, 49, 0.9], [41, 61, 1.2], [28, 52, 0.8],
  [18, 66, 1.0], [36, 78, 0.7], [52, 72, 1.3], [66, 80, 0.8], [77, 68, 1.0],
  [45, 40, 0.6], [58, 34, 0.7], [30, 40, 0.6], [62, 66, 0.6], [24, 44, 0.9],
] as const;

const constellation = "22,30 47,26 55,49 41,61 28,52 22,30";

function StarMapScreen() {
  const fields = [
    { label: "Date", value: "14 Feb 2026" },
    { label: "Time", value: "21:30" },
    { label: "Place", value: "Shimla, India" },
  ];

  return (
    <div className="grid grid-cols-[1fr_1.1fr] gap-4 p-4 sm:p-5">
      {/* poster */}
      <div className="rounded-xl border border-cyber/25 bg-ink p-3">
        <svg viewBox="0 0 100 100" className="w-full" aria-hidden="true">
          <circle cx="50" cy="50" r="46" className="fill-surface/60 stroke-cyber/40" strokeWidth="0.6" />
          <circle cx="50" cy="50" r="30" fill="none" className="stroke-line" strokeWidth="0.4" />
          <polyline
            points={constellation}
            fill="none"
            className="stroke-cyber/50"
            strokeWidth="0.5"
          />
          {stars.map(([cx, cy, r], i) => (
            <circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r={r}
              className="twinkle fill-white"
              style={{ animationDelay: `${(i % 5) * 0.7}s` }}
            />
          ))}
        </svg>
        <p className="mt-2.5 text-center font-serif text-[11px] text-white italic">
          The night we met
        </p>
        <p className="mt-0.5 text-center font-mono text-[8px] tracking-wider text-faint">
          31.10°N · 77.17°E
        </p>
      </div>

      {/* editor panel */}
      <div className="flex flex-col gap-2">
        {fields.map((field) => (
          <div key={field.label} className="rounded-lg border border-line bg-surface/50 px-3 py-2">
            <p className="text-[9px] tracking-wider text-faint uppercase">{field.label}</p>
            <p className="text-xs font-medium text-white">{field.value}</p>
          </div>
        ))}
        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
          <p className="font-mono text-[10px] whitespace-nowrap text-muted">
            300 DPI<span className="hidden sm:inline"> · PNG + PDF</span>
          </p>
          <span className="rounded-lg bg-cyber px-3 py-2 text-[11px] font-semibold text-ink">
            Download
          </span>
        </div>
      </div>
    </div>
  );
}

function SoundboardScreen() {
  const sounds = [
    { label: "Vine boom", color: "bg-ai" },
    { label: "Bruh", color: "bg-travel" },
    { label: "Airhorn", color: "bg-cyber" },
    { label: "Sad violin", color: "bg-medical" },
    { label: "Record scratch", color: "bg-accent" },
    { label: "Ta-da", color: "bg-ai" },
  ];
  const wave = [30, 55, 80, 45, 95, 60, 35, 70, 90, 50, 25, 65, 85, 40, 60, 30, 75, 45];

  return (
    <div className="p-4 sm:p-5">
      {/* search */}
      <div className="flex items-center gap-2 rounded-xl border border-line bg-surface/70 p-2">
        <div className="flex-1 rounded-lg bg-ink/60 px-3 py-2">
          <p className="text-xs text-faint">Search meme sounds…</p>
        </div>
        <span className="rounded-lg bg-ai px-3 py-2 text-[11px] font-semibold text-ink">Search</span>
      </div>

      {/* sound buttons */}
      <div className="mt-4 grid grid-cols-3 gap-3">
        {sounds.map((sound) => (
          <div key={sound.label} className="flex flex-col items-center gap-2">
            <span
              className={`size-11 rounded-full ${sound.color} shadow-[inset_0_-5px_0_rgba(0,0,0,0.28),0_6px_14px_-6px_rgba(0,0,0,0.9)]`}
            />
            <p className="w-full truncate text-center text-[10px] text-muted">{sound.label}</p>
          </div>
        ))}
      </div>

      {/* now playing */}
      <div className="mt-4 flex items-center gap-3 rounded-xl border border-ai/30 bg-ai/8 p-3">
        <span className="relative inline-flex size-1.5 shrink-0 rounded-full bg-ai text-ai pulse-ring" />
        <div className="flex h-6 flex-1 items-center justify-between">
          {wave.map((h, i) => (
            <span
              key={i}
              className="animate-blink w-1 rounded-full bg-ai/70"
              style={{ height: `${h}%`, animationDelay: `${(i % 6) * 0.15}s` }}
            />
          ))}
        </div>
        <p className="font-mono text-[10px] whitespace-nowrap text-muted">0:02 · MP3</p>
      </div>
    </div>
  );
}
