import type { SVGProps } from "react";

export type IconProps = SVGProps<SVGSVGElement>;

/** Shared frame of the Nucleo 18px outline icons. */
export const Icon = ({ children, ...props }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" {...props}>
    {children}
  </svg>
);
