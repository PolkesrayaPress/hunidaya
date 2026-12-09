# Rollback 1.7.0-alpha1 ke 1.6.8
1. Simpan baseline SHA-256 `6cb3fab21d38bc823fa68469b53d3d1c9049bc441d231e763fc4c0b471f591eb`. Uji kandidat hanya pada staging HTTPS terisolasi, data sintetis.
2. Unggah seluruh runtime kandidat secara bersamaan: index.html, sw.js, manifest.webmanifest, assets/ dan icons/. Dokumen dan tests/ opsional pada hosting; jangan membuka data pribadi di repositori.
3. Jika regresi, pulihkan seluruh runtime v1.6.8 termasuk sw.js dan assets/ux.css; hapus aset planning.js dari repositori staging bila tidak dirujuk, bukan cache seluruh origin. Tutup tab/PWA lama dan buka lagi; tunggu service worker baru aktif.
4. Periksa halaman awal, tema, kamus, panduan, lima langkah, profil contoh, mode pendamping dengan data sintetis, instalasi, offline dan upgrade. Jangan menghapus localStorage/cache seluruh origin. Tidak ada migrasi schema yang ditambahkan.
5. Rollback aktual dan hosting NOT_RUN. Tidak ada deployment dilakukan.
