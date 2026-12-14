/**
 * Single source of truth for site copy and business data.
 * Address, hours and social links are still PLACEHOLDERS — confirm before launch.
 */

export const site = {
  name: "Signature Spares Trading",
  shortName: "Signature Spares",
  city: "Muscat",
  description:
    "Genuine and quality-assured spare parts for JCB, Volvo and Bobcat machines, diesel engines and electrical systems — supplied from Muscat, Oman, with expert advice at the counter.",
  phone: "+968 7796 5352",
  phoneHref: "tel:+96877965352",
  phoneAlt: "+968 7798 5352",
  phoneAltHref: "tel:+96877985352",
  whatsapp: "96877965352",
  whatsappAlt: "96877985352",
  email: "signature.spares.oman@gmail.com",
  emailAlt: "signature.spares@gmail.com",
  address: ["Ghala Industrial Area", "Muscat, Sultanate of Oman"],
  hours: [
    { days: "Sat – Thu", time: "8:00 – 13:30 · 15:00 – 20:00" },
    { days: "Friday", time: "8:00 – 11:30" },
  ],
  social: [
    { name: "Facebook", href: "#" },
    { name: "Instagram", href: "#" },
    { name: "LinkedIn", href: "#" },
  ],
} as const;

export const whatsappLink = (text?: string, number: string = site.whatsapp) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const nav = [
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Services", href: "#services" },
  { label: "Why us", href: "#why" },
  { label: "Brands", href: "#brands" },
  { label: "Contact", href: "#contact" },
] as const;

export type ImageKey = keyof typeof import("./images").images;

export type ProductCategory = {
  slug: string;
  code: string;
  title: string;
  blurb: string;
  parts: string[];
  image: ImageKey;
};

export const products: ProductCategory[] = [
  {
    slug: "jcb-parts",
    code: "P—01",
    title: "JCB Parts",
    blurb: "Backhoe loaders, telehandlers and excavators — from lift pumps to complete transmission kits.",
    parts: ["Hydraulic pumps & seal kits", "Transmission & axle parts", "Lift pumps & filters", "Diesel Max engine parts"],
    image: "jcb",
  },
  {
    slug: "volvo-parts",
    code: "P—02",
    title: "Volvo Parts",
    blurb: "Backhoes BL61 – BL71 Plus and excavators EC210 – EC300.",
    parts: ["Swing motor parts", "Brake & transmission", "Seal kits"],
    image: "volvo",
  },
  {
    slug: "engine-parts",
    code: "P—03",
    title: "Engine Parts",
    blurb: "Perkins, Cummins, Kubota, Deutz, Isuzu and more.",
    parts: ["Gasket sets & liners", "Injectors & fuel pumps", "Turbochargers"],
    image: "engine",
  },
  {
    slug: "bobcat-parts",
    code: "P—04",
    title: "Bobcat Parts",
    blurb: "Skid-steer and compact loader spares.",
    parts: ["Drive motors", "Hydraulic cylinders", "Filters & belts"],
    image: "bobcat",
  },
  {
    slug: "electric-parts",
    code: "P—05",
    title: "Electrical Parts",
    blurb: "Starting and charging systems.",
    parts: ["Starter motors", "Alternators", "Regulators & switches"],
    image: "electrical",
  },
  {
    slug: "machine-glass",
    code: "P—06",
    title: "Glass for Machines",
    blurb: "Cab glass for construction machines.",
    parts: ["Front & rear screens", "Side & door glass", "Seals & rubbers"],
    image: "glass",
  },
];

export type Service = {
  title: string;
  description: string;
  image: ImageKey;
};

export const services: Service[] = [
  {
    title: "Parts Delivery",
    description:
      "Order by phone or WhatsApp and we dispatch across Muscat and the wider Sultanate — straight to the workshop or the job site.",
    image: "delivery",
  },
  {
    title: "Service & Maintenance",
    description:
      "Scheduled servicing and repair for backhoes, excavators and loaders, carried out by technicians who work on these machines every day.",
    image: "maintenance",
  },
  {
    title: "Glass Fitting",
    description:
      "Supply and fitting of cab glass with a complete safety check, so the machine goes back to work sealed and secure.",
    image: "glassFitting",
  },
  {
    title: "ECU Diagnostics & Repair",
    description:
      "Computer checking, fault-code reading and ECU repair to find the real cause before any part is replaced.",
    image: "ecu",
  },
];

export const reasons = [
  {
    icon: "shield",
    title: "Genuine, verified parts",
    text: "Every part is matched to your machine's model and serial before it leaves the shelf — genuine and quality-assured alternatives, clearly labelled.",
  },
  {
    icon: "advice",
    title: "Advice from people who know the machine",
    text: "Our traders know what each part does. Describe the fault and we'll tell you what to replace — and what else to check.",
  },
  {
    icon: "stock",
    title: "Three backhoe brands under one roof",
    text: "JCB, Volvo and Bobcat, plus the engines and electrics behind them. One call instead of five suppliers.",
  },
  {
    icon: "dispatch",
    title: "Fast dispatch, fewer idle days",
    text: "Stocked locally in Muscat so the parts you need reach site quickly and machines get back to work.",
  },
] as const;

export const qualities = [
  { word: "Precision", text: "The right part number, the first time." },
  { word: "Integrity", text: "Honest advice, even when the fix is cheaper than you expected." },
  { word: "Availability", text: "A growing warehouse of references, ready to dispatch." },
  { word: "Expertise", text: "Years behind the counter with heavy equipment." },
  { word: "Commitment", text: "We stay on the call until your machine is moving." },
] as const;

export const brands = [
  { name: "JCB", kind: "Machines" },
  { name: "Volvo CE", kind: "Machines" },
  { name: "Bobcat", kind: "Machines" },
  { name: "Perkins", kind: "Engines" },
  { name: "Cummins", kind: "Engines" },
  { name: "Deutz", kind: "Engines" },
  { name: "Kubota", kind: "Engines" },
  { name: "Isuzu", kind: "Engines" },
  { name: "Hino", kind: "Engines" },
  { name: "Mitsubishi", kind: "Engines" },
  { name: "WPS", kind: "Electrical" },
  { name: "Letrika", kind: "Electrical" },
] as const;

export const lineage = [
  "Perkins engine parts",
  "JCB backhoes & telehandlers",
  "Volvo backhoes & excavators",
  "Bobcat & multi-brand engines",
] as const;

export type HeroSlide = {
  key: string;
  /** Short tab label shown in the slider controls. */
  tab: string;
  /** Heading, one entry per visual line. The last line is accented. */
  title: string[];
  subtitle: string;
  image: ImageKey;
  /** Object position for the photo, so the subject stays clear of the copy. */
  focus?: string;
  primary: { label: string; href: string };
};

export const heroSlides: HeroSlide[] = [
  {
    key: "machines",
    tab: "Machines",
    title: ["Parts that keep", "heavy machines", "moving."],
    subtitle:
      "Genuine and quality-assured spares for JCB, Volvo and Bobcat machines — matched to your machine, advised by people who know it.",
    image: "hero",
    focus: "62% center",
    primary: { label: "Explore products", href: "#products" },
  },
  {
    key: "brands",
    tab: "Brands",
    title: ["JCB. Volvo. Bobcat.", "One parts counter."],
    subtitle:
      "Filters, hydraulics, undercarriage and engine parts across the brands on your site — so one call sorts the whole fleet.",
    image: "volvo",
    focus: "center",
    primary: { label: "See supported brands", href: "#brands" },
  },
  {
    key: "stock",
    tab: "Stock",
    title: ["Stocked in Muscat.", "Dispatched today."],
    subtitle:
      "Fast-moving parts held locally and delivered across Muscat, with sourcing for the harder-to-find numbers.",
    image: "warehouse",
    focus: "center",
    primary: { label: "Check a part number", href: whatsappLink("Hello, I'd like to check stock for part number: ") },
  },
  {
    key: "service",
    tab: "Service",
    title: ["Service, glass", "and ECU repair."],
    subtitle:
      "Maintenance, cab glass fitting and electronic diagnostics from the same team that supplies your parts.",
    image: "maintenance",
    focus: "center",
    primary: { label: "Our services", href: "#services" },
  },
];
