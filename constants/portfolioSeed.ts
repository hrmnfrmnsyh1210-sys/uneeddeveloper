import { PortfolioItem } from "../types";

/**
 * Portfolio default Uneed Developer.
 * Sumber data: https://herman-firmansyah.vercel.app/ (semua project milik Uneed Developer).
 * Thumbnail tersimpan lokal di /public/projects.
 */
export const DEFAULT_PORTFOLIO: PortfolioItem[] = [
  {
    id: "uneed-01",
    title: "Kyo Agent — Coding Agent CLI Berbasis LLM",
    category: "Tools & Open Source",
    tech: "Node.js · JavaScript · LLM Tool Calling · CLI · Open Source",
    description:
      "Coding agent di terminal ala Claude Code dengan LLM pilihan sendiri: satu klien untuk semua provider OpenAI-compatible (OpenAI, Claude, Gemini, Groq, DeepSeek, OpenRouter, hingga Ollama lokal). Agent bisa membaca, mencari, mengedit file, dan menjalankan perintah dengan konfirmasi diff, dibatasi aman di folder kerja, serta hemat token lewat pemangkasan konteks otomatis. Tanpa dependency, cukup Node.js.",
    link: "https://github.com/hrmnfrmnsyh1210-sys/kyo-agent",
    imageUrl: "/projects/kyo-agent.webp",
  },
  {
    id: "uneed-02",
    title: "Dompet Manis — Pencatat Keuangan Pribadi",
    category: "Platform / SaaS",
    tech: "Nuxt · Laporan PDF & Excel · Multi-user · Vercel",
    description:
      "Aplikasi pencatatan keuangan pribadi dengan tampilan manis dan ramah: catat pemasukan & pengeluaran per kategori yang bisa diatur sendiri, pantau saldo dan arus kas di dashboard, cari & filter transaksi per bulan, lalu unduh laporan bulanan ke PDF atau Excel lengkap dengan rekap per kategori. Mendukung pendaftaran akun dan manajemen pengguna.",
    link: "https://dompetmanis.vercel.app/login",
    imageUrl: "/projects/dompetmanis.webp",
  },
  {
    id: "uneed-03",
    title: "PMB Cerdas — SMP Islam Tazkiyah",
    category: "Platform / SaaS",
    tech: "Laravel · PHP 8.3 · Metode SAW · AI Chatbot · Vercel",
    description:
      "Website sekolah sekaligus sistem Penerimaan Murid Baru (PMB) online: pendaftaran dan cek hasil seleksi secara real-time, rekomendasi beasiswa otomatis dengan metode SAW (Simple Additive Weighting), dan asisten AI 24/7 untuk menjawab pertanyaan calon siswa. Dilengkapi profil sekolah, visi-misi, program unggulan, fasilitas, guru, prestasi, jadwal, dan pengumuman.",
    link: "https://www.smptazkiyah.sch.id/",
    imageUrl: "/projects/smptazkiyah.webp",
  },
  {
    id: "uneed-04",
    title: "Heyfit — Website Gym & Membership",
    category: "Bisnis",
    tech: "Nuxt · Tailwind CSS · Membership Online · Vercel",
    description:
      "Website untuk pusat kebugaran Heyfit Pontianak: pendaftaran member dengan paket bulanan hingga tahunan, trial 7 hari, perpanjangan member online tanpa antre di front desk, jadwal kelas Yoga, Pilates, HIIT, dan Zumba, serta halaman fasilitas dan galeri.",
    link: "https://heyfitness-pontianak.vercel.app/",
    imageUrl: "/projects/heyfit.webp",
  },
  {
    id: "uneed-05",
    title: "Pivot — Pemulihan Finansial & Karier",
    category: "Platform / SaaS",
    tech: "Nuxt · Tailwind CSS · AI Assistant · Google OAuth · Vercel",
    description:
      "Membantu fresh graduate, korban PHK, dan orang yang terjerat pinjol menghitung Target Income dari biaya hidup & utang, lalu memandu lima langkah: pemetaan skill gap, roadmap belajar 14–30 hari, CV ATS dan lowongan yang sesuai, hingga micro-gig. Data utang diproses sepenuhnya di perangkat, dilengkapi asisten AI.",
    link: "https://pivot-id.vercel.app/",
    imageUrl: "/projects/pivot.webp",
  },
  {
    id: "uneed-06",
    title: "Absensi QR — SMP Islam Bina 45",
    category: "Platform / SaaS",
    tech: "React · Vite · QR Scanner · Excel & PDF · Vercel",
    description:
      "Sistem absensi digital berbasis QR: siswa menampilkan kartu QR pribadi untuk dipindai guru, absensi tercatat per mata pelajaran, rekap otomatis ke Excel & PDF, dan orang tua bisa memantau kehadiran anak tanpa perlu akun.",
    link: "https://absensi-bina-45.vercel.app/",
    imageUrl: "/projects/absensi-bina45.webp",
  },
  {
    id: "uneed-07",
    title: "SISPER — Platform Rekrutmen Berbasis AI",
    category: "Platform / SaaS",
    tech: "Nuxt · AI CV Screening · Vercel",
    description:
      "Platform rekrutmen dengan screening CV otomatis berbasis AI: menganalisis skill, pengalaman, dan pendidikan pelamar lalu merangking kandidat untuk HR. Pelamar dapat melacak status lamaran secara real-time.",
    link: "https://www.sisper.web.id/",
    imageUrl: "/projects/sisper.webp",
  },
  {
    id: "uneed-08",
    title: "TxStream — Pencatatan Keuangan Usaha via Chat",
    category: "Platform / SaaS",
    tech: "Nuxt · Bootstrap · Bot Telegram & WhatsApp · Vercel",
    description:
      "Panel admin untuk memantau pemasukan & pengeluaran usaha secara otomatis: transaksi dicatat lewat bot Telegram & WhatsApp, laporan Excel/PDF dibuat otomatis, dan mendukung banyak usaha serta tim sekaligus.",
    link: "https://txstream.web.id/login",
    imageUrl: "/projects/txstream.webp",
  },
  {
    id: "uneed-09",
    title: "ComPos — POS & Toko Online untuk UMKM",
    category: "Platform / SaaS",
    tech: "React · Vite · Multi-tenant · Vercel",
    description:
      "Platform kasir (POS) sekaligus toko online untuk UMKM: setiap toko mendapat subdomain sendiri, stok terpusat untuk penjualan offline & online, scan barcode, member & poin loyalti, laporan laba otomatis, serta akses bertingkat Owner/Manager/Kasir.",
    link: "https://shofiashop.vercel.app/",
    imageUrl: "/projects/compos.webp",
  },
  {
    id: "uneed-10",
    title: "SITARA — Sistem Tes Akademik Terpadu",
    category: "Platform / SaaS",
    tech: "Bootstrap · Multi-tenant · CBT",
    description:
      "Platform ujian berbasis komputer (CBT) multi-sekolah: bank soal multimedia, beragam tipe soal, penilaian & analisis butir otomatis, timer auto-submit, dan mode anti-curang.",
    link: "https://sitara.simpeda.id/",
    imageUrl: "/projects/sitara.webp",
  },
  {
    id: "uneed-11",
    title: "HadirKu — Absensi Rapat Pemprov Kalbar",
    category: "Pemerintahan",
    tech: "Laravel · PHP 8.3 · SSO",
    description:
      "Sistem absensi rapat modern untuk Pemerintah Provinsi Kalimantan Barat, dengan jalur masuk terpisah untuk ASN dan masyarakat serta dukungan single sign-on.",
    link: "https://hadirku.kalbarprov.go.id/login",
    imageUrl: "/projects/hadirku.webp",
  },
  {
    id: "uneed-12",
    title: "e-StaffMail — Layanan Email Dinas",
    category: "Pemerintahan",
    tech: "Laravel · PHP 8.3",
    description:
      "Layanan online Pemprov Kalbar untuk permohonan akun email dinas baru dan reset password: pengajuan dengan unggah dokumen, notifikasi status real-time, dan asisten virtual STAFFi.",
    link: "https://ems.kalbarprov.go.id/",
    imageUrl: "/projects/ems.webp",
  },
  {
    id: "uneed-13",
    title: "SiMPeDa — Sistem Pengaduan Masyarakat Desa",
    category: "Pemerintahan",
    tech: "Tailwind CSS · Google OAuth",
    description:
      "Platform pengaduan warga Desa Pancaroba, Sungai Ambawang: buat dan lacak pengaduan secara real-time, lengkap dengan statistik publik, pengumuman desa, dan login Google.",
    link: "https://simpeda.id/beranda",
    imageUrl: "/projects/simpeda.webp",
  },
  {
    id: "uneed-14",
    title: "Solusi Mitra Bangunan — Toko Bangunan Online",
    category: "Bisnis",
    tech: "Tailwind CSS · Alpine.js · Google OAuth",
    description:
      "E-commerce bahan bangunan: katalog produk dengan stok real-time, keranjang belanja, checkout dengan opsi COD, login Google untuk pelanggan, dan panel admin terpisah.",
    link: "https://solusimitrabangunan.com/",
    imageUrl: "/projects/mitrabangunan.webp",
  },
  {
    id: "uneed-15",
    title: "PT. Triputra Khatulistiwa — Company Profile",
    category: "Bisnis",
    tech: "React · Vercel",
    description:
      "Website company profile perusahaan ekspedisi di Kalimantan Barat: profil perusahaan, visi-misi, katalog layanan logistik, dan kontak WhatsApp.",
    link: "https://pt-triputra.vercel.app/",
    imageUrl: "/projects/triputra.webp",
  },
];
