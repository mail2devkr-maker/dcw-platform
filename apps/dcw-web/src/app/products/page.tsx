import Link from "next/link";
import { products, siteUrl } from "@dcw/brand";
import { JsonLd } from "@/components/json-ld";
import { ProductChapters } from "@/components/product-grid";
import { ContactBand, PageTop } from "@/components/sections";
import { breadcrumb, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Products",
  description: "FastQue, IRISH, LAM360, ASHENGRID: SURVIVAL and Swarnanjali Jewels: what each DCW build does and whether it is live.",
  path: "/products",
});

const schemaType: Record<string, string> = { ashengrid: "VideoGame", "swarnanjali-jewels": "WebSite" };

export default function ProductsPage() {
  const dcwUrl = siteUrl("dcw");
  const graph = [
    {
      "@type": "CollectionPage",
      "@id": `${dcwUrl}/products#webpage`,
      url: `${dcwUrl}/products`,
      name: "DCW Products",
      isPartOf: { "@id": `${dcwUrl}/#website` },
      about: { "@id": `${dcwUrl}/#organization` },
    },
    {
      "@type": "ItemList",
      "@id": `${dcwUrl}/products#product-list`,
      name: "Products and digital platforms by DCW",
      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": schemaType[product.id] ?? "SoftwareApplication",
          name: product.name,
          url: new URL(product.href, dcwUrl).toString(),
          description: product.summary,
          creator: { "@id": `${dcwUrl}/#organization` },
        },
      })),
    },
    breadcrumb("Products", "/products"),
  ];

  return (
    <main id="main">
      <JsonLd graph={graph} />
      <PageTop title="Five builds, five different problems">
        <p>
          FastQue and Swarnanjali Jewels are live. IRISH has a public preview. LAM360 and ASHENGRID: SURVIVAL are still
          being built, and we say so.
        </p>
      </PageTop>
      <ProductChapters detailed />
      <p className="wrap relative bg-[color:var(--canvas)] py-16 text-xl">
        Who is behind these? <Link href="/what-is-dcw" className="link">Read what DCW is</Link>.
      </p>
      <ContactBand />
    </main>
  );
}
