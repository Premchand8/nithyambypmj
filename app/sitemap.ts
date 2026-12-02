import type { MetadataRoute } from "next";

/** Preview sitemap - expand with real product URLs when routes ship */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://nithyam.example";
  return [
    { url: `${base}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/shop`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/silver-rate`, lastModified: new Date(), changeFrequency: "daily", priority: 0.7 },
  ];
}
