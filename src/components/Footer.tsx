import { Link } from "react-router-dom";
import { footer, legalLinks } from "../data/site";
import { CircleInfo } from "./icons";

export const Footer = () => (
  <>
    <aside aria-label="About this website" className="on-dark border-t border-line bg-ink">
      <p className="wrap flex gap-3 py-5 text-[14px] leading-[1.5] text-sand">
        <CircleInfo className="mt-0.5 size-4 shrink-0 text-clay" />
        Cerro Alto is a concept brand. Its people, farms, prices, reviews and figures are invented, and nothing on this site can be ordered.
      </p>
    </aside>
    <footer data-section="12" className="on-dark bg-deep pt-18 pb-10 lg:pt-24">
      <div className="wrap flex flex-col gap-16 lg:gap-32">
        <div className="flex flex-col justify-between gap-12 lg:flex-row">
          <div className="flex max-w-94 flex-col gap-4">
            <p className="font-display text-[28px] leading-none tracking-[-0.02em]">Cerro Alto</p>
            <p className="text-sand">Colombian specialty coffee, roasted in Medellín since 2014. Direct trade with 41 family farms.</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[auto_auto_auto_auto] md:justify-between lg:gap-x-20">
            {footer.map((col) => (
              <div key={col.title} className="flex flex-col gap-3.5">
                <h2 className="eyebrow text-clay">{col.title}</h2>
                <ul className="flex flex-col gap-1 lg:gap-3.5">
                  {col.links.map((l) => (
                    <li key={l.label}><Link to={l.to} className="inline-block py-2 text-cream/80 transition-colors hover:text-cream lg:py-0">{l.label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="@container flex flex-col gap-8 lg:gap-12">
          <p aria-hidden="true" className="text-center font-display text-[28.8cqw] leading-[0.7] font-light tracking-[-0.04em] whitespace-nowrap select-none">Cerro Alto</p>
          <div className="flex flex-col justify-between gap-3 border-t border-cream/14 pt-6 text-[14px] leading-[1.5] text-sand lg:flex-row">
            <p>© 2026 Cerro Alto Tostadores S.A.S. · Medellín, Colombia</p>
            <p>Concept website. Designed and developed by ZynexLab</p>
            <ul className="flex flex-wrap items-center">
              {legalLinks.map((l, i) => (
                <li key={l.to} className="flex items-center">
                  {i > 0 && <span aria-hidden="true" className="px-1">·</span>}
                  <Link to={l.to} className="py-2 hover:text-cream lg:py-0">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  </>
);
