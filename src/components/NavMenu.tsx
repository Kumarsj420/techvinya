"use client";

import Link from "next/link";
import { CaretDown } from "@phosphor-icons/react";
import { useEffect, useId, useRef } from "react";
import type { NavItem } from "./nav-data";
import { StatusTag } from "./ui";

/**
 * A header menu as a disclosure (WAI navigation pattern): a button that shows and hides a panel of
 * links. Opens on hover with a pointer, or on click and keyboard; Escape closes it and returns
 * focus to the button; leaving it with focus or clicking outside closes it. The header keeps
 * which one is open, so only one shows at a time.
 */
export function NavMenu({
  label,
  items,
  footer,
  open,
  onOpenChange,
  wide = false,
}: {
  label: string;
  items: readonly NavItem[];
  footer?: { label: string; href: string };
  open: boolean;
  onOpenChange: (open: boolean) => void;
  wide?: boolean;
}) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const closing = useRef<ReturnType<typeof setTimeout> | null>(null);
  // When hover opened it a moment ago, the click that follows keeps it open instead of closing it.
  const hoveredAt = useRef(0);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) onOpenChange(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      onOpenChange(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onOpenChange]);

  // A short delay before closing on hover-out, so crossing the gap to the panel doesn't close it.
  const onPointerEnter = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    if (closing.current) clearTimeout(closing.current);
    if (!open) hoveredAt.current = Date.now();
    onOpenChange(true);
  };
  const onPointerLeave = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    if (closing.current) clearTimeout(closing.current);
    closing.current = setTimeout(() => onOpenChange(false), 140);
  };

  return (
    <div
      ref={root}
      className="relative"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onBlur={(event) => {
        if (!root.current?.contains(event.relatedTarget as Node))
          onOpenChange(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          if (open && Date.now() - hoveredAt.current < 500) return;
          onOpenChange(!open);
        }}
        className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium transition-colors ${
          open ? "bg-white/70 text-fg" : "text-fg-2 hover:text-fg"
        }`}
      >
        {label}
        <CaretDown
          weight="bold"
          className={`size-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      <div
        id={id}
        hidden={!open}
        className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 ${wide ? "w-[34rem]" : "w-[24rem]"}`}
      >
        <div className="glass-strong menu-in rounded-2xl p-2">
          <ul className={`grid gap-1 ${wide ? "grid-cols-2" : ""}`}>
            {items.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => onOpenChange(false)}
                  className="group flex gap-3 rounded-xl p-3 transition-colors hover:bg-white/80 focus-visible:bg-white/80"
                >
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/80 text-sea shadow-sm ring-1 ring-black/5">
                    <item.icon
                      className="size-5"
                      weight="duotone"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2 text-sm font-semibold text-fg">
                      {item.label}
                      {item.status ? <StatusTag status={item.status} /> : null}
                    </span>
                    <span className="mt-0.5 block text-sm leading-snug text-fg-2">
                      {item.description}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {footer ? (
            <Link
              href={footer.href}
              onClick={() => onOpenChange(false)}
              className="mt-1 flex min-h-11 items-center rounded-xl px-3 text-sm font-medium text-link hover:bg-white/80"
            >
              {footer.label}
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}
