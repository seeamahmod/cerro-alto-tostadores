import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "./icons";

type Look = "primary" | "light" | "outline";

const looks: Record<Look, string> = {
  primary: "bg-clay text-ink hover:bg-clay-soft",
  light: "bg-cream text-ink hover:bg-white",
  outline: "border border-fg/36 text-fg hover:border-fg hover:bg-fg/8",
};

const shape = "group inline-flex min-h-13 items-center justify-center gap-2.5 rounded-[26px] px-7 py-3 text-center text-[16px] leading-none font-semibold transition-colors duration-300";

const Arrow = () => <ArrowRight className="size-4 shrink-0 transition-transform duration-300 ease-out-soft group-hover:translate-x-1" />;

type Shared = { look?: Look; arrow?: boolean; children: ReactNode; className?: string };

export const ButtonLink = ({ to, look = "primary", arrow, children, className = "" }: Shared & { to: string }) => (
  <Link to={to} className={`${shape} ${looks[look]} ${className}`}>
    {children}
    {arrow && <Arrow />}
  </Link>
);

export const Button = ({ look = "primary", arrow, children, className = "", type = "button", ...rest }: Shared & ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button type={type} className={`${shape} ${looks[look]} disabled:pointer-events-none disabled:opacity-40 ${className}`} {...rest}>
    {children}
    {arrow && <Arrow />}
  </button>
);

export const TextLink = ({ to, children, className = "" }: { to: string; children: ReactNode; className?: string }) => (
  <Link to={to} className={`group inline-flex min-h-6 -my-1 items-center gap-2.5 text-[16px] leading-[1.3] font-semibold text-accent transition-colors hover:text-fg ${className}`}>
    {children}
    <Arrow />
  </Link>
);
