import { ArrowLeft, ArrowRight } from "./icons";

const shape = "grid size-13 place-items-center rounded-full border transition-colors duration-300";
const looks = {
  dark: { on: "border-cream bg-cream text-ink hover:bg-white", off: "border-cream/36 text-cream/50" },
  cream: { on: "border-ink bg-ink text-cream hover:bg-coffee", off: "border-ink/36 text-ink/50" },
};

type Props = { edge: { start: boolean; end: boolean }; move: (direction: number) => void; label: string; ground?: keyof typeof looks; className?: string };

/** The round previous and next buttons of a rail. */
export function RailButtons({ edge, move, label, ground = "dark", className = "" }: Props) {
  const look = (off: boolean) => `${shape} ${looks[ground][off ? "off" : "on"]}`;
  return (
    <div className={`gap-3 ${className}`}>
      <button type="button" aria-label={`Previous ${label}`} aria-disabled={edge.start} onClick={() => edge.start || move(-1)} className={look(edge.start)}><ArrowLeft /></button>
      <button type="button" aria-label={`Next ${label}`} aria-disabled={edge.end} onClick={() => edge.end || move(1)} className={look(edge.end)}><ArrowRight /></button>
    </div>
  );
}
