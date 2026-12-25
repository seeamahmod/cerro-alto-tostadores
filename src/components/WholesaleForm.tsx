import { email, required, useForm } from "../lib/useForm";
import { Button } from "./Button";
import { DemoResult } from "./DemoResult";
import { SelectField, TextField } from "./fields";

const volumes = ["Under 20 kg", "20 to 50 kg", "50 to 100 kg", "More than 100 kg"];

export function WholesaleForm() {
  const f = useForm(
    { name: "", company: "", city: "", volume: "", email: "" },
    { name: required("Please add your name"), company: required("Please add your café or company"), city: required("Please add your city"), volume: required("Please choose a volume"), email },
  );
  return (
    <div data-reveal className="flex flex-col gap-5 rounded-card bg-coffee p-6 md:p-10">
      {f.done ? (
        <DemoResult title={`Thank you, ${f.values.name.trim()}`} onReset={f.reset} rows={[["Café or company", f.values.company], ["City", f.values.city], ["Monthly volume", f.values.volume], ["Work email", f.values.email]]}>
          <p>With a real roastery behind this form, the price list and a sample plan would now be on their way to you.</p>
        </DemoResult>
      ) : (
        <>
          <h3 className="title-sm">Request a wholesale price list</h3>
          <p className="text-[14px] leading-[1.5] text-muted">We reply within one working day.</p>
          <form ref={f.form} noValidate onSubmit={f.submit} className="flex flex-col gap-5">
            <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
              <TextField label="Your name" placeholder="Camila Rojas" autoComplete="name" {...f.field("name")} />
              <TextField label="Café or company" placeholder="Tinto Lento Café" autoComplete="organization" {...f.field("company")} />
              <TextField label="City" placeholder="Bogotá" autoComplete="address-level2" {...f.field("city")} />
              <SelectField label="Monthly volume" placeholder="Choose" options={volumes} {...f.field("volume")} />
            </div>
            <TextField label="Work email" type="email" placeholder="camila@tintolento.co" autoComplete="email" {...f.field("email")} />
            <div className="pt-2">
              <Button type="submit" arrow>Request the price list</Button>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
