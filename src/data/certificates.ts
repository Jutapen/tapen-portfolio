import type { BilingualText } from './profile';

export type CertificateCategory = 'ctf' | 'cyber-tech' | 'org-leadership';

export interface CertificateItem {
  id: string;
  category: CertificateCategory;
  badge: BilingualText;
  title: string;
  issuer: string;
  date: string;
  image: string;
  description: BilingualText;
  highlight?: boolean;
}

export const certificatesData: CertificateItem[] = [
  // === CTF COMPETITIONS (public/assets/certificates/ctf/) ===
  {
    id: 'met4sec-finalis-2026',
    category: 'ctf',
    badge: { id: 'Finalis CTF', en: 'CTF Finalist' },
    title: 'Finalis CTF Meta4sec 3.0 (2026)',
    issuer: 'Redlimit Academy',
    date: '2026',
    image: '/assets/certificates/ctf/met4sec-finalis-2026.webp',
    description: {
      id: 'Sertifikat Finalis kompetisi nasional CTF Meta4sec 3.0 yang diselenggarakan oleh Redlimit Academy (kriptografi, ICS/OT, dan forensik digital).',
      en: 'Finalist certificate for the national CTF Meta4sec 3.0 competition hosted by Redlimit Academy (cryptography, ICS/OT, and digital forensics).',
    },
    highlight: true,
  },
  {
    id: 'blackhat-india-ctf-2026',
    category: 'ctf',
    badge: { id: 'CTF Internasional', en: 'International CTF' },
    title: 'Black Hat India 2026 Official CTF (Rank #162)',
    issuer: 'Black Hat India · CTF7',
    date: '2026',
    image: '/assets/certificates/ctf/blackhat-india-ctf-2026.webp',
    description: {
      id: 'Berpartisipasi pada kompetisi resmi Black Hat India 2026 Official CTF dengan peringkat #162 dan menyelesaikan tantangan Mobile Reverse Engineering.',
      en: 'Competed in the Black Hat India 2026 Official CTF achieving Rank #162 and solving Mobile Reverse Engineering challenges.',
    },
    highlight: true,
  },
  {
    id: 'athena-ctf-2026',
    category: 'ctf',
    badge: { id: 'CTF 24 Jam', en: '24-Hour CTF' },
    title: 'Athena CTF 2026: 24-Hour Online Capture The Flag',
    issuer: 'AstraQ Cyber Defence',
    date: '18 Jul 2026',
    image: '/assets/certificates/ctf/athena-ctf-2026.webp',
    description: {
      id: 'Sertifikat partisipasi kompetisi Jeopardy CTF online 24 jam Athena CTF 2026 (Cert ID: AQCD/ATHENA-CTF/2026/0216).',
      en: 'Participation certificate for the 24-hour online Jeopardy competition Athena CTF 2026 (Cert ID: AQCD/ATHENA-CTF/2026/0216).',
    },
  },
  {
    id: 'ctf-bronco-2026',
    category: 'ctf',
    badge: { id: 'CTF Internasional', en: 'International CTF' },
    title: 'BroncoCTF 2026',
    issuer: 'BroncoSec · Santa Clara University',
    date: '2026',
    image: '/assets/certificates/ctf/ctf-bronco-2026.webp',
    description: {
      id: 'Partisipasi kompetisi keamanan siber internasional BroncoCTF 2026 mencakup kategori Web, Forensics, dan Cryptography.',
      en: 'Participated in the international BroncoCTF 2026 cybersecurity competition across Web, Forensics, and Cryptography.',
    },
  },
  {
    id: 'css-ctf-2026',
    category: 'ctf',
    badge: { id: 'Kompetisi CTF', en: 'CTF Competition' },
    title: 'CSS CTF 2026',
    issuer: 'CSS CTF Organizers',
    date: '2026',
    image: '/assets/certificates/ctf/css-ctf-2026.webp',
    description: {
      id: 'Sertifikat partisipasi ajang kompetisi Capture The Flag CSS CTF 2026.',
      en: 'Participation certificate for the CSS CTF 2026 Capture The Flag event.',
    },
  },
  {
    id: 'hi-cyber-con-2026',
    category: 'ctf',
    badge: { id: 'Konferensi & CTF', en: 'Conference & CTF' },
    title: 'HI-Cyber-Con 2026',
    issuer: 'HI-Cyber-Con',
    date: '2026',
    image: '/assets/certificates/ctf/hi-cyber-con-2026.webp',
    description: {
      id: 'Sertifikat partisipasi konferensi dan tantangan keamanan siber HI-Cyber-Con 2026.',
      en: 'Certificate of participation in the HI-Cyber-Con 2026 cybersecurity conference and challenges.',
    },
  },
  {
    id: 'ctf-purwokerto',
    category: 'ctf',
    badge: { id: 'Kompetisi CTF', en: 'CTF Competition' },
    title: 'CTF Purwokerto',
    issuer: 'CTF Purwokerto Committee',
    date: '2026',
    image: '/assets/certificates/ctf/ctf-purwokerto.webp',
    description: {
      id: 'Sertifikat partisipasi kompetisi Capture The Flag tingkat nasional CTF Purwokerto.',
      en: 'Participation certificate for the national-level CTF Purwokerto competition.',
    },
  },

  // === CYBERSECURITY & TECH (public/assets/certificates/cyber-tech/) ===
  {
    id: 'sibertren-web-pentest',
    category: 'cyber-tech',
    badge: { id: 'Web Pentest', en: 'Web Pentest' },
    title: 'Live Class Web Penetration Testing & Bug Bounty Hunting',
    issuer: 'SIBERTREN',
    date: '2026',
    image: '/assets/certificates/cyber-tech/sibertren-web-pentest.webp',
    description: {
      id: 'Menyelesaikan kelas praktik Web Penetration Testing & Bug Bounty Hunting mencakup identifikasi kerentanan web dan pelaporan profesional.',
      en: 'Completed hands-on Web Penetration Testing & Bug Bounty Hunting live class covering web vulnerability discovery and reporting.',
    },
    highlight: true,
  },
  {
    id: 'kaspersky-cloud-security-2026',
    category: 'cyber-tech',
    badge: { id: 'Cloud Security', en: 'Cloud Security' },
    title: 'Implementasi Cybersecurity untuk Cloud & Hybrid Workspace',
    issuer: 'Kaspersky · Webinar Nasional',
    date: '2026',
    image: '/assets/certificates/cyber-tech/kaspersky-cloud-security-2026.webp',
    description: {
      id: 'Webinar keamanan siber membahas tantangan arsitektur keamanan pada lingkungan cloud dan hybrid workspace modern.',
      en: 'Cybersecurity webinar focused on securing cloud infrastructure and modern hybrid workspace environments.',
    },
  },
  {
    id: 'inside-mind-of-hacker',
    category: 'cyber-tech',
    badge: { id: 'Security Session', en: 'Security Session' },
    title: 'Inside The Mind of A Hacker: How They Breach, Steal, and Defend',
    issuer: 'Cybersecurity Sharing Session',
    date: '2026',
    image: '/assets/certificates/cyber-tech/inside-mind-of-hacker.webp',
    description: {
      id: 'Sesi berbagi praktik keamanan siber mengenai pola pikir penyerang, teknik mitigasi kebocoran data, dan pertahanan sistem.',
      en: 'Cybersecurity sharing session exploring attacker methodology, breach prevention, and defensive strategies.',
    },
  },
  {
    id: 'dicoding-web-2026',
    category: 'cyber-tech',
    badge: { id: 'Web Dev', en: 'Web Dev' },
    title: 'Belajar Dasar Pemrograman Web',
    issuer: 'Dicoding Indonesia (ID: MRZMV4D5LZYQ)',
    date: '5 Sep 2026',
    image: '/assets/certificates/cyber-tech/dicoding-web-2026.webp',
    description: {
      id: 'Lulus kelas terverifikasi Dicoding Indonesia mencakup HTML semantik, CSS responsif, dan standar pengembangan web modern.',
      en: 'Graduated from Dicoding Indonesia verified course covering semantic HTML, responsive CSS, and modern web fundamentals.',
    },
  },
  {
    id: 'myskill-backend-2023',
    category: 'cyber-tech',
    badge: { id: 'Software Eng', en: 'Software Eng' },
    title: 'Software Engineering: Backend Development',
    issuer: 'MySkill.id',
    date: '27 Sep 2023',
    image: '/assets/certificates/cyber-tech/myskill-backend-2023.webp',
    description: {
      id: 'Short class pengembangan backend mencakup dasar API, struktur server, dan alur kerja rekayasa perangkat lunak.',
      en: 'Short class on backend software engineering fundamentals, server workflows, and API architecture.',
    },
  },

  // === ORGANIZATION & LEADERSHIP (public/assets/certificates/org-leadership/) ===
  {
    id: 'ijazah-kmd-2026',
    category: 'org-leadership',
    badge: { id: 'Sertifikasi Pembina', en: 'Scout Certification' },
    title: 'Ijazah Kursus Pembina Pramuka Tingkat Dasar (KMD)',
    issuer: 'Universitas Islam Al Azhar Gresik',
    date: '2026',
    image: '/assets/certificates/org-leadership/ijazah-kmd-2026.webp',
    description: {
      id: 'Ijazah resmi Pembina Pramuka Tingkat Dasar hasil pelatihan intensif 7 hari untuk pembinaan peserta didik Siaga & Penggalang.',
      en: 'Official Basic Scout Leader (KMD) diploma earned through a 7-day intensive leadership training program.',
    },
    highlight: true,
  },
  {
    id: 'sfl-top10-japan-2026',
    category: 'org-leadership',
    badge: { id: 'Top 10 Nasional', en: 'National Top 10' },
    title: 'Top 10 Essay for Indonesia Competition (SFL Chapter 12: Japan)',
    issuer: 'SejutaCita Future Leaders',
    date: '5 Mar 2026',
    image: '/assets/certificates/org-leadership/sfl-top10-japan-2026.webp',
    description: {
      id: 'Meraih predikat Top 10 dalam Lomba Esai untuk Indonesia SejutaCita Future Leaders Chapter 12: Jepang 2026.',
      en: 'Achieved Top 10 recognition in the Essay for Indonesia Competition by SejutaCita Future Leaders Chapter 12: Japan 2026.',
    },
  },
  {
    id: 'panitia-market-day-2025',
    category: 'org-leadership',
    badge: { id: 'Kepanitiaan Kampus', en: 'Campus Committee' },
    title: 'Panitia Kegiatan The Market Day Ganjil 2025/2026',
    issuer: 'Telkom University Surabaya',
    date: '2 Des 2025',
    image: '/assets/certificates/org-leadership/panitia-market-day-2025.webp',
    description: {
      id: 'Sertifikat resmi kepanitiaan Divisi Perlengkapan & Keamanan event kampus The Market Day Telkom University Surabaya.',
      en: 'Official committee certificate for Logistics & Security Division at Telkom University Surabaya The Market Day.',
    },
  },
];
