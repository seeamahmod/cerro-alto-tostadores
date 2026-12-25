import { useEffect, useRef, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { menuExtras, nav } from "../data/site";
import { useLenis } from "../lib/motion";
import { ButtonLink } from "./Button";
import { Xmark } from "./icons";
import { Logo } from "./Logo";

export function MobileMenu({ onClose }: { onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("[data-close]")?.focus();
    // The menu only exists below the desktop navigation.
    const wide = window.matchMedia("(min-width: 1024px)");
    wide.addEventListener("change", onClose);
    return () => {
      wide.removeEventListener("change", onClose);
      document.documentElement.style.overflow = "";
      lenis?.start();
    };
  }, [lenis, onClose]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") return onClose();
    if (e.key !== "Tab" || !panel.current) return;
    const stops = panel.current.querySelectorAll<HTMLElement>("a, button");
    const [first, last] = [stops[0], stops[stops.length - 1]];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <div ref={panel} role="dialog" aria-modal="true" aria-label="Menu" data-lenis-prevent onKeyDown={onKeyDown} onClick={(e) => (e.target as HTMLElement).closest("a") && onClose()} className="on-dark fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ink">
      <div className="wrap grid shrink-0 grid-cols-[1fr_auto_1fr] items-center py-4">
        <button data-close type="button" aria-label="Close menu" onClick={onClose} className="-ml-2.5 grid size-11 place-items-center"><Xmark className="size-5" /></button>
        <Logo />
      </div>
      <nav aria-label="Menu" className="wrap flex flex-1 flex-col gap-8 pt-6 pb-8">
        <ul>
          {nav.map((l) => (
            <li key={l.to} className="border-b border-line">
              <Link to={l.to} className="title-lg block py-3">{l.label}</Link>
            </li>
          ))}
        </ul>
        <ul className="grid grid-cols-2 gap-x-6">
          {menuExtras.map((l) => (
            <li key={l.to}><Link to={l.to} className="flex min-h-11 items-center text-sand">{l.label}</Link></li>
          ))}
        </ul>
        <ButtonLink to="/coffees" arrow className="mt-auto">Shop coffee</ButtonLink>
      </nav>
    </div>
  );
}
