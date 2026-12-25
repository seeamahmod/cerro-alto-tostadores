import type { ReactNode } from "react";

export const Eyebrow = ({ children, className = "text-accent" }: { children: ReactNode; className?: string }) => (
  <p className={`eyebrow flex items-center gap-2.5 ${className}`}>
    <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-current" />
    {children}
  </p>
);
