# HUNIDAYA 2.1.0-alpha1 | GitHub WebUpload tanpa CLI
FULL: 44 file (20 assets, 4 icons, 20 root). UPDATE: 14 file (2 assets, 12 root) hanya dari RC3 lengkap identik. Developer untuk arsip.
1. Ekstrak ZIP, simpan FULL RC3 untuk rollback. Siapkan branch staging; jangan gunakan sebagai sumber Pages produksi. Branch saja tidak membuat hosting privat.
2. FULL: seret folder assets dari 01-ASSETS, icons dari 02-ICONS, lalu isi 03-ROOT termasuk .nojekyll ke root. UPDATE: seret folder assets dari 01-ASSETS-UPDATE, lalu isi 02-ROOT-UPDATE ke root yang sama. Jangan unggah ZIP atau folder pembungkus, jangan hapus aset lain.
3. Uji staging HTTPS terisolasi dengan data sintetis menurut UAT_INTEGRATION.md; promosi hanya setelah persetujuan dan gate wajib.
4. Simpan isian, tutup semua tab, buka online. Periksa Keamanan > Periksa status perangkat (27 aset). Uji mode pesawat terpisah.
5. Jika gagal, pulihkan FULL RC3; jangan hapus data situs atau edit runtime tanpa regenerasi hash.
