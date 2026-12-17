---
title: "Cakra: ECDSA Quadratic Nonce Analysis (REDLIMIT Final)"
incidentId: "REDLIMIT-CRYPTO-225"
category: "Cryptography"
date: "2026"
publishedAt: 2026-12-08
summaryId: "Analisis matematis tanda tangan ECDSA (secp256k1) dengan generator nonce kuadratik: eliminasi parameter rahasia dan pencarian akar bersama lewat GCD polinomial di atas GF(n)."
summaryEn: "Mathematical analysis of secp256k1 ECDSA signatures with a quadratic nonce generator: eliminating secret parameters and recovering the private key via polynomial GCD over GF(n)."
tags:
  - Cryptography
  - ECDSA
  - secp256k1
  - Polynomial GCD
difficulty: "Hard (225 pts)"
flagRedacted: "REDLIMIT{REDACTED}"
spoilerNoteId: "Flag mentah disamarkan untuk menjaga integritas tantangan; metode penyelesaian matematis lengkap tersedia di atas."
spoilerNoteEn: "Raw flag is redacted to preserve challenge integrity; full mathematical methodology is documented above."
---

## Deskripsi Tantangan

Modul HSM simulasi (**Cakra**) menandatangani lima nota dinas menggunakan kurva eliptik **ECDSA (`secp256k1`)**. Alih-alih menghasilkan nonce `k` secara acak dan independen pada setiap tanda tangan, generator memutar nonce menggunakan relasi kuadratik:

```text
k_{i+1} = (c * k_i^2 + e) mod n
```

dengan parameter `c` dan `e` yang dirahasiakan. Output flag dienkripsi memakai AES-GCM dengan kunci yang diturunkan dari kunci privat `d`.

## 1. Menyatakan Nonce sebagai Fungsi Linear dari `d`

Dari persamaan standar ECDSA:

```text
s_i = k_i^-1 * (z_i + r_i * d) mod n
```

kita dapat membalik relasinya menjadi fungsi linear terhadap satu variabel tak diketahui `d`:

```text
k_i = a_i + b_i * d  mod n
a_i = z_i * s_i^-1   mod n
b_i = r_i * s_i^-1   mod n
```

## 2. Eliminasi Parameter Rahasia `c` dan `e`

Mengambil tiga nonce berurutan `(k_i, k_{i+1}, k_{i+2})`, selisih dua persamaan rotor langsung menghilangkan `e`:

```text
c = (k_{i+2} - k_{i+1}) / (k_{i+1}^2 - k_i^2)  mod n
```

Karena tersedia 5 tanda tangan (3 triple berurutan), kita dapat menyamakan ekspresi `c` antar pasangan triple dengan perkalian silang sehingga menghasilkan dua polinomial kubik dalam `d` (`Eq1(d) = 0` dan `Eq2(d) = 0`).

## 3. Pencarian Akar Bersama dengan GCD Polinomial

Karena order kurva `n` pada `secp256k1` merupakan bilangan prima, aritmetika modulo `n` membentuk *finite field* `GF(n)`. Algoritma Euclidean untuk GCD polinomial dapat langsung diterapkan:

```python
from sympy import Poly, GF, symbols

d = symbols("d")
poly1 = Poly(eq1_expr, d, domain=GF(n))
poly2 = Poly(eq2_expr, d, domain=GF(n))
g = poly1.gcd(poly2)  # Berderajat 1: (d - d0)
```

Setelah `d0` terverifikasi memenuhi `d0 * G == Q`, kunci AES-GCM diturunkan dari `SHA256(b"cakra-hsm-key||" + d0.to_bytes(32, "big"))` untuk mendekripsi ciphertext flag.

## Poin Pembelajaran Defensif
- Nonce ECDSA **wajib** bersifat kriptografis acak atau deterministik standar (**RFC 6979**).
- Relasi aljabar sekecil apa pun antar nonce (linear, LCG, maupun kuadratik) memungkinkan pemulihan kunci privat tanpa brute force.
