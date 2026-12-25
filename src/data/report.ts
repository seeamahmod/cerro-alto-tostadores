/** Prices in US dollars per pound of green coffee, the unit the coffee trade uses. */
export const prices = [
  { label: "Fair Trade minimum, until 30 November 2026", value: 1.8, ours: false },
  { label: "Fair Trade minimum, from 1 December 2026", value: 2, ours: false },
  { label: "Average we agreed at the farm in 2026", value: 4.14, ours: true },
];

/** One bag of La Esperanza, COP 62,000. The parts add up to the price. */
export const bagSplit = [
  { label: "The farm", amount: 15500, text: "Paid for the green coffee in one bag, agreed after cupping." },
  { label: "Milling and transport", amount: 5500, text: "Dry mill in Pitalito, sacks, and the truck to Medellín." },
  { label: "Roasting and packing", amount: 14000, text: "Gas, bags, labels and the people at the roaster." },
  { label: "Bar, web shop and team", amount: 20500, text: "Rent in Laureles, salaries, and everything with a plug." },
  { label: "Next harvest", amount: 6500, text: "Kept aside to pay farmers an advance before picking starts." },
];

export const priceByRegion = [
  { region: "Huila", farms: 17, sacks: 402, price: "4.05", top: "6.80" },
  { region: "Nariño", farms: 11, sacks: 148, price: "4.72", top: "7.10" },
  { region: "Antioquia", farms: 13, sacks: 366, price: "4.00", top: "5.20" },
];

export const promises = [
  { title: "Kept", items: ["Advances of 40% paid to every farm that asked, before picking.", "Two visits to each of the 41 farms.", "No lot rejected after a price was agreed."] },
  { title: "Not kept", items: ["We promised to pay within 10 days of delivery. The average was 16.", "Two Nariño farms had no soil test this year. They will be first in February.", "Our paper labels are still not compostable."] },
];
