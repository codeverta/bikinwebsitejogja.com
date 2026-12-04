/**
 * Permanent (301) redirects for legacy URLs that still receive traffic from
 * Google. Old /about, /contact, /terms etc. map to their Indonesian
 * equivalents so link equity is preserved instead of returning 404.
 */
export const redirects = {
  "/about": { status: 301, destination: "/tentang-kami" },
  "/contact": { status: 301, destination: "/hubungi-kami" },
  "/terms": { status: 301, destination: "/syarat-ketentuan" },
  "/privacy-policy": { status: 301, destination: "/kebijakan-privasi" },
  "/posts": { status: 301, destination: "/blog" },
  "/gallery": { status: 301, destination: "/portofolio" },
  "/produk": { status: 301, destination: "/layanan/company-profile" },
  "/services": { status: 301, destination: "/layanan/company-profile" },
};

/**
 * Legacy mirrored-content prefixes (old codeverta.com) that no longer exist.
 * Answered with HTTP 410 Gone: removes them from the index faster than a 404
 * and stops them wasting crawl budget. Exact redirects above win, so
 * `/produk` → 301 while `/produk/<slug>` → 410.
 */
export const gonePrefixes = [
  "cybersecurity", "tutorials", "ai", "startups", "news", "gadget", "course",
  "editor", "download", "image", "pdf", "qr", "picker", "short",
  "invoice-generator", "favicon-generator", "careers", "article", "industry",
  "pelatihan", "downloads", "produk", "posts", "gallery", "services", "id",
  "en-US", "en-GB", "zh", "ja", "ko", "ar", "de", "es", "fr", "hi", "ms",
  "nl", "ru", "th", "vi",
];
