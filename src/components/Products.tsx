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
          Infused pre-rolls, AIO vapes, cartridges, and flower we produce.
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
          A sample of the lines Powerbrands runs for these partners. Product images are the unedited packshots listed on licensed New York dispensary menus, shown here so the format is visible before a spec is written.
        </p>

        <article className="mt-14 grid items-center gap-8 border-t border-stone pt-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-3">
              <ProductPhoto
                src="/images/products/static-ny-highvoltage-preroll.webp"
                alt="Static High Voltage Mintz infused 1.25 gram pre-roll in its tube"
                className="aspect-[3/4]"
              />
              <ProductPhoto
                src="/images/products/bodega-ny-shorties-orange-burst.webp"
                alt="Bodega Boyz Shorties Orange Burst diamond-infused pre-roll jar, New York packaging"
                className="aspect-[3/4]"
              />
              <ProductPhoto
                src="/images/products/apollo-ny-minis-cherry-pie-5pk.webp"
                alt="Apollo Cherry Pie 5 pack of 0.5 gram infused mini pre-rolls"
                className="aspect-[3/4]"
              />
              <ProductPhoto
                src="/images/products/celestial-ny-aries-preroll.webp"
                alt="Celestial Aries 1 gram pre-roll and carton"
                className="aspect-[3/4]"
              />
            </div>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              Static · Bodega Boyz Shorties · Apollo minis · Celestial 1g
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
            <div className="grid grid-cols-2 gap-3">
              <ProductPhoto
                src="/images/products/apollo-ny-aio-peach-ringz-2g.webp"
                alt="Apollo 2 gram live resin all-in-one vape and carton, Peach Ringz"
                className="aspect-square"
              />
              <ProductPhoto
                src="/images/products/apollo-ny-aio-cherry-pie-2g.webp"
                alt="Apollo 2 gram live resin all-in-one vape and carton, Cherry Pie"
                className="aspect-square"
              />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3">
              <ProductPhoto
                src="/images/products/bodega-ny-deuces-v2-aio.webp"
                alt="Bodega Boyz Deuces V2 dual-chamber live resin all-in-one"
                className="aspect-[3/4]"
              />
              <ProductPhoto
                src="/images/products/cure-injoy-ny-aio-rainbow-breeze-2g.webp"
                alt="Cure Injoy 2 gram all-in-one vape and carton, Rainbow Breeze"
                className="aspect-[3/4]"
              />
              <ProductPhoto
                src="/images/products/muha-ny-temptation-aio-2g.webp"
                alt="Muha Meds Temptation distillate all-in-one and carton"
                className="aspect-[3/4]"
              />
            </div>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              Apollo 2G live resin AIO · Bodega Boyz Deuces · Cure Injoy 2G · Muha Meds AIO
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
                src="/images/products/muha-ny-temptation-510-cart.webp"
                alt="Muha Meds distillate 510 cartridge and box"
                className="aspect-square"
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
            <ProductPhoto
                src="/images/products/sticky-smallz-ny-7g-bag-spacerunts.webp"
                alt="Sticky Smallz 7g flower bag, Space Runtz"
                className="aspect-[16/9]"
              />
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
              Sticky Smallz 7g smalls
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
