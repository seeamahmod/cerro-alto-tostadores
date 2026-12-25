import type { ImageName } from "./images";

export type RegionId = "huila" | "narino" | "antioquia";
export type Crop = "main" | "mitaca";

export type Region = {
  id: RegionId;
  name: string;
  low: number;
  high: number;
  farms: number;
  taste: string;
  /** Copy of the region tile on the home page. */
  teaser: string;
  image: ImageName;
  alt: string;
  /** Keeps the subject in view when the photo is cropped wide. */
  position?: string;
  towns: string;
  intro: string;
  ground: { title: string; text: string }[];
  season: string;
  /** Months of the main crop and the mitaca, 0 is January. */
  harvest: Partial<Record<number, Crop>>;
};

const months = (crop: Crop, from: number, to: number) => Object.fromEntries(Array.from({ length: to - from + 1 }, (_, i) => [from + i, crop]));

export const regions: Region[] = [
  {
    id: "huila",
    name: "Huila",
    low: 1700,
    high: 2000,
    farms: 17,
    taste: "Bright, juicy and full of red fruit",
    teaser: "Washed lots from Pitalito and Acevedo, dried slowly under shade canopies, with panela sweetness and orange acidity.",
    image: "drying",
    alt: "Coffee drying on raised beds under a clear canopy, with green hills behind",
    towns: "Pitalito and Acevedo",
    intro: "Huila sits where the Andes split in two and the Magdalena river begins. The farms are small, the slopes are steep, and almost every family has its own wet mill and drying beds.",
    ground: [
      { title: "Small mills, close to the trees", text: "Cherry goes from the branch to the pulper in the same afternoon. Fermentation happens a few steps from the kitchen, so the person who tastes the result is the person who can change it." },
      { title: "Shade over the drying beds", text: "Mornings are clear and afternoons are often wet. Farmers close the canopy by lunch, turn the parchment by hand, and let it take its time." },
      { title: "What we buy here", text: "Mostly washed Caturra and Pink Bourbon, one natural from Acevedo, and the lot that becomes our decaf." },
    ],
    season: "Our Huila farms pick twice. The first pass runs from April to June, the second from October to December. Which one is bigger changes from valley to valley, and other parts of the department see it the other way around.",
    harvest: { ...months("main", 3, 5), ...months("mitaca", 9, 11) },
  },
  {
    id: "narino",
    name: "Nariño",
    low: 1900,
    high: 2300,
    farms: 11,
    taste: "Floral, delicate, tea like",
    teaser: "High farms near the Galeras volcano give slow ripening cherries and a clean, jasmine finish.",
    image: "narino",
    alt: "White church and tiled roofs of a mountain town above rows of coffee trees",
    towns: "La Unión and Buesaco",
    intro: "Nariño is the far south, close to Ecuador and close to the clouds. Coffee grows higher here than almost anywhere else we know, on dark volcanic ground.",
    ground: [
      { title: "Warm days, cold nights", text: "Near the equator the sun is strong even at 2,000 m. At night the temperature falls quickly, the cherry slows down, and sugar has more time to build." },
      { title: "Soil from a volcano", text: "Galeras, the volcano above Pasto, has left layers of ash on this land. The soil drains well and holds plenty of organic matter." },
      { title: "What we buy here", text: "For the shelf, one washed lot and one natural. They are the lightest roasts on our shelf, because a dark roast would hide the reason to go up there." },
    ],
    season: "There is one long harvest at our Nariño farms, from April to July. The highest trees finish last, so the July bags are often the most floral.",
    harvest: months("main", 3, 6),
  },
  {
    id: "antioquia",
    name: "Antioquia",
    low: 1600,
    high: 2000,
    farms: 13,
    taste: "Chocolate, plum and brown sugar",
    teaser: "Our home region. Honey processed Castillo from Jardín and Andes, two hours from our roastery.",
    image: "julian",
    alt: "Farmer picking ripe coffee cherries into a woven basket on a green hillside",
    position: "object-[50%_8%]",
    towns: "Jardín and Andes",
    intro: "This is home. The southwest of Antioquia is a landscape of coffee, banana shade and painted balconies, and it is the only region we can reach, cup at and leave on the same day.",
    ground: [
      { title: "Close enough to come back", text: "We visit these farms more than any others. If a honey lot dries too fast, we can drive out and stand next to it instead of writing an email." },
      { title: "The sweet style", text: "Farms here lean towards caramel and cocoa. Honey processing, where some of the fruit stays on the bean while it dries, makes that sweetness rounder." },
      { title: "What we buy here", text: "Castillo and Colombia, washed or honey processed. Three of our five fuller roasts come from this region, and so does our house espresso." },
    ],
    season: "The main harvest at our Antioquia farms runs from September to December, with a smaller mitaca from April to June. In November the whole southwest is out picking.",
    harvest: { ...months("mitaca", 3, 5), ...months("main", 8, 11) },
  },
];

export const region = (id: RegionId) => regions.find((r) => r.id === id)!;
export const monthLetters = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
export const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
