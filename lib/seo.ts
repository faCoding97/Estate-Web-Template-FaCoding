import type { Metadata } from "next";
import site from "../data/site.json";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const base = new URL(site.org.domain);
  const url = new URL(path, base).toString();
  const image = new URL("/og-image.png", base).toString();
  return {
    metadataBase: base,
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title, description, url,
      siteName: "ElixCode Real Estate Demo",
      images: [{ url: image, width: 1200, height: 630 }],
      locale: "en_ZA",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
