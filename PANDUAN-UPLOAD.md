# HUNIDAYA v1.9.0-RC1 | Panduan upload GitHub tanpa CLI

- FULL: 40 file (18 assets, 4 icons, 18 root); untuk pemasangan lengkap atau versi terpasang tidak diketahui.
- UPDATE: 18 file (1 assets, 17 root), hanya jika seluruh runtime beta3 telah terpasang lengkap. Jika ragu gunakan FULL.
- Developer: arsip lokal, tidak wajib diunggah.

## FULL (3 tahap)
Ekstrak ZIP. Buat branch staging yang bukan sumber deployment produksi. Pada root repo branch tersebut, pilih Add file > Upload files.
1. Dari 01-ASSETS, seret folder `assets` (18 file), commit ke branch staging.
2. Dari 02-ICONS, seret folder `icons` (4 file), commit ke branch yang sama.
3. Dari 03-ROOT, unggah isi folder (18 file, termasuk `.nojekyll`), bukan folder 03-ROOT. Pastikan `index.html`, `backup.html`, `sw.js`, `manifest.webmanifest` di root.

## UPDATE (2 tahap)
1. Dari 01-ASSETS-UPDATE, seret folder `assets` yang hanya memuat `action-ui.css` ke root branch staging. Jangan hapus aset lain.
2. Dari 02-ROOT-UPDATE, unggah isi folder langsung ke root branch yang sama (17 file). Jangan unggah pembungkus batch.

File `MANIFEST-DISTRIBUSI.json` dan panduan di luar batch bukan target upload. Jangan unggah ZIP, hasil ekspor pengguna atau kredensial. Batas internal 90 file per batch.

Verifikasi struktur, jalankan UAT pada staging HTTPS (branch staging sendiri tidak otomatis membuat situs staging), kemudian promosikan hanya setelah persetujuan. Tutup semua tab PWA lama, buka online, periksa v1.9.0-RC1, foto/atribusi, menu, simulasi, Pedia, kuis, privasi, offline. Jika gagal pulihkan seluruh runtime dari versi aktual sebelumnya; jangan hapus localStorage atau cache seluruh origin. Baca ROLLBACK.md.
