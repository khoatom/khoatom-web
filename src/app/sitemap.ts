import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: SITE_URL, lastModified, changeFrequency: "weekly", priority: 1 },
    {
      url: `${SITE_URL}/thi-cong-bao-tri-dien-mat-troi-khanh-hoa`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.98,
    },
    {
      url: `${SITE_URL}/lap-dat-dien-mat-troi-khanh-hoa`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/ap-mai`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.92,
    },
    {
      url: `${SITE_URL}/dich-vu`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/bao-gia`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
