# Portofolio Web — An Nafi Juta Jack Vucend (Jutapen)

Portofolio produksi berbasis **Astro** + **Tailwind CSS v4** untuk domain **`https://tapen.loc.cc`**. Mengusung gaya **dark editorial cybersecurity**, zero-JS default, dukungan dwibahasa **ID / EN** (`localStorage`), terminal interaktif aman berbasis DOM `textContent` (bebas XSS), serta **Content Collections (Markdown/MDX)** untuk write-up CTF.

---

## 1. Menjalankan Secara Lokal

Prasyarat: **Node.js >= 20** dan **npm**.

```bash
npm install
npm run dev
```

Akses di `http://localhost:4321`.

Untuk membangun versi produksi (`dist/`):

```bash
npm run build
npm run preview
```

---

## 2. Menambah Write-up CTF Baru

1. Buat file Markdown/MDX baru di `src/content/writeups/<slug-artikel>.md`.
2. Gunakan format frontmatter berikut:

```markdown
---
title: "Judul Write-up CTF"
incidentId: "OPS-2026-01"
category: "Web Security"
date: "Dec 2026"
publishedAt: 2026-12-20
summaryId: "Ringkasan singkat dalam Bahasa Indonesia."
summaryEn: "Short summary in English."
tags:
  - Web Security
  - CTF
difficulty: "Medium"
flagRedacted: "TryHards{REDACTED}"
spoilerNoteId: "Flag disamarkan hingga izin publikasi penuh."
spoilerNoteEn: "Flag redacted until full disclosure."
---

## 1. Analisis Awal

Isi write-up Markdown dengan blok kode Shiki...
```

3. Jalankan `npm run build` — halaman `/writeups/<slug-artikel>` dan `sitemap-index.xml` otomatis ter-generate.

> **Catatan Keamanan:** Jangan pernah memasukkan credential, API key, nomor telepon pribadi, NIM sensitif, atau file bukti CTF mentah ke dalam folder `public/` atau `src/`.

---

## 3. Panduan Deploy (Cloudflare Pages / Vercel / Netlify)

### Cloudflare Pages (Direkomendasikan)
1. Push repositori ini ke GitHub (`https://github.com/Jutapen`).
2. Buka **Cloudflare Dashboard -> Workers & Pages -> Create -> Pages -> Connect to Git**.
3. Konfigurasi build:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. File `public/_headers` akan otomatis terbaca oleh Cloudflare Pages untuk menerapkan security headers (`CSP`, `X-Frame-Options: DENY`, `HSTS`, dll.).
5. Masuk ke tab **Custom domains** dan tambahkan `tapen.loc.cc`.

### Vercel
1. Import repositori GitHub di Vercel Dashboard.
2. Framework preset otomatis mendeteksi **Astro** (`npm run build`, output `dist`).
3. Security headers otomatis diterapkan dari `vercel.json`.
4. Tambahkan domain `tapen.loc.cc` di **Project Settings -> Domains**.

### Netlify
1. Import repositori GitHub di Netlify.
2. Build command: `npm run build`, Publish directory: `dist`.
3. File `public/_headers` otomatis diterapkan oleh Netlify.

---

## 4. Checklist Setting DNS `@` di Yunamo DNS (`tapen.loc.cc`) — Mengatasi `NXDOMAIN`

Peringatan **`NXDOMAIN`** muncul karena record root (`@`) untuk `tapen.loc.cc` belum mengarah ke IP/CNAME hosting tujuan. Ikuti checklist ini di panel **Yunamo DNS**:

- [ ] **Login ke panel Yunamo DNS** dan pilih zona domain `tapen.loc.cc`.
- [ ] **Tambahkan record root (`@`) sesuai platform hosting:**
  - **Jika deploy ke Cloudflare Pages:**
    - Gunakan **CNAME flattening** (jika didukung Yunamo): `Type: CNAME`, `Name: @`, `Target: <nama-project>.pages.dev`, `TTL: Auto/300`.
    - *Atau* pindahkan Nameserver `tapen.loc.cc` ke Cloudflare agar CNAME flattening & SSL otomatis aktif penuh.
  - **Jika deploy ke Vercel:**
    - Tambahkan `Type: A`, `Name: @`, `Value: 76.76.21.21`, `TTL: 300`.
    - Opsional subdomain `www`: `Type: CNAME`, `Name: www`, `Target: cname.vercel-dns.com`.
  - **Jika deploy ke Netlify:**
    - Tambahkan `Type: A`, `Name: @`, `Value: 75.2.60.5`, `TTL: 300`.
    - Opsional subdomain `www`: `Type: CNAME`, `Name: www`, `Target: <nama-site>.netlify.app`.
- [ ] **Hapus record lama yang bentrok** (pastikan tidak ada record `A`/`AAAA` ganda atau `CNAME` lama yang mengarah ke server mati pada `@`).
- [ ] **Verifikasi propagasi DNS** dari terminal lokal setelah 5–15 menit:
  ```bash
  nslookup tapen.loc.cc 1.1.1.1
  ```
  Pastikan respons mengembalikan alamat IP/CNAME target (bukan `Non-existent domain` / `NXDOMAIN`).
- [ ] **Verifikasi HTTPS & Security Headers:**
  ```bash
  curl -I https://tapen.loc.cc
  ```
  Pastikan status `200 OK` dan header `Content-Security-Policy`, `X-Frame-Options: DENY`, serta `X-Content-Type-Options: nosniff` muncul.
