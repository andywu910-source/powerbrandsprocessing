import { faqs, type TextPart } from "./content";
import { formatPageList, type FormatPage } from "./formats";
import { site } from "./site";

const ORG_ID = site.url + "/#organization";

function absolute(path: string) {
  return site.url + (path.endsWith("/") ? path : path + "/");
}

function plainText(parts: readonly TextPart[]) {
  return parts.map((part) => (typeof part === "string" ? part : part.text)).join("");
}

const provider = {
  "@type": ["Organization", "LocalBusiness"],
  "@id": ORG_ID,
  name: site.dba,
};

const areaServed = { "@type": "State", name: "New York" };

/** Service schema for /capabilities/: the three production lines plus the engagement models. */
export const capabilitiesServiceLd: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": absolute("/capabilities/") + "#service",
  name: "NY Cannabis White-Label & Co-Packing",
  serviceType: "Cannabis white-label manufacturing and co-packing",
  description: "Infused pre-rolls, 510 cartridges, 1g and 2g AIO vapes, and packaged flower. White-label and toll processing from a licensed NY processor in Flushing, Queens.",
  url: absolute("/capabilities/"),
  provider,
  areaServed,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Co-packing services",
    itemListElement: [
      ...formatPageList.map((page) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: page.serviceName,
          serviceType: page.serviceType,
          url: absolute(page.href),
        },
      })),
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "White-label, private-label, and toll processing",
        },
      },
    ],
  },
};

/** Service schema for one dedicated format landing page. */
export function formatServiceLd(page: FormatPage): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": absolute(page.href) + "#service",
    name: page.serviceName,
    serviceType: page.serviceType,
    description: page.description,
    url: absolute(page.href),
    image: site.url + page.image.src,
    provider,
    areaServed,
  };
}

/** FAQPage schema built from the same FAQ list rendered on /faq/. */
export function faqPageLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": absolute("/faq/") + "#faq",
    url: absolute("/faq/"),
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: plainText(item.a),
      },
    })),
  };
}
