import type { Metadata } from "next";
import { siteUrl } from "@dcw/brand";

/**
 * Page metadata. The share image is always set here: a page that defines its own
 * `openGraph` replaces the root one, which silently drops the root image.
 */
export function pageMeta(input: {
  title: string;
  description: string;
  path: string;
  /** Use the title exactly as given, without the " — DCW" suffix. */
  absoluteTitle?: boolean;
}): Metadata {
  const base = siteUrl("dcw");
  const url = `${base}${input.path}`;
  const image = {
    url: `${base}/opengraph-image`,
    width: 1200,
    height: 630,
    alt: "DCW designs and builds digital products, start to finish.",
  };
  return {
    title: input.absoluteTitle ? { absolute: input.title } : input.title,
    description: input.description,
    alternates: { canonical: url },
    openGraph: {
      title: input.title,
      description: input.description,
      url,
      siteName: "DCW",
      type: "website",
      locale: "en_IN",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [image],
    },
  };
}

export function breadcrumb(name: string, path: string, parent?: { name: string; path: string }) {
  const base = siteUrl("dcw");
  const trail = [{ name: "DCW", path: "" }, ...(parent ? [parent] : []), { name, path }];
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${base}${item.path}`,
    })),
  };
}
