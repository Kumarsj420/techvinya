"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { app, nav } from "@/lib/site";

function NavLink({
  href,
  label,
  active,
  className,
  onClick,
}: {
  href: string;
  label: string;
  active?: boolean;
  className: string;
  onClick?: () => void;
}) {
  if (/^https?:/.test(href))
    return (
      <a href={href} className={className} onClick={onClick}>
        {label}
      </a>
    );
  return (
    <Link
      href={href}
      className={className}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
    >
      {label}
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Lock the page behind the phone menu while it's open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);
  const isActive = (href: string) =>
    href.startsWith("/") &&
    !href.includes("#") &&
    (pathname === href || pathname.startsWith(`${href}/`));

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-page/90 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between gap-6">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {nav.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              label={item.label}
              active={isActive(item.href)}
              className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive(item.href) ? "text-fg" : "text-fg-2 hover:text-fg"
              }`}
            />
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={app.signIn}
            className="inline-flex min-h-11 items-center px-3 text-sm font-medium text-fg-2 hover:text-fg"
          >
            Sign in
          </a>
          <Link
            href="/beta"
            className="inline-flex min-h-11 items-center rounded-full bg-action px-5 text-sm font-semibold text-on-action hover:opacity-90"
          >
            Apply for early access
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-lg text-fg md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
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
            {open ? (
              <path d="m6 6 12 12M18 6 6 18" />
            ) : (
              <path d="M4 8h16M4 16h16" />
            )}
          </svg>
        </button>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-rule bg-page px-5 pt-2 pb-8 md:hidden"
        >
          <nav className="flex flex-col" aria-label="Mobile">
            {nav.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                label={item.label}
                active={isActive(item.href)}
                onClick={close}
                className="border-b border-rule py-4 text-lg font-medium text-fg"
              />
            ))}
            <a
              href={app.signIn}
              className="border-b border-rule py-4 text-lg font-medium text-fg"
            >
              Sign in
            </a>
          </nav>
          <Link
            href="/beta"
            onClick={close}
            className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-action px-5 text-base font-semibold text-on-action"
          >
            Apply for early access
          </Link>
        </div>
      ) : null}
    </header>
  );
}
