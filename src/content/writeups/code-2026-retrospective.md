---
title: "C.O.D.E Challenge 2026: Behind the Infra (Admin Retrospective)"
incidentId: "OPS-CODE-2026"
category: "Infrastructure & Operations"
date: "Nov 2026"
publishedAt: 2026-11-22
summaryId: "Catatan teknis mengelola kompetisi CTF nasional berbasis CTFd: kesiapan Technical Meeting, otomasi mail-merge kredensial tim, dan penegakan log anti-cheating."
summaryEn: "Technical retrospective on running a national CTFd competition: Technical Meeting readiness, automated team credential mail-merge, and log-based anti-cheating enforcement."
tags:
  - CTFd
  - CTF Ops
  - Mail-Merge
  - Anti-Cheating
difficulty: "Operations"
---

## Ringkasan Peran

Sebagai **Koordinator & Admin Kompetisi CTF** untuk **C.O.D.E Challenge 2026** (HIMATISI Telkom University Surabaya, September–November 2026), fokus utama tim teknis adalah menjaga kestabilan platform mulai dari sesi *Technical Meeting* hingga pembekuan scoreboard akhir.

## 1. Kesiapan & Stabilitas Platform CTFd

Sebelum hari pelaksanaan, konfigurasi platform dipisahkan dengan rapi antara layanan inti, database, dan berkas soal:

- Melakukan *dry-run* akses peserta dan pengujian beban singkat sebelum pembukaan gelombang soal.
- Menyiapkan jadwal backup berkala untuk database skor dan konfigurasi challenge.
- Menjaga kejelasan deskripsi soal, format flag, dan kanal pelaporan tiket agar peserta tidak kebingungan saat kompetisi berlangsung.

## 2. Otomasi Distribusi Kredensial (Mail-Merge)

Mengirim kredensial akun tim secara manual rawan salah ketik maupun salah penerima. Untuk menghilangkan risiko tersebut, alur distribusi dibangun secara terotomasi:

```python
import csv
from dataclasses import dataclass


@dataclass(frozen=True)
class TeamCredential:
    team_name: str
    email: str
    username: str


def load_verified_teams(csv_path: str) -> list[TeamCredential]:
    teams: list[TeamCredential] = []
    seen_emails: set[str] = set()

    with open(csv_path, newline="", encoding="utf-8") as handle:
        for row in csv.DictReader(handle):
            email = row["email"].strip().lower()
            if email in seen_emails:
                raise ValueError(f"Duplicate email detected: {email}")
            seen_emails.add(email)
            teams.append(
                TeamCredential(
                    team_name=row["team_name"].strip(),
                    email=email,
                    username=row["username"].strip(),
                )
            )
    return teams
```

Validasi duplikasi email sebelum proses pengiriman memastikan tidak ada kebocoran kredensial lintas tim.

## 3. Penegakan Integritas & Audit Log Anti-Cheating

Integritas kompetisi dijaga berbasis data, bukan asumsi:

1. **Korelasi timestamp submisi:** Memeriksa pola submit flag identik dalam rentang detik yang tidak wajar antar tim berbeda.
2. **Audit log akses & IP:** Memastikan konsistensi aktivitas akun selama jam kompetisi.
3. **Dokumentasi bukti:** Setiap keputusan panitia didasarkan pada catatan log yang dapat diaudit kembali.

> **Key Takeaway:** Mengotomatiskan pekerjaan administratif (kredensial, validasi daftar tim, dan pemeriksaan log dasar) sejak awal memberi ruang lebih besar bagi panitia untuk menjaga kualitas tantangan dan pengalaman peserta.
