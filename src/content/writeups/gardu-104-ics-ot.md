---
title: "Gardu 104: Analisis Protokol SCADA IEC 60870-5-104 (REDLIMIT)"
incidentId: "REDLIMIT-ICS-50"
category: "ICS / OT Security"
date: "2026"
publishedAt: 2026-11-28
summaryId: "Inspeksi paket telekontrol gardu listrik berbasis protokol IEC 60870-5-104 untuk mengekstrak perintah kontrol dan anomali payload yang disisipkan pada stream SCADA."
summaryEn: "Inspection of substation telecontrol traffic over IEC 60870-5-104 to recover control commands and anomalous payload fragments embedded inside a SCADA stream."
tags:
  - ICS/OT
  - SCADA
  - IEC 60870-5-104
  - Network Forensics
difficulty: "Medium (50 pts)"
flagRedacted: "REDLIMIT{REDACTED}"
spoilerNoteId: "Flag disamarkan; pola analisis protokol tetap didokumentasikan."
spoilerNoteEn: "Flag redacted; protocol analysis methodology is documented."
---

## Konteks Tantangan

Diberikan file rekaman komunikasi `gardu.iec104` dari sebuah gardu listrik yang menggunakan protokol **IEC 60870-5-104**, standar komunikasi telekontrol TCP/IP yang banyak digunakan pada sistem **SCADA** dan **Industrial Control Systems (ICS)**.

## Analisis Struktur Stream

Saat melakukan inspeksi payload mentah, terlihat campuran byte kontrol APCI/ASDU yang tidak dapat dicetak bersama pola delimiter berulang yang mengapit karakter ASCII tunggal:

```text
@ R €  ->  'R'
@ E €  ->  'E'
@ D €  ->  'D'
@ L €  ->  'L'
```

Pada paruh kedua rekaman, *sequence number* dan *Information Object Address (IOA)* ikut menyisipkan karakter ASCII tambahan di luar pola delimiter utama. Penyaringan berbasis pola byte framing (`0x40 <char> 0x80` / offset ASDU konsisten) memisahkan sinyal asli dari noise sequence.

## Catatan Keamanan ICS/OT
- Protokol IEC 60870-5-104 klasik berjalan tanpa enkripsi bawaan; pengamanan di lingkungan produksi memerlukan segmentasi jaringan OT, firewall deep-packet inspection (DPI), serta lapisan TLS (**IEC 62351**).
