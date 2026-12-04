# bikinwebsitejogja.com

Website Bikin Website Jogja, dibangun dengan [Astro](https://astro.build) (output **static**) + Tailwind CSS v4 dan di-deploy ke Vercel.

Karena seluruh halaman static, tidak ada Vercel Function yang dipanggil saat page view — Fluid Active CPU tetap nol.

## Development

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # hasil di .vercel/output (Build Output API)
```

## Struktur

| Path | Isi |
|------|-----|
| `src/pages/` | Route (file-based). `blog/[slug]`, `blog/page/[page]`, `projects/[slug]` memakai `getStaticPaths` |
| `src/layouts/Base.astro` | `<head>` (title, canonical, OG, Twitter), JSON-LD bisnis, header, footer |
| `src/components/` | Komponen `.astro`; mega menu memakai script vanilla (tanpa framework JS) |
| `src/lib/site-data.ts` | Data situs, navigasi, harga, FAQ, `sitemapPlan` |
| `src/lib/seo.ts` | `createMetadata()` → props untuk `Base.astro` |
| `src/lib/blog-data.ts`, `src/data/projects.json` | Konten blog dan project |
| `src/lib/redirects.mjs` | Redirect 301 + daftar prefix 410 |
| `integrations/gone.mjs` | Menyisipkan route 410 ke `.vercel/output/config.json` |

## SEO

- `/sitemap.xml` dan `/robots.txt` dibuat saat build dari `src/pages/sitemap.xml.ts` dan `robots.txt.ts`. Halaman di `sitemapPlan` (`src/lib/site-data.ts`) otomatis masuk sitemap.
- Redirect 301 (`/about`, `/contact`, dll.) dan 410 Gone untuk konten mirror lama dilayani oleh routing Vercel, bukan function.
- Google Search Console: set env `PUBLIC_GOOGLE_SITE_VERIFICATION` (`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` lama tetap terbaca).
- Gambar memakai `astro:assets` dengan Vercel Image Optimization (`imageService: true`).
