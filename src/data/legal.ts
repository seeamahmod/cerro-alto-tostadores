export type LegalSection = { id: string; title: string; text: string[] };
export type LegalPage = { path: string; title: string; intro: string; updated: string; sections: LegalSection[] };

const updated = "1 December 2026";

export const privacy: LegalPage = {
  path: "/privacy",
  title: "Privacy",
  intro: "The short version: this website does not collect anything about you. Here is the longer one.",
  updated,
  sections: [
    { id: "forms", title: "Forms", text: ["Every form on this website is a demonstration. When you press the button, your browser checks what you typed and shows a result on the page. Nothing is sent, and nothing is stored on a server.", "Please still use made up details. There is no reason to type real ones."] },
    { id: "bag", title: "Your bag", text: ["What you put in the bag is saved in your own browser, in a place called local storage, so it is still there when you come back. It holds product codes and quantities and nothing else. Empty the bag, or clear your browser data, and it is gone."] },
    { id: "cookies", title: "Cookies and tracking", text: ["We use no cookies, no analytics, no advertising pixels and no embedded content from other companies. Fonts and photos are served from the same address as this page."] },
    { id: "hosting", title: "Hosting", text: ["Like any website, the server that delivers these pages may keep short technical logs, for example an IP address and the time of a request, to stay online and secure. We do not combine them with anything."] },
    { id: "rights", title: "Your rights", text: ["Colombian law on personal data, Law 1581 of 2012, gives people the right to know, correct and delete the data an organisation holds about them. As this is a concept website that holds none, there is nothing to request. The contact page explains how the demonstration works."] },
  ],
};

export const terms: LegalPage = {
  path: "/terms",
  title: "Terms",
  intro: "Cerro Alto is a design concept, not a trading company. These terms explain what that means when you use the site.",
  updated,
  sections: [
    { id: "concept", title: "A concept website", text: ["Cerro Alto Tostadores, its people, farms, prices, reviews and figures were invented to show how a coffee roastery could present itself. Any likeness to a real business or person is a coincidence."] },
    { id: "orders", title: "No real orders", text: ["You can fill a bag, build a club plan and book a seat. None of these creates a contract, a payment or a reservation. The last step always shows a summary and says that nothing was sent."] },
    { id: "prices", title: "Prices", text: ["Prices are shown in Colombian pesos and serve as examples. They are not an offer."] },
    { id: "content", title: "Content", text: ["Articles and recipes are written with care and checked against public sources, but they are general information. Weather, harvests, prices and rules change."] },
    { id: "liability", title: "Use of the site", text: ["You are welcome to look around, click everything and share the link. Please do not copy the texts or pictures into your own shop."] },
  ],
};

export const shipping: LegalPage = {
  path: "/shipping-and-returns",
  title: "Shipping and returns",
  intro: "How delivery and returns work in the Cerro Alto concept. No real parcels leave this website.",
  updated,
  sections: [
    { id: "rhythm", title: "The weekly rhythm", text: ["We roast on Monday and Tuesday, pack on Wednesday afternoon and ship on Thursday. Orders placed after Wednesday noon go out the following week."] },
    { id: "colombia", title: "Delivery in Colombia", text: ["Your coffee arrives 3 to 6 days after roasting. Delivery costs COP 12,000 and is free when the coffee and gear in your bag come to COP 120,000 or more."] },
    { id: "world", title: "Delivery to other countries", text: ["We ship to 28 countries and parcels take 6 to 12 days. The cost is worked out from weight and destination. Rules for importing coffee, duties and taxes differ from country to country, so check with your local customs office first. Those charges are paid by the person who receives the parcel."] },
    { id: "wrong", title: "Something is wrong with the coffee", text: ["If a bag arrives damaged, or tastes wrong to you, write to us with the roast date. We replace it with the next roast. You do not need to send the old one back."] },
    { id: "change", title: "Changing your mind", text: ["For purchases made at a distance, Colombian consumer law (Law 1480 of 2011) gives buyers five business days from delivery to withdraw, with exceptions that include perishable goods. Unopened gear can always come back within 30 days."] },
  ],
};
