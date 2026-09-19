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
  title: "Jasa Landing Page Promosi Jogja untuk Iklan & Kampanye",
  description:
    "Jasa pembuatan landing page promosi di Jogja untuk iklan Meta & Google Ads, event, workshop, launching produk, dan promo musiman. Copywriting fokus konversi + CTA WhatsApp. Konsultasi gratis.",
  path: "/layanan/landing-page",
  keywords: [
    "jasa landing page Jogja",
    "landing page Sleman",
    "landing page iklan Yogyakarta",
    "jasa landing page promosi",
    "landing page event Jogja",
  ],
});

const problems = [
  {
    title: "Iklan jalan, tapi konversi rendah",
    body: "Pengunjung dari iklan masuk ke halaman yang salah atau terlalu ramai, sehingga tidak tahu harus berbuat apa.",
  },
  {
    title: "Satu halaman untuk semua kampanye",
    body: "Promo kuliner, workshop, dan launching produk digabung jadi satu, membuat pesannya kabur dan lemah.",
  },
  {
    title: "Tidak ada alur menuju WhatsApp",
    body: "Calon pembeli tertarik, tapi bingung cara menghubungi. Akhirnya mereka pergi tanpa jejak.",
  },
];

const structure = [
  { title: "Headline kuat", body: "Kalimat pembuka yang langsung menyentuh kebutuhan dan menahan perhatian pengunjung." },
  { title: "Manfaat jelas", body: "Penjelasan benefit (bukan hanya fitur) yang membuat pengunjung yakin melanjutkan." },
  { title: "Bukti percaya", body: "Testimoni, foto dokumentasi, atau angka hasil untuk meredam keraguan." },
  { title: "Penawaran & urgensi", body: "Harga, promo, bonus, dan batas waktu yang mendorong keputusan cepat." },
  { title: "FAQ singkat", body: "Menjawab keberatan umum sebelum pengunjung menutup halaman." },
  { title: "CTA WhatsApp", body: "Tombol aksi yang jelas dan berulang, langsung mengarah ke chat dengan pesan terisi otomatis." },
];

const useCases = [
  "Iklan Meta & Google Ads",
  "Promo kuliner & F&B",
  "Workshop dan pelatihan",
  "Pendaftaran event",
  "Launching produk baru",
  "Penawaran jasa musiman",
];

const faqs = [
  {
    question: "Apa bedanya landing page dengan website biasa?",
    answer:
      "Landing page dibuat untuk satu tujuan spesifik — biasanya konversi dari iklan. Tidak ada menu yang mengalihkan perhatian, fokus hanya pada satu pesan dan satu aksi.",
  },
  {
    question: "Berapa lama pengerjaannya?",
    answer:
      "Landing page umumnya bisa selesai 3-7 hari kerja karena strukturnya lebih ringkas dan fokus jika materi sudah siap.",
  },
  {
    question: "Bisa dihubungkan ke Facebook Ads atau Google Ads?",
    answer:
      "Bisa. Kami siapkan struktur halaman dan penempatan pixel/tag agar mudah dipasang untuk pelacakan konversi iklan Anda.",
  },
  {
    question: "Apakah cocok untuk event atau pendaftaran?",
    answer:
      "Cocok. Kami sering membuat landing page pendaftaran dengan formulir, daftar harga tiket, dan tombol WhatsApp untuk konfirmasi cepat.",
  },
];

export default function LandingPageService() {
  return (
    <>
      <LocalServiceJsonLd
        name="Jasa Landing Page Jogja"
        description="Pembuatan landing page promosi dan iklan untuk bisnis lokal di Daerah Istimewa Yogyakarta."
        path="/layanan/landing-page"
      />
      <PageHero
        eyebrow="Layanan"
        title="Landing page promosi yang fokus pada satu tujuan: membuat orang bertindak."
        description="Untuk iklan Meta, Google Ads, promo kuliner, workshop, pendaftaran, launching produk, atau penawaran jasa musiman di Jogja."
      />

      <Section
        title="Masalah yang kami selesaikan"
        description="Banyak budget iklan terbuang karena halaman tujuan tidak dirancang untuk mengubah pengunjung menjadi pelanggan."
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
        title="Struktur landing page"
        description="Setiap section diarahkan untuk menjawab keraguan pengunjung dan membawa mereka ke aksi berikutnya."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {structure.map((item) => (
            <Card key={item.title} title={item.title}>
              <p>{item.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        title="Cocok untuk"
        description="Landing page efektif untuk kampanye spesifik dengan target yang jelas."
      >
        <ul className="service-area-list">
          {useCases.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <FaqSection items={faqs} title="FAQ landing page promosi" />

      <CtaBand
        title="Punya kampanye yang butuh halaman khusus?"
        body="Ceritakan target dan penawaran Anda. Kami bantu susun landing page yang mengubah pengunjung jadi chat."
      />
    </>
  );
}
