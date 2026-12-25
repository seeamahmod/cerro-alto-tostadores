import type { ImageName } from "./images";
import type { RegionId } from "./regions";

export type Producer = {
  slug: string;
  name: string;
  farm: string;
  /** Town and department, as on the home page. */
  place: string;
  region?: RegionId;
  altitude?: number;
  image: ImageName;
  alt: string;
  quote: string;
  since: string;
  title: string;
  story: string[];
  facts: { label: string; value: string }[];
  /** Where the coffee is poured when it has no bag of its own on the shelf. */
  poured?: { text: string; label: string; to: string };
  /** The short line under the name when there is no farm. */
  line?: string;
};

export const producers: Producer[] = [
  {
    slug: "marleny-ortiz",
    name: "Marleny Ortiz",
    farm: "Finca La Esperanza",
    place: "Pitalito, Huila",
    region: "huila",
    altitude: 1820,
    image: "marleny",
    alt: "Marleny Ortiz in a straw hat between coffee trees with red cherries",
    quote: "We used to sell to whoever came up the road. Now I know the people who drink my coffee.",
    since: "2015",
    title: "The first farm we ever bought from",
    story: [
      "In 2015 we drove to Pitalito with a borrowed sample roaster and no appointment. Marleny made lunch, let us cup eleven of her lots on the kitchen table, and then told us which one we would choose. She was right, and she has been right most years since.",
      "La Esperanza has four hectares and two characters. The lower trees are Caturra, planted by her mother. The top of the hill is Pink Bourbon, which Marleny put in after the leaf rust years, when half the farm had to be replanted anyway.",
      "She keeps a school notebook for every harvest: rain, fermentation hours, who picked which row. When a lot tastes different we do not guess. We ask her to read us the page.",
    ],
    facts: [
      { label: "Farm size", value: "4 hectares" },
      { label: "Varieties", value: "Caturra, Pink Bourbon" },
      { label: "Process", value: "Washed" },
      { label: "Pickers in season", value: "9" },
    ],
  },
  {
    slug: "julian-restrepo",
    name: "Julián Restrepo",
    farm: "Finca El Mirador",
    place: "Jardín, Antioquia",
    region: "antioquia",
    altitude: 1950,
    image: "julian",
    alt: "Julián Restrepo picking coffee cherries into a woven basket",
    quote: "I took over from my father in 2019 and planted 6,000 new Castillo trees on the north slope.",
    since: "2016",
    title: "A son, a north slope and 6,000 new trees",
    story: [
      "We first bought from Julián's father, who sold everything washed and saw no reason to change. Julián saw several. When the farm became his in 2019 he planted the north slope, built a second set of drying beds and asked if we would pay for an experiment.",
      "The experiment was honey processing. The first year was mostly mould and apologies. The second year became El Mirador, which is now the espresso in our own bar and in most of the cafés we roast for.",
      "His father still walks the lower field every morning. Those older trees go into Vereda Norte, our dark roast, and nobody has suggested replanting them.",
    ],
    facts: [
      { label: "Farm size", value: "7 hectares" },
      { label: "Varieties", value: "Castillo, Colombia" },
      { label: "Process", value: "Honey, washed" },
      { label: "Pickers in season", value: "14" },
    ],
  },
  {
    slug: "ernesto-guerrero",
    name: "Ernesto Guerrero",
    farm: "Finca Los Arrayanes",
    place: "La Unión, Nariño",
    region: "narino",
    altitude: 2100,
    image: "ernesto",
    alt: "Ernesto Guerrero in a wool ruana and hat in front of his farmhouse",
    quote: "At this altitude the cherries take nine months to ripen. You cannot hurry good coffee.",
    since: "2017",
    title: "Nine months of patience, then one of worry",
    story: [
      "Ernesto grew up in the house he still lives in, and his answer to most questions is a look at the sky. Los Arrayanes is named after the myrtle trees along the ridge, which break the wind before it reaches the coffee.",
      "For years he sold wet parchment by the kilo, the same day, for whatever the buyer offered. In 2018 we asked him to hold back two sacks of cherry and dry them whole. He did it to be polite.",
      "Now the whole June harvest dries that way, on beds he built from the wood of an old barn. He still says natural coffee is a bad idea that happens to work.",
    ],
    facts: [
      { label: "Farm size", value: "3 hectares" },
      { label: "Varieties", value: "Colombia" },
      { label: "Process", value: "Natural" },
      { label: "Pickers in season", value: "6" },
    ],
  },
  {
    slug: "rosa-elvira-cabrera",
    name: "Rosa Elvira Cabrera",
    farm: "Finca Las Nubes",
    place: "Buesaco, Nariño",
    region: "narino",
    altitude: 2280,
    image: "rosa",
    alt: "Rosa Elvira Cabrera smiling in a wide hat and apron in her garden",
    quote: "People told me it was too high for coffee. The trees did not hear them.",
    since: "2020",
    title: "The last gate on the road",
    story: [
      "Las Nubes means the clouds, and on most afternoons that is the view. When Rosa Elvira planted her first 900 trees she was told they would never carry fruit. They did, slowly, and the beans came out small, hard and extraordinarily fragrant.",
      "Her harvest starts when others finish, so her daughters come home from Pasto to pick in July. The parchment dries indoors for the first days, on racks above the kitchen, because the air outside is simply too wet.",
      "We buy everything she grows. In a good year that is eleven sacks.",
    ],
    facts: [
      { label: "Farm size", value: "1.5 hectares" },
      { label: "Varieties", value: "Castillo" },
      { label: "Process", value: "Washed" },
      { label: "Pickers in season", value: "4, all family" },
    ],
  },
  {
    slug: "hernan-betancur",
    name: "Hernán Betancur",
    farm: "Finca El Roble",
    place: "Andes, Antioquia",
    region: "antioquia",
    altitude: 1640,
    image: "hernan",
    alt: "Hernán Betancur in a felt hat and work apron on his land",
    quote: "My grandfather left the oaks standing. I only had to not be clever.",
    since: "2018",
    title: "Coffee under old oaks",
    story: [
      "Every agronomist who visits El Roble counts the oaks and does the same sum: fewer trees overhead, more coffee underneath. Hernán offers them a cup, lets them finish the sum, and changes nothing.",
      "The shade makes the harvest smaller and steadier. It keeps the soil on the hill when the October rain arrives, and it brings birds, which he can name without looking up.",
      "He sells us washed Castillo with no surprises in it. That is a compliment. It is the coffee our own families drink at home.",
    ],
    facts: [
      { label: "Farm size", value: "6 hectares" },
      { label: "Varieties", value: "Castillo" },
      { label: "Process", value: "Washed" },
      { label: "Pickers in season", value: "10" },
    ],
  },
  {
    slug: "wilmer-trujillo",
    name: "Wilmer Trujillo",
    farm: "Finca La Palma",
    place: "Acevedo, Huila",
    region: "huila",
    altitude: 1720,
    image: "wilmer",
    alt: "Wilmer Trujillo in a straw hat with mountains and clouds behind him",
    quote: "I plant one thing I am sure of and one thing I am curious about.",
    since: "2019",
    title: "One sure thing, one curious thing",
    story: [
      "The sure thing is Caturra, which pays the school fees. The curious thing changes. In 2017 it was Tabi, a tall tree most of his neighbours found inconvenient, and it turned into the strawberry natural we sell as La Palma.",
      "Wilmer also grows the lot that becomes Noche Clara. He was suspicious of decaf until we brought him the finished coffee and did not say what it was. He asked for a second cup, then for an explanation.",
      "He is the only producer we work with who sends voice messages longer than the harvest report itself. We listen to all of them.",
    ],
    facts: [
      { label: "Farm size", value: "5 hectares" },
      { label: "Varieties", value: "Caturra, Tabi" },
      { label: "Process", value: "Washed, natural" },
      { label: "Pickers in season", value: "8" },
    ],
  },
  {
    slug: "daniela-perdomo",
    name: "Daniela Perdomo",
    farm: "Finca Buenavista",
    place: "Palestina, Huila",
    region: "huila",
    altitude: 1790,
    image: "daniela",
    alt: "Daniela Perdomo in a wide hat and apron beside pots of young plants at her farmhouse",
    quote: "I raise every tree in a pot first. By planting day we know each other.",
    since: "2021",
    title: "She grows the trees before the coffee",
    story: [
      "Daniela came home from Neiva in 2018 with a diploma in accounting and a plan for the empty yard beside the kitchen. She filled it with seedlings. Four thousand young Caturra trees left that yard for the hill, and neighbours began to ask for some of theirs.",
      "She treats the farm like a ledger. Every row has a number, a planting date and a column for what it cost. When we asked why one corner tasted of apricot, she found the row, the week and the bucket it had fermented in.",
      "The harvest is still small, so it does not get a bag of its own yet. We buy all of it and brew it at the bar in Laureles in the weeks after New Year, until it runs out.",
    ],
    facts: [
      { label: "Farm size", value: "2.5 hectares" },
      { label: "Varieties", value: "Caturra" },
      { label: "Process", value: "Washed" },
      { label: "Pickers in season", value: "5" },
    ],
    poured: { text: "Daniela’s coffee has no bag yet. After New Year we brew it at the bar in Laureles, until it runs out.", label: "Visit the bar", to: "/visit" },
  },
  {
    slug: "segundo-meneses",
    name: "Segundo Meneses",
    farm: "Finca El Motilón",
    place: "Buesaco, Nariño",
    region: "narino",
    altitude: 2060,
    image: "segundo",
    alt: "Segundo Meneses in a brown felt hat inside his covered growing house",
    quote: "The rain comes when it likes. So I built a roof and stopped arguing.",
    since: "2022",
    title: "A roof over everything that matters",
    story: [
      "Segundo lost a third of his 2016 harvest to a wet week in June. The next year he put up a long tunnel of clear plastic, dried his coffee at one end and raised seedlings at the other. It was meant to last two seasons. It is still there, with patches.",
      "He was a carpenter before he was a farmer, and it shows. The trays slide out like drawers, and each one carries the date in pencil. He turns the parchment with a wooden rake he will not lend to anyone.",
      "Rosa Elvira, who farms higher up in the same municipality, sent him to us with a sample in a jam jar. We cup his new lots on Saturdays, next to hers, and people rarely agree on which they like better.",
    ],
    facts: [
      { label: "Farm size", value: "2 hectares" },
      { label: "Varieties", value: "Castillo, Colombia" },
      { label: "Process", value: "Washed" },
      { label: "Pickers in season", value: "5" },
    ],
    poured: { text: "Segundo’s lots go on the table at the Saturday cupping. Come and taste them before they have a name.", label: "Book a cupping seat", to: "/visit" },
  },
  {
    slug: "libardo-velez",
    name: "Libardo Vélez",
    farm: "Finca La Arboleda",
    place: "Betania, Antioquia",
    region: "antioquia",
    altitude: 1690,
    image: "libardo",
    alt: "Libardo Vélez in a pale hat and green overalls in front of his rows, with hills behind",
    quote: "I walk the rows at five. The trees tell you things before the radio does.",
    since: "2020",
    title: "Up before the radio",
    story: [
      "Libardo started picking on other people’s farms at fourteen and bought his own first hectare at thirty nine. He still picks faster than anyone he hires, and he pays them by the day so that nobody has a reason to hurry past a green cherry.",
      "Between the coffee he keeps plantain for shade and a square of vegetables that feeds everyone at lunch. In November that is seventeen people at one table, and the cook has the last word on when work begins again.",
      "His Castillo is steady from the first sack to the last. Cafés like that more than surprises, so we roast it for the ones that brew big pots of filter coffee all morning.",
    ],
    facts: [
      { label: "Farm size", value: "8 hectares" },
      { label: "Varieties", value: "Castillo" },
      { label: "Process", value: "Washed" },
      { label: "Pickers in season", value: "16" },
    ],
    poured: { text: "Libardo’s coffee goes to cafés that brew filter by the pot. Ask for it when you order samples.", label: "Coffee for cafés", to: "/wholesale" },
  },
  {
    slug: "valentina-munoz",
    name: "Valentina Muñoz",
    farm: "Head of sourcing",
    place: "Medellín",
    line: "Head of sourcing · visits every farm twice a year",
    image: "valentina",
    alt: "Valentina Muñoz with a clipboard and backpack among coffee trees",
    quote: "I cup every lot at the farm before we agree a price. Quality pays, so we pay for quality.",
    since: "2016",
    title: "The person who tastes before we pay",
    story: [
      "Valentina studied agronomy in Medellín and joined us in 2016 to look after three farms. There are 41 now. She visits each of them twice a year, once before picking and once with the samples, and spends more nights in Pitalito than in her own flat.",
      "Her rule is that the price is discussed at the farm, after tasting, with the farmer holding the same cup. If a lot is better than last year, it costs more than last year. If something went wrong, she stays long enough to find out what.",
      "Ask her for a favourite coffee and she will name the last one she tasted. Ask her for the best road and she will answer in detail.",
    ],
    facts: [
      { label: "Farms visited", value: "41, twice a year" },
      { label: "Lots cupped in 2026", value: "318" },
      { label: "Based in", value: "Laureles, when home" },
      { label: "Always packs", value: "Scale, spoon, rain jacket" },
    ],
  },
];

export const producer = (slug: string) => producers.find((p) => p.slug === slug);
export const farmers = producers.filter((p) => p.region);
const design = ["marleny-ortiz", "julian-restrepo", "ernesto-guerrero", "valentina-munoz"];
/** The cards on the home page: the four of the design first, then everybody else. */
export const homeProducers = [...design.map((s) => producer(s)!), ...producers.filter((p) => !design.includes(p.slug))];
