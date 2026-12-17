export interface BilingualText {
  id: string;
  en: string;
}

export interface SkillGroup {
  id: string;
  accent: 'emerald' | 'cyan' | 'amber';
  title: BilingualText;
  items: string[];
}

export const siteConfig = {
  fullName: 'An Nafi Juta Jack Vucend',
  alias: 'Jutapen',
  domain: 'tapen.loc.cc',
  siteUrl: 'https://tapen.loc.cc',
  email: 'annafijutajack@gmail.com',
  githubUrl: 'https://github.com/Jutapen',
  githubHandle: 'github.com/Jutapen',
  linkedinUrl: 'https://linkedin.com/in/annafijuta',
  linkedinHandle: 'linkedin.com/in/annafijuta',
  location: 'Mojokerto / Surabaya, Jawa Timur, Indonesia',
  campus: 'Telkom University Surabaya, S1 Teknologi Informasi (Angkatan 2025, IT-08-02)',
  school: 'SMK Nasional Dawarblandong (TKJ, 2021–2024)',
  careerTarget: 'Cyber Intelligence Analyst / Security Agent (BSSN)',
  ctfEvents: ['Black Hat India CTF 2026', 'CTF Meta4sec 3.0 (Finalis)', 'Athena CTF 2026', 'BroncoCTF 2026', 'HIDC 2026'],
  ctfDomains: ['Web Security', 'Digital Forensics', 'Cryptography', 'ICS / OT', 'Mobile Security', 'SIGINT'],
} as const;

export const skillGroups: SkillGroup[] = [
  {
    id: 'cyber',
    accent: 'emerald',
    title: {
      id: 'Cybersecurity & CTF',
      en: 'Cybersecurity & CTF',
    },
    items: [
      'Web Penetration Testing',
      'Digital Forensics',
      'Cryptography',
      'ICS / OT Analysis',
      'Mobile Reverse Engineering',
      'SIGINT / Audio Forensics',
      'WSL Kali Linux',
      'CTFd Admin',
    ],
  },
  {
    id: 'dev',
    accent: 'cyan',
    title: {
      id: 'Development & Automation',
      en: 'Development & Automation',
    },
    items: [
      'Python 3.13/3.14',
      'Go (Golang)',
      'Playwright',
      'n8n',
      'HTML/CSS/JS',
      'Pygame',
      'VS Code',
    ],
  },
  {
    id: 'cloud',
    accent: 'amber',
    title: {
      id: 'Systems, Cloud & Networking',
      en: 'Systems, Cloud & Networking',
    },
    items: [
      'Linux & Windows OS',
      'Hardware Troubleshooting',
      'Network Basic (TKJ)',
      'Cloudflare / Cloud Fundamentals',
      'GKE & Cloud Run',
      'BigQuery & Terraform',
      'Home Server Lab',
    ],
  },
  {
    id: 'community',
    accent: 'emerald',
    title: {
      id: 'Leadership, SEO & Organization',
      en: 'Leadership, SEO & Organization',
    },
    items: [
      'HIMATISI Active Member',
      'SEO & Webometrics',
      'Event Logistics & Medical',
      'Scout Leadership (KMD)',
      'Quality Control & K3',
      'Astrophotography',
    ],
  },
];

export const uiCopy = {
  nav: {
    about: { id: 'Tentang', en: 'About' },
    projects: { id: 'Proyek', en: 'Projects' },
    writeup: { id: 'Write-up', en: 'Write-ups' },
    certificates: { id: 'Sertifikat', en: 'Certificates' },
    experience: { id: 'Pengalaman', en: 'Experience' },
    contact: { id: 'Kontak', en: 'Contact' },
  },
  hero: {
    pill: {
      id: 'Mahasiswa S1 TI Telkom University Surabaya (2025) · Anggota Aktif HIMATISI',
      en: 'B.Sc. IT Student at Telkom University Surabaya (2025) · Active HIMATISI Member',
    },
    subtitle: {
      id: 'Mahasiswa S1 Teknologi Informasi angkatan 2025 di Telkom University Surabaya (IT-08-02) dengan latar belakang TKJ, fokus pada Cybersecurity, Digital Forensics, Otomasi Alur Kerja, dan Pengembangan Web Edukasi.',
      en: 'Information Technology undergraduate (Class of 2025, IT-08-02) at Telkom University Surabaya with a TKJ background, focused on Cybersecurity, Digital Forensics, Workflow Automation, and Educational Web Development.',
    },
    ctaProjects: { id: 'Lihat Proyek', en: 'View Projects' },
    ctaWriteup: { id: 'Baca Write-up CTF', en: 'Read CTF Write-ups' },
    ctaTerminal: { id: 'Mode Terminal', en: 'Terminal Mode' },
    termPlaceholder: {
      id: 'ketik perintah (mis: help, ls, cat focus.txt)...',
      en: 'type a command (e.g. help, ls, cat focus.txt)...',
    },
  },
  about: {
    title: { id: 'Tentang Saya & Keahlian', en: 'About Me & Skill Matrix' },
  },
  projects: {
    title: { id: 'Proyek Pilihan', en: 'Featured Projects' },
    filters: {
      all: { id: 'Semua', en: 'All' },
      cyber: { id: 'Cybersecurity / CTF', en: 'Cybersecurity / CTF' },
      automation: { id: 'Otomasi & Tools', en: 'Automation & Tools' },
      edu: { id: 'Edukasi & Web', en: 'Education & Web' },
    },
    viewDetail: { id: 'Lihat Detail', en: 'View Details' },
    modalRole: { id: 'Peran', en: 'Role' },
    modalPeriod: { id: 'Periode', en: 'Period' },
    modalApproach: { id: 'Masalah & Pendekatan', en: 'Problem & Approach' },
    modalOutcome: { id: 'Hasil Utama', en: 'Key Outcome' },
    modalStack: { id: 'Teknologi', en: 'Tech Stack' },
    astroTitle: {
      id: 'Shutterstock Contributor · Astrophotography & Landscapes',
      en: 'Shutterstock Contributor · Astrophotography & Landscapes',
    },
    astroDesc: {
      id: 'Mendokumentasikan Milky Way, cloudscapes, dan lanskap Jawa Timur sebagai kontributor stok foto.',
      en: 'Capturing the Milky Way, cloudscapes, and East Java landscapes as a stock photography contributor.',
    },
  },
  writeups: {
    title: { id: 'CTF & Write-up Hub', en: 'CTF & Write-up Hub' },
    readMore: { id: 'Baca Write-up', en: 'Read Write-up' },
    viewAll: { id: 'Semua Write-up', en: 'All Write-ups' },
    backToList: { id: 'Kembali ke Write-ups', en: 'Back to Write-ups' },
    readingTimeSuffix: { id: 'menit baca', en: 'min read' },
    tocTitle: { id: 'Daftar Isi', en: 'Table of Contents' },
    spoilerToggleShow: { id: 'Tampilkan Status Flag / Spoiler', en: 'Reveal Flag / Spoiler Box' },
    spoilerToggleHide: { id: 'Sembunyikan Spoiler', en: 'Hide Spoiler' },
  },
  certificates: {
    title: { id: 'Sertifikat & Pencapaian', en: 'Certificates & Achievements' },
    subtitle: {
      id: 'Koleksi sertifikat terkurasi yang dipisahkan ke dalam kategori kompetisi CTF, pelatihan cybersecurity & teknologi, serta organisasi/kepemimpinan.',
      en: 'Curated certificates organized across CTF competitions, cybersecurity & tech training, and leadership/organization milestones.',
    },
    filters: {
      all: { id: 'Semua', en: 'All' },
      ctf: { id: 'Kompetisi CTF', en: 'CTF Competitions' },
      cyberTech: { id: 'Cybersecurity & Tech', en: 'Cybersecurity & Tech' },
      orgLeadership: { id: 'Organisasi & Kepemimpinan', en: 'Org & Leadership' },
    },
  },
  experience: {
    title: { id: 'Pengalaman, Organisasi & Pendidikan', en: 'Experience, Leadership & Education' },
  },
  contact: {
    badge: { id: 'Mari Berkolaborasi', en: "Let's Collaborate" },
    title: { id: 'Hubungi Saya', en: 'Get in Touch' },
    desc: {
      id: 'Terbuka untuk diskusi seputar riset cybersecurity, kompetisi CTF, kolaborasi proyek otomasi/cloud, maupun kegiatan edukasi kampus.',
      en: 'Open to discussions on cybersecurity research, CTF competitions, automation/cloud projects, and campus tech initiatives.',
    },
    copyEmail: { id: 'Salin Email', en: 'Copy Email' },
    emailCopied: { id: 'Email disalin!', en: 'Email copied!' },
  },
  footer: {
    note: {
      id: 'Dibangun dengan Astro · Dark Editorial Cybersecurity',
      en: 'Built with Astro · Dark Editorial Cybersecurity',
    },
  },
} as const;
