# Fintrack — GitHub Pages Ready Package

Paket aplikasi web pembukuan kasir yang sudah dirapikan dan siap di-deploy ke **GitHub Pages**.

## Struktur File
- `login.html` — Halaman masuk kasir / operator (menggunakan `auth.js`).
- `dasboard.html` — Dashboard ringkasan saldo gabungan, total IN/OUT, pendingan, dan tautan modul.
- `Deposit_All_Bank.html` — Pembukuan Deposit All Bank (multi-rekening, Smart Paste, input manual, saldo berjalan, salin laporan, export CSV).
- `Deposit_Ewallet_Dana.html` — Pembukuan Deposit E-Wallet DANA (multi-akun DANA, Smart Paste, input manual, saldo berjalan, salin laporan, export CSV).
- `auth.js` — Manajemen sesi login, proteksi halaman (`requireAuth`), dan logout (`logoutUser`).
- `.nojekyll` — Memastikan GitHub Pages menyajikan seluruh aset/file statis secara langsung tanpa pemrosesan Jekyll.

## Cara Deploy ke GitHub Pages
1. Ekstrak seluruh isi file ZIP ke folder repository GitHub Anda (letakkan semua file di root folder repository).
2. Commit dan `push` ke branch utama (`main`).
3. Buka **Settings > Pages** pada repository GitHub Anda.
4. Pilih **Branch: main** dan folder **/(root)**, lalu klik **Save**.
5. Akses melalui URL GitHub Pages Anda (buka `login.html` atau `dasboard.html`).
