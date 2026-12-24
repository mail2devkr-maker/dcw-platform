import { dcwPrinciples } from "@dcw/brand";
import { ContactBand, PageTop } from "@/components/sections";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "How we work",
  description: "The seven principles behind DCW products: owner control, evidence before claims, replaceable parts, careful automation and security by design.",
  path: "/principles",
});

export default function PrinciplesPage() {
  return (
    <main id="main">
      <PageTop title="Seven rules we build by">
        <p>They apply to our own products and to anything we build for someone else.</p>
      </PageTop>
      <section className="raised">
        <div className="wrap band grid gap-x-16 gap-y-12 md:grid-cols-2">
          {dcwPrinciples.map((item) => (
            <article key={item.title}>
              <h2 className="text-[clamp(1.5rem,1.2rem+1vw,2.1rem)]">{item.title}</h2>
              <p className="muted mt-3 max-w-xl text-lg">{item.body}</p>
            </article>
          ))}
        </div>
      </section>
      <ContactBand />
    </main>
  );
}
