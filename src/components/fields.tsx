import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { ChevronDown } from "./icons";

const box = "w-full rounded-card border bg-ink/40 px-4 text-[16px] leading-[1.3] text-fg placeholder:text-fg/40 transition-colors hover:border-fg/36 focus:border-accent focus:outline-none";
const border = (error?: string) => (error ? "border-alert" : "border-line");

type Shared = { label: string; error?: string; hint?: string };

function Field({ id, label, error, hint, children }: Shared & { id: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={id} className="text-[14px] leading-none font-medium text-muted">{label}</label>
      {children}
      {(error || hint) && <p id={`${id}-note`} className={`text-[14px] leading-[1.4] ${error ? "text-alert" : "text-muted"}`}>{error ?? hint}</p>}
    </div>
  );
}

const described = (id: string, { error, hint }: Partial<Shared>) => ({ id, "aria-invalid": error ? true : undefined, "aria-describedby": error || hint ? `${id}-note` : undefined });

export function TextField({ label, error, hint, ...rest }: Shared & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <Field id={id} {...{ label, error, hint }}>
      <input {...described(id, { error, hint })} className={`${box} ${border(error)} h-13`} {...rest} />
    </Field>
  );
}

export function TextArea({ label, error, hint, ...rest }: Shared & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <Field id={id} {...{ label, error, hint }}>
      <textarea rows={4} {...described(id, { error, hint })} className={`${box} ${border(error)} py-3.5 leading-[1.5]`} {...rest} />
    </Field>
  );
}

export function SelectField({ label, error, hint, options, placeholder, ...rest }: Shared & { options: readonly string[]; placeholder: string } & SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId();
  return (
    <Field id={id} {...{ label, error, hint }}>
      <span className="relative block">
        <select {...described(id, { error, hint })} className={`${box} ${border(error)} h-13 appearance-none truncate pr-10 [&>option]:bg-coffee [&>option]:text-cream ${rest.value ? "" : "text-fg/40"}`} {...rest}>
          <option value="">{placeholder}</option>
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" />
      </span>
    </Field>
  );
}

export type Option<T extends string> = { id: T; label: string; text?: string };

type ChoiceProps<T extends string> = {
  legend: string;
  name: string;
  options: readonly Option<T>[];
  value: T | "";
  onChange: (value: T) => void;
  columns?: string;
  error?: string;
};

/** Radio group drawn as tiles that share one frame. */
export function Choice<T extends string>({ legend, name, options, value, onChange, columns = "grid-cols-2", error }: ChoiceProps<T>) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-3 text-[14px] leading-none font-medium text-muted">{legend}</legend>
      <div className={`grid gap-2 ${columns}`}>
        {options.map((o) => {
          const on = value === o.id;
          return (
            <label key={o.id} className={`relative flex min-h-13 flex-col justify-center gap-1 rounded-card border px-4 py-3 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent ${on ? "border-cream bg-cream text-ink" : "border-line hover:border-fg/50"}`}>
              <input type="radio" name={name} value={o.id} checked={on} onChange={() => onChange(o.id)} className="absolute inset-0 appearance-none opacity-0" />
              <span className="text-[16px] leading-[1.25] font-medium">{o.label}</span>
              {o.text && <span className={`text-[14px] leading-[1.35] ${on ? "text-umber" : "text-muted"}`}>{o.text}</span>}
            </label>
          );
        })}
      </div>
      {error && <p className="mt-2 text-[14px] leading-[1.4] text-alert">{error}</p>}
    </fieldset>
  );
}
