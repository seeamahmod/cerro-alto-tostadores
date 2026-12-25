export const Chips = ({ items, className = "" }: { items: readonly string[]; className?: string }) => (
  <ul aria-label="Tasting notes" className={`flex flex-wrap gap-2 ${className}`}>
    {items.map((n) => (
      <li key={n} className="rounded-full border border-fg/24 px-3.5 py-2 text-[14px] leading-none font-medium">{n}</li>
    ))}
  </ul>
);
