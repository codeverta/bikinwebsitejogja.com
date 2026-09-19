import type { NextConfig } from "next";

/**
 * Permanent redirects for legacy URLs that still receive traffic from Google.
 * Old host /about, /contact, /terms etc. are mapped to their Indonesian
 * equivalents so the link equity is preserved instead of returning 404.
 *
 * NOTE: legacy mirrored-content prefixes (e.g. /cybersecurity/*, /produk/*,
 * /tutorials/*) are intentionally NOT redirected here — they are answered with
 * HTTP 410 Gone in `proxy.ts` so Google drops them from the index faster.
 */
const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/about", destination: "/tentang-kami", statusCode: 301 },
      { source: "/contact", destination: "/hubungi-kami", statusCode: 301 },
      { source: "/terms", destination: "/syarat-ketentuan", statusCode: 301 },
      { source: "/privacy-policy", destination: "/kebijakan-privasi", statusCode: 301 },
      { source: "/posts", destination: "/blog", statusCode: 301 },
      { source: "/gallery", destination: "/portofolio", statusCode: 301 },
      { source: "/produk", destination: "/layanan/company-profile", statusCode: 301 },
      { source: "/services", destination: "/layanan/company-profile", statusCode: 301 },
    ];
  },
};

export default nextConfig;
