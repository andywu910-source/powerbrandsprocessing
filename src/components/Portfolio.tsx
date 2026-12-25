import Image from "next/image";
import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { brands } from "@/config/content";
import { quoteHref } from "@/config/site";

export function Portfolio({
  headingLevel = "h1",
}: {
  headingLevel?: "h1" | "h2";
}) {
  const Heading = headingLevel;
  return (
    <section id="portfolio" className="bg-cream">
      <div className="mx-auto max-w-[1120px] px-5 py-20 lg:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-ink">
          Portfolio
        </p>
        <Heading className="mt-4 max-w-[18ch] font-serif text-4xl leading-[1.05] tracking-tight text-forest sm:text-5xl">
          New York cannabis brands processed by Powerbrands.
        </Heading>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
          Powerbrands manufactures in New York for these labels — pre-rolls,
          vapes, and flower — and for the brand that comes next.
        </p>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {brands.map((brand) => {
            const dark = brand.surface === "forest";
            return (
              <li key={brand.name}>
                <article
                  className={`flex h-full flex-col border ${dark ? "border-forest bg-forest text-cream" : "border-stone bg-paper text-ink"}`}
                >
                  {brand.surface === "photo" && brand.photo ? (
                    <div className="relative h-44 bg-[#141414]">
                      <Image
                        src={brand.photo}
                        alt={`${brand.name} logo`}
                        fill
                        sizes="280px"
                        className="object-cover object-center"
                      />
                    </div>
                  ) : brand.wordmark || !brand.logo ? (
                    <div className="flex h-36 flex-col items-start justify-end px-5 pb-4">
                      <span className="h-px w-8 bg-gold" />
                      <p className="mt-4 font-serif text-4xl tracking-tight text-forest">
                        {brand.name}
                      </p>
                    </div>
                  ) : (
                    <BrandMark src={brand.logo} name={brand.name} inverted={dark} />
                  )}
                  <div
                    className={`flex flex-1 flex-col border-t px-5 py-5 ${dark ? "border-white/15" : "border-line"}`}
                  >
                    <h3 className="font-serif text-2xl">{brand.name}</h3>
                    {brand.handle ? (
                      <p
                        className={`mt-1 font-mono text-[11px] tracking-wide ${dark ? "text-cream/60" : "text-muted"}`}
                      >
                        {brand.handle}
                      </p>
                    ) : null}
                    <p className={`mt-3 text-sm leading-6 ${dark ? "text-cream/80" : "text-muted"}`}>
                      {brand.formats}
                    </p>
                    <p
                      className={`mt-4 font-mono text-[10px] uppercase tracking-[0.16em] ${dark ? "text-gold" : "text-gold-ink"}`}
                    >
                      Processed in New York
                    </p>
                    <div className="mt-auto pt-5">
                      {brand.href ? (
                        <a
                          href={brand.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`text-sm underline decoration-gold/70 underline-offset-4 ${dark ? "text-cream" : "text-forest"}`}
                        >
                          Visit site
                          <span className="sr-only"> of {brand.name}</span>
                        </a>
                      ) : (
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold-ink">
                          {brand.note ?? "Nabis partner brand"}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
          <li>
            <Link
              href={quoteHref}
              className="flex h-full min-h-72 flex-col justify-between border border-dashed border-gold bg-cream px-5 py-6 transition hover:bg-paper"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-ink">
                &amp; more
              </p>
              <div>
                <p className="font-serif text-4xl leading-none text-forest">Your brand here.</p>
                <p className="mt-3 text-sm leading-6 text-muted">
                  A New York run, under your label. Start with the spec.
                </p>
              </div>
              <span className="text-sm text-forest underline decoration-gold underline-offset-4">
                Start a run brief
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
