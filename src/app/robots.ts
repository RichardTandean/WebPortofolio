import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";

/** Every crawler is welcome, AI search included. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
