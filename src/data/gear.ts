import type { ImageName } from "./images";

export type Gear = { id: string; name: string; price: number; image: ImageName; alt: string; text: string; spec: string; for: string };

export const gear: Gear[] = [
  { id: "dripper", name: "Clay cone dripper", price: 98000, image: "dripper", alt: "Orange ceramic coffee dripper on a folded cloth", text: "Ceramic, one to two cups. Heavy enough to stay put and warm enough to keep the water hot.", spec: "Size 02 papers", for: "Pour over" },
  { id: "kettle", name: "Gooseneck kettle", price: 265000, image: "kettle", alt: "Steel gooseneck kettle on a concrete block", text: "A thin spout and a slow stream, so you decide where the water lands. For gas and electric stoves.", spec: "1 litre, stainless steel", for: "Pour over" },
  { id: "grinder", name: "Hand grinder", price: 340000, image: "grinder", alt: "White hand grinder next to a scale and a small cup", text: "Steel burrs and about forty seconds of work per cup. The single best upgrade in any kitchen.", spec: "Holds 25 g", for: "Everything" },
  { id: "scale", name: "Brew scale with timer", price: 185000, image: "scale", alt: "Flat black coffee scale on a pale table", text: "Weighs to a tenth of a gram and counts the seconds. Dull to own, impossible to give back.", spec: "Up to 2 kg", for: "Everything" },
  { id: "moka", name: "Moka pot, three cups", price: 128000, image: "moka", alt: "Black moka pot beside a terracotta cup on a marble tray", text: "The pot most Colombian kitchens already have, in black. Fill it with hot water and keep the flame low.", spec: "Aluminium, 160 ml", for: "Stove" },
  { id: "server", name: "Glass server", price: 112000, image: "server", alt: "Glass coffee server on a bamboo tray", text: "For sharing, and for seeing how much is left. The handle stays cool, the coffee does not.", spec: "600 ml, heat proof glass", for: "Pour over" },
];

export const gearItem = (id: string) => gear.find((g) => g.id === id);

export const giftAmounts = [60000, 120000, 200000, 350000];
