/**
 * Photography (Unsplash License). Swap `src` for files in /public when
 * real company photography is available — alt text stays here.
 */
const u = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2400&q=80`;

export const images = {
  hero: {
    src: u("1580901368919-7738efb0f87e"),
    alt: "Yellow tracked excavator working on a rocky site beneath mountains",
  },
  heroDetail: {
    src: u("1537462715879-360eeb61a0ad"),
    alt: "Close-up of machined engine components and suspension springs",
  },
  warehouse: {
    src: u("1553413077-190dd305871c"),
    alt: "Long warehouse aisle with high racking stocked with boxed parts",
  },
  workshop: {
    src: u("1581092160562-40aa08e78837"),
    alt: "Engineer annotating technical part drawings on a workbench",
  },
  jcb: {
    src: u("1504222490345-c075b6008014"),
    alt: "Technician servicing the engine bay of a yellow machine",
  },
  volvo: {
    src: u("1523848309072-c199db53f137"),
    alt: "Excavators and haul trucks working in an open quarry",
  },
  engine: {
    src: u("1486262715619-67b85e0b08d3"),
    alt: "Close-up of an engine with belts, pulleys and alternator",
  },
  bobcat: {
    src: u("1541888946425-d81bb19240f5"),
    alt: "Construction crew in high-visibility vests on a large site",
  },
  electrical: {
    src: u("1517420704952-d9f39e95b43e"),
    alt: "Wiring and a multimeter on a workbench during electrical testing",
  },
  glass: {
    src: u("1592805144716-feeccccef5ac"),
    alt: "Heavy truck reflected in a vehicle's glass on an open road",
  },
  delivery: {
    src: u("1612630741022-b29ec17d013d"),
    alt: "Courier loading a parcel into the back of a delivery van",
  },
  maintenance: {
    src: u("1504917595217-d4dc5ebe6122"),
    alt: "Technician grinding metal with sparks flying in a workshop",
  },
  glassFitting: {
    src: u("1559302504-64aae6ca6b6d"),
    alt: "Gloved hands fitting a reflective panel into a frame",
  },
  ecu: {
    src: u("1620283085439-39620a1e21c4"),
    alt: "Close-up of a circuit board with chips and connectors",
  },
  team: {
    src: u("1589792923962-537704632910"),
    alt: "Warehouse team moving boxed stock across the floor",
  },
  cta: {
    src: u("1519003722824-194d4455a60c"),
    alt: "Truck driving along a desert mountain highway",
  },
} as const;
