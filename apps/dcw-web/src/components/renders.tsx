import type { ReactNode } from "react";
import { products } from "@dcw/brand";

const alt: Record<string, string> = {
  fastque: "A chrome and glass barber pole with red, white and purple stripes",
  irish: "Four dark glass slabs lit green from within, topped by a machined steel button",
  lam360: "A camera lens with coated glass and a red ring",
  ashengrid: "A power-line insulator glowing orange inside, throwing sparks",
  "swarnanjali-jewels": "A gold ring set with a ruby and a halo of diamonds",
};

export function Render({ id, eager }: { id: string; eager?: boolean }) {
  return (
    // Pre-sized WebP files; the image optimiser would add cost and no benefit.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/renders/${id}-960.webp`}
      srcSet={`/renders/${id}-560.webp 560w, /renders/${id}-960.webp 960w`}
      sizes="(min-width: 60rem) 50vw, 100vw"
      width={960}
      height={1200}
      alt={alt[id] ?? ""}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
    />
  );
}

/** All five builds in one picture. The names beneath it link to each build. */
export function Lineup({ eager, base = "/products", children }: { eager?: boolean; base?: string; children?: ReactNode }) {
  return (
    <>
      {children}
      <div className="lineup">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/renders/lineup-1200.webp"
          srcSet="/renders/lineup-1200.webp 1200w, /renders/lineup-2000.webp 2000w"
          sizes="(min-width: 40rem) 100vw, 900px"
          width={2000}
          height={860}
          alt="Five objects on black, one for each DCW build: a barber pole, lit glass slabs, a camera lens, a glowing insulator and a ruby ring"
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
        />
      </div>
      <nav className="lineup-names" aria-label="DCW builds">
        {products.map((product) => (
          <a key={product.id} href={`${base}#${product.id}`}>{product.name}</a>
        ))}
      </nav>
    </>
  );
}
