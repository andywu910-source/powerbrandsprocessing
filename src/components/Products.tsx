import { ProductPhoto } from "@/components/BrandMark";
import { productLines } from "@/config/content";

function ExampleList({
  examples,
}: {
  examples: { label: string; href?: string }[];
}) {
  return (
    <ul className="mt-6 border-t border-line">
      {examples.map((example) => (
        <li key={example.label} className="border-b border-line py-3 text-sm leading-6">
          {example.href ? (
            <a
              href={example.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-forest underline decoration-gold/80 underline-offset-4"
            >
              {example.label}
            </a>
          ) : (
            <span className="text-ink">{example.label}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Products() {
  const [prerolls, aios, carts, flower] = productLines;

  return (
    <section id="products" className="border-t border-line bg-paper">
      <div className="mx-auto max-w-[1120px] px-5 py-20 lg:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-ink">
          Product gallery
        </p>
        <h2 className="mt-4 max-w-[16ch] font-serif text-4xl leading-[1.05] tracking-tight text-forest sm:text-5xl">
          Formats from the New York floor.
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
          A sample of the lines Powerbrands runs for these partners. Photography
          is each brand’s official product art, shown here so the format is
          visible before a spec is written.
        </p>

        <article className="mt-14 grid items-center gap-8 border-t border-stone pt-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ProductPhoto
              src="/images/products/static-bubble.webp"
              alt="Static bubble hash infused 1 gram pre-rolls"
              fit="cover"
              position="72% center"
              className="aspect-[2.6/1]"
            />
            <ProductPhoto
              src="/images/products/bodega-shorties-ny.webp"
              alt="Bodega Boyz Shorties diamond-infused pre-roll jar, New York packaging"
              className="mt-3 aspect-[4/5]"
            />
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              Static bubble hash pre-rolls · Bodega Boyz Shorties
            </p>
          </div>
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.18em] text-gold-ink">
              {prerolls.index}
            </p>
            <h3 className="mt-3 font-serif text-4xl text-forest">{prerolls.title}</h3>
            <p className="mt-4 text-sm leading-7 text-muted">{prerolls.summary}</p>
            <ExampleList examples={prerolls.examples} />
          </div>
        </article>

        <article className="mt-16 grid items-center gap-8 border-t border-stone pt-12 lg:grid-cols-12">
          <div className="lg:order-2 lg:col-span-7">
            <ProductPhoto
              src="/images/products/cure-still.webp"
              alt="Cure Injoy 2 gram all-in-one vape cartons"
              fit="cover"
              className="aspect-[16/9]"
            />
            <div className="mt-3 grid grid-cols-2 gap-3">
              <ProductPhoto
                src="/images/products/apollo-cherry.webp"
                alt="Apollo 2 gram live resin all-in-one vape, Cherry Pie"
                className="aspect-square"
              />
              <ProductPhoto
                src="/images/products/bodega-deuces-ny.webp"
                alt="Bodega Boyz Deuces live resin all-in-one"
                className="aspect-square"
              />
            </div>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              Cure Injoy 2G · Apollo 2G live resin AIO · Bodega Boyz Deuces
            </p>
          </div>
          <div className="lg:order-1 lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.18em] text-gold-ink">
              {aios.index}
            </p>
            <h3 className="mt-3 font-serif text-4xl text-forest">{aios.title}</h3>
            <p className="mt-4 text-sm leading-7 text-muted">{aios.summary}</p>
            <ExampleList examples={aios.examples} />
          </div>
        </article>

        <article className="mt-16 grid items-center gap-8 border-t border-stone pt-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ProductPhoto
              src="/images/products/muha-cart-ny.webp"
              alt="Muha Meds distillate 510 cartridge and box"
              className="aspect-[4/5] lg:aspect-[5/4]"
            />
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              Muha Meds 510 cartridge
            </p>
          </div>
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.18em] text-gold-ink">
              {carts.index}
            </p>
            <h3 className="mt-3 font-serif text-4xl text-forest">{carts.title}</h3>
            <p className="mt-4 text-sm leading-7 text-muted">{carts.summary}</p>
            <ExampleList examples={carts.examples} />
          </div>
        </article>

        <article className="mt-16 grid items-center gap-8 border-t border-stone pt-12 lg:grid-cols-12">
          <div className="lg:order-2 lg:col-span-7">
            <div className="grid grid-cols-2 gap-3">
              <ProductPhoto
                src="/images/products/sticky-smallz-ny.webp"
                alt="Sticky Smallz 7g flower smalls"
                className="aspect-[3/4]"
              />
              <ProductPhoto
                src="/images/products/bodega-flower.webp"
                alt="Bodega Boyz flower"
                className="aspect-[3/4]"
              />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="border border-line bg-cream px-4 py-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold-ink">
                  Celestial
                </p>
                <p className="mt-2 font-serif text-2xl text-forest">1g pre-rolls &amp; flower</p>
              </div>
              <div className="border border-line bg-cream px-4 py-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold-ink">
                  Sticky Smallz
                </p>
                <p className="mt-2 font-serif text-2xl text-forest">7g smalls &amp; infused ground</p>
              </div>
            </div>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              Muha Meds flower · Bodega Boyz flower
            </p>
          </div>
          <div className="lg:order-1 lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.18em] text-gold-ink">
              {flower.index}
            </p>
            <h3 className="mt-3 font-serif text-4xl text-forest">{flower.title}</h3>
            <p className="mt-4 text-sm leading-7 text-muted">{flower.summary}</p>
            <ExampleList examples={flower.examples} />
          </div>
        </article>
      </div>
    </section>
  );
}
