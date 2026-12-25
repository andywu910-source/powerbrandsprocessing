import { distributors, licenseLine, locationLine } from "./site";

export type TextPart = string | { readonly text: string; readonly href: string };

export type PartnerId = "brand" | "dispensary" | "cultivator";

export const partners: {
  id: PartnerId;
  label: string;
  short: string;
  cta: string;
  summary: string;
  points: string[];
}[] = [
  {
    id: "brand",
    label: "Brands & MSOs",
    short: "Brand / MSO",
    cta: "Build a brand brief",
    summary:
      "You keep the brand. We run the manufacturing in New York — white-label lines, overflow capacity, and new formats.",
    points: [
      "Pre-rolls, vapes, and flower under your label",
      "Turnkey sourcing or tolling against your inputs",
      "Pilot sample, full panel, then the production slot",
    ],
  },
  {
    id: "dispensary",
    label: "Licensed Dispensaries",
    short: "Dispensary",
    cta: "Build a dispensary brief",
    summary:
      "House SKUs and exclusive drops without standing up a processing line. Finished goods built for a menu.",
    points: [
      "Packaged flower, pre-rolls, and vapes",
      "Labeling checked before the lot leaves Flushing",
      "Runs sized for a menu, not only a national launch",
    ],
  },
  {
    id: "cultivator",
    label: "NY Cultivators",
    short: "Cultivator",
    cta: "Build a cultivator brief",
    summary:
      "Your flower and biomass, finished. Tolling into pre-rolls, jars, mylar, smalls, and infused ground.",
    points: [
      "Biomass and flower into finished goods",
      "Hardware and packaging sourced when you want turnkey",
      "Batch records tied back to the material you send",
    ],
  },
];

export const capabilities = [
  {
    index: "01",
    title: "Pre-Rolls",
    lede: "Standard, mini, and infused. The format New York shelves actually move.",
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
      {
        label: "Compliance",
        value:
          "Label review, batch record, New York track-and-trace tags, and lab release before the lot ships.",
      },
    ],
  },
  {
    index: "02",
    title: "Vapes",
    lede: "510 cartridges and all-in-ones, 1 gram and 2 gram, filled for the oil you are actually running.",
    specs: [
      {
        label: "Formats",
        value:
          "510 cartridges. 1g and 2g all-in-one vapes, including live resin and distillate fills.",
      },
      {
        label: "Hardware",
        value:
          "Ceramic-core 510s and postless, rechargeable AIOs. Partner-supplied hardware or hardware Powerbrands sources against the oil.",
      },
      {
        label: "Oil",
        value:
          "Distillate and live resin. Hardware is matched to viscosity and called out on the batch record.",
      },
      {
        label: "QC",
        value:
          "Fill weight, leak check, airflow, and hardware-lot traceability. A pilot device is filled before the run is released.",
      },
      {
        label: "Compliance",
        value:
          "Packaging and labeling verification, child-resistant packaging where required, tags, and a full panel before release.",
      },
    ],
  },
  {
    index: "03",
    title: "Flower",
    lede: "Jars, mylar, smalls, and infused ground — finished flower, not just biomass in a bin.",
    specs: [
      {
        label: "Formats",
        value:
          "Jars and mylar. Smalls. Ground flower and infused ground. Eighths through the pack size on your spec.",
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
      {
        label: "Compliance",
        value:
          "Packaging and labeling verification, track-and-trace, and a full panel before the lot is released.",
      },
    ],
  },
] as const;

export const steps: {
  index: string;
  title: string;
  body: readonly TextPart[];
}[] = [
  {
    index: "01",
    title: "Onboarding",
    body: [
      "License, brand, and formats. The spec states what you supply and what Powerbrands sources — oil, biomass, hardware, dielines — and the compliance constraints that travel with the lot.",
    ],
  },
  {
    index: "02",
    title: "Formulation / Sourcing",
    body: [
      "Turnkey: Powerbrands scopes the formulation and sources the inputs the quote assigns. Tolling: your biomass, oil, or packaging comes in, and the batch record ties the finished goods back to the material you send.",
    ],
  },
  {
    index: "03",
    title: "Production",
    body: [
      "GMP production under written SOPs. Weight, fill, infusion, and closure are checked on the floor. A pilot is proved before the production slot is released.",
    ],
  },
  {
    index: "04",
    title: "ACT Labs & Kaycha Testing",
    body: [
      "The pilot and the production lot go out for a full panel at ACT Labs and Kaycha. A lot does not leave on a schedule that outruns its lab release.",
    ],
  },
  {
    index: "05",
    title: "Licensed NY Distribution Handoff",
    body: [
      "Released, tagged goods hand off via ",
      { text: distributors.nabis.name, href: distributors.nabis.href },
      " and ",
      { text: distributors.emcann.name, href: distributors.emcann.href },
      ". Another licensed transfer can be written into the quote when the partner already has one.",
    ],
  },
];

export type BrandLink = {
  name: string;
  href?: string;
};

export const brandLinks = {
  muha: { name: "Muha Meds", href: "https://www.muhameds.com/" },
  bodega: { name: "Bodega Boyz", href: "https://thebodegaboyz.com/" },
  static: { name: "Static", href: "https://staticnewyork.com/" },
  apollo: { name: "Apollo", href: "https://www.smokeapollo.com/" },
  celestial: {
    name: "Celestial",
    href: "https://www.celestialcannabisnyc.com/",
  },
  cure: { name: "Cure Injoy", href: "https://cureinjoy.com/" },
  sticky: { name: "Sticky Smallz" },
} as const satisfies Record<string, BrandLink>;

export type BrandCard = {
  name: string;
  handle?: string;
  href?: string;
  logo?: string;
  surface: "cream" | "forest" | "photo";
  photo?: string;
  formats: string;
  note?: string;
  wordmark: boolean;
};

export const brands: BrandCard[] = [
  {
    name: "Static",
    handle: "@static.newyork",
    href: brandLinks.static.href,
    surface: "photo",
    photo: "/images/brands/static-logo.png",
    formats:
      "Infused pre-rolls. Kief, bubble hash, and triple-infused, built for the New York market.",
    wordmark: false,
  },
  {
    name: "Muha Meds",
    handle: "@muhameds",
    href: brandLinks.muha.href,
    logo: "/images/brands/muhameds-stacked.png",
    surface: "forest",
    formats: "510 cartridges, AIO vapes, flower, and pre-rolls.",
    wordmark: false,
  },
  {
    name: "Bodega Boyz",
    handle: "@bodegaboyz",
    href: brandLinks.bodega.href,
    logo: "/images/brands/bodega-boyz-logo.png",
    surface: "cream",
    formats:
      "Infused pre-rolls — Shorties, Chopped Cheese, Loosies — plus Deuces 1g and 2g live resin AIO, and flower.",
    wordmark: false,
  },
  {
    name: "Apollo",
    handle: "@smokeapollo",
    href: brandLinks.apollo.href,
    logo: "/images/brands/apollo-logo-white.png",
    surface: "forest",
    formats:
      "AIO vapes first — 2G live resin all-in-ones — then pre-rolls.",
    wordmark: false,
  },
  {
    name: "Celestial",
    href: brandLinks.celestial.href,
    logo: "/images/brands/celestial-logo.png",
    surface: "forest",
    formats: "1g pre-rolls and flower.",
    wordmark: false,
  },
  {
    name: "Sticky Smallz",
    surface: "cream",
    formats: "7g smalls and infused ground flower.",
    note: "Nabis partner brand",
    wordmark: true,
  },
  {
    name: "Cure Injoy",
    handle: "@cureinjoy",
    href: brandLinks.cure.href,
    logo: "/images/brands/cure-injoy-logo-black.png",
    surface: "cream",
    formats: "2G all-in-one vapes and pre-rolls.",
    wordmark: false,
  },
];

export type ProductExample = {
  label: string;
  href?: string;
};

export const productLines: {
  index: string;
  title: string;
  summary: string;
  examples: ProductExample[];
}[] = [
  {
    index: "01",
    title: "Infused Pre-Rolls",
    summary:
      "Shorties, singles, and minis. Kief, bubble hash, THCa and diamond, live resin — coated or center-pressed, then proved on a pilot before the slot opens.",
    examples: [
      {
        label: "Static kief, bubble hash, and triple-infused pre-rolls",
        href: brandLinks.static.href,
      },
      {
        label: "Bodega Boyz Shorties, Chopped Cheese, and Loosies",
        href: brandLinks.bodega.href,
      },
      {
        label: "Muha Meds pre-rolls",
        href: brandLinks.muha.href,
      },
    ],
  },
  {
    index: "02",
    title: "Live Resin & Distillate AIO Vapes",
    summary:
      "1 gram and 2 gram all-in-ones. Live resin and distillate, in hardware matched to the oil, including dual-chamber devices when the spec calls for them.",
    examples: [
      {
        label: "Apollo 2G live resin AIO vapes, then mini pre-rolls",
        href: brandLinks.apollo.href,
      },
      {
        label: "Bodega Boyz Deuces 1g and 2g live resin AIO",
        href: brandLinks.bodega.href,
      },
      {
        label: "Cure Injoy 2G AIO",
        href: brandLinks.cure.href,
      },
      {
        label: "Muha Meds all-in-ones",
        href: brandLinks.muha.href,
      },
    ],
  },
  {
    index: "03",
    title: "510 Vape Cartridges",
    summary:
      "Ceramic-core 510 cartridges. Fill weight, leak check, and hardware lot recorded against the batch before the panel comes back.",
    examples: [
      {
        label: "Muha Meds 510 cartridges",
        href: brandLinks.muha.href,
      },
    ],
  },
  {
    index: "04",
    title: "Packaged Flower & Smalls",
    summary:
      "Jars, mylar, smalls, and infused ground. Partner flower on a toll, or a turnkey pack when you want the vessel and the label sourced too.",
    examples: [
      {
        label: "Celestial 1g pre-rolls and flower",
        href: brandLinks.celestial.href,
      },
      {
        label: "Sticky Smallz 7g smalls and infused ground flower",
      },
      {
        label: "Muha Meds flower",
        href: brandLinks.muha.href,
      },
      {
        label: "Bodega Boyz flower",
        href: brandLinks.bodega.href,
      },
    ],
  },
];

export const proofPoints: {
  index: string;
  title: string;
  body: readonly TextPart[];
}[] = [
  {
    index: "01",
    title: "GMP SOPs",
    body: [
      "Kiwa ASI facility standards, written SOPs, and a batch record on every lot. The run is traceable from the spec through release.",
    ],
  },
  {
    index: "02",
    title: "ACT Labs & Kaycha",
    body: [
      "Full-panel testing on the pilot and on the production lot. A lot does not leave on a schedule that outruns its lab release.",
    ],
  },
  {
    index: "03",
    title: "NY OCM & Metrc",
    body: [
      `${licenseLine()}. Packaging and labeling are checked against the approved spec, and lots are tagged in Metrc before release. The handoff is to `,
      { text: distributors.nabis.name, href: distributors.nabis.href },
      " and ",
      { text: distributors.emcann.name, href: distributors.emcann.href },
      ".",
    ],
  },
];

export const categories = [
  "Pre-Rolls",
  "Infused Pre-Rolls",
  "510 Carts",
  "AIO Vapes",
  "Flower",
] as const;

export const models = [
  {
    id: "turnkey",
    label: "Turnkey white-label",
    detail: "Powerbrands scopes formulation and sources the inputs the quote assigns to us.",
  },
  {
    id: "tolling",
    label: "Co-packing / tolling",
    detail: "You supply biomass, oil, or packaging. We manufacture, fill, label, and prepare the lot.",
  },
] as const;

export const volumes = [
  "Pilot — under 1,000 units",
  "1,000–5,000 units",
  "5,000–25,000 units",
  "25,000+ units",
  "Not set — price a range",
] as const;

export const timelines = [
  "As soon as the sample clears",
  "Within 30 days of approval",
  "Within 60 days of approval",
  "This quarter",
  "Flexible",
] as const;

export const hardwareStates = [
  "Source hardware and packaging for us",
  "Hardware is ready — packaging is not",
  "Packaging and dielines are ready — hardware is not",
  "Hardware and packaging are both ready to toll",
] as const;

export const faqs: { q: string; a: readonly TextPart[] }[] = [
  {
    q: "Are you a licensed New York processor?",
    a: [
      `${licenseLine()}. Powerbrands is a licensed NY processor. The facility is in ${locationLine()}. Packaging and labeling are checked against the approved spec, and lots are tagged in Metrc before release. We do not ship a lot that has not cleared its required panel.`,
    ],
  },
  {
    q: "What formats can you co-pack?",
    a: [
      "Pre-rolls and infused pre-rolls, 510 cartridges, 1g and 2g AIO vapes, and packaged flower, smalls, and infused ground. Each format is quoted as a spec: the format, infusion or oil, hardware, packaging, and what has to clear before release.",
    ],
  },
  {
    q: "What are your minimums?",
    a: [
      "Minimums are set on the quote, by format and hardware. A pilot is the usual first step — a short fill, a full panel, then a production slot. Send the volume you have in mind and we will price that run, including where a smaller first order is practical.",
    ],
  },
  {
    q: "How long does a run take?",
    a: [
      "The sample comes before the production clock. After the spec is locked, the pilot is filled and sent for a full panel at ACT Labs and Kaycha. The production slot opens once that sample and the packaging are approved. Hardware lead time is usually the long pole — partner-supplied hardware and turnkey sourcing are quoted separately.",
    ],
  },
  {
    q: "What is the difference between turnkey and tolling?",
    a: [
      "Turnkey white-label: Powerbrands scopes the formulation and sources hardware, packaging, and inputs as the quote assigns, and delivers finished goods under your brand. Co-packing / tolling: you supply the biomass, oil, or packaging, and we manufacture, fill, label, and prepare the batch for release. The quote states which inputs sit on which side.",
    ],
  },
  {
    q: "Who tests the product?",
    a: [
      "Finished lots are full-panel tested by ACT Labs and Kaycha. The pilot sample is tested before the production run is released. Certificates of analysis travel with the lot. They are not hosted or searched on this site.",
    ],
  },
  {
    q: "How does distribution work?",
    a: [
      "Powerbrands is a licensed NY processor. Released goods hand off to our licensed New York distribution partners, ",
      { text: distributors.nabis.name, href: distributors.nabis.href },
      " and ",
      { text: distributors.emcann.name, href: distributors.emcann.href },
      ". The quote confirms whether the run hands off to Nabis, EMCANN, or follows another licensed transfer the partner already has in place.",
    ],
  },
  {
    q: "Can cultivators send flower or biomass for toll processing?",
    a: [
      "Yes. NY cultivators can send flower and biomass for toll processing, finished into pre-rolls, jars, mylar, smalls, and infused ground. The batch record ties the finished goods back to the material you send, and hardware and packaging can be sourced when you want a turnkey run.",
    ],
  },
  {
    q: "Can we start with a pilot?",
    a: [
      "Yes. The sample stage is a short pilot: your spec, a small fill, and a lab panel. It is how packaging, hardware, and infusion are proved before a full run is scheduled.",
    ],
  },
  {
    q: "Where is the facility?",
    a: [
      `Powerbrands is a licensed NY processor in ${locationLine()}.`,
    ],
  },
];

export const acceptExtensions = ["pdf", "ai", "eps", "png", "zip"] as const;

export const fileAccept =
  ".pdf,.ai,.eps,.png,.zip,application/pdf,application/postscript,image/png,application/zip";

export const maxFileBytes = 15 * 1024 * 1024;
export const maxFiles = 8;
