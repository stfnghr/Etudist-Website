"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { getAppUrl, navItems, siteConfig } from "@/config/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/15 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/brand/etudist-logo.png"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8"
            priority
          />
          <span className="font-serif text-xl tracking-tight text-ink">
            {siteConfig.name}
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="ml-auto hidden items-center gap-7 lg:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-ink transition-opacity hover:opacity-70"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href={getAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full bg-ink px-4 py-2 text-sm text-paper transition-opacity hover:opacity-90 lg:inline-flex"
        >
          Get the App
        </a>

        <button
          type="button"
          className="ml-auto text-sm text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="flex flex-col gap-1 border-t border-ink/15 px-6 py-4 lg:hidden"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="py-2 text-base text-ink"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={getAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex justify-center rounded-full bg-ink px-4 py-3 text-sm text-paper"
            onClick={() => setOpen(false)}
          >
            Get the App
          </a>
        </nav>
      ) : null}
    </header>
  );
}
