import type { ReactNode } from "react";
import Link from "next/link";
import type { Product } from "@dcw/brand";
import { Render } from "./renders";

export function Status({ product }: { product: Product }) {
  return <span className={`status ${product.status === "live" ? "status-live" : ""}`}>{product.statusLabel}</span>;
}

export function PageTop({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <div className="wrap page-top">
      <h1 className="max-w-6xl">{title}</h1>
      {children ? <div className="lede mt-6">{children}</div> : null}
    </div>
  );
}

export function ContactBand() {
  return (
    <section className="closing">
      <div className="wrap band text-center">
        <h2 className="mx-auto max-w-5xl">What should we make for you?</h2>
        <p className="lede mx-auto mt-6">Tell us the problem and who has it. A few honest lines are enough to start.</p>
        <Link href="/contact" className="btn btn-solid mt-10">Start a project</Link>
      </div>
    </section>
  );
}

/** Opening screen shared by the product overview pages. */
export function ProductHero({ product, title, children, actions }: { product: Product; title: ReactNode; children: ReactNode; actions: ReactNode }) {
  return (
    <section className={`chapter chapter-${product.id} chapter-flip`}>
      <div className="chapter-inner">
        <div className="chapter-shot"><Render id={product.id} eager /></div>
        <div className="chapter-text">
          <p className="flex flex-wrap gap-x-6 gap-y-1 text-lg">
            {product.name}
            <span className="muted"><Status product={product} /></span>
          </p>
          <h1 className="mt-5">{title}</h1>
          <p className="lede mt-7">{children}</p>
          <div className="mt-9 flex flex-wrap gap-3">{actions}</div>
        </div>
      </div>
    </section>
  );
}

export function FeatureList({ title, items }: { title: string; items: ReadonlyArray<{ title: string; body: string }> }) {
  return (
    <section className="wrap band split">
      <h2 className="lg:sticky lg:top-28 lg:self-start">{title}</h2>
      <div className="rules">
        {items.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p className="muted mt-2 max-w-2xl">{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
