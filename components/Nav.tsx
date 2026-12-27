"use client";

import Link from "next/link";
import { useState } from "react";
import { nav } from "@/content/site";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink-700 bg-ink-900/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          aria-label="SynaPhoto home"
          className="inline-flex items-center rounded-button bg-brand-paper px-3 py-2"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- static outlined SVG lockup (640x160, 4:1); no optimizer needed */}
          <img
            src="/brand/synaphoto-lockup-trademark.svg"
            alt="SynaPhoto"
            width={640}
            height={160}
            decoding="async"
            className="block h-10 w-auto"
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {nav.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-fg-200 transition-colors duration-180 hover:text-fg-100"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={nav.cta.href}
            className="inline-flex min-h-11 items-center rounded-button bg-blue-700 px-4 text-sm font-semibold text-fg-100 transition-colors duration-180 hover:bg-blue-700/90"
          >
            {nav.cta.label}
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-button border border-ink-700 text-fg-100 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="h-5 w-5"
          >
            {open ? (
              <path d="M5 5l10 10M15 5L5 15" />
            ) : (
              <path d="M3 6h14M3 10h14M3 14h14" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-ink-700 bg-ink-900 md:hidden"
        >
          <nav aria-label="Mobile" className="px-6 py-3">
            <ul>
              {nav.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center text-[15px] text-fg-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2 pb-3">
                <Link
                  href={nav.cta.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center justify-center rounded-button bg-blue-700 px-4 text-[15px] font-semibold text-fg-100"
                >
                  {nav.cta.label}
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
