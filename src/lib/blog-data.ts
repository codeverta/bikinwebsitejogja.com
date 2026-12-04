export type BlogSection = {
  heading: string;
  body: string[];
  list?: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  keyword: string;
  metaTitle: string;
  metaDescription: string;
  tags: string[];
  intro: string;
  contentMarkdown?: string;
  coverImage?: string;
  sections: BlogSection[];
  faq: Array<{ question: string; answer: string }>;
  cta: string;
};

export const POSTS_PER_PAGE = 6;

export const blogPosts: BlogPost[] = [
  {
    slug: "biaya-bikin-website-umkm-jogja",
    title: "Biaya Bikin Website untuk UMKM di Jogja: Apa Saja yang Perlu Dihitung?",
    excerpt:
      "Panduan praktis memahami komponen biaya website untuk UMKM Jogja, dari domain, hosting, desain, copywriting, sampai maintenance.",
    category: "Harga Website",
    publishedAt: "2026-05-25",
    updatedAt: "2026-05-25",
    readingTime: "7 menit",
    keyword: "biaya bikin website umkm jogja",
    metaTitle: "Biaya Bikin Website UMKM Jogja: Panduan Lengkap",
    metaDescription:
      "Cari biaya bikin website UMKM Jogja? Pelajari komponen harga, paket, fitur, domain, hosting, dan tips memilih vendor.",
    tags: ["UMKM Jogja", "Harga Website", "Website Bisnis"],
    intro:
      "Banyak pemilik usaha di Jogja ingin punya website, tetapi bingung memulai karena harga di pasar terlihat sangat beragam. Ada yang murah sekali, ada yang terlihat mahal, dan ada juga yang tidak menjelaskan apa saja yang termasuk. Artikel ini membantu Anda membaca biaya website dengan lebih tenang.",
    contentMarkdown: `Banyak pemilik usaha di Jogja ingin punya website, tetapi bingung memulai karena harga di pasar terlihat sangat beragam. Ada yang murah sekali, ada yang terlihat mahal, dan ada juga yang tidak menjelaskan apa saja yang termasuk. Artikel ini membantu Anda membaca biaya website dengan lebih tenang.

![Perencanaan biaya website untuk UMKM Jogja](/assets/landing-page/business-owner.jpeg "Perencanaan Biaya & Anggaran Website Bisnis UMKM")

## Komponen biaya utama

Biaya website biasanya bukan hanya biaya desain. Di dalamnya ada perencanaan struktur halaman, penulisan copy, implementasi teknis, domain, hosting, optimasi dasar, dan waktu komunikasi proyek.

Untuk UMKM, yang paling penting adalah memastikan website tidak hanya terlihat bagus, tetapi juga menjawab pertanyaan calon pelanggan: usaha Anda apa, melayani area mana, apa kelebihannya, dan bagaimana cara menghubungi.

![Diskusi dan konsultasi perencanaan pembuatan website](/assets/images/meeting.jpeg "Konsultasi Alur Kebutuhan & Fitur Website")

### Checklist komponen yang perlu dihitung:
- **Domain**: Untuk alamat resmi website (.com, .co.id, .id).
- **Hosting**: Untuk menyimpan seluruh data, foto, dan database website.
- **Desain Responsif**: Agar tampilan rapi dan nyaman dibuka dari HP maupun Laptop.
- **Copywriting Penawaran**: Menjelaskan keunggulan produk dan profil bisnis Anda.
- **Local SEO On-Page**: Agar struktur halaman mudah dibaca dan ditemukan di Google Jogja.

## Kenapa harga tiap vendor berbeda?

Perbedaan harga biasanya datang dari kedalaman pekerjaan. Website satu halaman dengan template sederhana tentu berbeda dari website lima halaman yang ditulis khusus, dioptimasi lokal, dan disiapkan untuk campaign iklan.

![Contoh visual tampilan website profesional dan kredibel](/assets/property-listing/preview.png "Tampilan Website Profesional & Responsif")

Harga juga dipengaruhi oleh jumlah revisi, jumlah halaman, integrasi formulir kontak, katalog produk, payment gateway, serta kebutuhan maintenance rutin setelah website resmi tayang.

## Cara memilih paket yang masuk akal

Mulailah dari tujuan bisnis Anda. Jika Anda hanya butuh profil usaha untuk dikirim ke calon pelanggan via WhatsApp, paket **Basic** biasanya sudah sangat cukup. Jika ingin menangkap traffic pencarian Google lokal dan menjelaskan banyak cabang/layanan, paket **Pro** jauh lebih ideal. Jika butuh katalog produk dengan sistem order otomatis, pilih paket **Bisnis**.

![Sistem katalog produk dan dashboard bisnis digital](/assets/products/gym-management.png "Dashboard & Katalog Produk Digital Bisnis")

Jangan hanya membandingkan harga akhir. Bandingkan juga siapa yang menulis kontennya, apakah metadata Google disiapkan, apakah tombol WhatsApp jelas, dan apakah vendor siap mendampingi pengelolaan website setelah selesai dibuat.

## Kisaran biaya paket di Bikin Website Jogja

Sebagai gambaran, ini titik awal harga paket kami. Biaya final menyesuaikan jumlah halaman dan fitur, dan kami jelaskan rinciannya sebelum pembayaran:

- **Basic, mulai Rp1,5 juta**: 1-3 halaman, desain responsif, tombol WhatsApp, SEO dasar, dan Google Maps.
- **Pro, mulai Rp3,5 juta**: 5-8 halaman dengan copywriting per halaman, local SEO on-page, form kontak, dan blog starter 3 artikel.
- **Bisnis, mulai Rp6,5 juta**: 10+ halaman atau katalog produk, order via WhatsApp atau payment gateway, SEO teknis lanjutan, dan schema markup.

Bandingkan fitur lengkapnya di halaman [paket dan harga](/harga-paket). Kalau kebutuhan Anda sudah jelas, lihat layanan [website company profile](/layanan/company-profile), [landing page promosi](/layanan/landing-page), atau [website toko online](/layanan/toko-online), dan contoh hasil kerja kami di [portofolio](/portofolio).`,
    sections: [
      {
        heading: "Komponen biaya utama",
        body: [
          "Biaya website biasanya bukan hanya biaya desain. Di dalamnya ada perencanaan struktur halaman, penulisan copy, implementasi teknis, domain, hosting, optimasi dasar, dan waktu komunikasi proyek.",
          "Untuk UMKM, yang paling penting adalah memastikan website tidak hanya terlihat bagus, tetapi juga menjawab pertanyaan calon pelanggan: usaha Anda apa, melayani area mana, apa kelebihannya, dan bagaimana cara menghubungi.",
        ],
        list: [
          "Domain untuk alamat website.",
          "Hosting untuk menyimpan file website.",
          "Desain responsif agar nyaman dibuka dari HP.",
          "Copywriting untuk menjelaskan layanan dan penawaran.",
          "SEO dasar agar halaman mudah dipahami Google.",
        ],
      },
      {
        heading: "Kenapa harga tiap vendor berbeda?",
        body: [
          "Perbedaan harga biasanya datang dari kedalaman pekerjaan. Website satu halaman dengan template tentu berbeda dari website lima halaman yang ditulis khusus, dioptimasi lokal, dan disiapkan untuk campaign.",
          "Harga juga dipengaruhi jumlah revisi, jumlah halaman, integrasi formulir, katalog produk, payment gateway, serta kebutuhan maintenance setelah website tayang.",
        ],
      },
      {
        heading: "Cara memilih paket yang masuk akal",
        body: [
          "Mulailah dari tujuan. Jika Anda hanya butuh profil usaha untuk dikirim ke calon pelanggan, paket Basic biasanya cukup. Jika ingin menangkap traffic Google lokal dan menjelaskan banyak layanan, paket Pro lebih ideal. Jika butuh katalog atau order online, pilih paket Bisnis.",
          "Jangan hanya membandingkan harga akhir. Bandingkan juga siapa yang menulis konten, apakah metadata disiapkan, apakah tombol WhatsApp jelas, dan apakah vendor membantu struktur halaman.",
        ],
      },
    ],
    faq: [
      {
        question: "Berapa kisaran biaya bikin website UMKM di Jogja?",
        answer:
          "Di Bikin Website Jogja, paket Basic mulai Rp1,5 juta, Pro mulai Rp3,5 juta, dan Bisnis mulai Rp6,5 juta. Biaya final menyesuaikan jumlah halaman dan fitur.",
      },
      {
        question: "Apakah website murah selalu buruk?",
        answer:
          "Tidak selalu. Yang penting ruang lingkupnya jelas. Website murah bisa cocok untuk kebutuhan sederhana, tetapi jangan berharap fitur kompleks tanpa biaya tambahan.",
      },
      {
        question: "Apakah UMKM perlu SEO sejak awal?",
        answer:
          "Perlu minimal SEO dasar, terutama struktur heading, title, description, kecepatan, dan halaman kontak lokal.",
      },
    ],
    cta: "Ingin tahu paket yang paling cocok untuk usaha Anda? Kirim kebutuhan website via WhatsApp, nanti kami bantu hitungkan ruang lingkupnya.",
  },
  {
    slug: "bisnis-lokal-yogyakarta-mudah-ditemukan-google",
    title: "Cara Membuat Bisnis Lokal di Yogyakarta Lebih Mudah Ditemukan di Google",
    excerpt:
      "Langkah Local SEO untuk bisnis Jogja: website, Google Business Profile, NAP, ulasan, halaman layanan, dan konten lokal.",
    category: "Local SEO",
    publishedAt: "2026-05-25",
    updatedAt: "2026-05-25",
    readingTime: "8 menit",
    keyword: "cara bisnis lokal jogja ditemukan google",
    metaTitle: "Cara Bisnis Lokal Jogja Mudah Ditemukan Google",
    metaDescription:
      "Panduan Local SEO untuk bisnis Yogyakarta agar lebih mudah ditemukan di Google lewat website, GBP, NAP, dan ulasan.",
    tags: ["Local SEO", "Google Business Profile", "Bisnis Jogja"],
    intro:
      "Saat orang mencari jasa, tempat makan, klinik, sekolah, atau toko di Jogja, Google sering menjadi pintu pertama. Bisnis yang informasinya lengkap dan konsisten punya peluang lebih besar untuk dipilih.",
    contentMarkdown: `Saat orang mencari jasa, tempat makan, klinik, sekolah, atau toko di Jogja, Google sering menjadi pintu pertama. Bisnis yang informasinya lengkap dan konsisten punya peluang jauh lebih besar untuk dipilih oleh calon pembeli lokal.

![Suasana kota Jogja dan peta pencarian bisnis lokal](/assets/images/jogja.png "Peluang Bisnis Lokal Ditemukan di Google Jogja")

## Mulai dari Google Business Profile

Google Business Profile membantu bisnis muncul di Google Maps dan pencarian lokal. Pastikan nama bisnis, kategori, alamat, nomor telepon, jam operasional, dan foto terbaru sudah diisi secara lengkap.

Gunakan kategori yang paling dekat dengan layanan utama. Setelah itu, tambahkan layanan pendukung agar mesin pencari memahami seluruh konteks usaha Anda.

![Tampilan lokasi peta bisnis dan profil pencarian lokal](/assets/products/42.png "Optimasi Google Maps & Kata Kunci Bisnis Lokal")

### Langkah utama optimasi profil Google:
- **Nama Bisnis**: Gunakan nama resmi brand tanpa memaksakan kata kunci berlebihan.
- **Kontak & WhatsApp**: Pastikan nomor HP aktif dan responsif melayani calon pembeli.
- **Galeri Foto**: Rutin menambah foto lokasi fisik, produk unggulan, dan suasana pelayanan.
- **Ulasan Pelanggan**: Ajak pelanggan puas memberikan ulasan positif bintang 5.

## Website sebagai pusat informasi

Media sosial sangat bagus untuk membangun kedekatan harian, tetapi website membantu menyusun informasi secara rapi dan bertahan jangka panjang. Halaman layanan dapat ditulis khusus menargetkan kata kunci pencarian lokal seperti *jasa website Jogja*, *klinik gigi Sleman*, atau *catering Bantul*.

![Tampilan website perusahaan dan profil bisnis profesional](/assets/property-listing/preview.png "Website Sebagai Pusat Informasi dan Konversi Bisnis")

Website juga memberi tempat khusus untuk artikel edukasi, portofolio proyek, FAQ, serta halaman legalitas resmi yang meningkatkan kepercayaan calon pelanggan.

## Konsistensi NAP (Name, Address, Phone)

NAP adalah singkatan dari Name, Address, dan Phone. Data nama, alamat, dan nomor telepon ini harus 100% konsisten di seluruh platform digital Anda: di website, Google Business Profile, media sosial, direktori online, hingga marketplace.

Ketidakkonsistenan data nomor telepon atau alamat dapat membingungkan calon pelanggan dan membuat Google ragu untuk merekomendasikan bisnis Anda di halaman depan.`,
    sections: [
      {
        heading: "Mulai dari Google Business Profile",
        body: [
          "Google Business Profile membantu bisnis muncul di Maps dan hasil pencarian lokal. Pastikan nama bisnis, kategori, alamat, nomor telepon, jam operasional, dan foto terbaru sudah lengkap.",
          "Gunakan kategori yang paling dekat dengan layanan utama. Setelah itu, tambahkan layanan pendukung agar Google memahami konteks bisnis Anda.",
        ],
        list: [
          "Isi nama bisnis sesuai brand resmi.",
          "Pastikan nomor WhatsApp aktif.",
          "Tambahkan foto lokasi, produk, dan tim.",
          "Rutin unggah update atau promo.",
        ],
      },
      {
        heading: "Website sebagai pusat informasi",
        body: [
          "Media sosial bagus untuk interaksi, tetapi website membantu menyusun informasi secara rapi. Halaman layanan bisa ditulis khusus untuk kata kunci lokal seperti jasa website Jogja, klinik gigi Sleman, atau catering Bantul.",
          "Website juga memberi tempat untuk artikel edukasi, studi kasus, FAQ, dan halaman legal yang meningkatkan kepercayaan.",
        ],
      },
      {
        heading: "Konsistensi NAP",
        body: [
          "NAP adalah Name, Address, Phone. Data ini harus sama di website, Google Business Profile, direktori bisnis, marketplace, dan media sosial.",
          "Ketidakkonsistenan nomor telepon atau alamat bisa membuat calon pelanggan ragu dan membuat mesin pencari sulit memvalidasi bisnis Anda.",
        ],
      },
    ],
    faq: [
      {
        question: "Apakah wajib punya alamat kantor untuk Local SEO?",
        answer:
          "Tidak selalu. Bisnis area layanan tetap bisa dioptimasi, tetapi informasi wilayah layanan harus jelas dan konsisten.",
      },
      {
        question: "Berapa lama Local SEO terlihat hasilnya?",
        answer:
          "Biasanya bertahap dalam beberapa minggu sampai bulan, tergantung persaingan, kualitas website, ulasan, dan aktivitas optimasi.",
      },
    ],
    cta: "Butuh website yang siap mendukung Local SEO Jogja? Kami bisa bantu susun halaman layanan dan struktur kontennya.",
  },
  {
    slug: "website-company-profile-atau-instagram-untuk-umkm-jogja",
    title: "Website Company Profile atau Instagram Saja: Mana yang Lebih Penting untuk UMKM Jogja?",
    excerpt:
      "Perbandingan fungsi website dan Instagram untuk UMKM Jogja agar promosi lebih rapi, kredibel, dan mudah dikonversi.",
    category: "Strategi Digital",
    publishedAt: "2026-05-25",
    updatedAt: "2026-05-25",
    readingTime: "7 menit",
    keyword: "website company profile umkm jogja",
    metaTitle: "Website Company Profile atau Instagram untuk UMKM Jogja",
    metaDescription:
      "UMKM Jogja perlu website atau Instagram saja? Simak perbandingan fungsi, kredibilitas, SEO, dan strategi promosi.",
    tags: ["Company Profile", "Instagram Bisnis", "UMKM Jogja"],
    intro:
      "Banyak UMKM Jogja sudah aktif di Instagram, tetapi masih bertanya apakah website tetap perlu. Jawabannya tergantung tujuan, tetapi untuk kepercayaan jangka panjang, website dan Instagram punya peran yang saling melengkapi.",
    sections: [
      {
        heading: "Instagram kuat untuk perhatian",
        body: [
          "Instagram bagus untuk membangun kedekatan, menampilkan aktivitas harian, promo, dan testimoni singkat. Formatnya cepat, visual, dan mudah dibagikan.",
          "Namun informasi penting sering tenggelam di feed. Calon pelanggan harus scroll, membuka highlight, atau bertanya ulang untuk menemukan detail layanan.",
        ],
      },
      {
        heading: "Website kuat untuk kepercayaan",
        body: [
          "Website company profile memberi ruang yang lebih rapi untuk menjelaskan siapa Anda, layanan apa yang ditawarkan, area layanan, portofolio, FAQ, dan kontak resmi.",
          "Website juga bisa muncul di Google untuk pencarian yang lebih spesifik. Ini membantu calon pelanggan yang belum mengikuti Instagram Anda.",
        ],
        list: [
          "Halaman profil bisnis.",
          "Halaman layanan lengkap.",
          "Portofolio dan testimoni.",
          "Kontak, Maps, dan tombol WhatsApp.",
        ],
      },
      {
        heading: "Strategi terbaik: pakai keduanya",
        body: [
          "Instagram bisa menjadi kanal awareness, sementara website menjadi pusat informasi dan konversi. Link di bio dapat diarahkan ke website atau landing page promosi.",
          "Dengan kombinasi ini, calon pelanggan yang datang dari iklan, Google, atau rekomendasi punya tempat yang jelas untuk memahami bisnis Anda.",
        ],
      },
    ],
    faq: [
      {
        question: "Apakah website harus sering update seperti Instagram?",
        answer:
          "Tidak harus sesering Instagram. Website cukup diperbarui saat ada layanan, harga, portofolio, atau informasi penting baru.",
      },
      {
        question: "Apakah website bisa menampilkan link Instagram?",
        answer:
          "Bisa. Website justru bisa mengarahkan pengunjung ke Instagram, WhatsApp, katalog, atau halaman promosi tertentu.",
      },
    ],
    cta: "Jika Instagram bisnis Anda sudah aktif, website company profile bisa menjadi rumah digital yang membuat brand terlihat lebih serius.",
  },
  {
    slug: "checklist-landing-page-promosi-jogja",
    title: "Checklist Landing Page Promosi untuk Event, Kuliner, dan Jasa di Jogja",
    excerpt:
      "Checklist section landing page promosi yang membantu campaign Jogja lebih jelas, fokus, dan mudah diarahkan ke WhatsApp.",
    category: "Landing Page",
    publishedAt: "2026-05-25",
    updatedAt: "2026-05-25",
    readingTime: "6 menit",
    keyword: "landing page promosi jogja",
    metaTitle: "Checklist Landing Page Promosi Jogja yang Efektif",
    metaDescription:
      "Buat landing page promosi Jogja yang lebih konversi dengan checklist headline, manfaat, bukti, FAQ, dan CTA WhatsApp.",
    tags: ["Landing Page", "Promosi Jogja", "Iklan Online"],
    intro:
      "Landing page yang baik tidak harus panjang, tetapi harus fokus. Untuk promosi event, kuliner, kelas, jasa, atau campaign musiman di Jogja, halaman ini perlu menjawab pertanyaan pengunjung dengan cepat.",
    sections: [
      {
        heading: "Headline harus langsung jelas",
        body: [
          "Pengunjung harus tahu penawaran Anda dalam beberapa detik. Hindari headline terlalu abstrak. Sebutkan produk, manfaat utama, dan wilayah jika relevan.",
          "Contoh: Paket Catering Harian di Sleman untuk Kantor dan Acara Keluarga lebih jelas dibanding Solusi Makan Terbaik untuk Anda.",
        ],
      },
      {
        heading: "Susun manfaat sebelum fitur",
        body: [
          "Orang membeli karena manfaat. Fitur tetap penting, tetapi posisikan setelah pengunjung memahami hasil yang mereka dapat.",
          "Untuk jasa, jelaskan hasil kerja. Untuk kuliner, jelaskan rasa, porsi, kebersihan, dan kemudahan pemesanan. Untuk event, jelaskan materi, pembicara, jadwal, dan benefit peserta.",
        ],
        list: [
          "Masalah yang diselesaikan.",
          "Manfaat utama.",
          "Detail penawaran.",
          "Bukti kepercayaan.",
          "CTA yang konsisten.",
        ],
      },
      {
        heading: "CTA jangan cuma sekali",
        body: [
          "Tombol WhatsApp atau form pendaftaran perlu muncul di beberapa titik strategis, terutama setelah manfaat, setelah harga, dan di bagian akhir.",
          "Gunakan teks CTA yang spesifik seperti Tanya Stok via WhatsApp, Daftar Kelas Sekarang, atau Minta Penawaran.",
        ],
      },
    ],
    faq: [
      {
        question: "Apakah landing page cocok untuk iklan?",
        answer:
          "Sangat cocok, karena landing page bisa dibuat fokus pada satu penawaran sehingga pesan iklan dan halaman tujuan selaras.",
      },
      {
        question: "Apakah landing page perlu blog?",
        answer:
          "Tidak wajib. Landing page biasanya fokus konversi, sementara blog cocok untuk traffic organik jangka panjang.",
      },
    ],
    cta: "Sedang menyiapkan promo di Jogja? Landing page bisa membantu iklan Anda tidak berhenti di chat yang dingin.",
  },
  {
    slug: "panduan-toko-online-umkm-bantul-sleman-kota-jogja",
    title: "Panduan Toko Online Sederhana untuk UMKM Bantul, Sleman, dan Kota Jogja",
    excerpt:
      "Panduan membuat toko online sederhana dengan katalog produk, order WhatsApp, dan opsi pembayaran untuk UMKM Yogyakarta.",
    category: "Toko Online",
    publishedAt: "2026-05-25",
    updatedAt: "2026-05-25",
    readingTime: "8 menit",
    keyword: "toko online umkm jogja",
    metaTitle: "Panduan Toko Online UMKM Bantul, Sleman, Kota Jogja",
    metaDescription:
      "UMKM Jogja ingin punya toko online? Pelajari katalog produk, order WhatsApp, payment gateway, dan struktur halaman.",
    tags: ["Toko Online", "Katalog WhatsApp", "UMKM Yogyakarta"],
    intro:
      "Tidak semua UMKM membutuhkan marketplace besar atau sistem e-commerce kompleks. Banyak bisnis lokal cukup membutuhkan katalog online yang rapi, mudah dibuka di HP, dan langsung mengarah ke WhatsApp.",
    sections: [
      {
        heading: "Mulai dari katalog yang mudah dipahami",
        body: [
          "Foto produk, nama, harga, variasi, dan keterangan harus mudah dipindai. Jika produk banyak, gunakan kategori agar pengunjung tidak bingung.",
          "Untuk produk lokal seperti makanan, fashion, kerajinan, atau hampers, halaman produk perlu menjawab pertanyaan umum: ukuran, bahan, masa simpan, minimum order, dan area pengiriman.",
        ],
      },
      {
        heading: "Order WhatsApp cocok untuk awal",
        body: [
          "Order via WhatsApp membuat proses lebih personal dan ringan. Pelanggan klik tombol, pesan otomatis berisi nama produk muncul, lalu admin bisa melanjutkan percakapan.",
          "Model ini cocok untuk UMKM yang stoknya dinamis atau masih perlu menjelaskan variasi produk sebelum pelanggan membayar.",
        ],
        list: [
          "Lebih cepat dipahami pelanggan lokal.",
          "Admin tetap bisa upsell lewat chat.",
          "Tidak perlu sistem checkout rumit sejak awal.",
        ],
      },
      {
        heading: "Kapan perlu payment gateway?",
        body: [
          "Payment gateway cocok jika volume transaksi sudah stabil, produk standar, dan Anda ingin pelanggan checkout mandiri.",
          "Namun integrasi ini perlu perencanaan biaya, alur refund, notifikasi, dan keamanan data. Untuk tahap awal, katalog WhatsApp sering lebih efisien.",
        ],
      },
    ],
    faq: [
      {
        question: "Apakah toko online sederhana bisa dikembangkan nanti?",
        answer:
          "Bisa. Mulai dari katalog WhatsApp, lalu berkembang ke checkout dan payment gateway saat kebutuhan sudah jelas.",
      },
      {
        question: "Apakah cocok untuk produk makanan?",
        answer:
          "Cocok, terutama jika informasi preorder, area kirim, varian, dan kontak admin dibuat jelas.",
      },
    ],
    cta: "Punya produk lokal dan ingin katalog yang lebih rapi dari sekadar chat manual? Kami bisa bantu susun toko online bertahap.",
  },
  {
    slug: "local-seo-untuk-jasa-profesional-di-sleman",
    title: "Local SEO untuk Jasa Profesional di Sleman: Klinik, Konsultan, dan Vendor Jasa",
    excerpt:
      "Strategi Local SEO khusus jasa profesional di Sleman agar halaman layanan, ulasan, dan kontak lebih siap menangkap pencarian lokal.",
    category: "Local SEO",
    publishedAt: "2026-05-25",
    updatedAt: "2026-05-25",
    readingTime: "7 menit",
    keyword: "local seo jasa profesional sleman",
    metaTitle: "Local SEO Jasa Profesional Sleman: Panduan Praktis",
    metaDescription:
      "Optimasi Local SEO untuk jasa profesional di Sleman lewat halaman layanan, GBP, ulasan, FAQ, dan struktur website.",
    tags: ["Local SEO Sleman", "Jasa Profesional", "Website Jasa"],
    intro:
      "Sleman punya banyak bisnis jasa profesional: klinik, konsultan, vendor event, lembaga kursus, kontraktor, dan studio kreatif. Untuk layanan seperti ini, kepercayaan sangat menentukan keputusan calon pelanggan.",
    sections: [
      {
        heading: "Buat halaman layanan spesifik",
        body: [
          "Satu halaman umum sering terlalu lebar. Jika bisnis punya beberapa layanan utama, buat halaman terpisah agar setiap layanan bisa menjawab intent pencarian yang berbeda.",
          "Misalnya konsultan bisnis bisa punya halaman pendampingan legalitas, pembuatan SOP, dan konsultasi digital marketing. Setiap halaman menargetkan masalah yang lebih spesifik.",
        ],
      },
      {
        heading: "Tampilkan bukti percaya",
        body: [
          "Untuk jasa profesional, pengunjung ingin melihat legalitas, pengalaman, portofolio, testimoni, foto tim, dan cara kerja. Bukti ini mengurangi keraguan sebelum mereka menghubungi.",
          "Jika ada izin, sertifikasi, atau asosiasi profesi, tampilkan dengan bahasa yang mudah dipahami.",
        ],
        list: [
          "Profil tim atau penanggung jawab.",
          "Testimoni klien.",
          "Studi kasus ringkas.",
          "FAQ tentang proses kerja.",
        ],
      },
      {
        heading: "Hubungkan website dan Google Business Profile",
        body: [
          "Pastikan tombol website di Google Business Profile mengarah ke halaman yang relevan. Jika bisnis melayani Sleman dan sekitarnya, jelaskan area layanan secara natural di website.",
          "Minta ulasan dari klien dengan etis setelah pekerjaan selesai. Ulasan membantu calon pelanggan memahami pengalaman orang lain.",
        ],
      },
    ],
    faq: [
      {
        question: "Apakah perlu membuat halaman lokasi khusus Sleman?",
        answer:
          "Bisa jika memang punya layanan kuat di Sleman. Pastikan kontennya unik, bukan sekadar mengganti nama lokasi.",
      },
      {
        question: "Apakah artikel blog membantu jasa profesional?",
        answer:
          "Membantu, karena artikel bisa menjawab pertanyaan awal sebelum calon klien siap konsultasi.",
      },
    ],
    cta: "Untuk bisnis jasa di Sleman, website yang rapi bisa menjadi tenaga penjelas sebelum calon klien masuk WhatsApp.",
  },
  {
    slug: "struktur-halaman-website-company-profile-yang-seo-friendly",
    title: "Struktur Halaman Website Company Profile yang SEO-Friendly untuk Bisnis Jogja",
    excerpt:
      "Susunan halaman company profile yang ideal untuk SEO dan konversi: hero, layanan, bukti, proses, FAQ, dan kontak.",
    category: "Company Profile",
    publishedAt: "2026-05-25",
    updatedAt: "2026-05-25",
    readingTime: "6 menit",
    keyword: "struktur website company profile seo friendly",
    metaTitle: "Struktur Website Company Profile SEO-Friendly",
    metaDescription:
      "Pelajari struktur halaman website company profile yang SEO-friendly untuk bisnis Jogja: hero, layanan, testimoni, FAQ, kontak.",
    tags: ["Company Profile", "SEO Website", "Struktur Halaman"],
    intro:
      "Website company profile yang baik bukan hanya berisi sejarah perusahaan. Ia harus membantu calon pelanggan memahami layanan, mempercayai bisnis, dan mengambil tindakan.",
    sections: [
      {
        heading: "Hero section harus menjawab tiga hal",
        body: [
          "Di bagian paling atas, jelaskan siapa Anda, apa yang ditawarkan, dan untuk siapa layanan tersebut. Tambahkan CTA yang jelas seperti Konsultasi via WhatsApp atau Lihat Paket.",
          "Untuk bisnis lokal, sebutkan area layanan secara natural agar relevansi lokal lebih kuat.",
        ],
      },
      {
        heading: "Halaman layanan jangan terlalu tipis",
        body: [
          "Setiap layanan utama sebaiknya punya penjelasan manfaat, proses, deliverable, siapa yang cocok, dan FAQ. Ini membantu SEO sekaligus mengurangi pertanyaan berulang.",
          "Jika semua layanan hanya ditulis dalam satu paragraf pendek, Google dan calon pelanggan sama-sama kekurangan konteks.",
        ],
        list: [
          "Masalah calon pelanggan.",
          "Solusi yang ditawarkan.",
          "Manfaat bisnis.",
          "Proses kerja.",
          "CTA sesuai tahap keputusan.",
        ],
      },
      {
        heading: "FAQ membantu SEO dan konversi",
        body: [
          "FAQ menjawab keberatan umum seperti harga, durasi, revisi, garansi, dan cara kerja. Bagian ini sering membantu pengunjung yang sudah hampir menghubungi tetapi masih ragu.",
          "Pertanyaan sebaiknya ditulis dengan bahasa calon pelanggan, bukan bahasa internal perusahaan.",
        ],
      },
    ],
    faq: [
      {
        question: "Berapa halaman ideal untuk company profile?",
        answer:
          "Untuk awal, 5-8 halaman sudah cukup: beranda, tentang, layanan, portofolio, testimoni, blog, FAQ, dan kontak.",
      },
      {
        question: "Apakah semua bisnis perlu blog?",
        answer:
          "Blog sangat membantu jika ingin traffic organik, tetapi prioritas pertama tetap halaman layanan yang jelas.",
      },
    ],
    cta: "Kami bisa bantu menyusun struktur company profile agar tidak hanya rapi, tetapi juga siap menangkap pencarian lokal.",
  },
  {
    slug: "optimasi-google-business-profile-umkm-jogja",
    title: "Optimasi Google Business Profile untuk UMKM Jogja: Kategori, Ulasan, dan NAP",
    excerpt:
      "Langkah optimasi Google Business Profile untuk UMKM Jogja agar profil Maps lebih lengkap, dipercaya, dan sinkron dengan website.",
    category: "Google Business Profile",
    publishedAt: "2026-05-25",
    updatedAt: "2026-05-25",
    readingTime: "7 menit",
    keyword: "optimasi google business profile umkm jogja",
    metaTitle: "Optimasi Google Business Profile UMKM Jogja",
    metaDescription:
      "Panduan optimasi Google Business Profile UMKM Jogja: kategori, foto, layanan, ulasan, NAP, dan sinkronisasi website.",
    tags: ["Google Business Profile", "GBP Jogja", "Local SEO"],
    intro:
      "Google Business Profile sering menjadi halaman pertama yang dilihat calon pelanggan lokal. Jika profil kosong, foto minim, atau nomor tidak aktif, peluang chat bisa hilang sebelum orang membuka website.",
    sections: [
      {
        heading: "Pilih kategori yang paling tepat",
        body: [
          "Kategori utama harus mewakili layanan inti. Jangan memilih kategori hanya karena terlihat populer. Jika kategori terlalu jauh, profil bisa tampil untuk pencarian yang tidak relevan.",
          "Tambahkan layanan turunan di bagian service agar Google dan pelanggan memahami detail penawaran Anda.",
        ],
      },
      {
        heading: "Bangun strategi ulasan",
        body: [
          "Ulasan yang baik bukan hanya rating tinggi, tetapi juga cerita pengalaman pelanggan. Minta pelanggan menyebut layanan yang digunakan dan pengalaman mereka secara natural.",
          "Balas ulasan dengan sopan. Respons pemilik bisnis menunjukkan bahwa profil aktif dan pelanggan diperhatikan.",
        ],
        list: [
          "Minta ulasan setelah transaksi selesai.",
          "Jangan membeli ulasan palsu.",
          "Balas ulasan positif dan negatif.",
          "Gunakan feedback untuk memperbaiki layanan.",
        ],
      },
      {
        heading: "Sinkronkan NAP dengan website",
        body: [
          "Nama, alamat, dan nomor telepon harus sama di Google Business Profile dan website. Jika nomor WhatsApp berubah, perbarui semua tempat yang menampilkannya.",
          "Tambahkan link website ke profil Google. Sebaliknya, tampilkan Maps dan data kontak di halaman Hubungi Kami.",
        ],
      },
    ],
    faq: [
      {
        question: "Apakah Google Business Profile gratis?",
        answer:
          "Ya, Google Business Profile dapat digunakan gratis. Biaya biasanya muncul jika Anda memakai jasa optimasi atau iklan.",
      },
      {
        question: "Apakah perlu posting rutin di GBP?",
        answer:
          "Disarankan. Update promo, layanan baru, atau foto terbaru membantu profil terlihat aktif.",
      },
    ],
    cta: "Website dan Google Business Profile yang sinkron membuat calon pelanggan lebih yakin sebelum menghubungi Anda.",
  },
  {
    slug: "panduan-membuat-website-umkm-jogja-dari-nol",
    title: "Panduan Membuat Website UMKM Jogja dari Nol Sampai Online",
    excerpt:
      "Langkah demi langkah membuat website untuk usaha kecil di Jogja: tentukan tujuan, siapkan materi, pilih struktur, sampai website tayang dan siap dibagikan.",
    category: "Website UMKM",
    publishedAt: "2026-09-14",
    updatedAt: "2026-09-14",
    readingTime: "9 menit",
    keyword: "cara membuat website umkm jogja",
    metaTitle: "Panduan Membuat Website UMKM Jogja dari Nol",
    metaDescription:
      "Panduan lengkap membuat website UMKM di Jogja dari nol: tujuan, materi, struktur halaman, hingga website online siap dibagikan ke pelanggan.",
    tags: ["Website UMKM", "Panduan", "Bisnis Jogja"],
    intro:
      "Banyak pemilik usaha di Jogja sudah punya Instagram dan WhatsApp, tetapi belum punya website. Sebenarnya membuat website tidak sesulit yang dibayangkan. Yang penting Anda tahu urutan langkahnya, sehingga hasilnya rapi dan tidak berhenti di tengah jalan.",
    contentMarkdown: `Banyak pemilik usaha di Jogja sudah punya Instagram dan WhatsApp, tetapi belum punya website. Sebenarnya membuat website tidak sesulit yang dibayangkan. Yang penting Anda tahu urutan langkahnya.

## 1. Tentukan satu tujuan utama
Sebelum bicara desain, tentukan dulu website ini untuk apa. Apakah untuk membuat calon pelanggan percaya, menjelaskan layanan, atau menerima pesanan? Satu tujuan utama membuat keputusan berikutnya jadi jauh lebih mudah.

## 2. Kumpulkan materi yang sudah ada
Anda tidak perlu menulis semuanya dari nol. Kumpulkan dulu foto tempat usaha, foto produk, daftar layanan, harga, alamat, jam buka, dan testimoni pelanggan. Materi ini yang nanti disusun menjadi halaman-halaman website.

## 3. Tentukan halaman yang dibutuhkan
Untuk UMKM, biasanya cukup beberapa halaman inti: beranda, tentang usaha, layanan atau produk, galeri, dan kontak. Website yang fokus justru lebih efektif daripada website dengan puluhan halaman yang jarang dibuka.

## 4. Siapkan alamat yang mudah diingat
Domain (nama website) sebaiknya singkat, mudah diingat, dan sesuai nama usaha. Untuk usaha lokal, menambahkan nama kota bisa membantu mengenalkan area layanan Anda.

## 5. Pastikan nyaman dibuka di HP
Lebih dari separuh pengunjung membuka website dari HP. Pastikan tombol WhatsApp mudah ditemukan, teks tidak terlalu kecil, dan halaman cepat dibuka.

## 6. Sambungkan ke WhatsApp dan Google Maps
Website yang baik selalu punya jalan menuju aksi. Tombol WhatsApp mempermudah calon pelanggan bertanya, sedangkan peta membantu mereka menemukan lokasi Anda.

## 7. Bagikan dan rawat
Setelah tayang, pasang alamat website di bio Instagram, kartu nama, dan Google Business Profile. Perbarui kontennya secara berkala agar tetap relevan.`,
    sections: [
      {
        heading: "Mulai dari tujuan dan materi",
        body: [
          "Tentukan satu tujuan utama website, lalu kumpulkan materi yang sudah Anda miliki seperti foto, daftar layanan, dan testimoni.",
          "Dengan materi yang siap, proses pembuatan website menjadi lebih cepat dan hasilnya lebih rapi.",
        ],
      },
      {
        heading: "Halaman inti dan alamat website",
        body: [
          "Untuk UMKM, beberapa halaman inti sudah cukup: beranda, tentang, layanan, galeri, dan kontak.",
          "Pilih domain yang singkat, mudah diingat, dan sesuai nama usaha Anda.",
        ],
      },
      {
        heading: "Siap dipakai di HP dan mudah dihubungi",
        body: [
          "Pastikan tampilan nyaman di HP, tombol WhatsApp jelas, dan peta lokasi tersedia.",
          "Setelah tayang, sebarkan alamat website ke seluruh kanal yang Anda miliki.",
        ],
      },
    ],
    faq: [
      {
        question: "Apakah UMKM perlu website kalau sudah punya Instagram?",
        answer:
          "Perlu, karena keduanya berbeda fungsi. Instagram bagus untuk menjangkau, sementara website membuat usaha Anda terlihat kredibel dan mudah ditemukan di Google.",
      },
      {
        question: "Berapa lama membuat website UMKM?",
        answer:
          "Umumnya 7-14 hari kerja untuk website sederhana, tergantung kesiapan materi dan jumlah halaman.",
      },
      {
        question: "Apakah saya perlu bisa coding?",
        answer:
          "Tidak. Anda cukup menyiapkan materi dan tujuan. Bagian teknisnya bisa dikerjakan oleh penyedia jasa website.",
      },
    ],
    cta: "Butuh bantuan menyusun website untuk usaha Anda di Jogja? Kirim kebutuhan Anda via WhatsApp, kami bantu dari struktur sampai online.",
  },
  {
    slug: "memilih-domain-dan-hosting-untuk-bisnis-jogja",
    title: "Cara Memilih Domain dan Hosting untuk Bisnis di Jogja",
    excerpt:
      "Bingung membedakan domain dan hosting? Simak pengertian, cara memilih, dan kisaran biaya yang wajar untuk bisnis lokal di Yogyakarta.",
    category: "Tips Teknis",
    publishedAt: "2026-09-12",
    updatedAt: "2026-09-12",
    readingTime: "6 menit",
    keyword: "domain dan hosting untuk bisnis jogja",
    metaTitle: "Cara Memilih Domain dan Hosting untuk Bisnis Jogja",
    metaDescription:
      "Panduan memilih domain dan hosting untuk bisnis di Jogja: pengertian, tips memilih, dan kisaran biaya yang wajar untuk website usaha lokal.",
    tags: ["Domain", "Hosting", "Tips Teknis"],
    intro:
      "Dua istilah ini sering membuat pemilik usaha bingung. Padahal keduanya sederhana: domain adalah alamat website, sedangkan hosting adalah tempat menyimpan isi website. Berikut cara memilihnya dengan tenang.",
    contentMarkdown: `Dua istilah ini sering membuat pemilik usaha bingung. Padahal keduanya sederhana.

## Domain adalah alamat, hosting adalah rumahnya
Domain itu alamat website Anda, misalnya namausaha.com. Hosting adalah tempat menyimpan seluruh file, foto, dan data website agar bisa diakses kapan saja. Anda butuh keduanya.

## Tips memilih domain
Pilih nama yang singkat, mudah diucapkan, dan sesuai nama usaha. Akhiran .com paling umum, tetapi .id juga bagus untuk memperkuat identitas lokal.

## Tips memilih hosting
Untuk website UMKM, hosting yang cepat dan stabil sudah cukup. Perhatikan kecepatan akses dari Indonesia, layanan dukungan, serta kemudahan pemasangan sertifikat keamanan (SSL).

## Berapa biaya yang wajar?
Domain biasanya berkisar ratusan ribu rupiah per tahun, sedangkan hosting untuk kebutuhan UMKM umumnya ratusan ribu hingga sekitar satu juta rupiah per tahun. Banyak paket jasa website sudah mencakup keduanya untuk tahun pertama.

## Kenapa sertifikat SSL penting?
SSL membuat alamat website Anda memakai awalan https dan menampilkan ikon gembok. Selain lebih aman, situs dengan SSL juga lebih dipercaya pengunjung dan disukai mesin pencari.`,
    sections: [
      {
        heading: "Domain vs hosting",
        body: [
          "Domain adalah alamat website, sedangkan hosting adalah tempat menyimpan seluruh isi website.",
          "Keduanya saling melengkapi dan dibutuhkan agar website bisa diakses.",
        ],
      },
      {
        heading: "Tips memilih",
        body: [
          "Pilih domain yang singkat, mudah diingat, dan sesuai nama usaha.",
          "Pilih hosting yang cepat, stabil, dan memberi dukungan pemasangan SSL.",
        ],
      },
      {
        heading: "Kisaran biaya",
        body: [
          "Domain dan hosting untuk UMKM umumnya masih terjangkau per tahun.",
          "Banyak paket jasa website sudah mencakup keduanya untuk tahun pertama.",
        ],
      },
    ],
    faq: [
      {
        question: "Apakah domain dan hosting harus dari penyedia yang sama?",
        answer:
          "Tidak harus. Yang penting keduanya saling terhubung dengan benar, dan Anda memegang akses penuh ke keduanya.",
      },
      {
        question: "Apakah nama website bisa diganti nanti?",
        answer:
          "Bisa, tetapi sebaiknya dihindari setelah website dikenal. Mengganti domain bisa memengaruhi hasil pencarian dan tautan yang sudah tersebar.",
      },
    ],
    cta: "Belum yakin memilih domain dan hosting untuk usaha Anda? Tanyakan lewat WhatsApp, kami bantu pilih yang sesuai kebutuhan.",
  },
  {
    slug: "website-untuk-sekolah-klinik-dan-instansi-jogja",
    title: "Website untuk Sekolah, Klinik, dan Instansi di Jogja: Apa Isinya?",
    excerpt:
      "Sekolah, klinik, yayasan, dan instansi di Jogja juga butuh website resmi. Simak isi halaman yang perlu ada agar informasi mudah diakses publik.",
    category: "Website Instansi",
    publishedAt: "2026-09-10",
    updatedAt: "2026-09-10",
    readingTime: "6 menit",
    keyword: "website sekolah dan instansi jogja",
    metaTitle: "Website Sekolah, Klinik & Instansi Jogja",
    metaDescription:
      "Panduan isi website untuk sekolah, klinik, yayasan, dan instansi di Jogja: profil, layanan, pengumuman, dan kontak resmi yang mudah diakses.",
    tags: ["Website Instansi", "Sekolah", "Klinik"],
    intro:
      "Bukan hanya usaha dagang yang butuh website. Sekolah, klinik, yayasan, dan instansi di Jogja juga perlu profil online resmi agar informasi mudah diakses dan kepercayaan publik terjaga.",
    contentMarkdown: `Bukan hanya usaha dagang yang butuh website. Sekolah, klinik, yayasan, dan instansi juga perlu profil online resmi.

## Profil lembaga yang jelas
Website sebaiknya menjelaskan siapa lembaga ini, berdiri sejak kapan, apa visi dan misinya, serta siapa pengurus atau penanggung jawabnya. Informasi ini membangun kepercayaan publik.

## Halaman layanan atau program
Sekolah bisa menampilkan program pendidikan, klinik menampilkan jenis layanan dan jadwal dokter, sedangkan yayasan menampilkan program sosial yang dijalankan.

## Pengumuman dan informasi publik
Halaman atau bagian pengumuman memudahkan menyampaikan jadwal, agenda, dan informasi penting tanpa harus mengirim satu per satu lewat pesan.

## Kontak dan lokasi resmi
Sertakan alamat, peta, nomor telepon, jam layanan, dan email resmi. Ini membantu publik menghubungi lembaga Anda dengan tepat dan cepat.

## Galeri kegiatan
Foto kegiatan atau fasilitas membuat lembaga terlihat hidup dan aktif, sekaligus menjadi bukti nyata di mata publik maupun orang tua siswa.`,
    sections: [
      {
        heading: "Profil dan layanan",
        body: [
          "Sekolah, klinik, dan instansi perlu halaman profil yang menjelaskan identitas lembaga secara singkat dan jelas.",
          "Halaman layanan atau program membantu publik memahami apa yang ditawarkan.",
        ],
      },
      {
        heading: "Informasi dan kontak resmi",
        body: [
          "Sediakan bagian pengumuman agar informasi penting mudah diakses.",
          "Cantumkan kontak, peta, dan jam layanan agar publik bisa menghubungi dengan tepat.",
        ],
      },
      {
        heading: "Galeri kegiatan",
        body: [
          "Foto kegiatan membuat lembaga terlihat aktif dan terpercaya.",
          "Galeri juga bisa menjadi dokumentasi yang berguna untuk berbagai keperluan.",
        ],
      },
    ],
    faq: [
      {
        question: "Apakah website instansi harus besar?",
        answer:
          "Tidak. Website resmi yang sederhana tetapi informatif sudah cukup untuk sekolah, klinik, atau yayasan skala lokal.",
      },
      {
        question: "Apakah bisa diperbarui sendiri oleh staf?",
        answer:
          "Bisa. Kami berikan akses admin dan panduan singkat agar staf dapat memperbarui pengumuman dan informasi tanpa bantuan teknis.",
      },
    ],
    cta: "Lembaga Anda butuh website resmi di Jogja? Ceritakan kebutuhan dan struktur pengurusnya via WhatsApp, kami bantu susun halamannya.",
  },
  {
    slug: "cara-memilih-jasa-pembuatan-website-jogja",
    title: "Jasa Pembuatan Website di Jogja: Cara Memilih dan Hal yang Perlu Dicek",
    excerpt:
      "Bingung memilih jasa pembuatan website di Jogja? Ini daftar hal yang perlu dicek sebelum membayar: ruang lingkup, portofolio, kepemilikan, SEO dasar, dan dukungan setelah tayang.",
    category: "Jasa Website",
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-04",
    readingTime: "7 menit",
    keyword: "jasa pembuatan website jogja",
    metaTitle: "Jasa Pembuatan Website Jogja: Cara Memilih yang Tepat",
    metaDescription:
      "Cara memilih jasa pembuatan website di Jogja: cek ruang lingkup, portofolio, kepemilikan domain, SEO dasar, revisi, dan dukungan setelah website tayang.",
    tags: ["Jasa Website", "Website Jogja", "Tips Memilih Vendor"],
    intro:
      "Mencari jasa pembuatan website di Jogja akan membawa Anda ke puluhan pilihan: freelancer, studio kecil, sampai perusahaan. Harga dan janjinya terdengar mirip. Yang membedakan ada di detail yang jarang ditanyakan sebelum membayar.",
    contentMarkdown: `Mencari jasa pembuatan website di Jogja akan membawa Anda ke puluhan pilihan: freelancer, studio kecil, sampai perusahaan. Harga dan janjinya terdengar mirip. Yang membedakan ada di detail yang jarang ditanyakan sebelum membayar. Berikut daftar yang bisa Anda pakai untuk membandingkan.

## 1. Pastikan ruang lingkupnya tertulis

Minta rincian tertulis: berapa halaman, apakah copywriting ikut dikerjakan, berapa kali revisi, dan apa yang tidak termasuk. Penawaran yang hanya berbunyi "website lengkap" biasanya berujung biaya tambahan di tengah jalan.

Sebagai contoh, di paket kami ruang lingkup dibedakan jelas: Basic untuk 1-3 halaman, Pro untuk 5-8 halaman dengan copywriting per halaman, dan Bisnis untuk katalog atau toko online. Rinciannya ada di halaman [paket dan harga](/harga-paket).

## 2. Lihat hasil kerja yang nyata

Minta contoh website yang sudah tayang, lalu buka sendiri dari HP. Perhatikan apakah halaman cepat terbuka, apakah teksnya mudah dibaca, dan apakah tombol WhatsApp atau telepon mudah ditemukan. Contoh hasil kerja kami bisa dilihat di [portofolio](/portofolio) dan [daftar project](/projects).

## 3. Tanyakan siapa yang memegang domain dan akses

Domain dan hosting sebaiknya terdaftar atas nama Anda, bukan atas nama vendor. Pastikan Anda menerima akses admin setelah website selesai, supaya tidak terkunci pada satu pihak. Kalau ingin memahami bedanya, baca [cara memilih domain dan hosting untuk bisnis di Jogja](/blog/memilih-domain-dan-hosting-untuk-bisnis-jogja).

## 4. Cek apakah SEO dasar sudah termasuk

Website yang bagus tetapi tidak bisa ditemukan tidak banyak membantu. Tanyakan apakah judul halaman, deskripsi, struktur heading, dan Google Maps disiapkan. Untuk bisnis lokal, penyebutan area layanan seperti Sleman, Bantul, atau Kota Jogja juga penting. Tidak ada vendor yang jujur menjanjikan posisi pertama di Google. Yang bisa dijanjikan adalah fondasi yang benar.

## 5. Pahami proses dan waktunya

Tanyakan alurnya: konsultasi, struktur halaman, desain, revisi, lalu tayang. Untuk website company profile sederhana, 7-14 hari kerja adalah kisaran yang wajar, dan sangat tergantung kesiapan materi dari Anda seperti logo, foto, dan teks.

## 6. Tanyakan dukungan setelah tayang

Apa yang terjadi kalau ada halaman yang perlu diubah, atau website bermasalah sebulan kemudian? Tanyakan apakah ada masa dukungan, panduan mengelola konten, dan berapa biaya perubahan di kemudian hari.

## 7. Bandingkan nilai, bukan hanya harga

Dua penawaran dengan harga berbeda belum tentu sebanding. Bandingkan siapa yang menulis konten, apakah desain responsif, apakah ada integrasi WhatsApp dan peta, dan seberapa jelas proses komunikasinya. Untuk gambaran komponen biaya, baca [biaya bikin website untuk UMKM di Jogja](/blog/biaya-bikin-website-umkm-jogja).

## Jenis website yang perlu Anda tentukan dulu

Sebelum meminta penawaran, tentukan tujuan Anda. Profil usaha yang terpercaya cocok dengan [website company profile](/layanan/company-profile). Promo atau iklan cocok dengan [landing page promosi](/layanan/landing-page). Jualan produk cocok dengan [website toko online](/layanan/toko-online).`,
    sections: [
      {
        heading: "Ruang lingkup dan hasil kerja",
        body: [
          "Minta rincian tertulis tentang jumlah halaman, copywriting, revisi, dan hal yang tidak termasuk.",
          "Lihat website yang sudah tayang dan buka dari HP untuk menilai kecepatan dan kejelasan.",
        ],
      },
      {
        heading: "Kepemilikan, SEO, dan dukungan",
        body: [
          "Pastikan domain dan akses admin menjadi milik Anda.",
          "Tanyakan SEO dasar, proses, waktu pengerjaan, dan dukungan setelah website tayang.",
        ],
      },
    ],
    faq: [
      {
        question: "Berapa biaya jasa pembuatan website di Jogja?",
        answer:
          "Di Bikin Website Jogja, paket Basic mulai Rp1,5 juta, Pro mulai Rp3,5 juta, dan Bisnis mulai Rp6,5 juta. Vendor lain berbeda-beda, jadi yang penting bandingkan ruang lingkupnya.",
      },
      {
        question: "Berapa lama pembuatan website biasanya selesai?",
        answer:
          "Untuk website company profile sederhana, umumnya 7-14 hari kerja, tergantung kesiapan materi seperti logo, foto, dan teks.",
      },
      {
        question: "Apakah domain harus atas nama saya?",
        answer:
          "Sebaiknya ya. Domain atas nama Anda memastikan Anda tetap memegang kendali jika suatu saat berganti vendor.",
      },
    ],
    cta: "Ingin membandingkan kebutuhan website usaha Anda dengan paket yang ada? Kirim ringkasan usaha via WhatsApp, kami bantu jelaskan ruang lingkupnya tanpa komitmen.",
  },
  {
    slug: "website-murah-jogja-yang-realistis",
    title: "Website Murah di Jogja: Berapa yang Realistis dan Apa yang Dikorbankan?",
    excerpt:
      "Mencari website murah di Jogja? Pahami batas harga yang realistis, apa yang biasanya dikurangi pada penawaran terlalu murah, dan cara mengakali anggaran tanpa mengorbankan kualitas.",
    category: "Harga Website",
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-04",
    readingTime: "6 menit",
    keyword: "website murah jogja",
    metaTitle: "Website Murah Jogja: Harga Realistis & Yang Dikorbankan",
    metaDescription:
      "Cari website murah di Jogja? Ketahui harga yang realistis, apa yang biasanya dikurangi pada penawaran sangat murah, dan cara hemat tanpa mengorbankan kualitas.",
    tags: ["Website Murah", "Harga Website", "UMKM Jogja"],
    intro:
      "Wajar kalau UMKM mencari website murah di Jogja. Masalahnya, murah dan hemat adalah dua hal berbeda. Artikel ini membantu Anda membedakannya sebelum memutuskan.",
    contentMarkdown: `Wajar kalau UMKM mencari website murah di Jogja. Masalahnya, murah dan hemat adalah dua hal berbeda. Website yang murah tetapi tidak dipakai pelanggan tidak menghemat apa pun. Berikut cara membedakannya.

## Seberapa murah yang realistis?

Untuk website profil usaha yang sederhana, titik awal yang realistis ada di kisaran paket dasar. Di Bikin Website Jogja, paket Basic mulai Rp1,5 juta untuk 1-3 halaman. Itu bukan angka terendah di pasar, tetapi sudah mencakup desain responsif, tombol WhatsApp, SEO dasar, dan Google Maps. Di bawah itu, biasanya ada bagian yang dikurangi, dan sebaiknya Anda tahu bagian apa.

## Yang biasanya dikurangi pada penawaran sangat murah

- **Copywriting**: Anda diminta menulis sendiri semua teks, padahal teks yang jelas yang membuat pengunjung menghubungi Anda.
- **Revisi**: jumlah revisi sangat terbatas, atau setiap perubahan dikenakan biaya.
- **SEO dasar**: judul dan deskripsi halaman tidak disiapkan, sehingga website sulit ditemukan.
- **Kepemilikan**: domain dan hosting atas nama vendor, sehingga Anda sulit pindah.
- **Dukungan**: tidak ada bantuan setelah website tayang.
- **Tampilan HP**: desain tidak dicek di layar kecil, padahal sebagian besar pencarian lokal dilakukan dari HP.

## Cara berhemat tanpa mengorbankan kualitas

1. **Mulai dari paket kecil.** Website 1-3 halaman yang jelas lebih baik daripada website 10 halaman yang setengah jadi. Bisa ditambah nanti.
2. **Siapkan materi sendiri.** Foto asli usaha, logo, dan daftar layanan mempercepat pengerjaan dan menurunkan biaya.
3. **Tentukan satu tujuan.** Misalnya, calon pelanggan menghubungi lewat WhatsApp. Fitur yang tidak mendukung tujuan itu bisa ditunda.
4. **Tanyakan rincian.** Minta tahu apa yang termasuk dan tidak, supaya tidak ada biaya kejutan.

## Kapan murah masih masuk akal

Untuk usaha yang baru mulai dan hanya perlu profil singkat untuk dikirim ke calon pelanggan, paket dasar sudah sangat cukup. Untuk usaha yang ingin ditemukan di Google lokal atau punya banyak layanan, paket menengah lebih masuk akal. Untuk toko online dengan order otomatis, anggaran memang perlu lebih besar.

Rincian setiap paket ada di halaman [paket dan harga](/harga-paket). Untuk memahami komponen biayanya, baca [biaya bikin website untuk UMKM di Jogja](/blog/biaya-bikin-website-umkm-jogja). Kalau sedang membandingkan vendor, lihat juga [cara memilih jasa pembuatan website di Jogja](/blog/cara-memilih-jasa-pembuatan-website-jogja).`,
    sections: [
      {
        heading: "Harga realistis dan yang dikurangi",
        body: [
          "Paket dasar dimulai dari kisaran Rp1,5 juta untuk 1-3 halaman. Di bawah itu, biasanya ada komponen yang dikurangi.",
          "Yang sering dikurangi: copywriting, revisi, SEO dasar, kepemilikan domain, dukungan, dan pengecekan tampilan HP.",
        ],
      },
      {
        heading: "Cara berhemat dengan benar",
        body: [
          "Mulai dari paket kecil, siapkan materi sendiri, tentukan satu tujuan utama, dan minta rincian tertulis.",
        ],
      },
    ],
    faq: [
      {
        question: "Berapa harga website murah di Jogja yang masih layak?",
        answer:
          "Untuk 1-3 halaman dengan desain responsif, SEO dasar, dan tombol WhatsApp, paket Basic kami mulai Rp1,5 juta. Penawaran yang jauh di bawah itu perlu dicek apa saja yang dikurangi.",
      },
      {
        question: "Apakah website murah bisa muncul di Google?",
        answer:
          "Bisa, asalkan SEO dasar seperti judul, deskripsi, dan struktur heading disiapkan. Pastikan itu termasuk dalam penawaran.",
      },
      {
        question: "Bisakah paket murah ditingkatkan nanti?",
        answer:
          "Bisa. Mulai dari paket kecil lalu tambah halaman atau fitur saat usaha berkembang adalah cara yang aman.",
      },
    ],
    cta: "Punya anggaran tertentu? Sebutkan angkanya via WhatsApp, kami sarankan apa yang masuk akal untuk dikerjakan dulu.",
  },
  {
    slug: "software-house-atau-freelancer-jogja",
    title: "Software House atau Freelancer di Jogja: Mana yang Cocok untuk Bisnis Anda?",
    excerpt:
      "Membandingkan software house dan freelancer di Jogja untuk membuat website atau sistem bisnis: biaya, kecepatan, tanggung jawab, dan kapan masing-masing cocok.",
    category: "Strategi Digital",
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-04",
    readingTime: "7 menit",
    keyword: "software house jogja",
    metaTitle: "Software House vs Freelancer Jogja: Mana yang Cocok?",
    metaDescription:
      "Software house atau freelancer di Jogja? Bandingkan biaya, kecepatan, tanggung jawab, dan kesinambungan untuk memilih yang cocok bagi website atau sistem bisnis Anda.",
    tags: ["Software House", "Freelancer", "Strategi Digital"],
    intro:
      "Pemilik bisnis di Jogja yang ingin membuat website atau sistem sering bingung memilih antara freelancer, software house, atau perusahaan IT. Tidak ada yang selalu lebih baik. Yang ada adalah mana yang paling cocok dengan kebutuhan Anda.",
    contentMarkdown: `Pemilik bisnis di Jogja yang ingin membuat website atau sistem sering bingung memilih antara freelancer, software house, atau perusahaan IT. Tidak ada yang selalu lebih baik. Yang ada adalah mana yang paling cocok dengan kebutuhan Anda. Perlu dicatat, kami sendiri adalah perusahaan (PT Zenit Technology Solution), jadi baca perbandingan ini dengan mempertimbangkan posisi kami, dan gunakan daftar pertanyaannya untuk menilai siapa pun.

## Perbedaan utamanya

- **Freelancer**: biasanya satu orang. Fleksibel dan sering lebih terjangkau untuk pekerjaan kecil. Risikonya ada pada ketersediaan: jika orangnya sibuk, sakit, atau berhenti, pekerjaan ikut terhambat.
- **Software house atau perusahaan**: tim dengan pembagian peran seperti desain, pengembangan, dan pengujian. Biasanya lebih terstruktur dan ada kontrak serta kesinambungan, tetapi biaya awalnya umumnya lebih tinggi.

## Kapan freelancer cocok

- Kebutuhan kecil dan jelas, misalnya halaman profil sederhana.
- Anggaran sangat terbatas.
- Anda bisa menjelaskan kebutuhan dengan rinci dan memantau pekerjaan sendiri.

## Kapan software house cocok

- Anda butuh sistem yang lebih besar, misalnya sistem kasir, manajemen stok, booking, atau katalog dengan order online.
- Anda butuh kepastian jadwal, dokumentasi, dan dukungan jangka panjang.
- Bisnis Anda butuh kontrak, faktur, dan pihak yang bisa dimintai pertanggungjawaban.

Contoh sistem yang pernah kami bangun bisa dilihat di [daftar project](/projects), termasuk sistem catering, gym, dan kasir kafe.

## Pertanyaan yang sebaiknya diajukan ke keduanya

1. Siapa yang mengerjakan, dan apa yang terjadi jika orang itu tidak tersedia?
2. Apakah ada kontrak atau perjanjian tertulis tentang ruang lingkup, jadwal, dan biaya?
3. Siapa yang memegang kode, domain, dan akses setelah selesai?
4. Apakah ada dukungan atau perbaikan setelah tayang, dan berapa biayanya?
5. Bisa tunjukkan hasil kerja yang sudah berjalan?

## Bagaimana untuk website bisnis lokal?

Untuk website profil usaha, landing page, atau toko online kecil, kedua pilihan bisa berhasil selama ruang lingkupnya jelas. Bedanya ada pada kepastian dan dukungan. Panduan memeriksa penyedia jasa ada di [cara memilih jasa pembuatan website di Jogja](/blog/cara-memilih-jasa-pembuatan-website-jogja), dan gambaran harga ada di halaman [paket dan harga](/harga-paket).

Jika kebutuhan Anda berupa profil usaha, lihat [jasa website company profile](/layanan/company-profile). Jika berupa jualan online, lihat [jasa website toko online](/layanan/toko-online).`,
    sections: [
      {
        heading: "Perbedaan freelancer dan software house",
        body: [
          "Freelancer fleksibel dan sering terjangkau untuk pekerjaan kecil, tetapi bergantung pada satu orang.",
          "Software house berupa tim dengan peran terstruktur, kontrak, dan kesinambungan, dengan biaya awal yang umumnya lebih tinggi.",
        ],
      },
      {
        heading: "Pertanyaan sebelum memilih",
        body: [
          "Tanyakan siapa yang mengerjakan, kontrak tertulis, kepemilikan kode dan domain, dukungan setelah tayang, dan hasil kerja nyata.",
        ],
      },
    ],
    faq: [
      {
        question: "Mana yang lebih murah, freelancer atau software house?",
        answer:
          "Untuk pekerjaan kecil, freelancer sering lebih murah di awal. Untuk sistem yang lebih besar, software house bisa lebih efisien karena tim dan prosesnya sudah terstruktur. Bandingkan ruang lingkup, bukan hanya harga.",
      },
      {
        question: "Apakah software house hanya untuk perusahaan besar?",
        answer:
          "Tidak. Banyak UMKM memakai jasa perusahaan untuk sistem seperti kasir, stok, atau booking. Yang penting kebutuhan dan anggarannya jelas.",
      },
      {
        question: "Apa yang harus ada dalam perjanjian kerja?",
        answer:
          "Ruang lingkup pekerjaan, jadwal, biaya, jumlah revisi, kepemilikan hasil kerja dan akses, serta dukungan setelah tayang.",
      },
    ],
    cta: "Belum yakin kebutuhan Anda cocok untuk website sederhana atau sistem khusus? Ceritakan alur bisnisnya via WhatsApp, kami bantu arahkan, termasuk jika yang Anda butuhkan lebih sederhana dari yang Anda kira.",
  },
];

export function getAllPosts() {
  return [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getPostBySlug(slug: string) {
  return getAllPosts().find((post) => post.slug === slug);
}

export function getTotalBlogPages() {
  return Math.ceil(getAllPosts().length / POSTS_PER_PAGE);
}

export function getPaginatedPosts(page: number) {
  const start = (page - 1) * POSTS_PER_PAGE;
  return getAllPosts().slice(start, start + POSTS_PER_PAGE);
}

export function getRelatedPosts(post: BlogPost, limit = 3) {
  return getAllPosts()
    .filter((candidate) => candidate.slug !== post.slug)
    .map((candidate) => ({
      post: candidate,
      score:
        (candidate.category === post.category ? 3 : 0) +
        candidate.tags.filter((tag) => post.tags.includes(tag)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.post);
}
