import type { Coffee } from "../data/coffees";
import type { ImageName } from "../data/images";
import { region, type RegionId } from "../data/regions";
import { metres } from "../lib/money";
import { Img } from "./Img";

/** Each region has its own paper: terracotta, wine and cream. */
const paper: Record<RegionId, { image: ImageName; ink: string }> = {
  huila: { image: "bag", ink: "text-ink" },
  narino: { image: "bag-wine", ink: "text-cream" },
  antioquia: { image: "bag-cream", ink: "text-ink" },
};

/** The bag with its printed label. The label is sized in shares of the photo, so it is right at every size. */
export function BagPhoto({ coffee, className = "", priority, detail = true }: { coffee: Coffee; className?: string; priority?: boolean; detail?: boolean }) {
  const { image, ink } = paper[coffee.region];
  return (
    <div className={`@container relative aspect-square overflow-hidden rounded-card bg-roast ${className}`}>
      <Img name={image} alt={`Bag of ${coffee.name} coffee from ${region(coffee.region).name}`} priority={priority} className="absolute inset-0 size-full object-cover" />
      <div aria-hidden="true" className={`absolute top-[37%] left-[33%] flex w-[31%] skew-y-2 flex-col items-center text-center ${ink}`}>
        {detail && <span className="font-display text-[2.5cqw] leading-none opacity-85">Cerro Alto</span>}
        <svg viewBox="0 0 100 24" className="my-[1.6cqw] w-[62%] opacity-80" fill="none" stroke="currentColor" strokeWidth={detail ? 1.2 : 2.4} strokeLinejoin="round">
          <path d="M2 22 L20 13 L28 17 L46 4 L56 12 L64 8 L98 22" />
        </svg>
        <span className="font-display text-[4.3cqw] leading-[1.02] font-light tracking-[-0.02em]">{coffee.name}</span>
        {detail && (
          <span className="mt-[2cqw] text-[1.7cqw] leading-[1.5] font-medium">
            {region(coffee.region).name} · {metres(coffee.altitude)}
            <br />
            {coffee.process} {coffee.variety}
          </span>
        )}
      </div>
    </div>
  );
}
