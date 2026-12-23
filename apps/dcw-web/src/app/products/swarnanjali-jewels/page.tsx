import Link from "next/link";
import { products, siteUrl } from "@dcw/brand";
import { JsonLd } from "@/components/json-ld";
import { ContactBand, FeatureList, ProductHero } from "@/components/sections";
import { breadcrumb, pageMeta } from "@/lib/seo";

const path = "/products/swarnanjali-jewels";

export const metadata = pageMeta({
  title: "Swarnanjali Jewels — online jewellery store by DCW",
  description:
    "How DCW designed and built Swarnanjali Jewels: a complete online jewellery store with catalogue, checkout, KISNA integration and showroom appointments.",
  path,
  absoluteTitle: true,
});

const features = [
  { title: "The whole shopping journey", body: "Product discovery, detail pages, customer accounts, wishlist, cart, checkout and orders." },
  { title: "A catalogue that stays clear", body: "Bridal, diamond, gold and silver collections, arranged so a large range is easy to browse." },
  { title: "KISNA diamond jewellery", body: "A dedicated authorised-dealer section with product information, certification details and enquiries." },
  { title: "Reasons to trust the purchase", body: "The store presents BIS hallmarking, IGI-certified diamonds and exchange information clearly." },
  { title: "From screen to showroom", body: "Customers can book an appointment, call or send a WhatsApp enquiry from the store." },
  { title: "Built for the phone first", body: "Layouts, images and pages made to load quickly, read well on a small screen and be found in search." },
];

export default function SwarnanjaliJewelsProjectPage() {
  const product = products.find((item) => item.id === "swarnanjali-jewels")!;
  const dcwUrl = siteUrl("dcw");
  const graph = [
    {
      "@type": "WebSite",
      name: product.name,
      description: product.summary,
      url: product.href,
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
        title="A full jewellery store, online"
        actions={
          <>
            <a href={product.href} className="btn btn-solid">Visit the live store</a>
            <Link href="/products" className="btn btn-line">All products</Link>
          </>
        }
      >
        Swarnanjali Jewels is a live jewellery store designed and developed by DCW Technology. It pairs the feel of a
        showroom with everything a customer needs to browse, choose and buy.
      </ProductHero>
      <FeatureList title="What DCW built" items={features} />
      <ContactBand />
    </main>
  );
}
