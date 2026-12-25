import type { ImageName } from "./images";

export type Block = { h: string } | { p: string } | { list: string[] } | { quote: string };

export type Article = {
  slug: string;
  title: string;
  kicker: string;
  date: string;
  iso: string;
  minutes: number;
  author: string;
  image: ImageName;
  alt: string;
  summary: string;
  body: Block[];
  /** Where to go after reading. */
  next: { label: string; to: string };
};

export const articles: Article[] = [
  {
    slug: "what-is-mitaca",
    title: "Mitaca, the harvest between harvests",
    kicker: "Harvest",
    date: "3 December 2026",
    iso: "2026-12-03",
    minutes: 4,
    author: "Valentina Muñoz",
    image: "hands",
    alt: "Two hands holding ripe red coffee cherries",
    summary: "Many Colombian farms pick twice a year. The smaller crop has its own name, its own rhythm and, some years, the better coffee.",
    body: [
      { p: "Ask a Colombian farmer when the harvest is and the honest answer is another question: which one? In much of the country coffee flowers more than once a year, because rain comes in two seasons instead of one. Two flowerings mean two crops. The bigger one is simply the harvest. The smaller one is the mitaca." },
      { h: "Why it exists" },
      { p: "A coffee tree flowers when rain follows a dry spell. Near the equator, with two dry spells in the year, the tree gets the signal twice. Around eight or nine months after each flowering there is ripe cherry on the branch. Move north, south or over a ridge and the timing shifts, which is why a farm in Huila and a farm in Antioquia can be out of step by half a year." },
      { h: "Is it worse coffee?" },
      { p: "No. It is a smaller crop, not a lower grade. There is less cherry to deal with, so the drying beds are not crowded and the same good pickers can cover the whole farm. The La Esperanza in our bar this month is a mitaca lot, picked in November, and I would put it next to anything from the main crop." },
      { quote: "The mitaca is when you find out how a farm works on a quiet day." },
      { h: "What it means for you" },
      { p: "Freshness, mostly. Because our three regions pick in different months, something new arrives in the roastery almost all year. We never have to keep a coffee on the shelf until next season just to have a coffee to sell." },
      { p: "One warning about calendars, including ours. They describe an ordinary year on the farms we know. Flowering follows the weather, and the weather has stopped reading calendars. When a harvest slips by a month, we change the date on the bag, not the story." },
    ],
    next: { label: "See the harvest calendar", to: "/origins#harvest" },
  },
  {
    slug: "washed-honey-natural",
    title: "Washed, honey, natural: what happens to the fruit",
    kicker: "Processing",
    date: "19 November 2026",
    iso: "2026-11-19",
    minutes: 5,
    author: "Julián Restrepo with the roastery",
    image: "drying",
    alt: "Coffee drying on long raised beds under a canopy",
    summary: "The same cherry can become three very different coffees. The difference is how much of the fruit stays on the bean while it dries.",
    body: [
      { p: "Coffee is the seed of a fruit. Before anyone can roast it, the fruit has to come off and the seed has to dry. Everything that people call processing is a choice about the order of those two steps." },
      { h: "Washed: fruit off first" },
      { p: "The skin is removed the day the cherry is picked. The sticky layer underneath loosens in a tank overnight, water carries it away, and the clean seed dries in its parchment. With no fruit in the way you taste the variety and the place: acidity is clear, flavours are separate." },
      { p: "Try La Esperanza or Las Nubes. If you like coffee that reminds you of apple, citrus or tea, you like washed coffee." },
      { h: "Honey: some fruit stays" },
      { p: "There is no honey in it. The name comes from the sticky layer, which stays on the seed while it dries. The farmer has to turn it constantly in the first days, because sugar and warm air are also what mould enjoys. Done well, it gives a rounder, sweeter cup." },
      { p: "That is how El Mirador is made at our farm in Jardín. My father calls it washing the coffee badly on purpose." },
      { h: "Natural: fruit stays until the end" },
      { p: "The whole cherry dries around the seed, like a raisin, for several weeks. It uses very little water and asks for a lot of nerve. The cup is heavier and fruitier, with berries and sometimes something close to wine." },
      { p: "Los Arrayanes and La Palma are our two naturals. Start with La Palma if you are new to them. It is the friendlier of the two." },
      { h: "Which one is best?" },
      { list: ["For black filter coffee in the morning: washed.", "For espresso and milk: honey.", "For someone who thinks all coffee tastes the same: natural."] },
    ],
    next: { label: "Compare the nine coffees", to: "/coffees" },
  },
  {
    slug: "what-altitude-does",
    title: "What altitude does, and what it does not",
    kicker: "Origins",
    date: "22 October 2026",
    iso: "2026-10-22",
    minutes: 4,
    author: "Valentina Muñoz",
    image: "cloud",
    alt: "Mist drifting over a forest seen from above",
    summary: "We print metres on every bag. Here is why the number matters, and why a high number is not a promise.",
    body: [
      { p: "The first thing people read on our bags is the altitude. The second question is always whether higher means better. The short answer: higher means slower, and slower gives a careful farmer more to work with." },
      { h: "It is really about temperature" },
      { p: "Air cools by roughly six degrees for every thousand metres you climb. A tree at 2,200 m lives in a different climate from a tree at 1,600 m, even if you can see one from the other. In cooler air the cherry takes longer to ripen, the seed grows denser, and more sugar and acidity have time to form." },
      { p: "Dense beans also behave differently in the roaster. They need more heat at the start, and they forgive less. When we roast Las Nubes, from 2,280 m, the first ninety seconds decide the whole batch." },
      { h: "It is also about where you are" },
      { p: "Altitude only means something together with latitude. Nariño is close to the equator, so coffee can live at 2,300 m there. Go further from the equator and the same height would bring frost. Comparing metres between countries tells you very little." },
      { h: "What it does not do" },
      { p: "It does not pick the cherry when it is ripe. It does not clean the tank or cover the drying beds at four in the afternoon. We have tasted dull coffee from 2,100 m and lovely coffee from 1,640 m. El Roble is the lowest farm on our shelf, and it is what most of us drink at home." },
      { quote: "Altitude gives you time. What you do with the time is the farm." },
    ],
    next: { label: "Climb through the three regions", to: "/origins" },
  },
  {
    slug: "better-pour-over",
    title: "A better pour over in five small changes",
    kicker: "Brewing",
    date: "24 September 2026",
    iso: "2026-09-24",
    minutes: 5,
    author: "The bar team",
    image: "pourover",
    alt: "Steam rising from a pour over dripper on a wooden counter",
    summary: "No new equipment, no secret technique. Five habits that make the cup at home taste like the one at the bar.",
    body: [
      { p: "People buy a bag at the bar, go home, and write to us that it tasted better here. We have watched enough kitchens to know the reason is almost never the coffee. It is one of these five things, usually the first." },
      { h: "1. Weigh both things" },
      { p: "Sixty grams of coffee for a litre of water is a good place to start, so 18 g for a 300 g mug. A spoon is not a measurement. A light roast is denser than a dark one, so the same spoon holds a different dose every time." },
      { h: "2. Use hotter water than you think" },
      { p: "Light roasts like water just off the boil. In Medellín that is easy: at our altitude water boils at around 95 °C, so nobody can burn anything. At sea level, wait thirty seconds after the kettle clicks." },
      { h: "3. Rinse the paper" },
      { p: "Ten seconds of hot water through the filter takes away the taste of paper and warms the jug. Throw that water out. We have all forgotten to." },
      { h: "4. Wait after the first pour" },
      { p: "Pour about twice the weight of the coffee, then wait 40 seconds. Fresh coffee swells and bubbles as gas escapes. If you pour everything at once the gas pushes the water around the coffee instead of through it." },
      { h: "5. Change one thing at a time" },
      { list: ["Sour or thin: grind finer.", "Bitter or dry: grind coarser.", "Weak but pleasant: use a little more coffee.", "Good: write it down."] },
      { p: "Aim for a total time between two and a half and three minutes. If you are close to that and like the taste, stop reading advice, including ours." },
    ],
    next: { label: "Find a dripper and a kettle", to: "/brewing-gear" },
  },
  {
    slug: "taste-like-a-cupper",
    title: "Cup coffee at your kitchen table",
    kicker: "Tasting",
    date: "20 August 2026",
    iso: "2026-08-20",
    minutes: 4,
    author: "Valentina Muñoz",
    image: "two-cups",
    alt: "Two cups of black coffee on a worn wooden table in the sun",
    summary: "Cupping looks like a ceremony. It is a cheap, slightly noisy way to compare coffees, and you own everything you need.",
    body: [
      { p: "Cupping is how coffee is tasted before it is bought. No machine, no filter, no skill with a kettle. That is the point: when everybody brews in the same simple way, the only thing that changes is the coffee." },
      { h: "What you need" },
      { list: ["Two or three coffees. One alone teaches you very little.", "A bowl or glass for each, all the same size.", "A scale, a kettle, a soup spoon and a glass of water."] },
      { h: "How to do it" },
      { p: "Use 8 g of coffee for 150 g of water, ground a little coarser than for pour over. Smell the dry grounds. Pour water at about 93 °C straight on top and leave it alone for four minutes. A crust will form." },
      { p: "Push the crust away with the back of the spoon, with your nose close to the bowl. This is the best moment of the whole thing. Skim off the foam, and wait until you can taste without burning yourself, eight to ten minutes." },
      { h: "How to taste" },
      { p: "Take half a spoon and slurp it, loudly. Air spreads the coffee over your tongue and up to your nose. Go round all the bowls, then go round again as they cool. Coffee changes a lot between hot and lukewarm, and a good one gets better." },
      { p: "Do not hunt for jasmine and blackberry. Ask easier questions first. Which one is sweeter? Which one is sharper? Which one would you finish? Words come later, and comparing them with somebody else is most of the fun." },
      { p: "Or come and do it with us. Saturdays at ten, twelve seats, no charge, as much slurping as you like." },
    ],
    next: { label: "Book a Saturday cupping", to: "/visit" },
  },
];

export const article = (slug: string) => articles.find((a) => a.slug === slug);
