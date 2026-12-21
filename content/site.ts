// Every word, photograph and contact on the home page lives here, so the client's real details
// replace the stand-ins in one file. Voice: technical-dry (taste-skill copy-registers): exact trade
// nouns, "we" for the work, no virtue words, no invented figures.
//
// STAND-INS to replace (listed in the build report):
// - every photograph below (Wikimedia Commons, licensed; data-source="stand-in")
// - the town (Muscat, assumed)
// Emails and phone numbers are the client's own. Quote requests go to the first email.

export type Photo = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
  /** object-position for the crop */
  pos?: string;
  posPhone?: string;
};

/** sizes: the suffixed widths on disk (photo-<id>-<w>.webp); full: the width of the unsuffixed file, if any */
const p = (
  id: string,
  sizes: number[],
  full: number | null,
  width: number,
  height: number,
  alt: string,
  pos?: string,
  posPhone?: string,
): Photo => {
  const files = sizes.map((w) => ({ url: `/photos/photo-${id}-${w}.webp`, w }));
  if (full) files.push({ url: `/photos/photo-${id}.webp`, w: full });
  return {
    src: files[files.length - 1].url,
    srcSet: files.map((f) => `${f.url} ${f.w}w`).join(", "),
    width,
    height,
    alt,
    pos,
    posPhone,
  };
};

const emails = ["signature.spares.oman@gmail.com", "signature.spares@gmail.com"];

export const site = {
  name: "Signature Spares Trading",
  initial: "S",
  title: "Signature Spares Trading: machinery spare parts in Oman",
  description:
    "Genuine, OEM and aftermarket spare parts for forklifts, construction machinery, cranes and trucks, quoted from your part number.",
  town: "Muscat, Oman",
  emails,
  phones: [
    { label: "+968 7796 5352", href: "tel:+96877965352" },
    { label: "+968 7798 5352", href: "tel:+96877985352" },
  ],
  formAction: `mailto:${emails[0]}`,
  mainAction: "Request a quote",
};

export const nav = [
  { label: "Parts", href: "#ranges" },
  { label: "Brands", href: "#brands" },
  { label: "Process", href: "#process" },
  { label: "Industries", href: "#industries" },
];

export const hero = {
  h1: "Machinery spare parts in Oman",
  slides: [
    {
      id: "forklifts",
      short: "Forklifts",
      label: "Forklifts and warehouse equipment",
      lead: "Lift and tilt cylinders, mast rollers, brake shoes and solid tyres for Toyota, TCM, Hyster and Komatsu forklifts.",
      photo: p("f9436500", [500, 960, 1280], null, 2400, 1870, "A warehouse with tall pallet racks and a forklift moving stock on the floor", "50% 60%", "40% 60%"),
    },
    {
      id: "construction",
      short: "Construction",
      label: "Construction machinery",
      lead: "Undercarriage, hydraulic pumps, filters and engine parts for JCB, Bobcat, Volvo and Caterpillar backhoes and excavators.",
      photo: p("f114020799", [500, 960, 1280], 1920, 6240, 4160, "A yellow tracked excavator digging into a mound of earth under a clear sky", "62% 50%", "70% 50%"),
    },
    {
      id: "trucks",
      short: "Trucks and fleets",
      label: "Trucks and fleet vehicles",
      lead: "Brake discs and pads, clutch kits, alternators, starters and cooling parts for trucks and buses, line by line from your service list.",
      photo: p("f56265613", [500, 960, 1280], 1920, 5616, 3744, "A heavy truck tractor parked inside a repair workshop", "60% 55%", "62% 55%"),
    },
  ],
};

export const ranges = {
  h2: "Four machine ranges.",
  h2Muted: "One supplier.",
  items: [
    {
      id: "forklift",
      title: "Forklift parts",
      line: "For counterbalance forklifts, reach trucks and pallet stackers in warehouses and yards.",
      parts: ["Lift and tilt cylinders", "Mast rollers and chains", "Brake shoes", "Solid tyres"],
      photo: p("f21923124", [500, 960], 1280, 3264, 2448, "A double-acting hydraulic cylinder with its mounting clevis"),
    },
    {
      id: "construction",
      title: "Construction machinery parts",
      line: "For backhoe loaders, excavators and telehandlers working on site.",
      parts: ["Tracks and rollers", "Hydraulic pumps", "Bucket teeth", "Engine filters"],
      photo: p("f182885732", [500, 960], 1280, 2500, 1667, "The track and rollers of an excavator undercarriage in wet gravel"),
    },
    {
      id: "crane",
      title: "Crane and industrial parts",
      line: "For overhead cranes, hoists and the drives of the plant around them.",
      parts: ["Wire rope hoists", "Hook blocks", "Gear motors", "Bearings and seals"],
      photo: p("f46879479", [500, 960], 1280, 2466, 1917, "An electric wire rope hoist with its drum, motor and hook block"),
    },
    {
      id: "trucks",
      title: "Truck and fleet parts",
      line: "For trucks, buses and service vehicles that need to stay on the road.",
      parts: ["Brake discs and pads", "Clutch kits", "24V alternators", "Radiators"],
      photo: p("f3639003", [500, 960], 1280, 2560, 1920, "A truck air disc brake with its caliper and wheel hub studs"),
    },
  ],
};

export const brands = {
  h2: "Parts for the makes on your site",
  lead: "Name the machine and we find the part, in the grade that suits the job and the budget.",
  // The three grades side by side. Every row restates the grade's own line; the price marks only order them
  // (aftermarket usually lowest, as its line says) and name no figure.
  grades: [
    {
      name: "Genuine parts",
      line: "Made and boxed by the machine maker, with its part number.",
      madeBy: "The machine maker",
      box: "The maker's own",
      price: 3,
      priceWord: "Highest of the three",
    },
    {
      name: "OEM parts",
      line: "Made by the maker's own supplier to the same drawing, without the maker's box.",
      madeBy: "The maker's own supplier",
      box: "The supplier's",
      price: 2,
      priceWord: "In between",
    },
    {
      name: "Aftermarket parts",
      line: "Made to fit by a third party, usually the lowest price for wear parts.",
      madeBy: "A third party",
      box: "The third party's",
      price: 1,
      priceWord: "Usually the lowest",
    },
  ],
  noteLink: "Send a part number",
  label: "Makes we source parts for",
  names: [
    "Toyota", "TCM", "Hyster", "Komatsu", "Nissan", "Mitsubishi", "JCB", "Bobcat",
    "Volvo", "Caterpillar", "Perkins", "Cummins", "Deutz", "Isuzu", "Hino",
  ],
  note: "Genuine, OEM and aftermarket, quoted side by side where all three exist.",
};

export const process = {
  h2: "How a parts quote works.",
  h2Muted: "It starts with the number.",
  lead: "Most requests come with a part number from a label, a manual or an old invoice. A photo of the worn part works too.",
  steps: [
    { title: "Send the part number", line: "By the form, with the machine's brand, model and serial number." },
    { title: "Part number cross-check", line: "We check it against OEM catalogues and superseded numbers, so the part fits your machine." },
    { title: "Price and lead time per part", line: "Price, brand option and lead time on every line." },
    { title: "Order confirmation", line: "Approve the lines you want and we prepare the order." },
  ],
  diagram: {
    layout: "fanin",
    alt: "Parts for forklifts, construction machinery, cranes and trucks go into one parts list and come back as one quote.",
    sources: [
      { label: "Forklifts", icon: "ui:forklift", sub: "Mast, hydraulics" },
      { label: "Machinery", icon: "ui:construction", sub: "Tracks, pumps" },
      { label: "Cranes", icon: "ui:factory", sub: "Hoists, motors" },
      { label: "Trucks", icon: "ui:truck", sub: "Brakes, clutches" },
    ],
    target: { label: "One parts list", icon: "ui:clipboard-list" },
    then: { label: "One quote", icon: "ui:file-text", meta: "per line" },
  },
};

export const industries = {
  h2: "Where our parts keep machines working",
  lead: "Requests come from four kinds of operation, each with its own machines and its own deadlines.",
  chapters: [
    {
      title: "Construction sites",
      line: "Contractors and plant-hire firms keeping backhoes and excavators working through a project.",
      photo: p("f128966887", [500, 960, 1280], null, 4000, 3000, "A backhoe loader moving earth on a construction site"),
    },
    {
      title: "Port forklifts and cranes",
      line: "Terminals and warehouses running forklifts, reach stackers and cranes through every shift.",
      photo: p("f202328617", [500, 960, 1280], null, 6000, 3543, "A row of ship-to-shore container cranes along a port quay"),
    },
    {
      title: "Factories and plants",
      line: "Production halls that depend on overhead cranes, hoists, motors and gearboxes.",
      photo: p("f46879174", [500, 960, 1280], 1920, 5616, 3744, "Yellow overhead cranes running along a factory hall"),
    },
    {
      title: "Fleet trucks and buses",
      line: "Fleet workshops servicing trucks and buses between routes.",
      photo: p("f98540441", [500, 960, 1280], 1920, 4000, 3000, "The open engine bay of a bus in a fleet workshop"),
    },
  ],
};

export const quote = {
  h2: "Request a parts quote",
  lead: "Fill in what you know. A part number is best; a machine model with a photo also works.",
  photo: p("f25644143", [500, 960], 1280, 4608, 3072, "Shelves of boxed spare parts in a parts store"),
  sent: "Your quote request is in. We reply with prices and lead times.",
  after: "We reply by email with a price and lead time for every line.",
};

export const close = {
  h2: "Send us your parts list",
  line: "Forklifts, machinery, cranes and trucks on one list, answered with one quote.",
  lede: "Spare parts for forklifts, construction machinery, cranes and trucks, supplied in Oman.",
};
