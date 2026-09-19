import type { Metadata } from "next";
import {
  Card,
  CtaBand,
  FaqSection,
  LocalServiceJsonLd,
  PageHero,
  Section,
} from "../../components";
import { createMetadata } from "../../seo";

export const metadata: Metadata = createMetadata({
  title: "Jasa Website Toko Online Jogja untuk UMKM & Katalog Produk",
  description:
    "Jasa pembuatan toko online di Jogja untuk UMKM: katalog produk rapi, order via WhatsApp, dan opsi payment gateway. Cocok untuk kuliner, fashion, kerajinan, dan produk lokal. Konsultasi gratis.",
  path: "/layanan/toko-online",
  keywords: [
    "jasa toko online Jogja",
    "website UMKM Bantul",
    "katalog online Yogyakarta",
    "jasa ecommerce Jogja",
    "website jualan online UMKM",
  ],
});

const problems = [
  {
    title: "Jualan hanya lewat chat & story",
    body: "Produk tenggelam di feed, sulit dicari ulang, dan calon pembeli malas scroll chat lama.",
  },
  {
    title: "Harga & stok ditanya berulang",
    body: "Setiap calon pembeli menanyakan hal yang sama karena belum ada katalog yang rapi.",
  },
  {
    title: "Kalah dari toko yang tampil di Google",
    body: "Produk Anda tidak muncul saat orang mencari, sehingga calon pembeli menemukan kompetitor lebih dulu.",
  },
];

const flows = [
  {
    title: "Katalog WhatsApp",
    body: "Produk ditampilkan rapi, lalu tombol order mengarah ke WhatsApp dengan format pesan yang sudah disiapkan.",
  },
  {
    title: "Katalog lengkap",
    body: "Kategori, detail produk, foto, harga, dan informasi stok awal dibuat mudah dipindai dari HP.",
  },
  {
    title: "Payment gateway",
    body: "Untuk kebutuhan checkout yang lebih mandiri, website dapat dikembangkan dengan integrasi pembayaran pihak ketiga.",
  },
];

const fitFor = [
  "UMKM makanan & minuman",
  "Fashion & aksesoris",
  "Kerajinan & produk lokal",
  "Katalog B2B",
  "Toko oleh-oleh Jogja",
  "Reseller & dropship",
];

const faqs = [
  {
    question: "Apakah wajib pakai payment gateway?",
    answer:
      "Tidak. Banyak UMKM Jogja memulai dengan katalog WhatsApp karena lebih cepat dan tanpa biaya transaksi. Payment gateway bisa ditambahkan kapan saja saat penjualan mulai ramai.",
  },
  {
    question: "Berapa lama pembuatan toko online?",
    answer:
      "Untuk katalog WhatsApp biasanya 7-14 hari kerja. Jika memakai payment gateway dan manajemen stok, umumnya 2-4 minggu tergantung kebutuhan.",
  },
  {
    question: "Apakah bisa upload produk sendiri?",
    answer:
      "Bisa. Anda mendapatkan akses admin dan panduan singkat untuk menambah produk, mengubah harga, dan memperbarui stok secara mandiri.",
  },
  {
    question: "Apakah produk saya bisa muncul di Google?",
    answer:
      "Bisa. Kami siapkan struktur katalog dan metadata yang ramah mesin pencari, sehingga halaman produk berpeluang muncul saat orang mencari.",
  },
];

export default function OnlineStorePage() {
  return (
    <>
      <LocalServiceJsonLd
        name="Jasa Website Toko Online Jogja"
        description="Pembuatan toko online dan katalog produk untuk UMKM di Daerah Istimewa Yogyakarta."
        path="/layanan/toko-online"
      />
      <PageHero
        eyebrow="Layanan"
        title="Toko online sederhana untuk menampilkan produk dan menerima pesanan lebih rapi."
        description="Cocok untuk UMKM makanan, fashion, kerajinan, produk lokal, dan katalog B2B yang ingin pelanggan mudah melihat produk sebelum menghubungi."
      />

      <Section
        title="Masalah yang kami selesaikan"
        description="Menjual hanya lewat chat membuat produk sulit ditemukan ulang dan pertanyaan berulang menghabiskan waktu."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {problems.map((item) => (
            <Card key={item.title} title={item.title}>
              <p>{item.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        title="Pilihan alur toko"
        description="Pilih yang paling cocok dengan kesiapan dan volume penjualan Anda. Bisa dikembangkan bertahap."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {flows.map((item) => (
            <Card key={item.title} title={item.title}>
              <p>{item.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        title="Cocok untuk"
        description="Solusi katalog ini dirancang untuk produk fisik maupun jasa dengan banyak variasi."
      >
        <ul className="service-area-list">
          {fitFor.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <FaqSection items={faqs} title="FAQ toko online UMKM" />

      <CtaBand
        title="Punya produk yang ingin lebih mudah ditemukan?"
        body="Ceritakan jenis produk dan cara jualan Anda. Kami bantu pilih alur toko yang paling praktis."
      />
    </>
  );
}
