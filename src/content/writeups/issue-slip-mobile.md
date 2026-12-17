---
title: "Issue Slip: Android Smali & Stack Machine Analysis (Black Hat India CTF)"
incidentId: "BHINDIA-MOB-600"
category: "Mobile Security"
date: "2026"
publishedAt: 2026-12-01
summaryId: "Audit bundel aplikasi Android (genie-vault): analisis rekonstruksi Smali, identifikasi konstanta decoy, dan simulasi Genie Stack Machine (GSM) 8-bit untuk derivasi kunci."
summaryEn: "Android application bundle audit (genie-vault): Smali reconstruction review, decoy constant identification, and 8-bit Genie Stack Machine (GSM) key derivation modeling."
tags:
  - Mobile Security
  - Android Smali
  - Reverse Engineering
  - Black Hat India
difficulty: "Hard (600 pts)"
flagRedacted: "BlackHatIndia{REDACTED}"
spoilerNoteId: "Flag disamarkan sesuai kebijakan publikasi aman."
spoilerNoteEn: "Flag redacted per responsible disclosure guidelines."
---

## Ringkasan Tantangan

Pada kompetisi **Black Hat India 2026 Official CTF** (kategori Mobile, 600 poin), diberikan paket audit `genie-vault.apk.zip` berisi rekonstruksi `smali`, spesifikasi internal (`assets/docs/gsm-spec.txt`), library native `lib/x86_64/libnative.so`, serta berkas ciphertext `assets/sealed.bin` (41 byte).

## 1. Triage Smali & Identifikasi Decoy

Pemeriksaan pada `GateActivity.smali` dan `NativeGate.smali` menunjukkan beberapa petunjuk penting:
- String `BAIT = "b3acon_k3y_not_real"` dan konstanta *beacon mixer* hanyalah telemetri lama (decoy) yang tidak dipakai dalam proses provisioning.
- Kunci 16 byte sebenarnya dibentuk oleh program bytecode 8-bit bernama **Genie Stack Machine (GSM)** yang tertanam di dalam `libnative.so`.

## 2. Pemodelan Genie Stack Machine (GSM)

Berdasarkan spesifikasi, VM stack 8-bit dijalankan satu kali per indeks kunci `I` (`0..15`) dengan state `S` (stack mod 256), `I`, dan `PREV = K[I-1]`:

```text
0x01 b  -> PUSH immediate byte b
0x02    -> PUSH I
0x03    -> PUSH PREV
0x10    -> ADD  ((a + b) & 0xFF)
0x11    -> MUL  ((a * b) & 0xFF)
0x12    -> XOR  (a ^ b)
0x13    -> ROL3 (8-bit rotate left 3)
0x14    -> NOT  (~a & 0xFF)
0x20    -> STORE top of stack -> K[I]
0xFF    -> HALT
```

Dengan mengekstrak bytecode GSM dari segmen data `libnative.so` dan mensimulasikan 16 iterasi di Python, seluruh buffer kunci 16 byte dapat direkonstruksi secara deterministik untuk membuka `assets/sealed.bin`.

## Pembelajaran Keamanan Mobile
- Menaruh logika derivasi kunci deterministik di sisi klien (meski dibungkus VM kustom atau library native) tidak menjamin kerahasiaan secret terhadap analisis statis.
- Secret provisioning sensitif sebaiknya dikelola melalui *hardware-backed keystore* dan pertukaran kunci berbasis server.
