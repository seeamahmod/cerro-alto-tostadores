import { coffee, grinds, sizePrice, sizes, type Coffee, type Grind, type Size } from "../data/coffees";
import { gearItem, giftAmounts, type Gear } from "../data/gear";
import { DELIVERY, FREE_DELIVERY } from "../data/site";

export type Product = { name: string; detail: string; price: number; to: string; coffee?: Coffee; gear?: Gear; digital?: boolean };
export type BagLine = { code: string; qty: number; product: Product };

/** Codes saved in the browser: `coffee:slug:grind:size`, `gear:id`, `gift:amount`. */
export const code = {
  coffee: (slug: string, grind: Grind = "whole", size: Size = "one") => `coffee:${slug}:${grind}:${size}`,
  gear: (id: string) => `gear:${id}`,
  gift: (amount: number) => `gift:${amount}`,
};

/** What a saved code stands for, or null when it is unknown or was edited by hand. */
export function productFor(saved: string): Product | null {
  const [kind, id, grindId, sizeId] = saved.split(":");
  if (kind === "coffee") {
    const found = coffee(id);
    const grind = grinds.find((g) => g.id === grindId);
    const size = sizes.find((s) => s.id === sizeId);
    if (!found || !grind || !size) return null;
    return { name: found.name, detail: `${grind.label} · ${size.id === "one" ? "340 g" : "3 × 340 g"}`, price: sizePrice(found.price, size.id), to: `/coffees/${found.slug}`, coffee: found };
  }
  if (kind === "gear") {
    const found = gearItem(id);
    return found ? { name: found.name, detail: found.spec, price: found.price, to: "/brewing-gear", gear: found } : null;
  }
  const amount = Number(id);
  if (kind === "gift" && giftAmounts.includes(amount)) return { name: "Gift card", detail: "Arrives by email", price: amount, to: "/gift-cards", digital: true };
  return null;
}

/** Gift cards are digital: they cost nothing to deliver and do not count towards free delivery. */
export function totals(lines: BagLine[]) {
  const sum = (list: BagLine[]) => list.reduce((t, l) => t + l.product.price * l.qty, 0);
  const goods = sum(lines.filter((l) => !l.product.digital));
  const subtotal = sum(lines);
  const delivery = goods === 0 || goods >= FREE_DELIVERY ? 0 : DELIVERY;
  return { subtotal, goods, delivery, total: subtotal + delivery, missing: Math.max(0, FREE_DELIVERY - goods) };
}
