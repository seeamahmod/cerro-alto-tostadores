import { useState } from "react";
import { Button, ButtonLink } from "../components/Button";
import { Choice, TextField } from "../components/fields";
import { Photo } from "../components/Img";
import { Ridge } from "../components/Ridge";
import { giftAmounts } from "../data/gear";
import { addToBag } from "../lib/bag";
import { code } from "../lib/catalogue";
import { cop } from "../lib/money";

const about: Record<number, string> = { 60000: "One good bag", 120000: "Two bags, free delivery", 200000: "A month for two", 350000: "Bags and a grinder" };
const options = giftAmounts.map((a) => ({ id: String(a), label: cop(a), text: about[a] }));
const MAX_WORDS = 60;

export default function GiftCards() {
  const [amount, setAmount] = useState("120000");
  const [to, setTo] = useState("");
  const [words, setWords] = useState("");
  return (
    <>
      <section className="on-dark bg-ink pt-32 pb-16 lg:pt-44 lg:pb-28">
        <div className="wrap grid items-start gap-12 lg:grid-cols-2 lg:gap-24">
          <div className="flex flex-col gap-8 lg:order-last">
            <div className="flex flex-col gap-5">
              <h1 className="title-xl">Gift cards for people who like mornings</h1>
              <p className="lead text-muted">Choose an amount and see the card change. It never expires, and it works for coffee, gear and the club.</p>
            </div>
            <Choice legend="Amount" name="amount" options={options} value={amount} onChange={setAmount} />
            <TextField label="Name on the card" maxLength={24} value={to} onChange={(e) => setTo(e.target.value)} />
            <TextField label="A few words" maxLength={MAX_WORDS} hint={`${MAX_WORDS - words.length} characters left. Both lines are only for the preview.`} value={words} onChange={(e) => setWords(e.target.value)} />
            <Button className="self-start max-sm:w-full" onClick={() => addToBag(code.gift(Number(amount)))}>Add card to bag, {cop(Number(amount))}</Button>
          </div>
          <div className="lg:sticky lg:top-32">
            <div aria-label="Preview of the gift card" role="img" className="on-clay @container relative flex aspect-8/5 flex-col justify-between overflow-hidden rounded-[10px] p-[6cqw] shadow-[0_30px_80px_rgb(0_0_0/0.5)]">
              <div className="absolute inset-x-0 top-[30%] h-[24%] text-ink/40"><Ridge /></div>
              <div className="relative flex justify-between gap-4">
                <span className="font-display text-[24px] leading-none lg:text-[32px]">Cerro Alto</span>
                <span className="font-display text-[20px] leading-none font-light lg:text-[28px]">{cop(Number(amount))}</span>
              </div>
              <div className="relative">
                <p className="font-display text-[26px] leading-[1.15] font-light wrap-anywhere lg:text-[40px]">{to.trim() ? `For ${to.trim()}` : "For someone"}</p>
                <p className="mt-1.5 min-h-6 font-display text-[16px] leading-[1.4] italic wrap-anywhere lg:text-[20px]">{words.trim() || "See you at the top."}</p>
              </div>
            </div>
            <p className="mt-6 text-[14px] text-muted">Preview only. This is a concept shop, so no card is ever created or sent.</p>
          </div>
        </div>
      </section>
      <section className="on-cream">
        <div className="grid lg:grid-cols-2">
          <Photo name="envelope" alt="Cream envelopes with red wax seals on a dark table" className="aspect-4/3 rounded-none lg:aspect-auto lg:min-h-140" />
          <div className="flex flex-col items-start justify-center gap-6 px-5 py-14 md:px-8 lg:max-w-165 lg:px-20 lg:py-24">
            <h2 className="title-lg">Prefer something to unwrap?</h2>
            <p className="lead text-muted">Collect an envelope at the bar in Laureles. We fold the card into it, close it with wax, and let you smell the bag of the week for free.</p>
            <ButtonLink to="/visit#directions" look="outline">Find the bar</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
