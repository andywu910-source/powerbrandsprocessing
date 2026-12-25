import { locationLine, site } from "@/config/site";

/**
 * Quote page heading and intro. Rendered on the server, outside the
 * useSearchParams/Suspense boundary in QuoteBuilder, so the h1 and intro are
 * present in the static HTML.
 */
export function QuoteHeader() {
  return (
    <>
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-ink">
          Request a quote
        </p>
        <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h1 className="max-w-[16ch] font-serif text-4xl leading-[1.05] tracking-tight text-forest sm:text-5xl">
            Request a NY co-packing quote.
          </h1>
          <div className="max-w-md">
            <p className="text-sm leading-6 text-muted">
              Tell us the partner, the formats, and what you already have in hand.
              Submit the form and your quote request goes straight to our team.
            </p>
            <p className="mt-4 font-mono text-[12px] uppercase tracking-[0.14em] text-forest">
              <a
                href={`mailto:${site.email}`}
                className="underline decoration-gold underline-offset-4"
              >
                {site.email}
              </a>
              <span className="mx-3 text-gold" aria-hidden>
                ·
              </span>
              {locationLine()}
            </p>
          </div>
        </div>
    </>
  );
}
