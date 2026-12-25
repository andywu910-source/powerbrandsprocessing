import Image from "next/image";
import Link from "next/link";
import { publishedLocationLine } from "@/config/address.server";
import { licenseLine, quoteHref } from "@/config/site";

const supporting = [
  "Licensed NY Processor",
  "ACT Labs & Kaycha Tested",
  publishedLocationLine(),
  "GMP Certified via Kiwa ASI",
];

export function Hero() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto grid max-w-[1120px] items-end gap-10 px-5 pb-14 pt-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(16rem,0.7fr)] lg:pb-16 lg:pt-16">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-ink">
            Flushing, Queens · Adult-use processor
          </p>
          <h1 className="mt-5 max-w-[17ch] font-serif text-[2.7rem] leading-[1.02] tracking-[-0.025em] text-forest sm:text-6xl lg:text-[4.35rem]">
            White-label and co-packing{" "}
            <span className="italic">for New York cannabis brands.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
            Pre-rolls, vapes, and flower. Manufactured in Flushing for licensed
            brands, MSOs, dispensaries, and cultivators — from the spec through
            a handoff to our licensed NY distribution partners.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={quoteHref}
              className="inline-flex items-center justify-center bg-forest px-5 py-3.5 text-sm font-medium tracking-wide text-cream transition hover:bg-forest-deep"
            >
              Request a Quote
            </Link>
            <Link
              href="/capabilities"
              className="inline-flex items-center justify-center border border-forest px-5 py-3.5 text-sm font-medium tracking-wide text-forest transition hover:bg-forest hover:text-cream"
            >
              Explore Capabilities
            </Link>
          </div>
        </div>
        <div className="order-first w-36 lg:order-none lg:w-auto lg:justify-self-end">
          <Image
            src="/images/powerbrands-lockup.png"
            alt="Powerbrands. New York Processing."
            width={756}
            height={674}
            priority
            className="h-auto w-full max-w-[9rem] lg:max-w-[320px]"
            style={{ width: "100%", height: "auto" }}
          />
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto max-w-[1120px] px-5 py-4">
          <p className="font-mono text-[12px] uppercase leading-5 tracking-[0.12em] text-forest">
            {licenseLine()}
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-2 border-t border-line pt-3">
            {supporting.map((item) => (
              <li
                key={item}
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
              >
                <span className="mr-3 text-gold" aria-hidden>
                  ·
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
