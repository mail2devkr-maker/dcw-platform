import Link from "next/link";
import { products } from "@dcw/brand";
import { Scene } from "./scenes";
import { Status } from "./sections";
import { SmartLink } from "./smart-link";

/** Five side-by-side worlds. Each panel is one link. */
export function ProductPanels() {
  return (
    <div className="worlds">
      {products.map((product) => (
        <SmartLink key={product.id} href={product.detailsHref ?? product.href} className={`world world-panel world-${product.id}`}>
          <span className="scene-frame"><Scene id={product.id} /></span>
          <span className="world-text">
            <strong>{product.name}</strong>
            <span>{product.category}</span>
            <span><Status product={product} /></span>
          </span>
        </SmartLink>
      ))}
    </div>
  );
}

/** Full-width rows with the detail for each build. */
export function ProductRows() {
  return products.map((product, index) => (
    <article key={product.id} id={product.id} className={`world world-${product.id} on-colour grid ${index % 2 ? "md:grid-cols-[2fr_1fr]" : "md:grid-cols-[1fr_2fr]"}`}>
      <div className={`scene-frame relative aspect-square md:aspect-auto md:min-h-[max(22rem,46vw)] lg:min-h-[max(34rem,38vw)] ${index % 2 ? "md:order-2" : ""}`}>
        <div className="absolute inset-0"><Scene id={product.id} /></div>
      </div>
      <div className="self-center px-[clamp(1.25rem,5vw,5rem)] py-14">
        <p className="flex flex-wrap gap-x-6 gap-y-1">
          <span>{product.category}</span>
          <Status product={product} />
        </p>
        <h2 className="mt-4">{product.name}</h2>
        <p className="mt-5 max-w-xl text-xl leading-relaxed">{product.summary}</p>
        {product.highlights?.length ? (
          <ul className="mt-5 max-w-xl list-disc space-y-1 pl-5">
            {product.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
        ) : null}
        <div className="mt-8 flex flex-wrap gap-3">
          <SmartLink href={product.href} className={`btn ${product.id === "swarnanjali-jewels" ? "btn-ink" : "btn-gold"}`}>{product.ctaLabel}</SmartLink>
          {product.detailsHref ? <Link href={product.detailsHref} className="btn btn-line">Read the project story</Link> : null}
        </div>
      </div>
    </article>
  ));
}
