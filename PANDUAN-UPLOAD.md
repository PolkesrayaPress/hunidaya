# HUNIDAYA 2.0.0-RC1 | Upload GitHub tanpa CLI
FULL: 42 file upload dalam tiga bagian (18 assets, 4 icons, 20 root). UPDATE: 13 file root dalam satu bagian, hanya dari RC2 lengkap yang identik. Developer: arsip lokal, tidak perlu diunggah.

## Langkah
1. Ekstrak ZIP, simpan paket RC2 sebagai rollback. Buat branch staging yang bukan sumber Pages produksi; branch saja tidak membuat hosting uji privat.
2. FULL: seret folder `assets` dari `01-ASSETS`, folder `icons` dari `02-ICONS`, lalu isi `03-ROOT` termasuk `.nojekyll` langsung ke root branch yang sama. UPDATE: unggah isi `01-ROOT-UPDATE` langsung ke root. Jangan upload folder pembungkus atau ZIP, jangan hapus file lain.
3. Periksa path dan hash, uji di staging HTTPS terisolasi menggunakan data sintetis, kemudian promosikan hanya dengan persetujuan. Jangan unggah data pengguna, rahasia atau hasil evaluasi nyata.
4. Tutup semua tab/jendela PWA lama, buka online. Jika versi lama tampil, periksa seluruh file dan cache HTTP; jangan hapus localStorage atau cache origin. SW memverifikasi 25 file runtime sebelum install. Jangan edit runtime secara manual tanpa regenerasi hash.
5. Jika gagal, gunakan FULL RC2 sesuai ROLLBACK.md. Manifest distribusi dan panduan di luar batch untuk referensi lokal.
