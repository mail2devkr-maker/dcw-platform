"use client";

import { useRef, useState, type FocusEvent, type KeyboardEvent } from "react";
import { NavLinks, type NavItem } from "./nav-links";

export function MobileNav({ links }: { links: readonly NavItem[] }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <div
      className="lg:hidden"
      onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          triggerRef.current?.focus();
        }
      }}
      onBlur={(event: FocusEvent<HTMLDivElement>) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        ref={triggerRef}
        className="btn btn-line min-h-11 px-4 py-2"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <div id="mobile-menu" hidden={!open} className="menu">
        <nav aria-label="Mobile" className="wrap py-3">
          <NavLinks links={links} onNavigate={() => setOpen(false)} />
        </nav>
      </div>
    </div>
  );
}
