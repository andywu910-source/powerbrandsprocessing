"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { nav, quoteHref, site } from "@/config/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur-md">
      <div className="h-[3px] bg-gold" />
      <div className="mx-auto flex h-[4.25rem] max-w-[1120px] items-center justify-between gap-4 px-5">
        <Link href="/#top" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/images/powerbrands-mark.png"
            alt=""
            width={443}
            height={480}
            priority
            style={{ width: "auto", height: "44px" }}
          />
          <span className="leading-none">
            <span className="block font-serif text-[1.15rem] tracking-tight text-forest">
              {site.name}
            </span>
            <span className="mt-1 block font-mono text-[9px] tracking-[0.22em] text-gold-ink">
              NEW YORK PROCESSING
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[13px] text-ink transition hover:text-forest"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={quoteHref}
            className="hidden bg-forest px-4 py-2.5 text-[13px] font-medium tracking-wide text-cream transition hover:bg-forest-deep sm:inline-flex"
          >
            Request a Quote
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-stone lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className="flex w-4 flex-col gap-1.5" aria-hidden>
              <span className="h-px w-full bg-forest" />
              <span className="h-px w-full bg-forest" />
              <span className="h-px w-full bg-forest" />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-line bg-cream px-5 py-6 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-4">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-serif text-3xl text-forest"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={quoteHref}
            onClick={() => setOpen(false)}
            className="mt-6 inline-flex bg-forest px-4 py-3 text-sm font-medium text-cream"
          >
            Request a Quote
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
