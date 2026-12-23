"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, quoteHref, site } from "@/config/site";

function normalize(path: string) {
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path;
}

export function Header() {
  const pathname = usePathname();
  const current = normalize(pathname);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur-md">
      <div className="h-[3px] bg-gold" />
      <div className="mx-auto flex h-[4.25rem] max-w-[1120px] items-center justify-between gap-4 px-5">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2 sm:gap-3"
          onClick={() => setOpenPath(null)}
        >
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
          {nav.map((item) => {
            const active = current === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "text-[13px] text-forest underline decoration-gold decoration-2 underline-offset-[10px]"
                    : "text-[13px] text-ink transition hover:text-forest"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href={quoteHref}
            aria-current={current === quoteHref ? "page" : undefined}
            aria-label="Request a Quote"
            className={`inline-flex px-3 py-2 text-[12px] font-medium tracking-wide text-cream transition sm:hidden ${
              current === quoteHref ? "bg-forest-deep" : "bg-forest hover:bg-forest-deep"
            }`}
          >
            Quote
          </Link>
          <Link
            href={quoteHref}
            aria-current={current === quoteHref ? "page" : undefined}
            className={`hidden px-4 py-2.5 text-[13px] font-medium tracking-wide text-cream transition sm:inline-flex ${
              current === quoteHref ? "bg-forest-deep" : "bg-forest hover:bg-forest-deep"
            }`}
          >
            Request a Quote
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-stone lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpenPath(open ? null : pathname)}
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
            {nav.map((item) => {
              const active = current === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`font-serif text-3xl ${
                      active
                        ? "text-forest underline decoration-gold decoration-2 underline-offset-8"
                        : "text-forest/75"
                    }`}
                    onClick={() => setOpenPath(null)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href={quoteHref}
            aria-current={current === quoteHref ? "page" : undefined}
            onClick={() => setOpenPath(null)}
            className="mt-6 inline-flex bg-forest px-4 py-3 text-sm font-medium text-cream"
          >
            Request a Quote
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
