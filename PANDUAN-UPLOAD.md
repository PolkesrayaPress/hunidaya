# HUNIDAYA v3.0.0-alpha1 | GitHub WebUpload tanpa CLI
FULL: 46 file (22 assets, 4 icons, 20 root). UPDATE: 13 file (2 assets, 11 root) hanya dari 2.1.0-alpha2 lengkap identik. Developer untuk arsip, tidak diunggah.
1. Ekstrak ZIP; simpan FULL baseline untuk rollback. Siapkan branch staging yang bukan sumber Pages produksi. Branch tidak otomatis menjadi hosting privat.
2. FULL: seret assets dari 01-ASSETS, icons dari 02-ICONS, isi 03-ROOT termasuk .nojekyll ke root. UPDATE: seret assets dari 01-ASSETS-UPDATE lalu isi 02-ROOT-UPDATE ke root branch sama. Jangan upload ZIP/folder pembungkus atau hapus aset lain.
3. Uji staging HTTPS dengan data sintetis sesuai UAT_INTEGRATION.md. Publikasi hanya setelah persetujuan dan gate.
4. Simpan isian, tutup seluruh tab, buka online. Keamanan > Periksa status perangkat (29 aset); uji offline terpisah.
5. Jika gagal, pulihkan FULL baseline aktual, jangan hapus data browser atau edit file tanpa regenerasi hash.
