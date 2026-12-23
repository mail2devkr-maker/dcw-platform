import type { ReactNode } from "react";
import Link from "next/link";
import type { Product } from "@dcw/brand";
import { Scene } from "./scenes";

export function Status({ product }: { product: Product }) {
  return <span className={`status ${product.status === "live" ? "status-live" : ""}`}>{product.statusLabel}</span>;
}

export function PageTop({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <div className="wrap page-top">
      <h1 className="max-w-5xl">{title}</h1>
      {children ? <div className="lede mt-6">{children}</div> : null}
    </div>
  );
}

export function ContactBand() {
  return (
    <section className="gold on-colour">
      <div className="wrap band flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="max-w-3xl">Have something you want built?</h2>
          <p className="mt-5 max-w-xl text-xl">Tell us the problem and who has it. A few honest lines are enough to start.</p>
        </div>
        <Link href="/contact" className="btn btn-ink shrink-0">Start a project</Link>
      </div>
    </section>
  );
}

/** Opening band shared by the product overview pages, in that product's own colours. */
export function ProductHero({ product, title, children, actions }: { product: Product; title: ReactNode; children: ReactNode; actions: ReactNode }) {
  return (
    <section className={`world world-${product.id} on-colour split-hero`}>
      <div className="grid lg:min-h-[max(38rem,44vw)] lg:grid-cols-[7fr_5fr]">
        <div className="wrap-left band self-center">
          <p className="flex flex-wrap gap-x-6 gap-y-1 text-lg font-bold">
            {product.name}
            <Status product={product} />
          </p>
          <h1 className="mt-5">{title}</h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed">{children}</p>
          <div className="mt-9 flex flex-wrap gap-3">{actions}</div>
        </div>
        <div className="scene-frame relative aspect-square lg:aspect-auto"><div className="absolute inset-0"><Scene id={product.id} /></div></div>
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
