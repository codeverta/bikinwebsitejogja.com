import { getAllPosts, getTotalBlogPages } from "@/lib/blog-data";
import { sitemapPlan, site } from "@/lib/site-data";
import projectData from "@/data/projects.json";

type Entry = {
  url: string;
  lastModified?: Date;
  changeFrequency: string;
  priority: number;
  images?: string[];
  alternate?: string;
};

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

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * Sitemap for the canonical www host. All URLs derive from `site.url` so the
 * sitemap, canonical tags and OG URLs stay on one host. Legacy mirrored-content
 * URLs are intentionally excluded (they return 410).
 */
export function GET() {
  const posts = getAllPosts();

  const staticPages: Entry[] = sitemapPlan.flatMap((group) =>
    group.pages.map((page) => {
      const path = page.href === "/" ? "" : page.href;
      return {
        url: `${site.url}${path}`,
        changeFrequency: page.href === "/" ? "weekly" : "monthly",
        priority: priorities[page.href] ?? 0.4,
        images: page.href === "/" ? [`${site.url}/og-image.png`] : undefined,
        alternate: `${site.url}${path}`,
      };
    }),
  );

  const projectPages: Entry[] = [
    { url: `${site.url}/projects`, changeFrequency: "monthly", priority: 0.8 },
    ...projectData.projects.map(({ product }) => ({
      url: `${site.url}/projects/${product.id}`,
      changeFrequency: "monthly",
      priority: 0.7,
      images: product.image ? [`${site.url}${product.image}`] : undefined,
    })),
  ];

  const blogPages: Entry[] = posts.map((post) => ({
    url: `${site.url}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8,
    images: post.coverImage ? [`${site.url}${post.coverImage}`] : undefined,
  }));

  const paginated: Entry[] = Array.from({ length: Math.max(getTotalBlogPages() - 1, 0) }, (_, i) => ({
    url: `${site.url}/blog/page/${i + 2}`,
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  const entries = [...staticPages, ...projectPages, ...blogPages, ...paginated];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries
  .map(
    (e) => `<url><loc>${esc(e.url)}</loc>${e.alternate ? `<xhtml:link rel="alternate" hreflang="id-ID" href="${esc(e.alternate)}"/>` : ""}${e.lastModified ? `<lastmod>${e.lastModified.toISOString()}</lastmod>` : ""}<changefreq>${e.changeFrequency}</changefreq><priority>${e.priority}</priority>${(e.images ?? []).map((i) => `<image:image><image:loc>${esc(i)}</image:loc></image:image>`).join("")}</url>`,
  )
  .join("\n")}
</urlset>
`;
  return new Response(xml, { headers: { "content-type": "application/xml; charset=utf-8" } });
}
