import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { DCW, siteUrl } from "@dcw/brand";
import { SiteFooter, SiteHeader, SkipLink } from "@/components/chrome";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/seo";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const dcw = siteUrl("dcw");

const title = "DCW — Digital products, designed and built";
const { openGraph, twitter } = pageMeta({ title, description: DCW.metaDescription, path: "/" });

export const metadata: Metadata = {
  metadataBase: new URL(dcw),
  title: { default: title, template: "%s — DCW" },
  description: DCW.metaDescription,
  applicationName: "DCW",
  category: "technology",
  openGraph,
  twitter,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const graph = [
    {
      "@type": "Organization",
      "@id": `${dcw}/#organization`,
      name: "DCW",
      url: dcw,
      logo: `${dcw}/icon-512.png`,
      description: DCW.definition,
      disambiguatingDescription:
        "DCW on dcw.co.in is a technology and product development brand behind FastQue and IRISH. It is unrelated to other organizations that also use the initials DCW.",
      brand: [
        { "@type": "Brand", name: "FastQue", url: "https://fastque.com" },
        { "@type": "Brand", name: "IRISH", url: siteUrl("irish") },
      ],
      knowsAbout: [
        "Digital product development",
        "Artificial intelligence",
        "Web platforms",
        "Mobile applications",
        "Business automation",
        "Software engineering",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${dcw}/#website`,
      name: "DCW",
      alternateName: "DCW Technology & Product Development",
      url: dcw,
      description: DCW.definition,
      about: { "@id": `${dcw}/#organization` },
      publisher: { "@id": `${dcw}/#organization` },
    },
  ];

  return (
    <html lang="en" className={archivo.variable}>
      <body className="theme-dcw flex min-h-dvh flex-col antialiased">
        <JsonLd graph={graph} />
        <SkipLink />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
