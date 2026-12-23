import Link from "next/link";
import { products, siteUrl } from "@dcw/brand";
import { JsonLd } from "@/components/json-ld";
import { ContactBand, FeatureList, ProductHero } from "@/components/sections";
import { breadcrumb, pageMeta } from "@/lib/seo";

const path = "/products/lam360";

export const metadata = pageMeta({
  title: "LAM360 — privacy-first remote monitoring by DCW",
  description:
    "LAM360 turns supported phones into a visible camera and a live viewer. Owner-started, privacy-first remote monitoring, in development at DCW.",
  path,
  absoluteTitle: true,
});

const features = [
  { title: "The owner starts it", body: "Camera mode is switched on and off openly. Nothing is activated silently." },
  { title: "Camera and viewer, kept apart", body: "One phone watches and another views, and both show clearly when a session is running." },
  { title: "Secure pairing", body: "Devices are being paired with cryptography, for sessions that are limited in time and need sign-in to control." },
  { title: "Live video", body: "Viewing is being built on WebRTC, with automatic reconnect, camera controls and network diagnostics." },
  { title: "Android and iOS", body: "Current work is heading towards Android 7 and later and iOS 15.1 and later, within each platform's privacy rules." },
  { title: "Tested before launch", body: "Emulator, automated and real-device results are tracked separately. Until they are in, this page will say “In development”." },
];

export default function Lam360Page() {
  const product = products.find((item) => item.id === "lam360")!;
  const dcwUrl = siteUrl("dcw");
  const graph = [
    {
      "@type": "SoftwareApplication",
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
        title="See what matters, live"
        actions={
          <>
            <Link href="/contact" className="btn btn-solid">Ask about LAM360</Link>
            <Link href="/products" className="btn btn-line">All products</Link>
          </>
        }
      >
        LAM360, short for Live Asset Monitoring 360, is being built to turn supported phones into a clearly visible camera
        and a live viewer. Monitoring is started by the owner, signed in, and never hidden.
      </ProductHero>
      <FeatureList title="Monitoring that treats privacy as the first feature" items={features} />
      <ContactBand />
    </main>
  );
}
