import { monthLetters, monthNames, regions, type Region } from "../data/regions";

const Swatch = ({ label, faint }: { label: string; faint?: boolean }) => (
  <span className="flex items-center gap-2">
    <span aria-hidden="true" className={`size-3 rounded-[2px] bg-clay ${faint ? "opacity-40" : ""}`} />
    {label}
  </span>
);

export const HarvestLegend = ({ mitaca = true }: { mitaca?: boolean }) => (
  <p className="flex flex-wrap gap-x-5 gap-y-2 text-[12px] leading-none text-muted">
    <Swatch label="Main crop" />
    {mitaca && <Swatch label="Mitaca, fly crop" faint />}
  </p>
);

const names = (region: Region, crop: "main" | "mitaca") => monthNames.filter((_, m) => region.harvest[m] === crop).join(", ");

/** Twelve months per region. With motion on, the cells ripen from green to cherry red to terracotta. */
export function HarvestCalendar({ show = regions, tall }: { show?: Region[]; tall?: boolean }) {
  const columns = "grid grid-cols-[72px_repeat(12,minmax(0,1fr))] items-center gap-[3px] md:grid-cols-[112px_repeat(12,minmax(0,1fr))] md:gap-1";
  return (
    <div data-ripen>
      <ul className="sr-only">
        {show.map((r) => (
          <li key={r.id}>
            {r.name}: main crop {names(r, "main")}. {names(r, "mitaca") && `Mitaca ${names(r, "mitaca")}.`}
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="flex flex-col gap-2.5">
        <div className={`${columns} text-[12px] leading-none font-medium text-muted`}>
          <span>Region</span>
          {monthLetters.map((m, i) => <span key={i} className="text-center">{m}</span>)}
        </div>
        {show.map((r) => (
          <div key={r.id} className={columns}>
            <span className="text-[14px] leading-none font-medium">{r.name}</span>
            {monthLetters.map((_, m) => {
              const crop = r.harvest[m];
              const size = `rounded-[2px] ${tall ? "h-11 md:h-16" : "h-7"}`;
              if (!crop) return <span key={m} className={`${size} bg-fg/6`} />;
              return (
                <span key={m} data-month={m} className={`ripe relative ${size} bg-clay ${crop === "mitaca" ? "opacity-40" : ""}`}>
                  <span className="bg-cherry" />
                  <span className="bg-leaf" />
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
