import type { MetadataRoute } from "next";
import { siteUrl, updatedOn } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, lastModified: updatedOn }];
}
