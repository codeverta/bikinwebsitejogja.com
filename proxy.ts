import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Next.js 16: `middleware.ts` is now `proxy.ts` (same behaviour).
 *
 * Two kinds of legacy URL are handled here:
 *
 *  - Semantic equivalents (/about → /tentang-kami, /produk → /layanan/...)
 *    are answered with a 301 so their link equity is preserved.
 *  - Legacy URLs from the old mirrored codeverta.com content
 *    (/cybersecurity, /tutorials, /ai, /produk/<slug>, ...) no longer exist on
 *    this domain and are answered with HTTP 410 Gone. A 410 removes them from
 *    the index faster than a 404 and stops them wasting crawl budget.
 *
 * Exact matches are checked before prefixes, so `/produk` → 301 while
 * `/produk/<slug>` → 410.
 */
const REDIRECTS: Record<string, string> = {
  "/about": "/tentang-kami",
  "/contact": "/hubungi-kami",
  "/terms": "/syarat-ketentuan",
  "/privacy-policy": "/kebijakan-privasi",
  "/posts": "/blog",
  "/gallery": "/portofolio",
  "/produk": "/layanan/company-profile",
  "/services": "/layanan/company-profile",
};

const GONE_PREFIXES = [
  "/cybersecurity",
  "/tutorials",
  "/ai",
  "/startups",
  "/news",
  "/gadget",
  "/course",
  "/editor",
  "/download",
  "/image",
  "/pdf",
  "/qr",
  "/picker",
  "/short",
  "/invoice-generator",
  "/favicon-generator",
  "/careers",
  "/article",
  "/industry",
  "/pelatihan",
  "/downloads",
  "/produk",
  "/posts",
  "/gallery",
  "/services",
  "/id",
  "/en-US",
  "/en-GB",
  "/zh",
  "/ja",
  "/ko",
  "/ar",
  "/de",
  "/es",
  "/fr",
  "/hi",
  "/ms",
  "/nl",
  "/ru",
  "/th",
  "/vi",
];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1) Exact semantic redirects → 301
  const destination = REDIRECTS[pathname];
  if (destination) {
    const url = request.nextUrl.clone();
    url.pathname = destination;
    return NextResponse.redirect(url, 301);
  }

  // 2) Legacy content (including sub-paths) → 410 Gone
  for (const prefix of GONE_PREFIXES) {
    if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
      return new NextResponse("410 Gone", {
        status: 410,
        headers: { "content-type": "text/plain; charset=utf-8" },
      });
    }
  }

  return NextResponse.next();
}

export const config = {
  // Run on every path except Next internals, static assets and files with an
  // extension (sitemap.xml, robots.txt, favicon.ico, og-image.png, ...).
  matcher: ["/((?!_next/|assets/|.*\\.[^/]+$).*)"],
};
