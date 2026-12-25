import type { TextPart } from "./content";

export type FormatSlug =
  | "infused-pre-roll-co-packing-ny"
  | "aio-vape-filling-ny"
  | "flower-packaging-ny";

export type FormatPage = {
  slug: FormatSlug;
  href: string;
  navLabel: string;
  linkLabel: string;
  eyebrow: string;
  h1: string;
  lede: string;
  title: string;
  description: string;
  serviceName: string;
  serviceType: string;
  image: { src: string; alt: string; caption: string };
  specsHeading: string;
  specs: { label: string; value: string }[];
  modelsHeading: string;
  models: { title: string; body: string }[];
  complianceHeading: string;
  compliance: { title: string; body: readonly TextPart[] }[];
  faqs: { q: string; a: string }[];
  quickInquiry: boolean;
};

const nabis: TextPart = { text: "Nabis", href: "https://www.nabis.com/" };
const emcann: TextPart = { text: "EMCANN", href: "https://emcanndist.com/" };

export const formatPageList: FormatPage[] = [
  {
    slug: "infused-pre-roll-co-packing-ny",
    href: "/infused-pre-roll-co-packing-ny",
    navLabel: "Infused Pre-Roll Co-Packing",
    linkLabel: "Learn more about NY pre-roll co-packing",
    eyebrow: "Pre-rolls · Flushing, Queens",
    h1: "NY infused pre-roll and pre-roll co-packing.",
    lede:
      "Standard, mini, and infused pre-rolls, manufactured in Flushing for licensed New York cannabis brands, MSOs, dispensaries, and cultivators — singles and multipacks, proved on a pilot before the production slot opens.",
    title: "NY Infused Pre-Roll Co-Packing & Manufacturing | Powerbrands",
    description:
      "Infused pre-roll and pre-roll co-packing in New York: singles, multipacks, kief, bubble hash, and diamond-infused. Licensed NY processor in Flushing, Queens.",
    serviceName: "NY Infused Pre-Roll & Pre-Roll Co-Packing",
    serviceType: "Cannabis pre-roll co-packing",
    image: {
      src: "/images/products/static-ny-highvoltage-preroll.webp",
      alt: "Static High Voltage Mintz infused 1.25 gram pre-roll in its tube",
      caption: "Static High Voltage Mintz infused pre-roll",
    },
    specsHeading: "Pre-roll formats and infusions.",
    specs: [
      {
        label: "Formats",
        value:
          "Singles and multipacks. 0.5g minis, 0.7g shorties, 1g, and 1.25g. Ceramic tips and center-pressed cores when the spec calls for them.",
      },
      {
        label: "Infusion",
        value:
          "Kief, bubble hash, THCa and diamond, live resin. Coated flower or a pressed core — scoped on the spec and proved on the pilot.",
      },
      {
        label: "Packaging",
        value:
          "Tubes, jars, tins, and mylar. Partner dielines or packs Powerbrands sources. Child-resistant where the format requires it.",
      },
      {
        label: "QC",
        value:
          "Weight, fill, infusion distribution, tip seating, and a burn check on the pilot before the production slot is released.",
      },
    ],
    modelsHeading: "White-label or toll pre-roll runs.",
    models: [
      {
        title: "Turnkey white-label",
        body:
          "Powerbrands scopes the formulation and sources flower, infusion, and packaging as the quote assigns, and delivers finished pre-rolls under your brand.",
      },
      {
        title: "Co-packing / tolling",
        body:
          "You supply the flower, biomass, infusion, or packaging. We manufacture, fill, label, and prepare the batch for release, with the batch record tied back to the material you send.",
      },
    ],
    complianceHeading: "From pilot to licensed handoff.",
    compliance: [
      {
        title: "GMP production",
        body: [
          "GMP production under written SOPs. Weight, fill, infusion, and closure are checked on the floor, and a pilot is proved before the production slot is released.",
        ],
      },
      {
        title: "ACT Labs & Kaycha testing",
        body: [
          "The pilot and the production lot go out for a full panel at ACT Labs and Kaycha. A lot does not leave on a schedule that outruns its lab release.",
        ],
      },
      {
        title: "NY OCM & Metrc",
        body: [
          "Label review, batch record, and Metrc tags before release. Released goods hand off to our licensed New York distribution partners, ",
          nabis,
          " and ",
          emcann,
          ".",
        ],
      },
    ],
    faqs: [
      {
        q: "Which infused pre-rolls can you make?",
        a: "Kief, bubble hash, THCa and diamond, and live resin infusions, coated on the flower or built as a pressed core. The infusion is scoped on the spec and proved on the pilot.",
      },
      {
        q: "Can we order singles or multipacks?",
        a: "Both. Formats include 0.5g minis, 0.7g shorties, 1g, and 1.25g, packed in tubes, jars, tins, or mylar.",
      },
      {
        q: "Do you start pre-roll runs with a pilot?",
        a: "Yes. A short pilot proves weight, fill, infusion distribution, tip seating, and burn before the production slot is released.",
      },
    ],
    quickInquiry: true,
  },
  {
    slug: "aio-vape-filling-ny",
    href: "/aio-vape-filling-ny",
    navLabel: "510 Cartridge & AIO Vape Filling",
    linkLabel: "Learn more about NY vape filling",
    eyebrow: "Vapes · Flushing, Queens",
    h1: "NY 510 cartridge and AIO vape filling.",
    lede:
      "510 cartridges and 1g and 2g all-in-one vapes, filled, capped, labeled, and packed in Flushing for licensed New York cannabis brands — with hardware matched to the oil you are actually running.",
    title: "NY 510 Cartridge & AIO Vape Filling | Powerbrands",
    description:
      "510 cartridge and 1g and 2g AIO vape filling and co-packing in New York: hardware filling, labeling, and compliant packaging from a licensed NY processor.",
    serviceName: "NY 510 Cartridge & AIO Vape Filling & Co-Packing",
    serviceType: "Cannabis vape filling and co-packing",
    image: {
      src: "/images/products/apollo-ny-aio-peach-ringz-2g.webp",
      alt: "Apollo 2 gram live resin all-in-one vape and carton, Peach Ringz",
      caption: "Apollo 2G live resin AIO vape",
    },
    specsHeading: "Hardware, oil, and fill checks.",
    specs: [
      {
        label: "Formats",
        value:
          "510 cartridges. 1g and 2g all-in-one vapes, including live resin and distillate fills, and dual-chamber devices when the spec calls for them.",
      },
      {
        label: "Hardware",
        value:
          "Ceramic-core 510s and postless, rechargeable AIOs. Partner-supplied hardware or hardware Powerbrands sources against the oil.",
      },
      {
        label: "Filling",
        value:
          "Hardware filling and capping, then labeling and compliant packaging. Hardware is matched to viscosity and called out on the batch record.",
      },
      {
        label: "QC",
        value:
          "Fill weight, leak check, airflow, and hardware-lot traceability. A pilot device is filled before the run is released.",
      },
    ],
    modelsHeading: "Your hardware, or hardware we source.",
    models: [
      {
        title: "Turnkey white-label",
        body:
          "Powerbrands scopes the fill and sources hardware and packaging as the quote assigns, and delivers finished cartridges or AIOs under your brand.",
      },
      {
        title: "Co-packing / tolling",
        body:
          "You supply the oil, hardware, or packaging. We fill, cap, label, and prepare the batch for release, with hardware-lot traceability on the batch record.",
      },
    ],
    complianceHeading: "Labeled, tested, tagged, handed off.",
    compliance: [
      {
        title: "Labeling & packaging",
        body: [
          "Packaging and labeling verification, and child-resistant packaging where required, checked against the approved spec before release.",
        ],
      },
      {
        title: "ACT Labs & Kaycha testing",
        body: [
          "A full panel at ACT Labs and Kaycha on the pilot and on the production lot. A lot does not leave on a schedule that outruns its lab release.",
        ],
      },
      {
        title: "NY OCM & Metrc",
        body: [
          "Lots are tagged in Metrc before release. Released goods hand off to our licensed New York distribution partners, ",
          nabis,
          " and ",
          emcann,
          ".",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you fill both 510 cartridges and AIO vapes?",
        a: "Yes. 510 cartridges and 1g and 2g all-in-one vapes, including live resin and distillate fills.",
      },
      {
        q: "Can we supply our own hardware?",
        a: "Yes. Partner-supplied hardware can be tolled, or Powerbrands can source hardware matched to the oil. The quote states which side supplies what.",
      },
      {
        q: "How is a vape run checked before release?",
        a: "Fill weight, leak check, airflow, and hardware-lot traceability, plus labeling verification and a full panel at ACT Labs and Kaycha.",
      },
    ],
    quickInquiry: false,
  },
  {
    slug: "flower-packaging-ny",
    href: "/flower-packaging-ny",
    navLabel: "Flower, Smalls & Infused Ground",
    linkLabel: "Learn more about NY flower packaging",
    eyebrow: "Flower · Flushing, Queens",
    h1: "NY cannabis flower, smalls, and infused ground co-packing.",
    lede:
      "Jars, mylar bags, smalls, and infused ground — finished flower packed in Flushing for licensed New York cannabis brands, and toll processing for NY cultivators.",
    title: "NY Cannabis Flower Packaging & Co-Packing | Powerbrands",
    description:
      "Flower, smalls, and infused ground co-packing in New York: jars and mylar bags, toll processing for cultivators, white-label for brands. Licensed NY processor.",
    serviceName: "NY Cannabis Flower, Smalls & Infused Ground Co-Packing",
    serviceType: "Cannabis flower packaging and co-packing",
    image: {
      src: "/images/products/sticky-smallz-ny-7g-bag-spacerunts.webp",
      alt: "Sticky Smallz 7g flower bag, Space Runtz",
      caption: "Sticky Smallz 7g smalls",
    },
    specsHeading: "Flower formats and packaging.",
    specs: [
      {
        label: "Formats",
        value:
          "Jars and mylar bags. Smalls. Ground flower and infused ground. Eighths through the pack size on your spec.",
      },
      {
        label: "Inputs",
        value:
          "Partner flower and biomass on a toll, or inputs scoped into a turnkey run. The quote states which side supplies what.",
      },
      {
        label: "Packaging",
        value:
          "Jars, mylar, and labels from your dieline or a turnkey pack. Weight and closure checked at fill.",
      },
      {
        label: "QC",
        value:
          "Weight, moisture, foreign material, and grind consistency on infused ground. A retain stays with the batch record.",
      },
    ],
    modelsHeading: "Toll processing for cultivators, white-label for brands.",
    models: [
      {
        title: "Toll processing for NY cultivators",
        body:
          "Your flower and biomass, finished into jars, mylar, smalls, and infused ground. Batch records tie the finished goods back to the material you send.",
      },
      {
        title: "White-label for brands",
        body:
          "Powerbrands scopes the inputs the quote assigns and delivers finished, labeled flower under your brand, with the vessel and label sourced when you want a turnkey pack.",
      },
    ],
    complianceHeading: "Checked, tested, tagged, handed off.",
    compliance: [
      {
        title: "Packaging & labeling",
        body: [
          "Packaging and labeling verification against the approved spec, with weight and closure checked at fill.",
        ],
      },
      {
        title: "ACT Labs & Kaycha testing",
        body: [
          "A full panel at ACT Labs and Kaycha before the lot is released. A lot does not leave on a schedule that outruns its lab release.",
        ],
      },
      {
        title: "NY OCM & Metrc",
        body: [
          "Lots are tracked and tagged in Metrc before release. Released goods hand off to our licensed New York distribution partners, ",
          nabis,
          " and ",
          emcann,
          ".",
        ],
      },
    ],
    faqs: [
      {
        q: "Which flower packs do you run?",
        a: "Jars and mylar bags, smalls, ground flower, and infused ground, from eighths through the pack size on your spec.",
      },
      {
        q: "Can cultivators send flower for toll packaging?",
        a: "Yes. NY cultivators can send flower and biomass for toll processing into finished, labeled packs, with batch records tied back to the material sent.",
      },
      {
        q: "Who tests packaged flower?",
        a: "ACT Labs and Kaycha run a full panel before the lot is released, and lots are tagged in Metrc.",
      },
    ],
    quickInquiry: false,
  },
];

export const formatPages: Record<string, { href: string; linkLabel: string }> = {
  "Pre-Rolls": {
    href: formatPageList[0].href,
    linkLabel: formatPageList[0].linkLabel,
  },
  Vapes: {
    href: formatPageList[1].href,
    linkLabel: formatPageList[1].linkLabel,
  },
  Flower: {
    href: formatPageList[2].href,
    linkLabel: formatPageList[2].linkLabel,
  },
};

export function getFormatPage(slug: FormatSlug): FormatPage {
  const page = formatPageList.find((item) => item.slug === slug);
  if (!page) throw new Error("Unknown format page: " + slug);
  return page;
}
