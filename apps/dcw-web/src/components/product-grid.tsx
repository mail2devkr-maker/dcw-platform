import Link from "next/link";
import { products } from "@dcw/brand";
import { Render } from "./renders";
import { Status } from "./sections";
import { SmartLink } from "./smart-link";

/** One full-screen chapter per build. */
export function ProductChapters({ detailed = false }: { detailed?: boolean }) {
  return (
    <div>
      {products.map((product, index) => (
        <article key={product.id} id={product.id} className={`chapter chapter-${product.id} ${index % 2 ? "chapter-flip" : ""}`}>
          <div className="chapter-inner">
            <div className="chapter-shot"><Render id={product.id} /></div>
            <div className="chapter-text">
              <h2>{product.name}</h2>
              <p className="lede mt-6">{product.summary}</p>
              {detailed && product.highlights?.length ? (
                <ul className="muted mt-5 max-w-xl list-disc space-y-1 pl-5">
                  {product.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              ) : null}
              <p className="mt-7"><Status product={product} /></p>
              <div className="mt-8 flex flex-wrap gap-3">
                <SmartLink href={product.href} className="btn btn-solid">{product.ctaLabel}</SmartLink>
                {product.detailsHref ? <Link href={product.detailsHref} className="btn btn-line">Read the project story</Link> : null}
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
