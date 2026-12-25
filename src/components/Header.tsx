"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserCircle } from "@phosphor-icons/react";
import { useCallback, useEffect, useState } from "react";
import { Logo } from "./Logo";
import { NavMenu } from "./NavMenu";
import {
  industryItems,
  plainLinks,
  productItems,
  type NavItem,
} from "./nav-data";
import { StatusTag } from "./ui";
import { app } from "@/lib/site";

type Menu = "product" | "industries" | null;

/**
 * Sticky full-width header (owner, 2026-12-25), content centred at the page width: plain white
 * with no line at the top of the page, frosted with a hairline once it scrolls. Product and
 * Industries open menus; Sign in is a user icon.
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [phoneOpen, setPhoneOpen] = useState(false);
  const [menu, setMenu] = useState<Menu>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page behind the phone menu while it's open.
  useEffect(() => {
    document.body.style.overflow = phoneOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [phoneOpen]);

  // A new page closes whatever was open (adjusted while rendering, not in an effect).
  const [shownPath, setShownPath] = useState(pathname);
  if (shownPath !== pathname) {
    setShownPath(pathname);
    setMenu(null);
    setPhoneOpen(false);
  }

  const openMenu = useCallback(
    (which: Exclude<Menu, null>) => (open: boolean) =>
      setMenu((current) => (open ? which : current === which ? null : current)),
    [],
  );

  const floating = scrolled || phoneOpen;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* The frosted bar is its own layer: a blur on the header itself would stop the menus
          inside it from blurring the page. At the top of the page it's plain, with no line. */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-16 ${floating ? "bar-glass" : "bg-page"}`}
      />
      <div className="container-x relative flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-0.5 md:flex" aria-label="Main">
          <NavMenu
            label="Product"
            items={productItems}
            open={menu === "product"}
            onOpenChange={openMenu("product")}
            wide
          />
          <NavMenu
            label="Industries"
            items={industryItems}
            footer={{ label: "All industries", href: "/services" }}
            open={menu === "industries"}
            onOpenChange={openMenu("industries")}
          />
          {plainLinks.map((link) => (
            <PlainLink
              key={link.href}
              href={link.href}
              label={link.label}
              active={pathname === link.href}
            />
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={app.signIn}
            aria-label="Sign in"
            className="group relative inline-flex size-9 items-center justify-center rounded-full text-gray-500 transition-colors hover:text-gray-700"
          >
            <UserCircle
              className="size-9 shrink-0"
              weight="fill"
              aria-hidden="true"
            />
            {/* Shown on hover and keyboard focus; the link's own label is what screen readers say. */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-full left-1/2 mt-2.5 -translate-x-1/2 translate-y-1 rounded-lg border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-gray-700 opacity-0 shadow-lg shadow-gray-900/10 transition duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
            >
              <span className="absolute -top-[5.5px] left-1/2 size-2.5 -translate-x-1/2 rotate-45 rounded-tl-[2px] border-t border-l border-gray-300 bg-white" />
              <span className="relative">Sign in</span>
            </span>
          </a>
          <Link
            href="/beta"
            className="apply-ring inline-flex h-9 items-center rounded-full px-4 text-sm font-semibold"
          >
            Apply now
          </Link>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <a
            href={app.signIn}
            aria-label="Sign in"
            className="inline-flex size-11 items-center justify-center rounded-full text-gray-500"
          >
            <UserCircle
              className="size-9 shrink-0"
              weight="fill"
              aria-hidden="true"
            />
          </a>
          <button
            type="button"
            onClick={() => setPhoneOpen((v) => !v)}
            className="inline-flex size-11 items-center justify-center rounded-full text-fg"
            aria-expanded={phoneOpen}
            aria-controls="mobile-menu"
            aria-label={phoneOpen ? "Close menu" : "Open menu"}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="size-6"
              aria-hidden="true"
            >
              {phoneOpen ? (
                <path d="m6 6 12 12M18 6 6 18" />
              ) : (
                <path d="M4 8h16M4 16h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {phoneOpen ? <PhoneMenu onClose={() => setPhoneOpen(false)} /> : null}
    </header>
  );
}

function PlainLink({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  const className = `inline-flex min-h-11 items-center rounded-full px-3.5 text-sm font-medium transition-colors ${
    active ? "text-fg" : "text-fg-2 hover:text-fg"
  }`;
  if (/^https?:/.test(href))
    return (
      <a href={href} className={className}>
        {label}
      </a>
    );
  return (
    <Link
      href={href}
      className={className}
      aria-current={active ? "page" : undefined}
    >
      {label}
    </Link>
  );
}

function PhoneMenu({ onClose }: { onClose: () => void }) {
  return (
    <div
      id="mobile-menu"
      className="glass-strong menu-in relative mx-3 mt-2 max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-3xl p-3 md:hidden"
    >
      <PhoneGroup title="Product" items={productItems} onClose={onClose} />
      <PhoneGroup title="Industries" items={industryItems} onClose={onClose} />
      <ul className="mt-2 border-t border-black/5 pt-2">
        {plainLinks.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              onClick={onClose}
              className="flex min-h-12 items-center gap-3 rounded-xl px-3 font-medium"
            >
              <link.icon
                className="size-5 text-sea"
                weight="duotone"
                aria-hidden="true"
              />
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <Link
        href="/beta"
        onClick={onClose}
        className="apply-ring mt-3 flex min-h-12 w-full items-center justify-center rounded-full px-5 font-semibold"
      >
        Apply now
      </Link>
    </div>
  );
}

function PhoneGroup({
  title,
  items,
  onClose,
}: {
  title: string;
  items: readonly NavItem[];
  onClose: () => void;
}) {
  return (
    <div className="pb-2">
      <h2 className="px-3 pt-2 pb-1 text-sm font-medium text-fg-2">{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              onClick={onClose}
              className="flex min-h-12 items-center gap-3 rounded-xl px-3 py-2"
            >
              <item.icon
                className="size-5 shrink-0 text-sea"
                weight="duotone"
                aria-hidden="true"
              />
              <span className="font-medium">{item.label}</span>
              {item.status ? (
                <span className="ml-auto">
                  <StatusTag status={item.status} />
                </span>
              ) : null}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
