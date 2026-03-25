import type { MetadataRoute } from "next";
import { cities, services, getCityUrl, getServiceUrl, getCityServiceUrl, getAllStates, getStateUrl } from "@/lib/siteData";
import { blogPosts } from "@/lib/blogPosts";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.debtserviceratioloan.com";

  /* Static pages */
  const staticPages: MetadataRoute.Sitemap = [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/services`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/locations`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/calculator`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/faq`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
  ];

  /* Service pages (18) */
  const servicePages: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${base}${getServiceUrl(s)}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  /* State pages */
  const statePages: MetadataRoute.Sitemap = getAllStates().map((s) => ({
    url: `${base}${getStateUrl(s.name)}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  /* City pages (300+) */
  const cityPages: MetadataRoute.Sitemap = cities.map((c) => ({
    url: `${base}${getCityUrl(c)}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  /* City × Service pages (300 × 18 = 5,400+) */
  const cityServicePages: MetadataRoute.Sitemap = [];
  for (const city of cities) {
    for (const service of services) {
      cityServicePages.push({
        url: `${base}${getCityServiceUrl(city, service)}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.5,
      });
    }
  }

  /* Blog posts */
  const blogPages: MetadataRoute.Sitemap = blogPosts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  /* Legal pages */
  const legalPages: MetadataRoute.Sitemap = [
    { url: `${base}/privacy-policy`, lastModified: new Date(), changeFrequency: "yearly" as const, priority: 0.3 },
    { url: `${base}/terms`, lastModified: new Date(), changeFrequency: "yearly" as const, priority: 0.3 },
    { url: `${base}/dscr-101`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${base}/speak-to-a-loan-officer`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 },
  ];

  return [...staticPages, ...servicePages, ...blogPages, ...legalPages, ...statePages, ...cityPages, ...cityServicePages];
}
