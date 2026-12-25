import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { dismissNotice, useBag } from "../lib/bag";
import { Xmark } from "./icons";

/** Short message after something went into the bag. The bag page shows the change itself. */
export function Notice() {
  const { notice } = useBag();
  const { pathname } = useLocation();

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(dismissNotice, 5000);
    return () => clearTimeout(timer);
  }, [notice]);

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-5">
      {notice && pathname !== "/bag" && (
        <div key={notice.id} className="rise on-cream pointer-events-auto flex items-center gap-4 rounded-card py-2 pr-2 pl-5 shadow-[0_12px_40px_rgb(0_0_0/0.45)]">
          <p className="text-[15px] leading-[1.3] font-medium">{notice.text}</p>
          <Link to="/bag" className="flex min-h-11 items-center text-[15px] font-semibold whitespace-nowrap text-accent underline underline-offset-4 hover:text-fg">View bag</Link>
          <button type="button" aria-label="Close message" onClick={dismissNotice} className="grid size-11 shrink-0 place-items-center text-muted hover:text-fg"><Xmark /></button>
        </div>
      )}
    </div>
  );
}
