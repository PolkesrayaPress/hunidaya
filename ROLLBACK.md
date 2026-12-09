# Install dan rollback | v1.9.0-RC1

1. Simpan paket dari versi yang benar-benar terpasang. Untuk baseline beta3, SHA-256 512fb2484c0ce9c1276e6c07979d8a753df6df70185f563814b1f56c22d19c8d. Cadangkan data hanya dengan izin dan perlindungan yang sah; gunakan fixture sintetis di staging.
2. Ikuti PANDUAN-UPLOAD.md. Jangan menerbitkan commit per batch langsung ke branch Pages. Periksa setiap path, gunakan paket FULL bila versi repo tidak diketahui.
3. Setelah semua batch ada pada staging, periksa UAT_INTEGRATION.md; persetujuan deployment terpisah. Tutup semua tab/jendela PWA lama dan buka ulang online setelah versi diterbitkan.
4. Jika regresi, pulihkan seluruh runtime baseline yang benar ke staging dan promosikan setelah persetujuan. Bila worker lama masih aktif, tutup seluruh klien dan buka online; jika perlu lakukan unregister hanya worker scope HUNIDAYA dengan bantuan pengelola. Jangan hapus localStorage, data anggota, file cadangan atau seluruh cache origin.
