import type { ReactNode } from "react";
import { ButtonLink } from "../components/Button";
import { Eyebrow } from "../components/Eyebrow";
import { Clock, Pin } from "../components/icons";
import { Photo } from "../components/Img";

const Info = ({ icon, children }: { icon: ReactNode; children: ReactNode }) => (
  <p className="flex gap-3">
    <span className="mt-0.5 shrink-0 text-clay">{icon}</span>
    {children}
  </p>
);

export const Visit = () => (
  <section data-section="07" aria-labelledby="visit-title" className="on-dark relative flex min-h-200 flex-col justify-end overflow-hidden pt-70 pb-16 lg:pt-40 lg:pb-24">
    <Photo name="tasting-bar" alt="Tasting bar with a brass roaster and windows over the hills of Medellín" className="absolute! inset-0 rounded-none" position="max-lg:object-[30%_50%]" />
    <div className="absolute inset-0 bg-linear-to-b from-ink/10 from-20% to-ink/92" />
    <div className="wrap relative flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
      <div className="flex max-w-160 flex-col gap-6">
        <Eyebrow className="text-cream">№ 05 · Visit us</Eyebrow>
        <h2 id="visit-title" className="title-lg">Coffee tasting bar and roastery in Laureles, Medellín</h2>
        <div className="flex flex-wrap gap-4 pt-2">
          <ButtonLink to="/visit#book" look="light" arrow>Book a cupping session</ButtonLink>
          <ButtonLink to="/visit#directions" look="outline">Get directions</ButtonLink>
        </div>
      </div>
      <div data-parallax="1.1" className="flex flex-col gap-5 rounded-card bg-ink/88 p-7 lg:w-90 lg:shrink-0">
        <Info icon={<Pin className="size-5" />}>Carrera 76 #33A-18, Laureles, Medellín</Info>
        <Info icon={<Clock className="size-5" />}>Mon to Sat 7:00 to 19:00 · Sun 8:00 to 14:00</Info>
        <div className="flex flex-col gap-1.5 border-t border-line pt-5">
          <h3 className="font-display text-[20px] leading-[1.3]">Free public cupping every Saturday at 10:00</h3>
          <p className="text-[14px] leading-[1.5] text-muted">Taste five new lots with our roasters. 12 seats, no booking fee.</p>
        </div>
      </div>
    </div>
  </section>
);
