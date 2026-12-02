/**
 * Photography library.
 *
 * All photos are from Unsplash and free to use commercially under the
 * Unsplash License (https://unsplash.com/license). They are REPRESENTATIVE
 * cable photography — none of them show actual 3Star Cables products or
 * packaging. Replace them with real 3Star product photos when available
 * (drop the files in /public/images and set `local` below).
 *
 * Images are served through the Unsplash CDN by default (see src/lib/image-loader.ts).
 * Run `npm run images:download` to copy them into /public/images and serve
 * them from your own domain instead (set NEXT_PUBLIC_SELF_HOST_IMAGES=true).
 */

export type Photo = {
  /** Unsplash CDN id (photo-XXXX) */
  id: string;
  /** Unsplash photo page — for licence verification and credits */
  page: string;
  /** Filename used when self-hosted in /public/images */
  file: string;
  alt: string;
  width: number;
  height: number;
};

const p = (id: string, page: string, file: string, alt: string, width = 1600, height = 1067): Photo => ({
  id,
  page,
  file,
  alt,
  width,
  height,
});

export const photos = {
  copperCoilGold: p(
    "photo-1707409464255-e78eb873298a",
    "https://unsplash.com/photos/TqueZSSAloY",
    "copper-coil-gold.jpg",
    "Tightly wound coil of bright copper wire glowing under warm studio light against a black background",
    1600,
    900,
  ),
  copperSpiralDark: p(
    "photo-1584774354932-62ceb99e6053",
    "https://unsplash.com/photos/Uwq_F5G4yOo",
    "copper-spiral-dark.jpg",
    "Close-up of a copper wire spiral receding into shadow",
  ),
  copperBraid: p(
    "photo-1678119895596-411628b1f6be",
    "https://unsplash.com/photos/xPVUA7Jrl58",
    "copper-braid.jpg",
    "Macro view of braided copper conductor strands on a black background",
  ),
  copperStrandsMixed: p(
    "photo-1714352069805-e0bf94d1381f",
    "https://unsplash.com/photos/eolqn65X-DE",
    "copper-strands-mixed.jpg",
    "Bare copper conductor strands tangled with black insulated cable",
  ),
  houseWiresColour: p(
    "photo-1761507320645-b11a00bfcc34",
    "https://unsplash.com/photos/Sbxf5Dbyerk",
    "house-wires-colour.jpg",
    "Bundle of colour-coded insulated house wires — red, yellow, green, blue and black — on a light background",
  ),
  houseWiresCoiled: p(
    "photo-1764866085369-44c7ef1a18f3",
    "https://unsplash.com/photos/Ko9BRlj1RzM",
    "house-wires-coiled.jpg",
    "Loosely coiled colour-coded insulated wires on a grey surface",
  ),
  wireRollsWall: p(
    "photo-1607631755187-298a3f9a640a",
    "https://unsplash.com/photos/ioAUyH-MkYs",
    "wire-rolls-wall.jpg",
    "Rows of coiled metal-clad cable hanging on a wall, each marked with red tags",
  ),
  boardWiring: p(
    "photo-1601462904263-f2fa0c851cb9",
    "https://unsplash.com/photos/iOLHAIaxpDA",
    "board-wiring.jpg",
    "Yellow, blue and black insulated wires routed through an electrical distribution board",
  ),
  blackCablesPile: p(
    "photo-1687038520579-8d8f24721267",
    "https://unsplash.com/photos/WdnrKQzwEAI",
    "black-cables-pile.jpg",
    "Lengths of black insulated power cable lying side by side",
  ),
  blackCablesStack: p(
    "photo-1687038520693-e528c10e450a",
    "https://unsplash.com/photos/EYAfw1ujabI",
    "black-cables-stack.jpg",
    "Stack of thick black sheathed power cables",
  ),
  greyStrandedConductor: p(
    "photo-1644238017851-21f15062c213",
    "https://unsplash.com/photos/LMTyPzondZQ",
    "grey-stranded-conductor.jpg",
    "Close-up of twisted grey stranded conductors with a metallic finish",
  ),
  greyTwistedCable: p(
    "photo-1518181835702-6eef8b4b2113",
    "https://unsplash.com/photos/hokONTrHIAQ",
    "grey-twisted-cable.jpg",
    "Grey and white twisted cable against a dark blue background",
  ),
  silverWires: p(
    "photo-1765177842438-4d5f5da89b43",
    "https://unsplash.com/photos/o8uowbwIpAI",
    "silver-wires.jpg",
    "Silver-white wires casting shadows against a black background",
  ),
  cableReel: p(
    "photo-1755413566879-a8c5a4719c86",
    "https://unsplash.com/photos/w7Ag_LdtrmU",
    "cable-reel.jpg",
    "Large industrial reel wound with black cable",
  ),
  cableSpools: p(
    "photo-1775714351784-51e93e4c12a7",
    "https://unsplash.com/photos/_jVZcb-Aovs",
    "cable-spools.jpg",
    "Several spools of black cable lined up on a concrete floor",
  ),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
