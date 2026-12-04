# SEO Fixes — bikinwebsitejogja.com
Berdasarkan Google Search Console (Coverage 2026-09-19 + Performance Jan–Apr 2026)
Dikerjakan: 2026-09-19

---

## Diagnosa dari Search Console

| Temuan | Angka | Dampak |
|--------|-------|--------|
| **Not found (404)** | 165 halaman | Crawl budget terbuang, trust turun |
| **Crawled – currently not indexed** | 112 halaman | Konten tipis/duplikat |
| **Alternate page with proper canonical** | 20 | bukan masalah, tapi banyak |
| **Duplicate without user-selected canonical** | 1 | canonical tidak konsisten (www vs non-www) |
| **Duplicate, Google chose different canonical** | 2 | idem |

**Akar masalah:** domain ini dulu pernah memirror konten codeverta.com
(`/cybersecurity/*`, `/produk/*`, `/tutorials/*`, `/ai/*`, `/news/*`, dst).
Konten itu sudah tidak ada, tapi Google masih mengindeks ±165 URL lama.
Query yang masuk pun masih tidak relevan (warehouse management, flipper zero,
torrent, qr code) — bukan keyword "jasa website Jogja".

---

## Perubahan yang Dikerjakan

### 1. Canonical host diseragamkan ke www ✅
**File:** `src/lib/site-data.ts`
- `site.url` diubah dari `https://bikinwebsitejogja.com` → `https://www.bikinwebsitejogja.com`
- Karena `site.url` dipakai di `seo.ts`, sitemap, robots, dan schema,
  semua canonical/OG/sitemap sekarang konsisten di satu host (www).
- Sebelumnya: canonical tag = non-www, tapi situs dilayani di www → Google bingung.

### 2. 301 redirect untuk URL lama yang punya padanan ✅
**File:** `src/lib/redirects.mjs` (Astro `redirects`)
| URL lama | → | URL baru |
|----------|---|----------|
| `/about` | 301 | `/tentang-kami` |
| `/contact` | 301 | `/hubungi-kami` |
| `/terms` | 301 | `/syarat-ketentuan` |
| `/privacy-policy` | 301 | `/kebijakan-privasi` |
| `/posts` | 301 | `/blog` |
| `/gallery` | 301 | `/portofolio` |
| `/produk` | 301 | `/layanan/company-profile` |
| `/services` | 301 | `/layanan/company-profile` |

### 3. 410 Gone untuk konten mirror lama ✅
**File:** `integrations/gone.mjs` (route 410 di `.vercel/output/config.json`)
- Semua prefix legacy (`/cybersecurity`, `/produk/<slug>`, `/tutorials`, `/ai`,
  `/startups`, `/news`, `/gadget`, `/course`, `/editor`, `/download`, `/qr`,
  `/image`, `/pdf`, `/short`, `/careers`, `/industry`, `/<locale>` dll) → **HTTP 410 Gone**
- 410 lebih cepat menghapus URL dari indeks Google dibanding 404.

### 4. Robots & Sitemap diperbaiki ✅
**File:** `src/pages/robots.txt.ts`, `src/pages/sitemap.xml.ts`
- robots: `Host` + `Sitemap` pakai www
- sitemap: semua URL www, `lastmod` mengikuti tanggal artikel terbaru,
  priority & changefreq dirapikan (legal pages diturunkan ke 0.3)
- Legacy URL tidak dimasukkan ke sitemap

### 5. Structured data (schema) ✅
**File:** `app/layout.tsx`, `app/components.tsx`
- **ProfessionalService + LocalBusiness + WebSite** dipindah ke root layout →
  sekarang ada di **semua halaman** (NAP, areaServed, geo, jam buka)
- **FAQPage schema** ditambahkan ke 3 halaman layanan + otomatis di artikel blog
- **Service + BreadcrumbList** di halaman layanan (sudah ada)
- **BlogPosting + FAQPage + BreadcrumbList** di artikel blog (sudah ada)
- Tidak ada duplikasi (verifikasi: tepat 1 LocalBusiness di homepage)

### 6. Metadata diperkaya ✅
**File:** `app/layout.tsx`, `app/page.tsx`, 3 halaman layanan
- Homepage title: "Bikin Website Jogja | Jasa Pembuatan Website untuk Bisnis Lokal"
- Layout: keywords lokal, authors, publisher, robots.googleBot, og/twitter lengkap
- Google Search Console verification via `PUBLIC_GOOGLE_SITE_VERIFICATION`

### 7. Konten diperkaya ✅
**File:** `app/layanan/*/page.tsx`
- 3 halaman layanan sebelumnya **sangat tipis** (1 section). Sekarang masing-masing punya:
  Masalah yang diselesaikan → Yang didapat → Proses → FAQ → CTA
- **File:** `app/blog/blog-data.ts` — 3 artikel baru (topical authority lokal):
  1. Panduan Membuat Website UMKM Jogja dari Nol
  2. Cara Memilih Domain dan Hosting untuk Bisnis Jogja
  3. Website untuk Sekolah, Klinik, dan Instansi di Jogja

---

## Hasil Verifikasi (production build)

```
TSC: 0 error  |  Build: 0 error  |  55 halaman ter-generate
```

| Cek | Hasil |
|-----|-------|
| 301 `/about`, `/contact`, `/terms`, `/produk`, `/posts`, `/gallery` | ✅ 301 ke URL baru |
| 410 `/cybersecurity/*`, `/produk/*`, `/tutorials/*`, `/ai/*`, `/news/*`, `/en-US/*` | ✅ 410 Gone |
| 200 semua halaman valid (/, layanan, blog, projects, faq, dll) | ✅ 200 |
| Sitemap semua URL www | ✅ 50 URL, 0 non-www |
| Canonical tiap halaman | ✅ www |
| robots.txt host + sitemap | ✅ www |
| FAQPage schema halaman layanan | ✅ ada |
| LocalBusiness schema site-wide | ✅ ada (1x, tidak duplikat) |

---

## Langkah Manual Setelah Deploy

1. **Verifikasi domain di Google Search Console** → set `PUBLIC_GOOGLE_SITE_VERIFICATION`
2. **Submit ulang sitemap**: `https://www.bikinwebsitejogja.com/sitemap.xml`
3. **Minta re-index**: di GSC → URL Inspection → validasi perbaikan untuk
   kategori "Not found (404)" dan "Crawled – currently not indexed".
   Google akan melihat 410 dan menghapus URL lama.
4. **Google Business Profile**: pastikan NAP (nama, alamat, telepon) identik
   dengan yang ada di website & schema.
5. **Cek Core Web Vitals** via PageSpeed Insights setelah deploy.
