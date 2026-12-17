import type { BilingualText } from './profile';

export type ProjectCategory = 'cyber' | 'automation' | 'edu';

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  badge: BilingualText;
  period: string;
  title: string;
  role: BilingualText;
  summary: BilingualText;
  approach: BilingualText;
  outcome: BilingualText;
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  writeupSlug?: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: 'code-2026-ops',
    category: 'cyber',
    badge: { id: 'Cybersecurity / CTF', en: 'Cybersecurity / CTF' },
    period: 'Sep – Nov 2026',
    title: 'C.O.D.E Challenge 2026: Platform Ops & Anti-Cheating',
    role: {
      id: 'Koordinator & Admin CTF (HIMATISI)',
      en: 'CTF Coordinator & Admin (HIMATISI)',
    },
    summary: {
      id: 'Arsitektur operasional CTFd untuk kompetisi CTF tingkat nasional, otomasi distribusi kredensial tim, dan audit log anti-cheating.',
      en: 'CTFd operational architecture for a national CTF competition, automated team credential distribution, and anti-cheating log auditing.',
    },
    approach: {
      id: 'Menyiapkan deployment CTFd, memimpin Technical Meeting, membangun alur mail-merge kredensial peserta tanpa error manual, dan menetapkan verifikasi log submisi untuk mendeteksi anomali.',
      en: 'Configured CTFd deployment, led the Technical Meeting, automated participant credential mail-merge to eliminate manual errors, and enforced submission log auditing to detect anomalies.',
    },
    outcome: {
      id: 'Kompetisi berjalan stabil hingga scoreboard akhir dengan integritas soal terjaga dan keputusan penjurian berbasis bukti log.',
      en: 'Delivered a stable national competition through the final scoreboard with preserved challenge integrity and evidence-based adjudication.',
    },
    stack: ['CTFd', 'Linux Server', 'Python', 'Mail-Merge', 'Log Auditing'],
    writeupSlug: 'code-2026-retrospective',
  },
  {
    id: 'damar-kurung-3d',
    category: 'edu',
    badge: { id: 'Edukasi & Web', en: 'Education & Web' },
    period: 'Sep 2026',
    title: '3D Damar Kurung: Educational Cultural Web Game',
    role: {
      id: 'Pengembang Web & Desainer Edukasi',
      en: 'Web Developer & Edu Designer',
    },
    summary: {
      id: 'Web game 3D edukasi budaya Gresik yang menampilkan Pesta Pudak, Tari Siwalan, Pasar Bandeng, dan seni kerajinan Damar Kurung.',
      en: 'Interactive 3D web game showcasing Gresik cultural heritage: Pesta Pudak, Tari Siwalan, Pasar Bandeng, and traditional Damar Kurung crafting.',
    },
    approach: {
      id: 'Mengemas narasi budaya lokal ke dalam pengalaman web 3D ringan langsung di browser tanpa instalasi aplikasi tambahan agar mudah diakses dari perangkat sekolah maupun ponsel.',
      en: 'Packaged local cultural stories into a lightweight browser-native 3D experience requiring zero installation, accessible on school computers and mobile browsers.',
    },
    outcome: {
      id: 'Menghadirkan media pembelajaran budaya interaktif yang relevan dan menarik bagi pelajar sekolah dasar di Gresik.',
      en: 'Delivered an engaging interactive cultural learning experience tailored for elementary students in Gresik.',
    },
    stack: ['HTML/CSS/JS', '3D Web', 'Educational UX', 'Cultural Design'],
  },
  {
    id: 'pramuka-pygame',
    category: 'edu',
    badge: { id: 'Edukasi & Web', en: 'Education & Web' },
    period: 'Sep 2026',
    title: 'Game Edukasi Pramuka & Kata Pygame',
    role: {
      id: 'Pembina Pramuka & Developer',
      en: 'Scout Leader & Developer',
    },
    summary: {
      id: 'Game kata multi-level berbasis Pygame dan kuis/TTS interaktif untuk siswa SD kelas 1–6 (Siaga & Penggalang).',
      en: 'Pygame multi-level word games and interactive quizzes/crosswords (TTS) built for elementary students grades 1–6 (Siaga & Penggalang).',
    },
    approach: {
      id: 'Menyesuaikan tingkat kesulitan materi kepramukaan menjadi permainan bertahap untuk mendukung sesi latihan rutin di UPT SD Negeri 223 & SD Negeri 225 Gresik.',
      en: 'Adapted scouting curriculum difficulty into tiered interactive games for weekly Saturday sessions at UPT SD Negeri 223 & SD Negeri 225 Gresik.',
    },
    outcome: {
      id: 'Meningkatkan partisipasi aktif dan pemahaman materi kepramukaan siswa kelas 1–6 secara menyenangkan.',
      en: 'Boosted active participation and retention of scouting material across grades 1–6.',
    },
    stack: ['Python', 'Pygame', 'Interactive Quiz & TTS', 'Youth Education'],
  },
  {
    id: 'go-bmi-cli',
    category: 'automation',
    badge: { id: 'Otomasi & Tools', en: 'Automation & Tools' },
    period: 'Des 2025',
    title: 'CLI BMI Calculator (Go)',
    role: {
      id: 'Solo Developer',
      en: 'Solo Developer',
    },
    summary: {
      id: 'Kalkulator BMI berbasis terminal menggunakan Go (Golang) dengan pencatatan riwayat lokal dan visualisasi grafik batang ASCII.',
      en: 'Terminal-based BMI calculator written in Go (Golang) featuring local history persistence and ASCII bar chart visualization.',
    },
    approach: {
      id: 'Dirancang sebagai binary CLI cepat tanpa dependensi berat, menyimpan histori kalkulasi ke file lokal agar tren kesehatan dapat dipantau langsung dari terminal.',
      en: 'Engineered as a lightweight CLI binary with zero heavy dependencies, persisting calculation logs locally for quick trend checks in the terminal.',
    },
    outcome: {
      id: 'Implementasi bersih untuk pengembangan CLI Go, manajemen file I/O, dan visualisasi data ASCII.',
      en: 'Clean reference utility for Go CLI tooling, persistent file I/O, and terminal ASCII charts.',
    },
    stack: ['Go (Golang)', 'CLI', 'ASCII Charts', 'File I/O'],
  },
  {
    id: 'automation-workflows',
    category: 'automation',
    badge: { id: 'Otomasi & Tools', en: 'Automation & Tools' },
    period: '2026',
    title: 'Automation Workflows (n8n + Playwright + Python/Go)',
    role: {
      id: 'Automation Engineer & Webo Army',
      en: 'Automation Engineer & Webo Army',
    },
    summary: {
      id: 'Kumpulan workflow otomasi untuk outreach backlink SEO Webometrics, distribusi email kredensial personal, dan pemrosesan dokumen.',
      en: 'Automation pipelines for Webometrics SEO backlink outreach, personalized credential email distribution, and document processing.',
    },
    approach: {
      id: 'Menggabungkan n8n sebagai orkestrator, Playwright untuk otomasi browser terukur, serta skrip Python/Go untuk validasi data dan pemrosesan dokumen.',
      en: 'Combined n8n workflow orchestration, Playwright browser automation, and Python/Go scripts for data validation and document processing.',
    },
    outcome: {
      id: 'Memangkas waktu pekerjaan administratif dan operasional outreach secara signifikan dengan tingkat kesalahan minimal.',
      en: 'Significantly reduced repetitive manual effort across outreach operations and administrative workflows.',
    },
    stack: ['n8n', 'Playwright', 'Python 3.13/3.14', 'Go', 'SEO Ops'],
  },
  {
    id: 'ht-rotation-scoring',
    category: 'edu',
    badge: { id: 'Edukasi & Web', en: 'Education & Web' },
    period: 'Okt 2026',
    title: '6-Station Outdoor Rotation & HT Scoring System',
    role: {
      id: 'Perancang Sistem & Koordinator Lapangan',
      en: 'System Designer & Field Coordinator',
    },
    summary: {
      id: 'Sistem rotasi 6 pos kegiatan luar ruangan dan skoring otomatis yang tersinkronisasi dengan komunikasi Handy Talky (HT).',
      en: '6-station outdoor activity rotation scheduler and automated scoring system synchronized with Handy Talky (HT) radio coordination.',
    },
    approach: {
      id: 'Merancang matriks rotasi bebas bentrok antar regu serta format pelaporan skor terstruktur melalui kanal HT agar rekapitulasi nilai pos berlangsung real-time.',
      en: 'Designed a conflict-free team rotation matrix and structured HT radio score reporting format for real-time station tallying.',
    },
    outcome: {
      id: 'Mempercepat rekap nilai lapangan dan menjaga kelancaran perpindahan peserta di seluruh pos kegiatan.',
      en: 'Accelerated field score tabulation and kept team transitions smooth across all six stations.',
    },
    stack: ['Rotation Matrix', 'Scoring Automation', 'HT Ops', 'Field Logistics'],
  },
  {
    id: 'home-server-lab',
    category: 'cyber',
    badge: { id: 'Cybersecurity / CTF', en: 'Cybersecurity / CTF' },
    period: '2026',
    title: 'Home Server Lab Notes (HP 14-af115AU)',
    role: {
      id: 'Homelab & Linux SysAdmin',
      en: 'Homelab & Linux SysAdmin',
    },
    summary: {
      id: 'Eksperimen repurposing laptop HP Notebook 14-af115AU (AMD APU A6-5200) menjadi lab server Linux lokal untuk latihan jaringan & keamanan.',
      en: 'Repurposing an HP Notebook 14-af115AU (AMD APU A6-5200) into a local Linux lab server for networking and security experiments.',
    },
    approach: {
      id: 'Mengoptimalkan resource hardware terbatas dengan instalasi Linux minimal, hardening SSH, segmentasi layanan lab, serta dokumentasi catatan konfigurasi jaringan.',
      en: 'Optimized constrained hardware with a minimal Linux footprint, SSH hardening, isolated lab services, and documented network setup notes.',
    },
    outcome: {
      id: 'Lingkungan lab lokal hemat daya yang selalu siap dipakai untuk simulasi layanan web, testing skrip, dan eksplorasi sistem.',
      en: 'Low-power local lab environment ready for web service simulations, script testing, and system exploration.',
    },
    stack: ['Linux', 'SSH Hardening', 'Networking', 'AMD A6-5200', 'Lab Ops'],
  },
  {
    id: 'weabo-cloud-agent',
    category: 'automation',
    badge: { id: 'Otomasi & Tools', en: 'Automation & Tools' },
    period: '2026',
    title: 'WEABO AI Agent & Google Cloud Labs',
    role: {
      id: 'Google Skills Arcade Facilitator 2026',
      en: 'Google Skills Arcade Facilitator 2026',
    },
    summary: {
      id: 'Proyek AI agent WEABO dan lab cloud-native meliputi ADK, AppSheet, BigQuery, GKE, Cloud Run, Terraform, dan Gemini APIs.',
      en: 'WEABO AI agent project and cloud-native labs spanning ADK, AppSheet, BigQuery, GKE, Cloud Run, Terraform, and Gemini APIs.',
    },
    approach: {
      id: 'Membangun agen AI terstruktur dengan Agent Development Kit (ADK) & Gemini APIs, didukung provisioning Terraform serta deployment container di Cloud Run dan GKE.',
      en: 'Built structured AI agent workflows with ADK and Gemini APIs, backed by Terraform provisioning and containerized deployments on Cloud Run and GKE.',
    },
    outcome: {
      id: 'Pengalaman praktis end-to-end arsitektur cloud Google dan otomasi agen AI dalam ekosistem modern.',
      en: 'End-to-end hands-on experience across Google Cloud architecture and modern AI agent orchestration.',
    },
    stack: ['ADK', 'Gemini APIs', 'AppSheet', 'BigQuery', 'GKE', 'Cloud Run', 'Terraform'],
  },
];
