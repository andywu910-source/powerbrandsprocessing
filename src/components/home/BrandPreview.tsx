import Image from "next/image";
import Link from "next/link";
import { brands } from "@/config/content";

export function BrandPreview() {
  const [featured, ...rest] = brands;

  return (
    <section className="border-b border-line bg-cream">
      <div className="mx-auto max-w-[1120px] px-5 py-16 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-ink">
              Portfolio
            </p>
            <h2 className="mt-3 max-w-[16ch] font-serif text-4xl leading-[1.05] tracking-tight text-forest sm:text-5xl">
              Brands on the New York floor.
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="text-sm text-forest underline decoration-gold underline-offset-4"
          >
            View the portfolio
          </Link>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          <Link
            href="/portfolio"
            className="flex flex-col border border-stone bg-paper transition hover:border-forest lg:col-span-5"
          >
            {featured.photo ? (
              <div className="relative h-52 bg-[#141414]">
                <Image
                  src={featured.photo}
                  alt=""
                  fill
                  sizes="480px"
                  className="object-cover object-center"
                />
              </div>
            ) : null}
            <div className="flex flex-1 flex-col px-5 py-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold-ink">
                01
              </p>
              <h3 className="mt-2 font-serif text-4xl text-forest">{featured.name}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{featured.formats}</p>
              <span className="mt-5 text-sm text-forest underline decoration-gold underline-offset-4">
                See {featured.name} in the portfolio
              </span>
            </div>
          </Link>

          <ul className="grid grid-cols-2 content-start gap-3 sm:grid-cols-3 lg:col-span-7">
            {rest.map((brand) => (
              <li
                key={brand.name}
                className="flex min-h-28 items-end border border-stone bg-paper px-4 py-4"
              >
                <p className="font-serif text-2xl leading-none text-forest">{brand.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
