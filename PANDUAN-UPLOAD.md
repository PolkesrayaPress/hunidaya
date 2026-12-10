# HUNIDAYA 2.0.0-RC3 | GitHub WebUpload tanpa CLI
FULL: 43 file (19 assets, 4 icons, 20 root). UPDATE: 13 file dalam 2 bagian, hanya dari RC2 lengkap identik. Developer untuk arsip lokal.
1. Ekstrak ZIP, simpan FULL RC2 untuk rollback. Siapkan branch staging bukan sumber Pages produksi; branch saja tidak membuat hosting privat.
2. FULL: seret folder assets dari 01-ASSETS, icons dari 02-ICONS, lalu isi 03-ROOT termasuk .nojekyll langsung ke root. UPDATE: seret folder assets dari 01-ASSETS-UPDATE, lalu seluruh isi 02-ROOT-UPDATE ke root yang sama. Jangan unggah pembungkus atau ZIP, jangan hapus aset lain.
3. Uji staging HTTPS dengan data sintetis sesuai UAT_INTEGRATION.md. Promosikan hanya setelah persetujuan; jangan unggah data pribadi/cadangan.
4. Simpan isian, tutup tab/jendela lama dan buka online. Worker memeriksa 26 aset; periksa status perangkat di Keamanan. Jangan hapus data situs.
5. Jika gagal, pulihkan FULL RC2; jangan edit runtime tanpa regenerasi hash.
