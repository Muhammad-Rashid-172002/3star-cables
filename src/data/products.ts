import type { PhotoKey } from "./images";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PRODUCT CATALOGUE — EDITABLE CONTENT
 * ─────────────────────────────────────────────────────────────────────────────
 *  These are sample catalogue entries describing the general cable types that
 *  3Star Cables trades in. They intentionally contain NO technical figures
 *  (sizes, voltage ratings, conductor counts, standards) because those have not
 *  been confirmed by the business.
 *
 *  To update the catalogue:
 *   • Edit names / descriptions below.
 *   • Add verified data to `specifications` — it appears automatically on the
 *     product page as a specification table. Leave it empty if unconfirmed.
 *   • Set `availability` only when stock status is confirmed.
 *   • Replace `images` with real 3Star product photos when you have them.
 */

export type CategorySlug = "house-wiring" | "copper-cables" | "aluminium-cables";

export type Category = {
  slug: CategorySlug;
  name: string;
  short: string;
  description: string;
  image: PhotoKey;
};

export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  summary: string;
  description: string[];
  applications: string[];
  images: PhotoKey[];
  /** Verified specifications only. Shown as a table when present. */
  specifications: { label: string; value: string }[];
  /** Confirmed availability text, e.g. "In stock — Islamabad". Leave empty if unknown. */
  availability?: string;
  featured?: boolean;
};

export const categories: Category[] = [
  {
    slug: "house-wiring",
    name: "House Wiring",
    short: "Insulated wires for homes, shops and offices.",
    description:
      "Colour-coded insulated wires for lighting circuits, power points and distribution boards in homes, apartments, shops and offices.",
    image: "houseWiresColour",
  },
  {
    slug: "copper-cables",
    name: "Copper Cables",
    short: "Copper conductor cables for power and wiring.",
    description:
      "Cables built on copper conductors, known for excellent conductivity and flexibility — used across residential, commercial and project installations.",
    image: "copperCoilGold",
  },
  {
    slug: "aluminium-cables",
    name: "Aluminium Cables",
    short: "Lightweight aluminium conductor cables.",
    description:
      "Aluminium conductor cables, a lighter and cost-effective option widely used for service connections, distribution and longer cable runs.",
    image: "greyStrandedConductor",
  },
];

export const products: Product[] = [
  // ── HOUSE WIRING ──────────────────────────────────────────────────────────
  {
    slug: "single-core-house-wire",
    name: "Single Core House Wire",
    category: "house-wiring",
    summary: "Insulated single-core wire for everyday domestic circuits.",
    description: [
      "Single-core insulated wire for lighting points, switches and socket circuits — the everyday wire of residential electrical work.",
      "Available in standard insulation colours so electricians can follow live, neutral and earth conventions on site.",
    ],
    applications: ["Lighting circuits", "Switch and socket wiring", "Conduit installations", "Home renovations"],
    images: ["houseWiresColour", "houseWiresCoiled", "boardWiring"],
    specifications: [],
    featured: true,
  },
  {
    slug: "flexible-house-wire",
    name: "Flexible House Wire",
    category: "house-wiring",
    summary: "Multi-strand flexible wire that is easy to route and terminate.",
    description: [
      "Multi-strand flexible wire that bends easily through conduits, boxes and tight corners, making installation quicker and neater.",
      "A practical choice for electricians who want clean terminations in switchboards and fittings.",
    ],
    applications: ["Distribution boards", "Fixtures and fittings", "Tight conduit routes", "Shop and office fit-outs"],
    images: ["houseWiresCoiled", "boardWiring", "houseWiresColour"],
    specifications: [],
  },
  {
    slug: "twin-core-flat-wire",
    name: "Twin Core Flat Wire",
    category: "house-wiring",
    summary: "Flat sheathed wire carrying two insulated cores together.",
    description: [
      "Two insulated cores laid together inside a single flat outer sheath, giving a tidy run for surface and concealed wiring.",
      "Speak to our team for the core and size options currently available.",
    ],
    applications: ["Surface wiring", "Concealed wiring", "Appliance points", "Residential projects"],
    images: ["houseWiresColour", "houseWiresCoiled"],
    specifications: [],
  },
  {
    slug: "multi-core-flexible-cord",
    name: "Multi-Core Flexible Cord",
    category: "house-wiring",
    summary: "Sheathed multi-core flexible cord for appliances and extensions.",
    description: [
      "Several insulated cores inside one protective sheath, made to flex repeatedly — ideal for appliance leads and extension boards.",
    ],
    applications: ["Appliance connections", "Extension leads", "Portable equipment", "Workshops"],
    images: ["houseWiresCoiled", "blackCablesPile"],
    specifications: [],
  },

  // ── COPPER CABLES ─────────────────────────────────────────────────────────
  {
    slug: "copper-power-cable",
    name: "Copper Power Cable",
    category: "copper-cables",
    summary: "Sheathed copper conductor cable for main supply and sub-circuits.",
    description: [
      "Copper conductor power cable with insulation and an outer protective sheath, used to carry main supply to buildings and between distribution boards.",
      "Copper's high conductivity makes it a dependable choice where efficient power delivery matters.",
    ],
    applications: ["Main supply connections", "Sub-main circuits", "Commercial buildings", "Construction projects"],
    images: ["blackCablesStack", "copperCoilGold", "cableReel"],
    specifications: [],
    featured: true,
  },
  {
    slug: "multi-core-copper-cable",
    name: "Multi-Core Copper Cable",
    category: "copper-cables",
    summary: "Several copper cores inside one sheath for multi-phase runs.",
    description: [
      "Multiple insulated copper cores bundled within a single outer sheath — a neat way to run several circuits or phases together.",
    ],
    applications: ["Three-phase supply", "Machinery connections", "Industrial units", "Control and power runs"],
    images: ["blackCablesPile", "copperStrandsMixed", "cableSpools"],
    specifications: [],
  },
  {
    slug: "copper-flexible-cable",
    name: "Copper Flexible Cable",
    category: "copper-cables",
    summary: "Finely stranded copper cable built to bend and move.",
    description: [
      "Finely stranded copper conductors give this cable the flexibility needed for equipment that moves, vibrates or needs frequent re-routing.",
    ],
    applications: ["Generators and equipment", "Panel wiring", "Temporary site power", "Workshops"],
    images: ["copperBraid", "copperSpiralDark"],
    specifications: [],
  },
  {
    slug: "bare-copper-conductor",
    name: "Bare Copper Conductor",
    category: "copper-cables",
    summary: "Uninsulated copper conductor for earthing and bonding work.",
    description: [
      "Bare copper conductor commonly used by electricians and contractors for earthing and bonding systems.",
    ],
    applications: ["Earthing systems", "Bonding", "Electrical projects"],
    images: ["copperCoilGold", "copperSpiralDark"],
    specifications: [],
  },

  // ── ALUMINIUM CABLES ──────────────────────────────────────────────────────
  {
    slug: "aluminium-power-cable",
    name: "Aluminium Power Cable",
    category: "aluminium-cables",
    summary: "Sheathed aluminium conductor cable for distribution runs.",
    description: [
      "Aluminium conductor power cable with insulation and an outer sheath — a lighter, cost-effective option for distribution and longer runs.",
    ],
    applications: ["Power distribution", "Long cable runs", "Commercial projects", "Housing schemes"],
    images: ["greyStrandedConductor", "cableReel", "blackCablesStack"],
    specifications: [],
    featured: true,
  },
  {
    slug: "aluminium-service-cable",
    name: "Aluminium Service Cable",
    category: "aluminium-cables",
    summary: "Aluminium cable for connecting supply to premises.",
    description: [
      "Aluminium service cable used to bring electricity from the supply point to homes, shops and other premises.",
    ],
    applications: ["Service connections", "Residential supply", "Shops and small businesses"],
    images: ["greyTwistedCable", "cableSpools"],
    specifications: [],
  },
  {
    slug: "multi-core-aluminium-cable",
    name: "Multi-Core Aluminium Cable",
    category: "aluminium-cables",
    summary: "Multiple aluminium cores within one protective sheath.",
    description: [
      "Several insulated aluminium cores within one sheath for multi-phase distribution where weight and cost are important considerations.",
    ],
    applications: ["Three-phase distribution", "Industrial supply", "Project sites"],
    images: ["silverWires", "greyStrandedConductor"],
    specifications: [],
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productsIn = (slug: CategorySlug) => products.filter((p) => p.category === slug);
