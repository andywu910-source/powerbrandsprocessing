import Image from "next/image";
import Link from "next/link";
import { publishedLocationLine } from "@/config/address.server";
import { formatPageList } from "@/config/formats";
import { licenseLine, nav, quoteHref, site } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-forest text-cream">
      <div className="mx-auto grid max-w-[1120px] gap-12 px-5 py-16 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <div>
          <Link href="/" className="flex items-center gap-4">
            <Image
              src="/images/powerbrands-mark-on-dark.png"
              alt=""
              width={443}
              height={480}
              style={{ width: "auto", height: "72px" }}
            />
            <div>
              <p className="font-serif text-2xl leading-none">Powerbrands</p>
              <p className="mt-2 font-mono text-[10px] tracking-[0.2em] text-gold">
                NEW YORK · PROCESSING
              </p>
            </div>
          </Link>
          <p className="mt-6 text-sm leading-6 text-cream/80">
            {site.legalName} dba {site.dba}
          </p>
          <p className="mt-1 text-sm text-cream/80">{publishedLocationLine()}</p>
          <p className="mt-4 max-w-md font-mono text-[11px] uppercase leading-5 tracking-[0.12em] text-gold">
            {licenseLine()}
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-4 inline-block text-sm text-cream underline decoration-gold/70 underline-offset-4"
          >
            {site.email}
          </a>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-1 lg:gap-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">Index</p>
          <ul className="mt-4 grid grid-cols-2 gap-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-cream/85 hover:text-cream">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href={quoteHref} className="text-cream/85 hover:text-cream">
                Request a Quote
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">White-Label &amp; Co-Packing</p>
          <ul className="mt-4 space-y-2 text-sm">
            {formatPageList.map((item) => (
              <li key={item.slug}>
                <Link href={item.href} className="text-cream/85 hover:text-cream">
                  {item.navLabel}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto max-w-[1120px] space-y-3 px-5 py-6 text-sm leading-6 text-cream/75">
          <p>
            For adults 21 and older. New York adult-use cannabis. This page is
            for licensed business inquiries. Keep cannabis away from children
            and pets.
          </p>
          <p>
            If you or someone you know needs help, the NY HOPEline is available
            24/7. Call{" "}
            <a href="tel:18778467369" className="text-cream underline decoration-gold/70 underline-offset-4">
              1-877-8-HOPENY
            </a>{" "}
            (1-877-846-7369) or text HOPENY to 467369.
          </p>
        </div>
      </div>
    </footer>
  );
}
