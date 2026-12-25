import { altitudeAt, ridgePath, share } from "../lib/altitude";

export const Ridge = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" className={`absolute inset-0 size-full overflow-visible ${className}`} fill="none" stroke="currentColor">
    <path d={ridgePath} strokeWidth={1.25} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
  </svg>
);

/**
 * The same ridge standing still, walked up to `distance` (0 to 1), with an optional reading at the marker.
 * The reading slides from right to left of the marker, so it never leaves the frame.
 */
export function RidgeMark({ distance, label, className = "h-24" }: { distance: number; label?: string; className?: string }) {
  const left = `${distance * 100}%`;
  return (
    <div className={`relative ${className}`}>
      <Ridge className="opacity-20" />
      <div className="absolute inset-0 text-clay transition-[clip-path] duration-700 ease-out-soft" style={{ clipPath: `inset(-20% ${100 - distance * 100}% -20% 0)` }}>
        <Ridge />
      </div>
      <div className="absolute transition-[left,top] duration-700 ease-out-soft" style={{ left, top: `${(1 - share(altitudeAt(distance))) * 100}%` }}>
        <span className="absolute -top-1 -left-1 size-2 rounded-full bg-clay ring-4 ring-clay/25" />
        {label && <span className="absolute bottom-4 left-0 font-display text-[20px] leading-none whitespace-nowrap" style={{ transform: `translateX(${-distance * 100}%)` }}>{label}</span>}
      </div>
    </div>
  );
}
