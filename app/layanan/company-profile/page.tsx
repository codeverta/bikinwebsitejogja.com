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
  title: "Jasa Website Company Profile Jogja untuk Bisnis Lokal",
  description:
    "Jasa website company profile di Jogja untuk UMKM, klinik, sekolah, kontraktor, dan jasa profesional. Profil usaha rapi, cepat dibuka di HP, dan siap ditemukan Google. Konsultasi gratis via WhatsApp.",
  path: "/layanan/company-profile",
  keywords: [
    "jasa company profile Jogja",
    "website perusahaan Jogja",
    "website profil usaha Sleman",
    "jasa website company profile Yogyakarta",
    "website UMKM Bantul",
  ],
});

const problems = [
  {
    title: "Bisnis sulit dipercaya calon pelanggan",
    body: "Tanpa profil resmi di internet, calon klien ragu apakah usaha Anda benar-benar berjalan dan profesional.",
  },
  {
    title: "Semua informasi hanya lewat WhatsApp",
    body: "Pertanyaan yang sama diulang terus karena layanan, jam buka, dan alamat belum pernah dijelaskan sekali jadi.",
  },
  {
    title: "Kalah dari kompetitor yang sudah online",
    body: "Pesaing muncul di pencarian Google lebih dulu, sehingga calon pelanggan memilih mereka tanpa tahu Anda ada.",
  },
];

const deliverables = [
  {
    title: "Halaman profil usaha",
    body: "Sejarah singkat, visi, keunggulan, dan legalitas yang membuat bisnis Anda terlihat kredibel.",
  },
  {
    title: "Halaman layanan",
    body: "Setiap layanan dijelaskan singkat dan jelas, lengkap dengan manfaat untuk calon pelanggan.",
  },
  {
    title: "Halaman portofolio / galeri",
    body: "Foto pekerjaan, produk, atau dokumentasi aktivitas sebagai bukti nyata kualitas Anda.",
  },
  {
    title: "Halaman kontak & lokasi",
    body: "Alamat, jam operasional, peta Google, tombol WhatsApp, dan area layanan yang jelas.",
  },
  {
    title: "SEO dasar & metadata",
    body: "Judul, deskripsi, dan struktur heading yang disiapkan agar mudah muncul di pencarian lokal.",
  },
  {
    title: "Akses penuh setelah jadi",
    body: "Anda menerima akses admin dan panduan singkat. Tidak ada vendor lock-in.",
  },
];

const process = [
  { step: "01", title: "Konsultasi kebutuhan", body: "Kami dengarkan jenis usaha, target pelanggan, dan keunggulan yang ingin ditonjolkan." },
  { step: "02", title: "Struktur & copywriting", body: "Kami susun kerangka halaman dan menulis kontennya dengan bahasa yang ramah." },
  { step: "03", title: "Desain & pengembangan", body: "Website dibuat cepat, responsif, dan rapi di HP maupun desktop." },
  { step: "04", title: "Revisi & tayang", body: "Setelah revisi selesai, website tayang dan siap ditemukan pelanggan Jogja." },
];

const faqs = [
  {
    question: "Berapa lama pembuatan website company profile?",
    answer:
      "Umumnya 7-14 hari kerja untuk paket Basic dan Pro, tergantung kesiapan materi seperti foto, logo, dan teks profil usaha.",
  },
  {
    question: "Apakah cocok untuk usaha yang baru mulai?",
    answer:
      "Sangat cocok. Justru usaha yang baru mulai paling diuntungkan karena bisa langsung tampil profesional dan dipercaya calon pelanggan sejak awal.",
  },
  {
    question: "Domain dan hosting sudah termasuk?",
    answer:
      "Bisa termasuk atau dipisah, tergantung paket dan preferensi Anda. Detailnya kami jelaskan transparan sebelum pembayaran, tanpa biaya kejutan.",
  },
  {
    question: "Apakah nanti bisa saya kelola sendiri?",
    answer:
      "Bisa. Kami berikan akses penuh dan panduan singkat untuk memperbarui konten, sehingga Anda tidak bergantung pada pihak lain.",
  },
];

export default function CompanyProfilePage() {
  return (
    <>
      <LocalServiceJsonLd
        name="Jasa Website Company Profile Jogja"
        description="Pembuatan website company profile profesional untuk bisnis lokal di Daerah Istimewa Yogyakarta."
        path="/layanan/company-profile"
      />
      <PageHero
        eyebrow="Layanan"
        title="Website company profile untuk bisnis yang ingin terlihat lebih dipercaya."
        description="Cocok untuk jasa profesional, kantor, sekolah, kontraktor, klinik, vendor event, dan usaha lokal yang butuh profil resmi di internet."
      />

      <Section
        title="Masalah yang kami selesaikan"
        description="Ketika bisnis lokal belum punya profil online, calon pelanggan cenderung ragu dan memilih kompetitor."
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
        title="Yang Anda dapatkan"
        description="Bukan sekadar halaman jadi — setiap bagian disusun agar calon pelanggan cepat paham dan langsung menghubungi."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {deliverables.map((item) => (
            <Card key={item.title} title={item.title}>
              <p>{item.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        title="Proses pengerjaan"
        description="Alur yang jelas dan terdokumentasi, tanpa istilah teknis yang membingungkan."
      >
        <div className="grid gap-5 md:grid-cols-4">
          {process.map((item) => (
            <Card key={item.step} title={item.title} index={Number(item.step) - 1}>
              <p>{item.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <FaqSection items={faqs} title="FAQ website company profile" />

      <CtaBand
        title="Siap tampil lebih profesional di mata pelanggan Jogja?"
        body="Ceritakan usaha Anda. Konsultasi awal gratis, tanpa jargon teknis dan tanpa komitmen."
      />
    </>
  );
}
