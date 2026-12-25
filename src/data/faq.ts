export type Faq = { q: string; a: string };

/** The five questions on the home page. */
export const homeFaq: Faq[] = [
  { q: "How fresh is the coffee when it arrives?", a: "We roast on Mondays and Tuesdays and ship every Thursday, so in Colombia your coffee arrives 3 to 6 days after roasting. International orders take 6 to 12 days. The roast date is printed on every bag." },
  { q: "Do you ship Colombian coffee outside Colombia?", a: "Yes, to 28 countries. International parcels leave with the same Thursday shipment and take 6 to 12 days. Import duties and taxes are set by the country you live in and are not part of our price." },
  { q: "Which Colombian coffee is best for espresso?", a: "Start with El Mirador, a medium roast honey Castillo from Jardín. It is our house espresso: round, sweet and steady in milk. If you prefer it darker and heavier, choose Vereda Norte." },
  { q: "How much do you pay coffee farmers?", a: "In 2026 we paid 2.3 times the Fair Trade minimum price per pound, on average. The price is agreed at the farm after we cup the lot together. The sourcing report shows how one bag breaks down." },
  { q: "Can I visit the farms in Huila or Antioquia?", a: "Sometimes. They are working farms and family homes, so we do not run tours. Outside the harvest a few producers are happy to receive people who already know their coffee. Write to us and we will ask them." },
];

export const faqGroups: { id: string; title: string; items: Faq[] }[] = [
  { id: "coffee", title: "Coffee and freshness", items: [
    homeFaq[0],
    homeFaq[2],
    { q: "How long does a bag stay good?", a: "It is at its best between one and six weeks after roasting. Keep it closed, dry and away from light. Freezing works if the bag is airtight and you take out only what you need." },
    { q: "Can you grind the coffee for me?", a: "Yes, for espresso, moka pot, pour over or French press, on the morning we pack. Ground coffee fades within days, so if you have a grinder, order whole bean." },
    { q: "Do you have decaf?", a: "One, called Noche Clara. The caffeine is removed in Colombia with water and ethyl acetate made from sugarcane, before we roast it." },
  ] },
  { id: "orders", title: "Orders and delivery", items: [
    homeFaq[1],
    { q: "When is delivery free?", a: "In Colombia, when coffee and gear in your bag come to COP 120,000 or more. Below that, delivery costs COP 12,000. Gift cards arrive by email and do not count towards the total." },
    { q: "Can I change an order?", a: "Until Wednesday at noon, because we pack on Wednesday afternoon. After that the label is printed and the coffee belongs to the courier." },
    { q: "How does the coffee club work?", a: "Choose a roast, a grind and 1, 2 or 4 bags a month. Members pay 15% less for every bag and can pause or cancel at any time." },
  ] },
  { id: "farms", title: "Farms and prices", items: [
    homeFaq[3],
    homeFaq[4],
    { q: "Is your coffee certified organic or Fairtrade?", a: "No. Some of the farms we buy from hold certificates for part of their land, but we do not sell with a label. We publish what we pay instead." },
    { q: "Why do harvest dates differ from other calendars?", a: "Colombia has rain, altitude and slopes that change every few kilometres, so two farms in one department can pick months apart. Our calendar describes the farms we buy from, not the whole region." },
  ] },
  { id: "bar", title: "The bar in Laureles", items: [
    { q: "Do I need to book the Saturday cupping?", a: "It helps. There are 12 seats and it is free. If you walk in and a seat is empty, it is yours." },
    { q: "Can I bring a laptop, a dog or a child?", a: "Yes to all three. Laptops are welcome at the long table, dogs on the terrace side, and children get the bean drawer." },
  ] },
];
