import type { MetadataRoute } from "next";
import { getAllPosts, getTotalBlogPages } from "./blog/blog-data";
import { sitemapPlan, site } from "./site-data";
import projectData from "../projects.json";

/**
 * Sitemap for the canonical www host.
 *
 * All URLs are derived from `site.url` (https://www.bikinwebsitejogja.com) so
 * sitemap, canonical tags and OG URLs stay on one host. Legacy mirrored-content
 * URLs are intentionally excluded (they return 410 via proxy.ts).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const latestBlogUpdate = new Date(
    Math.max(...getAllPosts().map((post) => new Date(post.updatedAt).getTime())),
  );

  const priorities: Record<string, number> = {
    "/": 1,
    "/harga-paket": 0.9,
    "/hubungi-kami": 0.9,
    "/layanan/company-profile": 0.9,
    "/layanan/landing-page": 0.9,
    "/layanan/toko-online": 0.9,
    "/portofolio": 0.8,
    "/blog": 0.8,
    "/tentang-kami": 0.7,
    "/faq": 0.7,
    "/testimoni": 0.7,
    "/kebijakan-privasi": 0.3,
    "/syarat-ketentuan": 0.3,
    "/disclaimer": 0.3,
  };

  const staticPages: MetadataRoute.Sitemap = sitemapPlan.flatMap((group) =>
    group.pages.map((page) => {
      const path = page.href === "/" ? "" : page.href;
      return {
        url: `${site.url}${path}`,
        lastModified: latestBlogUpdate,
        changeFrequency: page.href === "/" ? ("weekly" as const) : ("monthly" as const),
        priority: priorities[page.href] ?? 0.4,
        images: page.href === "/" ? [`${site.url}/og-image.png`] : undefined,
        alternates: {
          languages: {
            "id-ID": `${site.url}${path}`,
          },
        },
      };
    }),
  );

  const projectPages: MetadataRoute.Sitemap = [
    {
      url: `${site.url}/projects`,
      lastModified: latestBlogUpdate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...projectData.projects.map(({ product }) => ({
      url: `${site.url}/projects/${product.id}`,
      lastModified: latestBlogUpdate,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      images: product.image ? [`${site.url}${product.image}`] : undefined,
    })),
  ];

  const blogPages: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${site.url}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8,
    images: post.coverImage ? [`${site.url}${post.coverImage}`] : undefined,
  }));

  const paginatedBlogPages: MetadataRoute.Sitemap = Array.from(
    { length: Math.max(getTotalBlogPages() - 1, 0) },
    (_, index) => ({
      url: `${site.url}/blog/page/${index + 2}`,
      lastModified: latestBlogUpdate,
      changeFrequency: "weekly" as const,
      priority: 0.5,
    }),
  );

  return [...staticPages, ...projectPages, ...blogPages, ...paginatedBlogPages];
}
