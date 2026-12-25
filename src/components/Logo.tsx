import { Link } from "react-router-dom";

export const Logo = ({ className = "" }: { className?: string }) => (
  <Link to="/" aria-label="Cerro Alto, home" className={`flex flex-col items-center gap-1.5 text-cream ${className}`}>
    <span className="font-display text-[28px] leading-none font-normal tracking-[-0.02em]">Cerro Alto</span>
    <span className="pl-[0.24em] text-[10px] leading-none font-medium tracking-[0.24em] whitespace-nowrap text-sand uppercase">Tostadores · Medellín</span>
  </Link>
);
