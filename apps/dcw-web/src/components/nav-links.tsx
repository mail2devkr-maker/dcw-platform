"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type NavItem = { href: string; label: string };

export function NavLinks({ links, className, onNavigate }: { links: readonly NavItem[]; className?: string; onNavigate?: () => void }) {
  const pathname = usePathname();
  return links.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      className={className}
      aria-current={pathname === link.href ? "page" : undefined}
      onClick={onNavigate}
    >
      {link.label}
    </Link>
  ));
}
