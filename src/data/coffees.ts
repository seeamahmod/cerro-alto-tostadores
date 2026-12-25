import type { ImageName } from "./images";
import type { RegionId } from "./regions";

export const roasts = ["Light", "Medium", "Dark"] as const;
export type Roast = (typeof roasts)[number];

export const families = ["Fruit", "Floral", "Chocolate", "Caramel"] as const;
export type Family = (typeof families)[number];

export type Coffee = {
  slug: string;
  name: string;
  region: RegionId;
  producer: string;
  process: "Washed" | "Honey" | "Natural";
  variety: string;
  roast: Roast;
  price: number;
  altitude: number;
  harvest: string;
  notes: [string, string, string];
  families: Family[];
  summary: string;
  story: string;
  /** 1 to 5 */
  cup: { sweetness: number; acidity: number; body: number };
  recipe: { method: string; dose: string; water: string; temperature: string; time: string; tip: string };
  /** Photo in the home page list. Every other place shows the bag. */
  photo: { name: ImageName; alt: string };
  decaf?: boolean;
};

export const coffees: Coffee[] = [
  {
    slug: "la-esperanza",
    name: "La Esperanza",
    region: "huila",
    producer: "marleny-ortiz",
    process: "Washed",
    variety: "Caturra",
    roast: "Light",
    price: 62000,
    altitude: 1820,
    harvest: "November 2026",
    notes: ["Red apple", "Panela", "Orange blossom"],
    families: ["Fruit", "Caramel"],
    summary: "The coffee we drink at the bar on a normal Tuesday. Crisp like an apple, sweet like panela, and very hard to brew badly.",
    story: "Marleny picks this lot in four passes, two weeks apart, and only takes cherry the colour of wine. It ferments overnight in a tiled tank and dries under a canopy that she closes by hand when the clouds come in.",
    cup: { sweetness: 4, acidity: 4, body: 3 },
    recipe: { method: "V60", dose: "18 g", water: "300 g", temperature: "94 °C", time: "2:45", tip: "If it tastes sharp, grind a little finer before you change anything else." },
    photo: { name: "bag", alt: "Terracotta coffee bag on a dark table with roasted beans around it" },
  },
  {
    slug: "el-mirador",
    name: "El Mirador",
    region: "antioquia",
    producer: "julian-restrepo",
    process: "Honey",
    variety: "Castillo",
    roast: "Medium",
    price: 58000,
    altitude: 1950,
    harvest: "October 2026",
    notes: ["Cacao nib", "Plum", "Brown sugar"],
    families: ["Chocolate", "Fruit"],
    summary: "Our house espresso. Round and sweet on its own, and it still tastes of plum when there is milk on top.",
    story: "Julián leaves part of the fruit on the bean and turns it every hour for the first two days. It is slow, sticky work, and it is why this coffee tastes sweeter than its roast suggests.",
    cup: { sweetness: 5, acidity: 2, body: 4 },
    recipe: { method: "Espresso", dose: "18 g", water: "38 g in the cup", temperature: "93 °C", time: "0:28", tip: "With milk, stop at 34 g and keep the same time." },
    photo: { name: "pourover", alt: "Pour over coffee dripping into a stoneware jug by a window" },
  },
  {
    slug: "los-arrayanes",
    name: "Los Arrayanes",
    region: "narino",
    producer: "ernesto-guerrero",
    process: "Natural",
    variety: "Colombia",
    roast: "Light",
    price: 74000,
    altitude: 2100,
    harvest: "June 2026",
    notes: ["Blackberry", "Hibiscus", "Cocoa"],
    families: ["Fruit", "Floral"],
    summary: "A natural with manners. Dark berries first, then something close to cold hibiscus tea, and a dry cocoa finish.",
    story: "The cherries dry whole for close to a month on beds behind the house. Ernesto sleeps badly in June: at 2,100 m a wet night can undo three weeks of sun, so the covers go on every evening.",
    cup: { sweetness: 4, acidity: 4, body: 3 },
    recipe: { method: "V60", dose: "16 g", water: "270 g", temperature: "92 °C", time: "2:40", tip: "Let the cup cool for five minutes. The berries arrive late." },
    photo: { name: "cup", alt: "Black coffee in a clay mug on a wooden table, seen from above" },
  },
  {
    slug: "marleny-pink-bourbon",
    name: "Marleny Pink Bourbon",
    region: "huila",
    producer: "marleny-ortiz",
    process: "Washed",
    variety: "Pink Bourbon",
    roast: "Light",
    price: 86000,
    altitude: 1880,
    harvest: "November 2026",
    notes: ["Pink grapefruit", "Jasmine", "Honey"],
    families: ["Floral", "Fruit"],
    summary: "Eight hundred trees at the top of La Esperanza. Fragrant, clear and gone by March.",
    story: "The cherries of this variety ripen to a pale salmon colour, which makes picking slower because ripe and unripe look alike. Marleny gives the job to two people she trusts and nobody rushes them.",
    cup: { sweetness: 4, acidity: 5, body: 2 },
    recipe: { method: "V60", dose: "15 g", water: "250 g", temperature: "93 °C", time: "2:30", tip: "Use soft water if you can. Hard water flattens the jasmine." },
    photo: { name: "server", alt: "Glass server of light coffee on a bamboo tray" },
  },
  {
    slug: "las-nubes",
    name: "Las Nubes",
    region: "narino",
    producer: "rosa-elvira-cabrera",
    process: "Washed",
    variety: "Castillo",
    roast: "Light",
    price: 68000,
    altitude: 2280,
    harvest: "July 2026",
    notes: ["Jasmine", "Lime", "Black tea"],
    families: ["Floral"],
    summary: "Our highest farm and our lightest cup. Drink it black, in the afternoon, like tea.",
    story: "The road ends at Rosa Elvira's gate and the last trees stand at 2,280 m. Everything happens later there. In July, when the rest of our farms have finished, she is still picking.",
    cup: { sweetness: 3, acidity: 5, body: 2 },
    recipe: { method: "V60", dose: "16 g", water: "270 g", temperature: "95 °C", time: "3:00", tip: "Dense, high grown beans like hot water. Go straight off the boil." },
    photo: { name: "two-cups", alt: "Two cups of black coffee on a worn wooden table in the sun" },
  },
  {
    slug: "el-roble",
    name: "El Roble",
    region: "antioquia",
    producer: "hernan-betancur",
    process: "Washed",
    variety: "Castillo",
    roast: "Medium",
    price: 52000,
    altitude: 1640,
    harvest: "September 2026",
    notes: ["Milk chocolate", "Hazelnut", "Mandarin"],
    families: ["Chocolate", "Caramel"],
    summary: "Breakfast coffee, and the lowest price on the shelf. Easy, nutty and good in a big pot.",
    story: "Hernán's trees grow under oaks his grandfather refused to cut. The shade keeps yields modest and the picking pleasant. He says the second reason matters more.",
    cup: { sweetness: 4, acidity: 2, body: 4 },
    recipe: { method: "French press", dose: "30 g", water: "500 g", temperature: "94 °C", time: "5:00", tip: "Skim the foam before you press, and pour everything out at once." },
    photo: { name: "morning-cup", alt: "Yellow cup of black coffee on a round table in morning light" },
  },
  {
    slug: "la-palma",
    name: "La Palma",
    region: "huila",
    producer: "wilmer-trujillo",
    process: "Natural",
    variety: "Tabi",
    roast: "Medium",
    price: 71000,
    altitude: 1720,
    harvest: "June 2026",
    notes: ["Strawberry", "Raisin", "Toffee"],
    families: ["Fruit", "Caramel"],
    summary: "Ripe, sticky and generous. The one to open when someone says they do not like black coffee.",
    story: "Tabi is a tall tree with large beans, bred in Colombia to keep the flavour of older varieties and resist leaf rust. Wilmer planted it against advice in 2017. The advice has stopped.",
    cup: { sweetness: 5, acidity: 3, body: 4 },
    recipe: { method: "Moka pot", dose: "16 g", water: "160 g", temperature: "Start with hot water", time: "4:00", tip: "Take it off the heat as soon as it starts to sputter." },
    photo: { name: "beans-box", alt: "Hand picking through roasted beans in a wooden box" },
  },
  {
    slug: "vereda-norte",
    name: "Vereda Norte",
    region: "antioquia",
    producer: "julian-restrepo",
    process: "Washed",
    variety: "Colombia",
    roast: "Dark",
    price: 54000,
    altitude: 1780,
    harvest: "October 2026",
    notes: ["Dark chocolate", "Molasses", "Toasted almond"],
    families: ["Chocolate"],
    summary: "Our only dark roast. Heavy, bittersweet and made for a moka pot on a small stove.",
    story: "It comes from the trees Julián's father planted on the lower slope. We take the roast further than usual and stop before it tastes of smoke, which leaves us about fifteen seconds to pay attention.",
    cup: { sweetness: 3, acidity: 1, body: 5 },
    recipe: { method: "Moka pot", dose: "18 g", water: "170 g", temperature: "Start with hot water", time: "4:00", tip: "Low heat. If it roars, it is already too late." },
    photo: { name: "moka", alt: "Black moka pot beside a terracotta cup" },
  },
  {
    slug: "noche-clara",
    name: "Noche Clara",
    region: "huila",
    producer: "wilmer-trujillo",
    process: "Washed",
    variety: "Caturra",
    roast: "Medium",
    price: 64000,
    altitude: 1700,
    harvest: "May 2026",
    notes: ["Caramel", "Baked apple", "Cinnamon"],
    families: ["Caramel", "Chocolate"],
    summary: "Decaf for people who love coffee and also sleep. Sugarcane process, done in Colombia before roasting.",
    story: "The green beans are steamed, then rinsed with water and ethyl acetate made from sugarcane, which carries the caffeine away. The method takes out at least 97 percent of it. The sweetness stays.",
    cup: { sweetness: 4, acidity: 2, body: 3 },
    recipe: { method: "French press", dose: "30 g", water: "480 g", temperature: "93 °C", time: "4:30", tip: "Decaf grinds faster and finer. Go one step coarser than usual." },
    photo: { name: "darkcup", alt: "Dark cup of coffee on a linen cloth, with steam rising" },
    decaf: true,
  },
];

export const coffee = (slug: string) => coffees.find((c) => c.slug === slug);
export const byAltitude = [...coffees].sort((a, b) => b.altitude - a.altitude);

export const BAG_GRAMS = 340;
export const grinds = [
  { id: "whole", label: "Whole bean" },
  { id: "espresso", label: "Espresso" },
  { id: "moka", label: "Moka pot" },
  { id: "filter", label: "Pour over" },
  { id: "press", label: "French press" },
] as const;
export type Grind = (typeof grinds)[number]["id"];

export const sizes = [
  { id: "one", label: "One bag", text: "340 g", bags: 1, off: 0 },
  { id: "three", label: "Box of three", text: "3 × 340 g, 8% off", bags: 3, off: 0.08 },
] as const;
export type Size = (typeof sizes)[number]["id"];

export const sizePrice = (price: number, size: Size) => {
  const { bags, off } = sizes.find((s) => s.id === size)!;
  return Math.round((price * bags * (1 - off)) / 100) * 100;
};
