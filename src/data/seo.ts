import { coffees } from "./coffees";
import { faqGroups } from "./faq";
import { articles } from "./journal";
import { privacy, shipping, terms } from "./legal";
import { producers } from "./producers";
import { regions } from "./regions";

export const site = {
  name: "Cerro Alto",
  lang: "en",
  dir: "ltr" as "ltr" | "rtl",
  locale: "en_US",
  /** 1200x630 share image in /public */
  image: "/og.jpg",
};

export type PageMeta = {
  path: string;
  /** Unique, 30 to 60 characters, main keyword first */
  title: string;
  /** Unique, 110 to 160 characters */
  description: string;
  noindex?: boolean;
  /** Extra JSON-LD objects (FAQPage, Article, Service). Breadcrumbs are added automatically. */
  jsonLd?: object[];
};

const context = { "@context": "https://schema.org" };

const coffeePages = coffees.map((c): PageMeta => {
  const place = regions.find((r) => r.id === c.region)!.name;
  return {
    path: `/coffees/${c.slug}`,
    title: `${c.name}, ${place} coffee${c.decaf ? ", decaf" : ""} | Cerro Alto`,
    description: `${c.process} ${c.variety} from ${place}, Colombia, grown at ${c.altitude.toLocaleString("en-US")} m. Tastes of ${c.notes.map((n) => n.toLowerCase()).join(", ")}. ${c.roast} roast, 340 g, with a recipe.`,
  };
});

const regionText = {
  huila: ["Huila coffee: farms, harvest, taste | Cerro Alto", "Bright, juicy coffee from Pitalito and Acevedo in Huila, Colombia. Read about the farms, the altitude, the two harvests a year and the lots we roast."],
  narino: ["Nariño coffee: farms, harvest, taste | Cerro Alto", "Floral, tea like coffee from La Unión and Buesaco in Nariño, Colombia, grown between 1,900 and 2,300 m. See the farms, the harvest months and our lots."],
  antioquia: ["Antioquia coffee: farms and harvest | Cerro Alto", "Chocolate, plum and brown sugar from Jardín and Andes in Antioquia, our home region. Meet the farms, see when they pick, and find the coffees we roast."],
};

/** One entry per real URL, detail pages included. The build pre-renders each one and lists it in the sitemap. */
export const pages: PageMeta[] = [
  { path: "/", title: "Colombian coffee roasters in Medellín | Cerro Alto", description: "Specialty Colombian coffee from 41 family farms in Huila, Nariño and Antioquia. Roasted in small batches in Medellín and shipped fresh every Thursday." },
  {
    path: "/coffees",
    title: "Colombian coffee beans, nine single origins | Cerro Alto",
    description: "Nine single origin Colombian coffees sorted by altitude. Filter by region, roast and taste, from floral lots at 2,280 m to a chocolatey house espresso.",
    jsonLd: [{ ...context, "@type": "ItemList", itemListElement: coffees.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name })) }],
  },
  ...coffeePages,
  { path: "/taste-quiz", title: "Coffee taste quiz, 60 seconds | Cerro Alto", description: "Five short questions about breakfast, milk and lemon juice, and you get the Colombian coffee that fits you, plus two that come close. No email needed." },
  { path: "/bag", title: "Your coffee bag | Cerro Alto", description: "See the coffees, gear and gift cards in your bag, change the amounts, and check how far you are from free delivery in Colombia. A demo without payment." },
  { path: "/origins", title: "Colombian coffee regions by altitude | Cerro Alto", description: "Climb from Antioquia to Huila and Nariño. See how altitude shapes the taste of Colombian coffee, and in which months each of the three regions harvests." },
  ...regions.map((r): PageMeta => ({ path: `/origins/${r.id}`, title: regionText[r.id][0], description: regionText[r.id][1] })),
  { path: "/producers", title: "Colombian coffee farmers we buy from | Cerro Alto", description: "Meet six of the 41 families who grow our coffee in Huila, Nariño and Antioquia, and Valentina, who visits every one of their farms twice a year." },
  ...producers.map((p): PageMeta => ({
    path: `/producers/${p.slug}`,
    title: p.region ? `${p.name}, ${p.farm} | Cerro Alto` : `${p.name}, head of sourcing | Cerro Alto`,
    description: p.region ? `${p.name} grows coffee at ${p.farm} in ${p.place}. Read the story, see the farm facts and find the lots we roast in Medellín.` : `${p.title}. How ${p.name} visits 41 Colombian coffee farms twice a year, tastes every lot and agrees a price with the farmer.`,
  })),
  { path: "/sourcing-report", title: "Coffee sourcing report 2026 | Cerro Alto", description: "What we paid Colombian coffee farmers in 2026, by region and by bag, compared with the Fair Trade minimum price, and the promises we did not keep." },
  { path: "/wholesale", title: "Wholesale coffee for cafés in Colombia | Cerro Alto", description: "Wholesale Colombian coffee for cafés, restaurants and offices. Samples within a week, recipes for your machine, free barista training, weekly delivery." },
  { path: "/visit", title: "Coffee tasting in Medellín, Laureles | Cerro Alto", description: "Visit our roastery and tasting bar in Laureles, Medellín. Free public cupping every Saturday at 10:00 with 12 seats. Opening hours and directions." },
  { path: "/coffee-club", title: "Coffee subscription from Colombia | Cerro Alto", description: "Build a monthly coffee plan: choose your roast, your grind and 1, 2 or 4 bags. Members pay 15% less for every bag and can pause or cancel at any time." },
  { path: "/brewing-gear", title: "Coffee brewing gear we use daily | Cerro Alto", description: "A dripper, a kettle, a hand grinder, a scale, a moka pot and a server. Six pieces of coffee gear we use at our own bar, with honest notes and prices." },
  { path: "/gift-cards", title: "Coffee gift cards | Cerro Alto Medellín", description: "Choose an amount, add a name and a few words, and preview a Cerro Alto gift card for coffee, brewing gear or the club. It works for any of our coffees." },
  { path: "/about", title: "Our story: roasting since 2014 | Cerro Alto", description: "How two cousins with a one kilo roaster in a Medellín garage ended up buying from 41 Colombian coffee farms, and the one rule that has not changed." },
  { path: "/journal", title: "Coffee journal: harvest and brewing | Cerro Alto", description: "Articles about Colombian coffee: the mitaca harvest, washed, honey and natural processing, altitude, better pour over, and how to cup coffee at home." },
  ...articles.map((a): PageMeta => ({
    path: `/journal/${a.slug}`,
    title: articleTitle(a.slug),
    description: a.summary,
    jsonLd: [{ ...context, "@type": "Article", headline: a.title, description: a.summary, datePublished: a.iso, articleSection: a.kicker, author: { "@type": "Organization", name: site.name }, publisher: { "@type": "Organization", name: site.name } }],
  })),
  { path: "/careers", title: "Coffee jobs in Medellín and Huila | Cerro Alto", description: "Three open jobs at a coffee roastery: barista and roasting assistant in Laureles, Medellín, and a sourcing assistant near Pitalito in Huila." },
  {
    path: "/faq",
    title: "Coffee questions: orders, freshness | Cerro Alto",
    description: "Answers about freshness, grinding, espresso, delivery in Colombia and abroad, the coffee club, what we pay farmers, and the Saturday cupping in Laureles.",
    jsonLd: [{ ...context, "@type": "FAQPage", mainEntity: faqGroups.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }],
  },
  { path: "/contact", title: "Contact our coffee roastery | Cerro Alto", description: "Write to a roaster about an order, a farm visit or which coffee to choose. Address and hours of the bar in Laureles, Medellín, and our monthly letter." },
  { path: privacy.path, title: "Privacy: no cookies, no tracking | Cerro Alto", description: "This website sets no cookies, runs no analytics and sends none of its forms. Read what stays in your browser, how the bag is saved, and how to clear it." },
  { path: terms.path, title: "Terms of this concept website | Cerro Alto", description: "Cerro Alto is a design concept. These terms explain that nothing can be ordered, that people, prices and farms are invented, and how to use the site." },
  { path: shipping.path, title: "Coffee shipping and returns | Cerro Alto", description: "How delivery works in Colombia and abroad: roasting days, Thursday shipping, free delivery from COP 120,000, import duties, returns and damaged bags." },
];

function articleTitle(slug: string) {
  const titles: Record<string, string> = {
    "what-is-mitaca": "Mitaca: Colombia’s second coffee harvest | Cerro Alto",
    "washed-honey-natural": "Washed, honey and natural coffee | Cerro Alto",
    "what-altitude-does": "What altitude does to coffee | Cerro Alto",
    "better-pour-over": "Better pour over coffee, five changes | Cerro Alto",
    "taste-like-a-cupper": "How to cup coffee at home | Cerro Alto",
  };
  return titles[slug];
}

export const notFound: PageMeta = {
  path: "/404",
  title: "Page not found | Cerro Alto",
  description: "This page does not exist or has moved. Go back to the start of the Cerro Alto website or look at our nine Colombian coffees.",
  noindex: true,
};

export const metaFor = (pathname: string) => pages.find((p) => p.path === (pathname.replace(/\/+$/, "") || "/")) ?? notFound;
