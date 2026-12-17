---
title: "Spektogram SIGINT: Analisis Spektrum Audio SSB (HIDC 2026)"
incidentId: "HIDC-SIGINT-2026"
category: "SIGINT & Forensics"
date: "2026"
publishedAt: 2026-11-15
summaryId: "Analisis Signal Intelligence (SIGINT) pada rekaman sinyal radio Single Sideband (SSB): konversi lossless WAV dan visualisasi spektrogram rentang 0–3000 Hz di Audacity."
summaryEn: "Signal Intelligence (SIGINT) analysis on a Single Sideband (SSB) radio recording: lossless WAV conversion and 0–3000 Hz spectrogram visualization in Audacity."
tags:
  - SIGINT
  - Audio Forensics
  - Spectrogram
  - HIDC 2026
difficulty: "Medium"
flagRedacted: "HIDC2026{REDACTED}"
spoilerNoteId: "Flag disamarkan untuk menjaga nilai latihan tantangan."
spoilerNoteEn: "Flag redacted to preserve challenge practice value."
---

## Deskripsi Tantangan

Pada event **HIDC (Hacktrace Indonesia Defense Competition)** kategori Signal Intelligence (SIGINT), peserta menerima arsip berisi rekaman audio radio termodulasi **Single Sideband (SSB)** yang tidak dapat didekode menggunakan decoder mode digital standar.

## Alur Analisis

1. **Ekstraksi & Konversi Lossless:**
   Audio `.mp3` dikonversi ke `.wav` agar analisis frekuensi tidak terganggu artefak kompresi tambahan:
   ```bash
   ffmpeg -i chall.mp3 chall.wav
   ```
2. **Visualisasi Spektrogram:**
   File `chall.wav` dibuka pada **Audacity**, lalu tampilan track diubah dari *Waveform* ke *Spectrogram*.
3. **Kalibrasi Rentang Frekuensi:**
   Dengan mengatur *Spectrogram Settings* ke rentang **0 Hz – 3000 Hz** (lebar pita khas sinyal suara/SSB), muncul dua artefak visual tersembunyi: teks vertikal berulang pada bagian kiri spektrum dan pola QR visual pada bagian kanan.

## Pelajaran Utama
Dalam analisis forensik sinyal & audio, penyesuaian **window size** dan **frequency range (0–3 kHz untuk SSB)** sangat krusial agar detail teks/kode pada waterfall terlihat tajam.
