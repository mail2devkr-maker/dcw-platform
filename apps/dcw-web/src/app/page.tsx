import Link from "next/link";
import { DCW, dcwCapabilities, dcwPrinciples } from "@dcw/brand";
import { ProductChapters } from "@/components/product-grid";
import { Lineup } from "@/components/renders";
import { ContactBand } from "@/components/sections";
import { SmartLink } from "@/components/smart-link";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "DCW — Digital products, designed and built",
  description: DCW.metaDescription,
  path: "/",
  absoluteTitle: true,
});

const screens = [
  { name: "Swarnanjali Jewels", what: "Online jewellery store", src: "/screens/swarnanjali.webp", href: "https://swarnanjalijewels.in" },
  { name: "FastQue", what: "Salon booking and queues", src: "/screens/fastque.webp", href: "https://fastque.com" },
  { name: "IRISH", what: "Public read-only demo", src: "/screens/irish.webp", href: "https://irish.dcw.co.in/demo" },
];

export default function HomePage() {
  return (
    <main id="main">
      <section>
        <Lineup eager base="">
          <div className="hero-copy wrap grid items-end gap-x-16 gap-y-8 pt-[clamp(2.5rem,5vw,5rem)] lg:grid-cols-[8fr_5fr]">
            <h1>Five products. One maker.</h1>
            <div>
              <p className="lede">
                DCW designs and builds web platforms, online stores, mobile apps, AI and games, from the first sketch to
                the finished thing.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/contact" className="btn btn-solid">Start a project</Link>
                <Link href="/products" className="btn btn-line">See the work</Link>
              </div>
            </div>
          </div>
        </Lineup>
      </section>

      <ProductChapters />

      <section className="raised relative">
        <div className="wrap band">
          <h2 className="max-w-4xl">What we can build for you</h2>
          <div className="rules mt-14">
            {dcwCapabilities.map((item) => (
              <article key={item.title} className="service">
                <h3>{item.title}</h3>
                <p className="muted">{item.body}</p>
                <p><SmartLink href={item.proof.href} className="link link-block">See {item.proof.label}</SmartLink></p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap band">
        <div className="split items-end">
          <h2>Running today</h2>
          <p className="lede">Don&apos;t take our word for it. Open each one and use it.</p>
        </div>
        <div className="screens mt-14">
          {screens.map((screen) => (
            <a key={screen.name} href={screen.href}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={screen.src} width={1280} height={800} loading="lazy" decoding="async" alt={`The ${screen.name} website`} />
              <span className="cap"><strong>{screen.name}</strong><span className="muted">{screen.what}</span></span>
            </a>
          ))}
        </div>
      </section>

      <section className="raised">
        <div className="wrap band split">
          <div>
            <h2>How we work</h2>
            <p className="lede mt-6">AI makes us faster. These rules decide whether that speed turns into useful software.</p>
            <Link href="/principles" className="link link-block mt-4">All seven principles</Link>
          </div>
          <div className="rules">
            {dcwPrinciples.slice(0, 4).map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p className="muted mt-2 max-w-2xl">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="what-is-dcw" className="wrap band split">
        <h2>What is DCW?</h2>
        <div>
          <p className="text-[clamp(1.4rem,1.1rem+1.2vw,2.1rem)] leading-snug font-light">
            DCW is a technology and product development brand. We make our own products, such as FastQue and IRISH, and
            build platforms for others, such as Swarnanjali Jewels.
          </p>
          <p className="muted mt-6 max-w-2xl">
            We are not connected with DCW Limited, the Indian chemical company, or with other organisations that use the
            same three letters.
          </p>
          <Link href="/what-is-dcw" className="link link-block mt-4">Read more about DCW</Link>
        </div>
      </section>

      <ContactBand />
    </main>
  );
}
