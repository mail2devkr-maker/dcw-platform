import Link from "next/link";
import { products } from "@dcw/brand";
import { MobileNav } from "./mobile-nav";
import { NavLinks } from "./nav-links";
import { SmartLink } from "./smart-link";

const links = [
  { href: "/products", label: "Products" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/principles", label: "How we work" },
  { href: "/about", label: "About" },
];

export function SkipLink() {
  return (
    <a href="#main" className="btn btn-solid absolute left-4 top-0 z-50 -translate-y-full focus:translate-y-4">
      Skip to content
    </a>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap flex items-center justify-between gap-4 py-3">
        <Link href="/" className="wordmark" aria-label="DCW home">
          DCW
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <NavLinks links={links} className="nav-link" />
          <Link href="/contact" className="btn btn-line ml-4 min-h-11 py-2">Start a project</Link>
        </nav>
        <MobileNav links={[...links, { href: "/what-is-dcw", label: "What is DCW?" }, { href: "/contact", label: "Start a project" }]} />
      </div>
    </header>
  );
}

const company = [
  { href: "/what-is-dcw", label: "What is DCW?" },
  { href: "/about", label: "About" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/principles", label: "How we work" },
  { href: "/contact", label: "Contact" },
];

const legal = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/security", label: "Security" },
];

export function SiteFooter() {
  const year = new Date().getUTCFullYear();
  return (
    <footer className="site-footer mt-auto">
      <div className="wrap grid gap-10 pt-16 pb-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <p className="wordmark">DCW</p>
          <p className="muted mt-4 max-w-sm">Digital products, designed and built start to finish.</p>
        </div>
        <FooterList title="Products" items={products.map((product) => ({ href: product.detailsHref ?? product.href, label: product.name }))} />
        <FooterList title="Company" items={company} />
        <FooterList title="Legal" items={legal} />
      </div>
      <div className="wrap pb-8">
        <p className="muted text-base">© {year} DCW. All rights reserved.</p>
      </div>
    </footer>
  );
}

function FooterList({ title, items }: { title: string; items: ReadonlyArray<{ href: string; label: string }> }) {
  return (
    <div>
      <h2 className="text-base font-medium tracking-normal">{title}</h2>
      <ul className="mt-2">
        {items.map((item) => (
          <li key={item.href}><SmartLink href={item.href}>{item.label}</SmartLink></li>
        ))}
      </ul>
    </div>
  );
}
