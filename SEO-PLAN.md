# SEO Plan — bikinwebsitejogja.com

Dasar: GSC Coverage + Performance (3 bulan s/d 2026-12-02) dan cek live 2026-12-04.

## Temuan

- 266 impresi, 5 klik, posisi rata-rata ±47. Hanya 19 halaman terindeks.
- Query yang muncul bukan jasa website ("software catering", "sistem gym", "codeverta"), posisi 60–97. "jasa website jogja" hanya 1 impresi (posisi 65–73).
- 404: 132 URL (turun dari 165), "crawled – not indexed": 38, "page with redirect": 21, "blocked by robots": 1.
- Live masih Next.js. Migrasi Astro belum deploy (branch `astro-migration`, uncommitted).
- Non-www → www memakai **307** (temporary), diatur di Cloudflare/Vercel, bukan di repo.
- Rute 410 untuk prefix lama dan 301 `/about` dst sudah aktif. 404 tersisa tinggal menunggu re-crawl.
- Staging `trail-running-api-staging` sekarang 404, hilang sendiri dari index.

## Keputusan (hasil grilling)

1. Prioritas: lead jasa website UMKM/bisnis lokal Jogja.
2. `/projects/*` tetap indexed, internal link/CTA diarahkan ke halaman layanan. Tidak di-noindex.
3. Brand: "Bikin Website Jogja" utama, "Codeverta" sebagai `alternateName` + "oleh Codeverta" di Tentang Kami.
4. Host kanonik `www`. Staging tidak perlu aksi.
5. 404 lama: tidak ada perubahan kode, cukup "Validate fix" ulang di GSC setelah deploy.
6. Cakupan: teknis + konten baru di repo. Off-site (GBP, backlink) hanya jadi daftar tugas.
7. Urutan: SEO dikerjakan di `astro-migration`, deploy bersama migrasi setelah URL parity terverifikasi.
8. Non-www 307 → 301 diubah pemilik domain (instruksi di bawah).
9. Konten: tulis ulang beranda + 3 halaman `/layanan/*`, tanpa doorway pages per kecamatan, 4–6 artikel blog baru, perkuat artikel biaya.

## Fase

### Fase 1 — Teknis (repo)
- [ ] Skrip parity: bandingkan URL sitemap live vs hasil build Astro, gagal bila ada yang hilang atau berubah.
- [ ] Audit `seo.ts`/`Base.astro`: canonical `www` di semua halaman, title/description unik, OG, `robots` meta.
- [ ] Schema: `Organization` (+`alternateName` Codeverta), `LocalBusiness`/`ProfessionalService`, `BreadcrumbList`, `FAQPage` di `/faq` dan halaman layanan, `Article` di blog.
- [ ] Sitemap: hanya URL 200 + canonical, `lastmod` benar. Pastikan tidak ada URL redirect/410.
- [ ] Cek 21 "page with redirect" dan 1 "blocked by robots": pastikan tidak ada link internal ke URL redirect.
- [ ] Hasil build tetap statis tanpa Vercel Functions.

### Fase 2 — Halaman inti
- [ ] Beranda: H1/title/meta untuk "jasa pembuatan website Jogja", bagian FAQ, link ke 3 layanan, harga, portofolio.
- [ ] `/layanan/company-profile`, `/landing-page`, `/toko-online`: title, H1, meta, FAQ, bagian harga, CTA, link silang.
- [ ] `/harga-paket` dan `/portofolio`: dihubungkan dari semua halaman layanan.
- [ ] `/projects/*`: tambah CTA + link ke halaman layanan relevan.
- [ ] `/tentang-kami`: entity Bikin Website Jogja / Codeverta, alamat, kontak (NAP konsisten).

### Fase 3 — Blog
- [ ] Perkuat "biaya bikin website UMKM jogja" (CTR 33%): perluas, tambah tabel harga, link ke `/harga-paket`.
- [ ] 4–6 artikel baru untuk query transaksional/informasional lokal (daftar judul dikonfirmasi sebelum ditulis).
- [ ] Setiap artikel: link ke halaman layanan terkait, FAQ, `Article` schema.

### Fase 4 — Di luar repo (Anda)
- [ ] Cloudflare/Vercel: ubah redirect non-www → www dari 307 menjadi **301 permanen**.
- [ ] Setelah deploy: submit `sitemap.xml` ulang, "Validate fix" untuk 404 dan "Page with redirect", Request Indexing untuk beranda + 3 layanan.
- [ ] Google Business Profile: kategori, alamat, foto, minta ulasan.
- [ ] Backlink/direktori lokal (daftar target disiapkan di fase 3).

### Fase 5 — Ukur
- Baseline: 266 impresi / 5 klik / 19 terindeks.
- Cek GSC tiap 2 minggu: impresi query "jasa website jogja" dan turunannya, jumlah halaman terindeks, 404.
- Perkiraan realistis: perubahan posisi baru terlihat 4–8 minggu setelah deploy.
