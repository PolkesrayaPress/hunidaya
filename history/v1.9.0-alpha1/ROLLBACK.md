# Install / rollback | 1.9.0-alpha1
1. Simpan arsip baseline 1.8.0-alpha2 SHA-256 2fe05c89f15480f9b5764e2277cb012488c1604710d8fa941d89b1dfcc4aceaf. Gunakan staging HTTPS terpisah dan profil sintetis. Tidak ada migrasi data.
2. Unggah bersama index.html, sw.js, manifest.webmanifest, seluruh assets/ termasuk mentor-guard.js, dan icons/. Tutup semua tab dan jendela PWA lama agar worker baru aktif. Jangan hapus localStorage atau cache seluruh origin.
3. UAT: dua tab versi sama, simpan A01 pada tab A, tab B harus menyembunyikan daftar lama dan menolak aksi; muat ulang B setelah menyelesaikan isian sementara. Uji simpan hampir bersamaan, duplikat, hapus, ekspor dengan consent, kegagalan storage, versi lama, browser tanpa Web Locks, tema, simulasi, quiz, dan offline/upgrade.
4. Bila regresi, pulihkan seluruh runtime 1.8.0-alpha2; tutup tab/PWA lama dan buka ulang. Data key/schema sama, jangan hapus data. Hanya cadangkan profil sungguhan dengan izin sah dan perlindungan file.
5. Tidak ada persetujuan atau tindakan deployment produksi dalam batch ini.
