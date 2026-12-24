import Link from "next/link";
import { products, siteUrl } from "@dcw/brand";
import { JsonLd } from "@/components/json-ld";
import { ContactBand, FeatureList, ProductHero } from "@/components/sections";
import { breadcrumb, pageMeta } from "@/lib/seo";

const path = "/products/ashengrid";

export const metadata = pageMeta({
  title: "ASHENGRID: SURVIVAL — a game by DCW Games",
  description:
    "ASHENGRID: SURVIVAL is an original one-handed portrait 3D survival shooter in development at DCW Games for Android and Windows.",
  path,
  absoluteTitle: true,
});

const features = [
  { title: "Played with one hand", body: "Move and dash with a thumb. Aiming and firing are automatic, and a charged Grid Burst clears the way." },
  { title: "The year is 2049", body: "The automated ASHENGRID power and defence network collapses during a bioelectric outbreak. Relay Runner ROOK has to bring it back." },
  { title: "Five sectors, one guardian", body: "The first version is planned as five missions leading to the WARDEN, the boss guarding the final relay." },
  { title: "A shelter that grows", body: "Upgrade the Armory, Medbay, Workshop and Grid Core between runs." },
  { title: "Android and Windows", body: "Development builds are set up for both." },
  { title: "Made in Godot", body: "Built with Godot Engine 4.7 and its mobile renderer." },
];

export default function AshengridPage() {
  const product = products.find((item) => item.id === "ashengrid")!;
  const dcwUrl = siteUrl("dcw");
  const graph = [
    {
      "@type": "VideoGame",
      name: product.name,
      description: product.summary,
      url: `${dcwUrl}${path}`,
      mainEntityOfPage: `${dcwUrl}${path}`,
      creator: { "@id": `${dcwUrl}/#organization` },
    },
    breadcrumb(product.name, path, { name: "Products", path: "/products" }),
  ];

  return (
    <main id="main">
      <JsonLd graph={graph} />
      <ProductHero
        product={product}
        title="The grid died. You didn't."
        actions={
          <>
            <Link href="/contact" className="btn btn-solid">Ask about the game</Link>
            <Link href="/products" className="btn btn-line">All products</Link>
          </>
        }
      >
        An original one-handed 3D survival shooter, played in portrait and in active development at DCW Games. Fight through
        relay sectors, then spend what you bring home on a shelter worth rebuilding.
      </ProductHero>
      <FeatureList title="A mobile survival loop with a world worth rebuilding" items={features} />
      <ContactBand />
    </main>
  );
}
