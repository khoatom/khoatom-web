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
      url: `${SITE_URL}/ho-so-nang-luc`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/ho-so-nang-luc-tdc`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.93,
    },
    {
      url: `${SITE_URL}/ap-mai`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.92,
    },
    {
      url: `${SITE_URL}/tu-tay-thiet-ke`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.94,
    },
    {
      url: `${SITE_URL}/linh-vuc/nmdmt`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/linh-vuc/nmdg`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/linh-vuc/nmnd-nmtd`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/linh-vuc/scada-occ`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/linh-vuc/cleaning-testing`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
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
