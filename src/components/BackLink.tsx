import { Link } from "react-router-dom";
import { ArrowLeft } from "./icons";

export const BackLink = ({ to, children }: { to: string; children: string }) => (
  <Link to={to} className="group inline-flex min-h-11 items-center gap-2.5 text-[14px] font-medium text-muted transition-colors hover:text-fg">
    <ArrowLeft className="size-4 transition-transform duration-300 ease-out-soft group-hover:-translate-x-1" />
    {children}
  </Link>
);
