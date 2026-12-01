import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  // ponytail: build time as lastModified; switch to real content dates if pages become CMS-driven.
  return [{ url: "https://alorcarita.com", lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
