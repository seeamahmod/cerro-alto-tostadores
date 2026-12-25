import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { nav } from "../data/site";
import { useBag } from "../lib/bag";
import { ButtonLink } from "./Button";
import { BagShopping, Menu } from "./icons";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

/** Pages that open on a bright colour, where the header needs its own ground from the start. */
const brightTops = ["/coffee-club"];

/** Sits on the page at the top, slips away while scrolling down and returns on a solid ground. */
function useHeaderState() {
  const [state, setState] = useState({ solid: false, hidden: false });
  useEffect(() => {
    let last = window.scrollY;
    let hidden = false;
    const onScroll = () => {
      const y = window.scrollY;
      const solid = y > 40;
      // Two pixels of slack, so the end of a smooth scroll does not make the header jump.
      if (Math.abs(y - last) > 2) hidden = y > last;
      const away = hidden && y > 240;
      last = y;
      setState((s) => (s.solid === solid && s.hidden === away ? s : { solid, hidden: away }));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return state;
}

export function Header() {
  const { count } = useBag();
  const { solid, hidden } = useHeaderState();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const ground = solid || brightTops.includes(pathname);
  const opener = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => {
    setOpen(false);
    opener.current?.focus();
  }, []);

  return (
    <>
      <header className={`on-dark fixed inset-x-0 top-0 z-40 transition-transform duration-500 ease-out-soft focus-within:translate-y-0 ${hidden ? "-translate-y-full" : ""}`}>
        <div aria-hidden="true" className={`absolute inset-0 border-b border-line bg-ink transition-opacity duration-300 ${ground ? "opacity-100" : "opacity-0"}`} />
        <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-ink/85 via-ink/45 to-transparent transition-opacity duration-300 ${ground ? "opacity-0" : "opacity-100"}`} />
        <div className={`wrap relative grid grid-cols-[1fr_auto_1fr] items-center gap-3 ${solid ? "py-3" : "py-4 lg:pt-8 lg:pb-4"}`}>
          <nav aria-label="Main" className="hidden gap-8 lg:flex">
            {nav.map((l) => (
              <NavLink key={l.to} to={l.to} className="flex min-h-11 items-center text-[14px] leading-none font-medium decoration-clay decoration-2 underline-offset-8 hover:text-clay-soft aria-[current=page]:underline">{l.label}</NavLink>
            ))}
          </nav>
          <button ref={opener} type="button" aria-label="Open menu" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)} className="-ml-2.5 grid size-11 place-items-center lg:hidden">
            <Menu className="size-5" />
          </button>
          <Logo />
          <div className="flex items-center justify-end gap-6">
            <Link to="/bag" aria-label={`Bag, ${count} ${count === 1 ? "item" : "items"}`} className="flex min-h-11 items-center gap-2 text-[14px] leading-none font-medium hover:text-clay-soft">
              <BagShopping className="size-4.5" />
              <span>
                <span className="max-sm:hidden">Bag </span>({count})
              </span>
            </Link>
            <ButtonLink to="/coffees" look="outline" className="max-lg:hidden">Shop coffee</ButtonLink>
          </div>
        </div>
      </header>
      {open && <MobileMenu onClose={close} />}
    </>
  );
}
