# Install / rollback | 1.8.0-alpha2
1. Simpan baseline 1.8.0-alpha1 SHA-256 61788cbfa3c0f9eaf4f0c0998f919f8095b0a383b89c97cf76b5b09063bdb69d. Uji staging HTTPS terisolasi, hanya data sintetis.
2. Publikasikan bersama index.html, sw.js, manifest.webmanifest, assets/ (termasuk quiz.js, readiness.js/css), icons/. Jangan hanya unggah HTML.
3. Tutup tab/PWA lama agar worker baru dapat aktif, buka kembali. Cek versi, 6 kategori, 48 soal, hasil, reset, tema, semua alat existing dan regresi Rina. Uji offline dan upgrade.
4. Bila terjadi regresi, pulihkan seluruh runtime 1.8.0-alpha1; tutup semua jendela PWA lama dan buka kembali. Jangan hapus cache seluruh origin atau localStorage. Tidak ada migrasi data. Jawaban kuis hanya selama sesi dan hilang setelah reload.
5. Deployment produksi tidak dilakukan dan bukan bagian otorisasi batch.
