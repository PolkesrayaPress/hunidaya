# HUNIDAYA v2.0.0-RC2 | SOP uji coba komunitas dan institusi
Status CANDIDATE. Panduan operasional usulan, belum disahkan institusi. Tidak ada kemitraan resmi yang diklaim. Kegiatan saat ini dibatasi pada data sintetis; penggunaan data nyata menunggu otorisasi, validasi domain, keamanan dan kebijakan data yang sesuai.

## 1. Tujuan dan batas
Membantu calon pembeli rumah memahami arus kas, risiko cicilan, dokumen, biaya serta cara mencari informasi resmi. Bukan pemeringkatan kredit, pemeriksaan legalitas atau persetujuan KPR. Jangan memakai status aplikasi untuk menolak layanan, menentukan kredit, atau menjanjikan rumah. FLPP/KPP tetap menggunakan model baseline v1.9.0-RC2 dengan validasi domain parsial.

## 2. Tanggung jawab
| Peran usulan | Tugas |
|---|---|
| Pemilik produk | Persetujuan rilis dan scope, penanganan temuan |
| Koordinator kegiatan | Izin kegiatan, perangkat, jadwal, kanal insiden, data minimization |
| Pendamping | Menjelaskan batas, latihan, membantu peserta, merujuk ke kanal resmi |
| Penanggung jawab data | Menetapkan akses, retensi, izin ekspor, penanganan insiden sesuai kebijakan yang disahkan |
| Reviewer domain dan keamanan | Menilai asumsi pembiayaan dan risiko; bukan otomatis peran yang sudah ditunjuk |

## 3. Alur kegiatan (contoh 60 menit, dapat disesuaikan)
| Waktu | Aktivitas | Hasil |
|---|---|---|
| 0–10 menit | Orientasi, hak menolak, batas aplikasi | Peserta memahami tujuan |
| 10–20 menit | Academy/Pedia dan profil contoh | Paham istilah dasar |
| 20–40 menit | Lima langkah, Compare, Goal dan empat skenario | Mampu membaca hasil |
| 40–50 menit | HomeCheck, CostCheck, DocCheck, kuis sesuai kategori | Mengetahui langkah persiapan |
| 50–60 menit | Diskusi tindakan, refleksi dan evaluasi agregat | Rencana belajar lanjutan |

Gunakan data contoh; peserta tidak diwajibkan menceritakan pemasukan sendiri. Untuk melatih pendamping, gunakan kode buatan yang tidak terhubung kepada orang nyata. Jangan memasukkan NIK, nomor rekening, alamat detail, foto dokumen, kata sandi atau OTP. Jelaskan biaya belum diketahui berbeda dari nol. Jangan menyebut nilai kuis sebagai kelayakan kredit.

## 4. Sebelum, selama dan setelah kegiatan
1. Sebelum: cek versi, browser, aksesibilitas, koneksi, izin, alat cadangan dan rollback. Branch staging bukan hosting privat. Uji pada origin terisolasi yang berwenang. Gunakan perangkat terkendali dan satu tab.
2. Selama: peserta boleh menolak atau berhenti. Bahas setiap hasil secara individual; jangan menampilkan data keuangan kepada kelompok. Catat masalah aplikasi dengan data sintetis. Hubungi bank/otoritas untuk ketentuan terbaru; jangan mengarang biaya atau dokumen.
3. Setelah: simpulkan pelajaran, bukan keputusan kredit. Isi [FORM_EVALUASI_PILOT.md](FORM_EVALUASI_PILOT.md) tanpa identitas. Hitung peserta yang menyelesaikan kegiatan terpisah dari yang belum. Jangan unggah hasil individu ke GitHub, AI atau grup pesan. Jangan mengekspor tanpa izin. Setiap unduhan CSV/JSON Uji pengguna meminta konfirmasi bahwa seluruh peserta terkait telah memberi izin. Konfirmasi aplikasi tidak membuktikan izin. Untuk pembacaan suara gunakan data contoh; jika suara lokal tidak tersedia, batalkan dialog apabila ragu.

## 5. Tata kelola data dan insiden
- Mode pendamping dan hasil uji memakai penyimpanan browser, belum dienkripsi oleh aplikasi. Profil berkode masih berpotensi mengidentifikasi orang. Cadangan .hunibak hanya melindungi salinan file; file JSON asli dan hasil dekripsi tidak terkunci. Tidak ada impor/pemulihan otomatis profil.
- Sebelum data nyata, tetapkan dasar/izin pemrosesan sesuai kebijakan dan hukum yang berlaku, daftar akses, tujuan, jadwal retensi dan proses penghapusan; tidak ada masa retensi resmi yang ditetapkan oleh paket ini. Jangan melakukan migrasi atau penghapusan otomatis. Pastikan ada prosedur untuk data JEJAK CICIL lama jika masih tersimpan.
- Jika insiden: hentikan pemrosesan/ekspor, batasi akses, hubungi penanggung jawab melalui kanal yang disahkan, catat waktu dan dampak secara terbatas, ikuti prosedur organisasi dan kewajiban yang berlaku. Jangan menaruh data pribadi dalam laporan bug. Jangan menghapus bukti atau seluruh data origin secara sembarangan.

## 6. Gerbang kesiapan pilot
UAT seluruh aplikasi, upgrade/offline PWA, dua tab, review ahli domain, keamanan dan persetujuan institusi belum lengkap. Gunakan [UAT_INTEGRATION.md](UAT_INTEGRATION.md) dan [SECURITY_REVIEW.md](SECURITY_REVIEW.md). Hentikan pilot yang memakai data nyata jika kontrol wajib belum terpenuhi. Status CANDIDATE bukan otorisasi publikasi maupun pilot data nyata. Checklist di menu Panduan adalah alat pengingat, bukan audit.

## Pemeriksaan perangkat RC3
Pada menu Keamanan, tekan Periksa status perangkat. Catat versi halaman, status worker, jumlah aset cache dan dukungan API tanpa data peserta. Jika pembaruan menunggu, simpan isian yang diperlukan dan tutup semua jendela aplikasi sebelum membuka kembali online. Jumlah aset lengkap tidak menggantikan pengujian mode pesawat, upgrade, dan validasi keamanan.

## Personal Home Journey (v2.1)
Pada menu Persiapan, peserta dapat memilih jadwal 30/60/90 hari dan menandai aktivitas sendiri. Gunakan contoh, jangan menilai kelayakan dari jumlah aktivitas. Ringkasan HomeCheck/DocCheck adalah laporan mandiri. Tidak ada riwayat permanen; reset Journey tidak menghapus alat lain. Tinjau kembali sebelum keputusan nyata.
