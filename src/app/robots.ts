import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/admin/", "/quan-tri", "/quan-tri/", "/api/", "/demo/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
