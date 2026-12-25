import { Minus, Plus } from "./icons";

const button = "grid size-11 place-items-center transition-colors hover:text-accent disabled:opacity-30";

export const Stepper = ({ label, value, max, onChange }: { label: string; value: number; max: number; onChange: (value: number) => void }) => (
  <div role="group" aria-label={label} className="inline-flex items-center rounded-full border border-fg/36">
    <button type="button" aria-label="One less" disabled={value <= 1} onClick={() => onChange(value - 1)} className={button}><Minus className="size-4" /></button>
    <span aria-live="polite" className="min-w-6 text-center font-medium">{value}</span>
    <button type="button" aria-label="One more" disabled={value >= max} onClick={() => onChange(value + 1)} className={button}><Plus className="size-4" /></button>
  </div>
);
