import Link from "next/link";
import { DCW, dcwCapabilities, dcwPrinciples } from "@dcw/brand";
import { ProductPanels } from "@/components/product-grid";
import { Scene } from "@/components/scenes";
import { ContactBand } from "@/components/sections";
import { SmartLink } from "@/components/smart-link";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "DCW — Digital products, designed and built",
  description: DCW.metaDescription,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <main id="main">
      <section>
        <div className="wrap grid items-end gap-x-16 gap-y-7 py-[clamp(2.25rem,4.5vw,4.5rem)] lg:grid-cols-[3fr_2fr]">
          <h1>We design and build digital products, start to finish.</h1>
          <div>
            <p className="lede">
              Web platforms, online stores, mobile apps, AI workflows and games. Every one below is a real DCW build.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-gold">Start a project</Link>
              <Link href="/products" className="btn btn-line">See the work</Link>
            </div>
          </div>
        </div>
        <ProductPanels />
      </section>

      <section className="wrap band">
        <h2 className="max-w-3xl">What we can build for you</h2>
        <div className="rules mt-12">
          {dcwCapabilities.map((item) => (
            <article key={item.title} className="service">
              <h3>{item.title}</h3>
              <p className="muted">{item.body}</p>
              <p><SmartLink href={item.proof.href} className="link link-block">See {item.proof.label}</SmartLink></p>
            </article>
          ))}
        </div>
      </section>

      <section className="world world-swarnanjali-jewels grid lg:grid-cols-[5fr_7fr]">
        <div className="scene-frame relative aspect-square lg:aspect-auto lg:min-h-[max(38rem,46vw)]">
          <div className="absolute inset-0"><Scene id="swarnanjali-jewels" /></div>
        </div>
        <div className="self-center px-[clamp(1.25rem,5vw,5rem)] py-16">
          <h2>A full jewellery showroom, online</h2>
          <p className="mt-6 max-w-xl text-xl leading-relaxed">
            Swarnanjali Jewels sells bridal, diamond, gold and silver pieces. DCW designed and built the full store:
            collections, search, accounts, wishlist, cart and checkout, with showroom appointments and WhatsApp
            enquiries for customers who would rather talk first.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/products/swarnanjali-jewels" className="btn btn-ink">Read the project story</Link>
            <a href="https://swarnanjalijewels.in" className="btn btn-line">Visit the live store</a>
          </div>
        </div>
      </section>

      <section className="wrap band split">
        <div>
          <h2>How we work</h2>
          <p className="lede mt-5">AI makes us faster. These rules decide whether that speed turns into useful software.</p>
          <Link href="/principles" className="link link-block mt-3">All seven principles</Link>
        </div>
        <div className="rules">
          {dcwPrinciples.slice(0, 4).map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p className="muted mt-2 max-w-2xl">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="what-is-dcw" className="plum on-colour">
        <div className="wrap band split">
          <h2>What is DCW?</h2>
          <div>
            <p className="text-2xl leading-snug">
              DCW is a technology and product development brand. We make our own products, such as FastQue and IRISH, and
              build platforms for others, such as Swarnanjali Jewels.
            </p>
            <p className="muted mt-5 max-w-2xl">
              We are not connected with DCW Limited, the Indian chemical company, or with other organisations that use
              the same three letters.
            </p>
            <Link href="/what-is-dcw" className="link link-block mt-4">Read more about DCW</Link>
          </div>
        </div>
      </section>

      <ContactBand />
    </main>
  );
}
