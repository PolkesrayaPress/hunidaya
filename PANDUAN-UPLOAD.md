# HUNIDAYA v1.9.0-RC2 | Upload GitHub tanpa CLI

- FULL: 40 file, tiga bagian (18 assets, 4 icons, 18 root). Untuk instalasi lengkap/versi tidak diketahui.
- UPDATE: 11 file, satu bagian root. Hanya untuk RC1 lengkap. Tidak ada aset/ikon berubah.
- Developer: arsip lokal, bukan target unggahan.

## FULL
Ekstrak ZIP. Buat branch staging yang bukan sumber publikasi produksi. Buka root branch itu dan pilih Add file > Upload files. Dari 01-ASSETS, seret folder `assets`; dari 02-ICONS, seret folder `icons`; dari 03-ROOT, unggah isi folder termasuk `.nojekyll` langsung ke root. Jangan unggah folder pembungkus atau ZIP. Semua commit pada branch staging yang sama.

## UPDATE
Dari 01-ROOT-UPDATE, unggah 11 file di dalamnya langsung ke root branch staging. Jangan hapus aset, ikon atau file lain. Jika versi sebelumnya bukan RC1 lengkap, gunakan FULL.

MANIFEST-DISTRIBUSI.json dan PANDUAN-UPLOAD.md di luar batch merupakan referensi lokal. Periksa semua path, lakukan UAT di hosting HTTPS terisolasi (branch staging saja tidak menyediakan hosting), dan promosikan hanya dengan persetujuan. Tutup semua tab/jendela PWA lama dan buka kembali saat online. Jika versi RC1 tetap terlihat, periksa kelengkapan unggahan dan cache HTTP; jangan hapus localStorage atau seluruh cache origin. RC2 menolak file yang tidak identik dengan hash rilis. Jangan mengubah HTML/CSS/JS runtime di GitHub secara manual tanpa membuat paket dan hash baru. Lihat ROLLBACK.md. Gunakan data sintetis.
