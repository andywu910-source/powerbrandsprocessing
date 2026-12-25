import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { InlineText } from "@/components/InlineText";
import { JsonLd } from "@/components/JsonLd";
import { formatPageList, type FormatPage } from "@/config/formats";
import { formatServiceLd } from "@/config/schema";
import { licenseLine, quoteHref } from "@/config/site";

export function FormatLanding({ page }: { page: FormatPage }) {
  const others = formatPageList.filter((item) => item.slug !== page.slug);
  return (
    <main id="main">
      <JsonLd data={formatServiceLd(page)} />

      <section className="border-b border-line bg-cream">
        <div className="mx-auto grid max-w-[1120px] items-center gap-10 px-5 pb-14 pt-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(16rem,0.75fr)] lg:pb-16 lg:pt-16">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-ink">
              {page.eyebrow}
            </p>
            <h1 className="mt-5 max-w-[18ch] font-serif text-4xl leading-[1.05] tracking-tight text-forest sm:text-5xl lg:text-[3.6rem]">
              {page.h1}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">{page.lede}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={quoteHref}
                className="inline-flex items-center justify-center bg-forest px-5 py-3.5 text-sm font-medium tracking-wide text-cream transition hover:bg-forest-deep"
              >
                Request a Quote
              </Link>
              {page.quickInquiry ? (
                <Link
                  href="/quote?mode=quick"
                  className="inline-flex items-center justify-center border border-forest px-5 py-3.5 text-sm font-medium tracking-wide text-forest transition hover:bg-forest hover:text-cream"
                >
                  Ask a Quick Question
                </Link>
              ) : (
                <Link
                  href="/capabilities"
                  className="inline-flex items-center justify-center border border-forest px-5 py-3.5 text-sm font-medium tracking-wide text-forest transition hover:bg-forest hover:text-cream"
                >
                  All Capabilities
                </Link>
              )}
            </div>
            <p className="mt-8 font-mono text-[11px] uppercase leading-5 tracking-[0.12em] text-forest">
              {licenseLine()} · Licensed NY Processor
            </p>
          </div>
          <figure className="lg:justify-self-end lg:w-full lg:max-w-[380px]">
            <div className="relative aspect-[4/3] border border-line bg-white">
              <Image
                src={page.image.src}
                alt={page.image.alt}
                fill
                sizes="(min-width: 1024px) 380px, 100vw"
                className="object-contain"
                priority
              />
            </div>
            <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              {page.image.caption}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-cream-deep">
        <div className="mx-auto max-w-[1120px] px-5 py-20 lg:py-24">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-ink">The spec</p>
          <h2 className="mt-4 max-w-[18ch] font-serif text-4xl leading-[1.05] tracking-tight text-forest sm:text-5xl">
            {page.specsHeading}
          </h2>
          <dl className="mt-10 grid gap-5 sm:grid-cols-2">
            {page.specs.map((spec) => (
              <div key={spec.label} className="border border-stone bg-paper px-5 py-5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold-ink">
                  {spec.label}
                </dt>
                <dd className="mt-3 text-sm leading-7 text-ink">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-[1120px] px-5 py-20 lg:py-24">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-ink">
            How we work together
          </p>
          <h2 className="mt-4 max-w-[20ch] font-serif text-4xl leading-[1.05] tracking-tight text-forest sm:text-5xl">
            {page.modelsHeading}
          </h2>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {page.models.map((model) => (
              <article key={model.title} className="border border-stone bg-paper p-6">
                <h3 className="font-serif text-3xl text-forest">{model.title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted">{model.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream-deep">
        <div className="mx-auto max-w-[1120px] px-5 py-20 lg:py-24">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-ink">
            Quality &amp; compliance
          </p>
          <h2 className="mt-4 max-w-[18ch] font-serif text-4xl leading-[1.05] tracking-tight text-forest sm:text-5xl">
            {page.complianceHeading}
          </h2>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {page.compliance.map((item, index) => (
              <article key={item.title} className="border border-stone bg-paper p-6">
                <p className="font-mono text-[11px] tracking-[0.18em] text-gold-ink">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-serif text-2xl text-forest">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  <InlineText
                    parts={item.body}
                    linkClassName="text-forest underline decoration-gold underline-offset-4"
                  />
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto grid max-w-[1120px] gap-10 px-5 py-20 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:py-24">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-ink">
              Questions
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.05] tracking-tight text-forest sm:text-5xl">
              Before you send the spec.
            </h2>
          </div>
          <div className="border-t border-stone">
            {page.faqs.map((item) => (
              <div key={item.q} className="border-b border-stone py-5">
                <h3 className="font-serif text-xl text-forest sm:text-2xl">{item.q}</h3>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{item.a}</p>
              </div>
            ))}
            <p className="pt-5 text-sm leading-7 text-muted">
              More answers on minimums, turnaround, and tolling are on the{" "}
              <Link href="/faq" className="text-forest underline decoration-gold underline-offset-4">
                FAQ
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-cream-deep">
        <div className="mx-auto max-w-[1120px] px-5 py-14">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-ink">
            Keep exploring
          </p>
          <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <li>
              <Link href="/capabilities" className="text-forest underline decoration-gold underline-offset-4">
                All capabilities
              </Link>
            </li>
            <li>
              <Link href="/portfolio" className="text-forest underline decoration-gold underline-offset-4">
                Brands we process in New York
              </Link>
            </li>
            {others.map((item) => (
              <li key={item.slug}>
                <Link href={item.href} className="text-forest underline decoration-gold underline-offset-4">
                  {item.navLabel}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Send the spec."
        body="We will price the format, the minimum, and the timeline."
      />
    </main>
  );
}
