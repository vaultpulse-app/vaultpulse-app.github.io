# VaultPulse

Pencatat keuangan offline-first: kunci pola 3x3, auto-split gaji 3 tahap, batas jajan harian, kantong aset, rekap akhir hari. Data tersimpan di `localStorage` perangkat. Tidak ada server dan tidak ada login.

## Struktur
- `index.html` : kerangka halaman
- `css/ui.css` : gaya dan animasi
- `js/storage.js` : simpan, muat, ekspor, impor
- `js/splitter.js` : aturan auto-split dan level batas harian (fungsi murni)
- `js/patternLock.js` : grid pola, titik tengah, hash
- `js/ui.js` : tampilan dan alur
- `js/pwa.js`, `sw.js`, `manifest.webmanifest`, `icons/` : PWA

Urutan `<script>` di `index.html` penting karena file berbagi variabel global.

## Deploy ke GitHub Pages
1. Buat repository baru di GitHub, lalu unggah seluruh isi folder ini (termasuk `.nojekyll`).
2. Buka Settings → Pages → Source: Deploy from a branch, pilih `main` dan folder `/ (root)`.
3. Tunggu sekitar satu menit. Aplikasi terbuka di `https://<username>.github.io/<repo>/`.
4. Buka link itu di HP (Chrome: menu → Install app, iPhone Safari: Share → Add to Home Screen).

Semua path memakai alamat relatif, jadi aman di subfolder repo.

## Setelah mengubah kode
Naikkan `VERSION` di `sw.js` (mis. `vaultpulse-v2`) supaya perangkat mengambil file baru. Tambahkan file baru ke daftar `FILES`.

## Catatan
- Backup: Pengaturan → Buat backup. Data hilang jika data browser dihapus.
- Hash pola memakai fungsi non-kriptografi. Untuk produksi, ganti dengan SHA-256 dan salt.
- Uji lokal dengan server statis, misalnya `python3 -m http.server`, karena service worker tidak jalan dari `file://`.
