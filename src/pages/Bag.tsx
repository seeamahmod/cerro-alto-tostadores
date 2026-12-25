import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { BagPhoto } from "../components/BagPhoto";
import { Button, ButtonLink } from "../components/Button";
import { Trash } from "../components/icons";
import { Photo } from "../components/Img";
import { RidgeMark } from "../components/Ridge";
import { Stepper } from "../components/Stepper";
import { FREE_DELIVERY } from "../data/site";
import { emptyBag, MAX_QTY, setQty, useBag } from "../lib/bag";
import { totals, type BagLine } from "../lib/catalogue";
import { cop } from "../lib/money";

const Thumb = ({ product }: { product: BagLine["product"] }) =>
  product.coffee ? <BagPhoto coffee={product.coffee} detail={false} /> : product.gear ? <Photo still name={product.gear.image} alt="" className="aspect-square" /> : <Photo still name="envelope" alt="" className="aspect-square" />;

const Line = ({ line: { code, qty, product } }: { line: BagLine }) => (
  <li className="grid grid-cols-[84px_minmax(0,1fr)] gap-x-5 gap-y-4 border-b border-line py-6 md:grid-cols-[112px_minmax(0,1fr)_auto] md:items-center md:gap-x-8">
    <Thumb product={product} />
    <div className="flex flex-col gap-1.5 self-center">
      <h3 className="title-xs leading-[1.2]!"><Link to={product.to} className="hover:text-accent">{product.name}</Link></h3>
      <p className="text-[14px] text-muted">{product.detail}</p>
      <p className="font-semibold">{cop(product.price * qty)}</p>
    </div>
    <div className="flex items-center justify-between gap-2 max-md:col-span-full">
      <Stepper label={`Quantity of ${product.name}`} value={qty} max={MAX_QTY} onChange={(n) => setQty(code, n)} />
      <button type="button" aria-label={`Remove ${product.name}, ${product.detail}`} onClick={() => setQty(code, 0)} className="grid size-11 place-items-center text-muted hover:text-fg"><Trash /></button>
    </div>
  </li>
);

const Sums = ({ lines }: { lines: BagLine[] }) => {
  const { subtotal, delivery, total } = totals(lines);
  return (
    <dl className="flex flex-col gap-3">
      <div className="flex justify-between gap-4"><dt className="text-muted">Products</dt><dd>{cop(subtotal)}</dd></div>
      <div className="flex justify-between gap-4"><dt className="text-muted">Delivery in Colombia</dt><dd>{delivery ? cop(delivery) : "Free"}</dd></div>
      <div className="flex items-baseline justify-between gap-4 border-t border-line pt-5"><dt className="font-semibold">Total</dt><dd className="font-display text-[32px] leading-none">{cop(total)}</dd></div>
    </dl>
  );
};

/** Free delivery is the summit: the marker climbs as the bag fills. */
const Climb = ({ goods, missing }: { goods: number; missing: number }) => (
  <div className="flex flex-col gap-6 rounded-card bg-coffee p-6 pt-10 md:p-8 md:pt-12">
    <RidgeMark distance={Math.min(1, goods / FREE_DELIVERY)} className="mr-2 h-16" />
    <p role="status" className="leading-[1.5]">
      {goods === 0 ? "Gift cards arrive by email, so there is nothing to deliver." : missing ? <><strong className="font-semibold">{cop(missing)}</strong> to go until delivery is free.</> : <><strong className="font-semibold">You are at the top.</strong> Delivery in Colombia is free.</>}
    </p>
  </div>
);

function Summary({ lines, close }: { lines: BagLine[]; close: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus({ preventScroll: true }), []);
  return (
    <section aria-labelledby="summary-title" className="wrap pb-20 lg:pb-32">
      <div className="on-cream mx-auto flex max-w-180 flex-col gap-8 rounded-card p-6 md:p-12">
        <div className="flex flex-col gap-4">
          <p className="eyebrow text-accent">Demo order</p>
          <h2 id="summary-title" tabIndex={-1} ref={heading} className="title-lg outline-none">This is where the coffee would leave</h2>
          <p className="lead text-muted">Cerro Alto is a concept, so there is no payment and nothing was ordered. With a real roastery you would now see this summary in your inbox.</p>
        </div>
        <ul className="border-t border-line">
          {lines.map((l) => (
            <li key={l.code} className="flex justify-between gap-6 border-b border-line py-4">
              <span className="min-w-0"><span className="font-semibold">{l.qty} × {l.product.name}</span><br /><span className="text-[14px] text-muted">{l.product.detail}</span></span>
              <span className="whitespace-nowrap">{cop(l.product.price * l.qty)}</span>
            </li>
          ))}
        </ul>
        <Sums lines={lines} />
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/coffees">Back to the coffees</ButtonLink>
          <Button look="outline" onClick={close}>Close the summary</Button>
        </div>
      </div>
    </section>
  );
}

const Empty = () => (
  <section className="wrap grid items-center gap-10 pb-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-24 lg:pb-32">
    <div className="flex flex-col items-start gap-6">
      <h2 className="title-lg">Nothing but air in here</h2>
      <p className="lead max-w-120 text-muted">Base camp. If you do not know which way to go, start with La Esperanza. Most people do, and most of them come back for it.</p>
      <div className="flex flex-wrap gap-3">
        <ButtonLink to="/coffees">See all nine coffees</ButtonLink>
        <ButtonLink to="/taste-quiz" look="outline">Take the taste quiz</ButtonLink>
      </div>
    </div>
    <Photo name="beans-box" alt="Hand picking through roasted beans in a wooden box" className="aspect-4/3" />
  </section>
);

export default function Bag() {
  const { lines } = useBag();
  const [ordered, setOrdered] = useState<BagLine[] | null>(null);
  const { goods, missing } = totals(lines);
  const order = () => {
    setOrdered(lines);
    emptyBag();
    window.scrollTo(0, 0);
  };

  return (
    <div className="on-dark bg-ink">
      <div className="wrap pt-32 pb-10 lg:pt-44 lg:pb-14">
        <h1 className="title-xl">{ordered ? "Order summary" : "Your bag"}</h1>
      </div>
      {ordered ? (
        <Summary lines={ordered} close={() => setOrdered(null)} />
      ) : lines.length === 0 ? (
        <Empty />
      ) : (
        <div className="wrap grid items-start gap-12 pb-20 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-20 lg:pb-32">
          <section aria-label="Products">
            <ul className="border-t border-line">{lines.map((l) => <Line key={l.code} line={l} />)}</ul>
            <button type="button" onClick={emptyBag} className="mt-4 min-h-11 text-muted underline underline-offset-4 hover:text-fg">Empty the bag</button>
          </section>
          <section aria-label="Total" className="flex flex-col gap-8 lg:sticky lg:top-28">
            <Climb goods={goods} missing={missing} />
            <Sums lines={lines} />
            <Button arrow onClick={order}>Place demo order</Button>
            <p className="-mt-3 text-[14px] leading-[1.5] text-muted">No payment, no account. The next step shows a summary and empties the bag.</p>
          </section>
        </div>
      )}
    </div>
  );
}
