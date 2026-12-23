import type { ReactNode } from "react";
import Link from "next/link";

/** Uses client navigation for pages on this site and a plain link for other sites. */
export function SmartLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  if (href.startsWith("/")) {
    return <Link href={href} className={className}>{children}</Link>;
  }
  return <a href={href} className={className}>{children}</a>;
}
