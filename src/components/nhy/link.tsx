import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { normalizeLink } from "@/lib/nhy/site";
import type { ReactNode } from "react";
export function SiteLink({
  href,
  children,
  className = "",
  arrow = false,
  onClick,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  arrow?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      {...normalizeLink(href)}
      activeOptions={{ exact: true }}
      className={className}
      onClick={onClick}
    >
      {children}
      {arrow && <ArrowUpRight size={18} aria-hidden="true" />}
    </Link>
  );
}
