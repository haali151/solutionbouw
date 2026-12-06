type Fireplace = {
  id: string;
  name: string;
  size: string;
  price: number;
};
export const fireplaces: Fireplace[] = [
  { id: "royal-127", name: "Royal Diamond", size: "127 cm", price: 599 },
  { id: "royal-152", name: "Royal Diamond", size: "152 cm", price: 749 },
  { id: "royal-183", name: "Royal Diamond", size: "183 cm", price: 899 },
  { id: "royal-254", name: "Royal Diamond", size: "254 cm", price: 1299 },
  { id: "decori-128", name: "Decori Slimline", size: "128 cm", price: 549 },
  { id: "decori-152", name: "Decori Slimline", size: "152 cm", price: 649 },
  { id: "decori-183", name: "Decori Slimline", size: "183 cm", price: 799 },
  { id: "decori-254", name: "Decori Slimline", size: "254 cm", price: 1199 },
  { id: "mazar-91", name: "Mazar 3D", size: "91 cm", price: 599 },
  { id: "mazar-152", name: "Mazar 3D", size: "152 cm", price: 949 },
  { id: "mazar-183", name: "Mazar 3D", size: "183 cm", price: 1099 },
  { id: "mazar-254", name: "Mazar 3D", size: "254 cm", price: 1499 },
  { id: "deep-84", name: "Deep Diamond", size: "84 cm", price: 2950 },
  { id: "deep-160", name: "Deep Diamond", size: "160 cm", price: 3850 },
  { id: "deep-190", name: "Deep Diamond", size: "190 cm", price: 4250 },
  { id: "deep-220", name: "Deep Diamond", size: "220 cm", price: 4750 },
];

export const cinewallTypes = [
  {
    id: "simple",
    name: "Simple",
    description: "Strakke Cinewall zonder nissen",
    shelves: 0,
    price: 1400,
  },
  {
    id: "2-nissen",
    name: "2 nissen",
    description: "1 nis aan iedere zijde",
    shelves: 2,
    price: 2000,
  },
  {
    id: "4-nissen",
    name: "4 nissen",
    description: "2 nissen aan iedere zijde",
    shelves: 4,
    price: 2600,
  },
  {
    id: "6-nissen",
    name: "6 nissen",
    description: "3 nissen aan iedere zijde",
    shelves: 6,
    price: 3200,
  },
];

export const cabinets = [
  { id: "none", name: "Geen TV-meubel", price: 0 },
  { id: "180", name: "TV-meubel 180 cm", price: 400 },
  { id: "240", name: "TV-meubel 240 cm", price: 600 },
  { id: "280", name: "TV-meubel 280 cm", price: 800 },
];

export function money(value: number) {
  return new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}

export type CinewallPreset = {
  id: string;
  name: string;
  description: string;
  width: number;
  cinewallType: string;
  fireplace: string;
  cabinet: string;
};

export const cinewallPresets: readonly CinewallPreset[] = [
  {
    id: "zonder-haard",
    name: "Zonder haard",
    description: "Een rustige tv-wand zonder open nissen of losse elementen.",
    width: 2,
    cinewallType: "simple",
    fireplace: "none",
    cabinet: "none",
  },
  {
    id: "met-haard",
    name: "Met elektrische haard",
    description: "Een strakke tv-wand met een ingebouwde elektrische sfeerhaard.",
    width: 2,
    cinewallType: "simple",
    fireplace: "decori-128",
    cabinet: "none",
  },
  {
    id: "met-nissen",
    name: "Met nissen en tv-meubel",
    description: "Extra ruimte voor decoratie, met een tv-meubel onder het scherm.",
    width: 3,
    cinewallType: "4-nissen",
    fireplace: "none",
    cabinet: "240",
  },
];

export function resolveCinewallPreset(value: string | string[] | undefined) {
  return typeof value === "string"
    ? cinewallPresets.find((preset) => preset.id === value) ?? null
    : null;
}

export function cinewallWidthExtra(width: number) {
  return Math.round(Math.max(0, width - 2) * 200);
}

export function getCinewallPresetDetails(preset: CinewallPreset) {
  const wall = cinewallTypes.find((item) => item.id === preset.cinewallType) ?? cinewallTypes[0];
  const fireplace = fireplaces.find((item) => item.id === preset.fireplace) ?? null;
  const cabinet = cabinets.find((item) => item.id === preset.cabinet) ?? cabinets[0];

  return {
    wall,
    fireplace,
    cabinet,
    price: wall.price + cinewallWidthExtra(preset.width) + (fireplace?.price ?? 0) + cabinet.price,
  };
}
