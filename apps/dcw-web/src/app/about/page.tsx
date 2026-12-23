import Link from "next/link";
import { ProductPanels } from "@/components/product-grid";
import { ContactBand, PageTop } from "@/components/sections";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About",
  description: "DCW is a technology and product development brand that makes its own software products and builds platforms for other businesses.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main id="main">
      <PageTop title="We make software that solves a real problem, then keep improving it">
        <p>DCW is a technology and product development brand. We build our own products and platforms for others.</p>
      </PageTop>
      <ProductPanels />
      <section className="wrap band split">
        <h2>Different products, one way of building</h2>
        <div className="prose text-lg">
          <p>
            FastQue helps people find a salon and book a service, and helps the shop manage its queue and daily work. IRISH
            uses AI to carry out software projects under the owner&apos;s control.
          </p>
          <p>
            LAM360 brings privacy-first remote monitoring to ordinary phones. ASHENGRID: SURVIVAL is an original game
            from DCW Games. Swarnanjali Jewels is a complete jewellery store we designed and built for a retail business.
          </p>
          <p>
            What they share is the method: start from a concrete problem, automate only what should be automated, and
            keep the result simple enough to own and change. Products still in development are always labelled that way.
          </p>
          <p>
            <Link href="/principles" className="link">How we work</Link> covers the rules behind this, and{" "}
            <Link href="/what-is-dcw" className="link">What is DCW?</Link> has the short facts.
          </p>
        </div>
      </section>
      <ContactBand />
    </main>
  );
}
