import type { MetadataRoute } from "next";
import site from "../data/site.json";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.org.domain;
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/listings`, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.5 },
  ];
}
