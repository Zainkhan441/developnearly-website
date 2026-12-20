import type { MetadataRoute } from "next";
import { NICHE_PAGES, SITE_URL } from "../data/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-18T00:00:00+05:00");
  const core: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/websites`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/chatbots`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/video`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/automation`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/marketing`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/software`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
  const niche: MetadataRoute.Sitemap = NICHE_PAGES.map((p) => ({
    url: `${SITE_URL}/${p.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));
  return [...core, ...niche];
}
