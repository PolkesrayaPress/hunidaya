# Install & rollback | beta2 CANDIDATE
1. Backup paket beta1 SHA256 5f2c477281cd08d9e056acb792ad4aa3593936cb3d0ea671967788d93dad4f5d. Gunakan staging HTTPS dengan data sintetis, bukan data anggota nyata.
2. Unggah seluruh runtime: index.html, backup.html, sw.js, manifest.webmanifest, assets/ dan icons/. Termasuk assets/action-icons.js dan assets/action-ui.css. Tutup semua tab/installed app lama, buka kembali online, periksa versi dan cache terpasang. Jangan hapus localStorage atau semua cache origin.
3. Jalankan UAT_INTEGRATION.md. Jika regresi, pulihkan seluruh runtime beta1, tutup semua klien lama/baru, buka online dan cek versi. Tidak ada migrasi data, tidak ada penghapusan otomatis. Jangan menghapus cadangan pengguna.
