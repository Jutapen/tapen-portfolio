---
title: "GHOST IN THE CLUSTER: AWS Digital Forensics (INC-DBP-2026-1124)"
incidentId: "INC-DBP-2026-1124"
category: "Digital Forensics"
date: "Dec 2026"
publishedAt: 2026-12-10
summaryId: "Investigasi artefak insiden cloud AWS: korelasi log audit, temuan interleaving chunk S3 & DNS, sanitasi edge case hex di Python, dan rekonstruksi flag."
summaryEn: "AWS cloud incident artifact investigation: audit log correlation, S3 & DNS chunk interleaving discovery, Python hex edge-case sanitization, and flag reconstruction."
tags:
  - AWS Forensics
  - CloudTrail
  - S3 / DNS Exfil
  - Python Solver
difficulty: "Medium-Hard"
flagRedacted: "TryHards{REDACTED}"
spoilerNoteId: "Flag mentah disamarkan secara default (TryHards{REDACTED}) hingga kebijakan publikasi penuh dikonfirmasi."
spoilerNoteEn: "Raw flag is redacted by default (TryHards{REDACTED}) until full disclosure is approved."
---

## Konteks Insiden (`INC-DBP-2026-1124`)

Pada tantangan forensik cloud **GHOST IN THE CLUSTER**, investigator diberikan paket bukti insiden AWS (`INC-DBP-2026-1124`) yang terdiri dari empat sub-direktori utama:

```text
evidence/
├── audit/                # CloudTrail & IAM access trail
├── auxiliary_logs/       # DNS query logs & request timing
├── config_snapshots/     # IAM roles & S3 bucket policies
└── recovered_artifacts/  # Fragmen objek S3 yang berhasil dipulihkan
```

Tujuan investigasi adalah merekonstruksi alur eksfiltrasi data dan memulihkan payload akhir yang dipecah oleh aktor ancaman ke beberapa kanal log.

## 1. Triage & Korelasi Log Audit

Langkah pertama adalah memetakan aktivitas mencurigakan di `audit/` (event `GetObject`, `ListBucket`, dan anomali role) lalu mencocokkan jendela waktunya dengan catatan di `auxiliary_logs/`.

- **Temuan awal:** Fragmen yang ditemukan pada `recovered_artifacts/` tidak dapat langsung didekode karena urutan byte terputus.
- **Korelasi lintas kanal:** Ketika timestamp akses S3 dibandingkan dengan subdomain query DNS pada `auxiliary_logs/`, terlihat pola **interleaving** yang konsisten: potongan payload dengan indeks genap dan ganjil dikirim bergantian melalui objek S3 dan query DNS.

## 2. Mengatasi Edge Case Parsing Hex di Python

Saat membangun pipeline solver bertahap (`extract.py` -> `parse_ctf.py` -> `solve.py`), muncul error `ValueError: non-hexadecimal number found in fromhex()` pada beberapa baris fragmen. Penyebabnya adalah karakter pemisah dan padding tak seragam dari label DNS.

Solusinya adalah melakukan sanitasi karakter non-hex secara eksplisit sebelum penggabungan stream:

```python
import re
from typing import Iterable


def clean_hex(raw: str) -> str:
    """Buang prefix, label DNS, atau karakter pemisah non-hex."""
    return re.sub(r"[^0-9a-fA-F]", "", raw)


def reconstruct_payload(
    s3_chunks: Iterable[tuple[int, str]],
    dns_chunks: Iterable[tuple[int, str]],
) -> bytes:
    """Gabungkan fragmen S3 dan DNS berdasarkan indeks urutan asli."""
    merged = sorted([*s3_chunks, *dns_chunks], key=lambda item: item[0])
    hex_stream = "".join(clean_hex(chunk) for _, chunk in merged)

    if len(hex_stream) % 2 != 0:
        raise ValueError("Panjang hex stream ganjil; periksa fragmen yang hilang.")

    return bytes.fromhex(hex_stream)


if __name__ == "__main__":
    # Contoh struktur input setelah ekstraksi dari log:
    sample_s3 = [(0, "54727948"), (2, "61726473")]
    sample_dns = [(1, "7b524544"), (3, "41435445447d")]
    print("[+] Reconstructed (sanitized demo):", reconstruct_payload(sample_s3, sample_dns))
```

## 3. Verifikasi & Pelajaran Utama

Setelah seluruh fragmen dari kanal S3 dan DNS disusun ulang sesuai indeks timestamp dan dibersihkan dari noise delimiter, payload akhir berhasil didekode secara utuh.

> **Security Disclosure Policy:** Seluruh artefak mentah insiden tidak disertakan pada repositori publik ini, dan nilai flag tetap disamarkan sebagai `TryHards{REDACTED}` sampai izin publikasi penuh diberikan.

### Takeaway Teknis
1. **Jangan terpaku pada satu sumber log:** Eksfiltrasi modern sering memanfaatkan lebih dari satu kanal (mis. S3 + DNS tunneling).
2. **Validasi ketat saat parsing biner/hex:** Selalu sanitasi dan cek paritas panjang byte sebelum `bytes.fromhex()` agar bug kecil tidak menutupi hipotesis forensik yang benar.
