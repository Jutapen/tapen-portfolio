---
title: "Hash & Dash 100: SHA-256 Length Extension Analysis"
incidentId: "CTF-CRYPTO-100"
category: "Crypto & Web Security"
date: "2026"
publishedAt: 2026-12-05
summaryId: "Audit skema token akses berbasis SHA256(secret || message), implementasi resumable SHA-256 murni Python untuk verifikasi kerentanan length extension, dan mitigasi dengan HMAC."
summaryEn: "Security analysis of SHA256(secret || message) access tokens, pure-Python resumable SHA-256 verification of length extension behavior, and remediation with HMAC."
tags:
  - Cryptography
  - SHA-256
  - Length Extension
  - Python
difficulty: "Medium (100 pts)"
flagRedacted: "LYKNCTF{REDACTED}"
spoilerNoteId: "Flag disamarkan; fokus dokumentasi ini adalah analisis root cause dan mitigasi kriptografi."
spoilerNoteEn: "Flag is redacted; this write-up focuses on root cause analysis and cryptographic remediation."
---

## Gambaran Layanan

Layanan token akses memberikan pasangan pesan dan tag awal untuk pengguna tamu:

```json
{
  "message": "user=guest&role=viewer",
  "token": "d5283a846f6b458f0a8e926da42b733dd3ec8a808b174d32fa2043339f14b80b"
}
```

Panjang tag 64 karakter heksadesimal (32 byte) mengindikasikan penggunaan **SHA-256** dengan pola `SHA256(secret || message)`.

## Analisis Kerentanan

Fungsi hash berbasis konstruksi **Merkle–Damgård** (MD5, SHA-1, SHA-256) mengeluarkan *internal state* secara penuh pada digest akhirnya. Jika aplikasi memverifikasi integritas pesan dengan `HASH(secret || message)`, maka digest sah untuk pesan `message || padding || extra_data` dapat dihitung hanya dengan mengetahui panjang `secret`.

```python
def length_extension_check(original_tag_hex: str, original_message: bytes, append_data: bytes, key_len: int):
    state = SHA256.from_hex_state(original_tag_hex)
    total_original_len = key_len + len(original_message)
    padding = sha256_padding(total_original_len)

    new_message = original_message + padding + append_data
    resumed = SHA256(state=state, count=0)
    resumed.update(append_data)
    new_tag = resumed.digest_with_padding_len(
        (total_original_len + len(padding) + len(append_data)) * 8
    ).hex()
    return new_message, new_tag
```

## Temuan Validasi Parameter

Saat panjang kunci terkonfirmasi (`key_len = 16`), penambahan parameter duplikat `&role=admin` tetap mempertahankan nilai pertama (*first-value-wins*). Namun parser menerima kunci baru `&admin=true` karena tidak ada *strict allowlist* untuk parameter yang diizinkan.

## Rekomendasi Perbaikan
1. **Gunakan HMAC (`hmac.new(secret, msg, hashlib.sha256)`)** karena konstruksi *nested hashing* (`ipad`/`opad`) kebal terhadap length extension.
2. **Terapkan strict parameter parsing** dan tolak field tak dikenal pada payload terautentikasi.
