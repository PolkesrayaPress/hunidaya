# HUNIDAYA 2.0.0-RC2 | Upload GitHub tanpa CLI
FULL: 42 file upload dalam tiga bagian (18 assets, 4 icons, 20 root). UPDATE: 13 file root dalam satu bagian, hanya dari v2.0.0-RC1 lengkap dan identik. Developer: arsip lokal.
1. Ekstrak ZIP. Simpan paket v2.0.0-RC1 sebagai rollback. Siapkan branch staging bukan sumber Pages produksi; branch saja tidak membuat hosting privat.
2. FULL: seret folder `assets` dari `01-ASSETS`, folder `icons` dari `02-ICONS`, lalu isi `03-ROOT` termasuk `.nojekyll` ke root branch yang sama. UPDATE: unggah isi `01-ROOT-UPDATE` langsung ke root. Jangan unggah pembungkus atau ZIP; jangan hapus aset lain.
3. Periksa path/hash; uji pada HTTPS terisolasi dengan data sintetis (lihat UAT_INTEGRATION.md). Promosikan hanya setelah persetujuan. Jangan unggah data peserta, hasil uji nyata, rahasia atau cadangan.
4. Tutup semua tab/jendela lama, buka online. Worker memverifikasi 25 aset. Jika versi tidak berubah, cek seluruh file; jangan hapus localStorage atau cache origin. Jangan edit runtime tanpa regenerasi hash.
5. Jika gagal, pulihkan FULL v2.0.0-RC1. Panduan dan manifest distribusi di luar batch untuk referensi lokal.
