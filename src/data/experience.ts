import type { BilingualText } from './profile';

export interface ExperienceItem {
  date: BilingualText | string;
  title: BilingualText;
  org: string;
  desc: BilingualText;
  highlight?: boolean;
}

export const experienceData: ExperienceItem[] = [
  {
    date: { id: '9 Des 2026', en: 'Dec 9, 2026' },
    title: {
      id: 'Ketua Pelaksana, Kuliah Tamu Cybersecurity',
      en: 'Chief Organizer, Cybersecurity Guest Lecture',
    },
    org: 'Telkom University Surabaya',
    desc: {
      id: 'Memimpin penyelenggaraan kuliah tamu "From Vulnerability to Defense: Hands-on Web Application Security Testing".',
      en: 'Led the guest lecture "From Vulnerability to Defense: Hands-on Web Application Security Testing".',
    },
    highlight: true,
  },
  {
    date: 'Sep – Nov 2026',
    title: {
      id: 'Koordinator & Admin Kompetisi CTF, C.O.D.E Challenge 2026',
      en: 'CTF Coordinator & Admin, C.O.D.E Challenge 2026',
    },
    org: 'HIMATISI Telkom University Surabaya',
    desc: {
      id: 'Mengelola Technical Meeting, setup platform CTFd, mail-merge kredensial peserta, dan penegakan log anti-cheating.',
      en: 'Managed Technical Meeting, CTFd platform setup, participant credential mail-merge, and anti-cheating log enforcement.',
    },
    highlight: true,
  },
  {
    date: { id: 'Jul 2026', en: 'Jul 2026' },
    title: {
      id: 'Anggota Aktif HIMATISI & Panitia Divisi Medis, IT-CUP 2K26',
      en: 'Active HIMATISI Member & Medical Division, IT-CUP 2K26',
    },
    org: 'HIMATISI Telkom University Surabaya',
    desc: {
      id: 'Bertanggung jawab atas kesiapan logistik P3K, pertolongan pertama cedera peserta, dan koordinasi tanggap darurat selama rangkaian kompetisi.',
      en: 'Managed first-aid logistics, athlete injury response, and emergency coordination throughout the competition.',
    },
  },
  {
    date: { id: 'Jun 2026 – Sekarang', en: 'Jun 2026 – Present' },
    title: {
      id: 'Webometrics Backlink Officer (Webo Army)',
      en: 'Webometrics Backlink Officer (Webo Army)',
    },
    org: 'Telkom University Surabaya',
    desc: {
      id: 'Menjalankan strategi backlink Webometrics secara kontekstual dan bebas spam pada domain bereputasi tinggi (.ac.id, .edu, .gov, .org) dengan pelaporan harian terstruktur.',
      en: 'Executed contextual, spam-free Webometrics backlink strategies across high-authority domains (.ac.id, .edu, .gov, .org) with structured daily reporting.',
    },
  },
  {
    date: { id: 'Des 2025 & Mei 2026', en: 'Dec 2025 & May 2026' },
    title: {
      id: 'Divisi Perlengkapan (Perkap), Event "The Market Days"',
      en: 'Logistics & Equipment Division, "The Market Days"',
    },
    org: 'Telkom University Surabaya',
    desc: {
      id: 'Bertanggung jawab atas ketersediaan infrastruktur teknis acara, koordinasi vendor/internal, serta kelancaran operasional selama dua periode penyelenggaraan.',
      en: 'Managed technical infrastructure readiness, vendor coordination, and smooth field logistics across two event cycles.',
    },
  },
  {
    date: { id: '2025 – Sekarang', en: '2025 – Present' },
    title: {
      id: 'S1 Teknologi Informasi (Angkatan 2025 · IT-08-02)',
      en: 'B.Sc. in Information Technology (Class of 2025 · IT-08-02)',
    },
    org: 'Telkom University Surabaya',
    desc: {
      id: 'Mahasiswa aktif S1 TI fokus Cybersecurity & anggota aktif HIMATISI. Aktif pula di Google Skills Arcade Facilitator 2026 (proyek WEABO), GDG Surabaya, GDG on Campus UNAIR, DevFest Surabaya 2026, InnoBridge, dan Novo Club Batch 4.',
      en: 'Active IT undergraduate focused on Cybersecurity and active HIMATISI member. Also involved in Google Skills Arcade Facilitator 2026 (WEABO project), GDG Surabaya, GDG on Campus UNAIR, DevFest Surabaya 2026, InnoBridge, and Novo Club Batch 4.',
    },
  },
  {
    date: { id: 'Nov 2023 – Sekarang', en: 'Nov 2023 – Present' },
    title: {
      id: 'Pembina Pramuka (Bersertifikat KMD 2026)',
      en: 'Scout Leader (KMD Certified 2026)',
    },
    org: 'UPT SD Negeri 223 Gresik (Gudep 03.022) & SD Negeri 225 Gresik',
    desc: {
      id: 'Merancang program latihan mingguan karakter & teknik pramuka bagi siswa kelas 1–6 SD secara kreatif (game edukasi & TTS), serta aktif pada Raker & Karang Pamitran Kwarran Menganti 2023.',
      en: 'Designed creative weekly scouting programs for grades 1–6 (educational games & crosswords) and participated in Kwarran Menganti 2023 working meetings and Karang Pamitran.',
    },
  },
  {
    date: 'Jun 2024 – Sep 2025',
    title: {
      id: 'Operator Packing',
      en: 'Packing Operator',
    },
    org: 'PT Wahana Pelita Persada',
    desc: {
      id: 'Melaksanakan pengemasan produk baja sesuai SOP, pemeriksaan Quality Control material, penerapan K3 konsisten, dan koordinasi tim produksi & gudang.',
      en: 'Executed SOP-compliant steel product packing, material Quality Control inspections, consistent OHS (K3) practices, and production/warehouse coordination.',
    },
  },
  {
    date: 'Jan 2023 – Apr 2023',
    title: {
      id: 'Praktek Kerja Lapangan (Teknisi Komputer)',
      en: 'IT Hardware Technician Intern (PKL)',
    },
    org: 'LINK COMP',
    desc: {
      id: 'Perakitan PC presisi dari awal hingga akhir, instalasi ulang OS Windows & manajemen partisi hard disk, penggantian sparepart, serta troubleshooting driver & hardware.',
      en: 'End-to-end PC assembly, Windows OS installation and disk partitioning, component replacement, and hardware/driver troubleshooting.',
    },
  },
  {
    date: { id: 'Jun 2021 – Mei 2024', en: 'Jun 2021 – May 2024' },
    title: {
      id: 'Teknik Komputer & Jaringan (TKJ) & Organisasi Masyarakat',
      en: 'Computer & Network Engineering (TKJ) & Community Roles',
    },
    org: 'SMK Nasional Dawarblandong · Remaja Masjid Besar Mujahidin · Karang Taruna',
    desc: {
      id: 'Fondasi perakitan PC, konfigurasi OS, manajemen jaringan komputer, serta kontribusi operasional, logistik, dan keamanan di Remaja Masjid & Karang Taruna.',
      en: 'Built core foundations in PC assembly, OS configuration, and computer networking alongside operational, logistics, and security roles in community youth organizations.',
    },
  },
];
