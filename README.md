<p align="center"><img src="icons/icon-192.png" alt="Logo HUNIDAYA" width="96"></p>

<h1 align="center">HUNIDAYA</h1>
<p align="center"><strong>Pahami kemampuanmu, rencanakan rumahmu.</strong><br>Asisten kesiapan pembiayaan rumah bagi pekerja berpenghasilan tidak tetap</p>
<p align="center"><img alt="Versi" src="https://img.shields.io/badge/versi-3.0.0--alpha1-FF4C2B"> <img alt="Status" src="https://img.shields.io/badge/status-CANDIDATE-orange"> <img alt="Platform" src="https://img.shields.io/badge/platform-PWA-080F1B"> <img alt="Bahasa" src="https://img.shields.io/badge/bahasa-Indonesia-329DD2"></p>
<p align="center"><a href="https://polkesrayapress.github.io/hunidaya/">Buka HUNIDAYA</a> · <a href="https://polkesrayapress.github.io/hunidaya/#panduan">Panduan</a> · <a href="https://polkesrayapress.github.io/hunidaya/#keamanan">Keamanan</a> · <a href="CHANGELOG.md">Riwayat versi</a></p>

![Lingkungan perumahan dengan pepohonan](assets/Housing.webp)

*Foto ilustrasi: [Housing.jpg](https://commons.wikimedia.org/wiki/File:Housing.jpg) oleh Awtux, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Versi WebP dari unggahan (ukuran dan format berbeda dari JPEG asli), tanpa pengeditan tambahan pada batch ini. Hero aplikasi menggunakan pemotongan visual. Bukan foto penawaran rumah subsidi. Lihat [PHOTO_LICENSE.md](PHOTO_LICENSE.md).*

> **Status:** v3.0.0-alpha1 Housing Readiness Ecosystem CANDIDATE. Prototipe independen; bukan layanan resmi bank atau persetujuan kredit. Integrasi penuh, PWA aktual dan validasi ahli belum diuji. Gunakan data sintetis sampai gate wajib terpenuhi.

**Riwayat pembaruan v2.0:** Panduan komunitas dan lembaga, checklist kesiapan di menu Panduan, [SOP pilot](SOP_PILOT.md) dan [form evaluasi agregat](FORM_EVALUASI_PILOT.md). FULL WebUpload 44 file dalam tiga bagian; UPDATE dari v2.0.0-RC3 lengkap sesuai [PANDUAN-UPLOAD.md](PANDUAN-UPLOAD.md). SHA-256 aset PWA tetap diperiksa. Tidak ada perubahan mesin finansial, palet, skema data, atau akses.


**Pembaruan RC2:** perlindungan ekspor hasil uji dan bantuan suara. Tidak mengubah format laporan, data tersimpan atau rumus. Gunakan data sintetis hingga gerbang pilot selesai.

**Pembaruan RC3:** buka Keamanan > Periksa kesiapan perangkat > Periksa status perangkat. Panel menampilkan status worker, keberadaan 27 aset di cache versi ini, petunjuk jaringan dan dukungan Web Crypto/Web Locks. Tidak mengakses data pengguna, tidak memaksa pembaruan, dan bukan bukti aplikasi berfungsi offline. Uji mode pesawat dengan data sintetis.

**Pembaruan v2.1:** buka Persiapan > Rencana perjalanan. Pilih 30, 60 atau 90 hari, ikuti empat aktivitas, dan tandai aktivitas selesai. Ringkasan HomeCheck dan DocCheck mengikuti pilihan sesi. Gunakan Goal melalui Simulasi > Alat tambahan; tidak ada penyalinan nominal atau penyimpanan riwayat. Progres bukan skor kelayakan. Reset hanya menghapus pilihan Journey. Muat ulang untuk memulai sesi baru.

## Daftar isi

1. [Tentang HUNIDAYA](#1-tentang-hunidaya)
2. [Tujuan dan pengguna](#2-tujuan-dan-pengguna)
3. [Fitur utama](#3-fitur-utama)
4. [Cara menggunakan](#4-cara-menggunakan)
5. [Metode dan keterbatasan](#5-metode-dan-keterbatasan)
6. [Desain dan aksesibilitas](#6-desain-dan-aksesibilitas)
7. [Arsitektur teknis](#7-arsitektur-teknis)
8. [Privasi dan keamanan](#8-privasi-dan-keamanan)
9. [Instalasi dan penggunaan offline](#9-instalasi-dan-penggunaan-offline)
10. [Struktur repositori](#10-struktur-repositori)
11. [Pengujian dan status rilis](#11-pengujian-dan-status-rilis)
12. [Pembaruan dan rollback](#12-pembaruan-dan-rollback)
13. [FAQ dan bantuan](#13-faq-dan-bantuan)
14. [Roadmap dan tata kelola](#14-roadmap-dan-tata-kelola)
15. [Sumber dan lisensi](#15-sumber-dan-lisensi)
16. [Tim pengembang](#16-tim-pengembang)

## 1. Tentang HUNIDAYA

HUNIDAYA adalah aplikasi web ringan untuk membantu calon pembeli rumah memahami kesiapan dokumentasi, ketahanan keuangan, dan syarat awal program pembiayaan. Berbeda dari simulasi cicilan sederhana, aplikasi menggunakan catatan enam bulan serta skenario pendapatan menurun dan pengeluaran berat. Pengguna mendapatkan gambaran kondisi dan rencana persiapan, bukan prediksi keputusan bank.

Gagasan dikembangkan oleh Tim Polkesraya untuk BTN Housingpreneur Batch 3. Penyebutan program dan bank tidak berarti terdapat kemitraan resmi, persetujuan, sertifikasi atau dukungan dari penyelenggara. Konsep awal mendokumentasikan rencana model B2B2C dan pilot dengan pendamping; keduanya masih rencana, bukan layanan berbayar aktif.

## 2. Tujuan dan pengguna

| Pengguna | Kebutuhan yang ditangani |
|---|---|
| Pedagang, pekerja lepas, pekerja musiman | Memahami kondisi arus kas yang berubah dari bulan ke bulan |
| Calon pembeli rumah pertama | Membandingkan simulasi, menyiapkan dokumen dan menabung |
| Koperasi, komunitas atau pendamping | Mendampingi pengguna dengan persetujuan dan profil berkode |
| Tim pengembang/evaluator | Menguji pengalaman penggunaan dengan data sintetis, menelusuri versi dan keterbatasan |

Tujuan pembelajaran: membedakan kecocokan syarat awal dari kemampuan membayar, memahami risiko defisit, mengenali dokumen yang perlu disiapkan, dan menyusun langkah selanjutnya. Aplikasi tidak menggantikan penasihat keuangan, bank, ataupun verifikasi SLIK oleh pihak berwenang.

## 3. Fitur utama

| Fitur | Kegunaan |
|---|---|
| Beranda | Pengenalan manfaat, mulai dengan isian sendiri atau contoh |
| Profil dan rumah | Lokasi, harga, umur, dokumen awal, tabungan, sewa/kos |
| Catatan keuangan | Pemasukan bersih, pengeluaran, tabungan, jenis bukti selama enam bulan |
| Ketahanan cicilan | Sisa kas normal, skenario ekstrem gabungan, penurunan pendapatan |
| Harga rumah aman | Batas harga menurut aturan model, bukan penawaran pasar |
| Rencana menuju Aman | Eksplorasi harga, tenor, uang muka dan target tabungan |
| Kecocokan program | Pemeriksaan awal FLPP/KPP terpisah dari status finansial |
| Indeks kesiapan dokumentasi | Penilaian kelengkapan catatan dan bukti, bukan credit scoring |
| Ringkasan dan ekspor | Cetak, teks, JSON, berbagi, QR dengan persetujuan yang berlaku |
| Rencana 30 hari | Langkah persiapan, daftar tugas dan kalender ICS |
| Compare (Langkah 3) | Bandingkan 2–3 harga rumah dengan asumsi FLPP dan profil yang sama |
| Goal (Langkah 3) | Target tabungan, kekurangan, persentase terkumpul, perkiraan waktu |
| Empat kondisi | Bulan normal, bulan terburuk tercatat, ekstrem gabungan, penurunan pemasukan |
| Kamus istilah | 114 istilah dalam 8 kategori, pencarian multi-kata, contoh dan bantuan kontekstual |
| Bacakan hasil | Ringkasan suara jika layanan perangkat mendukung |
| Mode pendamping | Simpan profil berkode, lihat rekap, ekspor CSV/JSON atas persetujuan, hapus profil |
| Uji pengguna | Kuesioner sebelum/sesudah, kemudahan, komentar dan ekspor dengan kode serta versi |
| Demo | Contoh Bu Rina dan alur demonstrasi |
| Panduan dan keamanan | Lima langkah, fitur tambahan, 16 topik Academy, 8 FAQ, sumber resmi dan keamanan |
| HomeCheck | 12 butir pemeriksaan rumah, tiga status, bukan verifikasi legalitas |
| CostCheck | 17 pos biaya awal/bulanan, jumlah diketahui dan informasi belum lengkap |
| DocCheck | 12 butir persiapan dokumen, tanpa unggah data pribadi |
| Quiz | 48 pertanyaan dalam 6 kategori, pembahasan, bukan skor kredit |
| Tema terang/gelap dan PWA | Preferensi tampilan, pemasangan dan cache offline pada browser yang mendukung |

### Ringkasan pendampingan (v1.9.0-alpha3)

Buka Simulasi > Alat tambahan > Mode pendamping. Ringkasan dihitung dari profil tersimpan pada perangkat dan menampilkan kemampuan bayar FLPP dan KPP secara terpisah. Gunakan filter program/status atau kebutuhan tindak lanjut (data, defisit bulan normal, sisa cadangan nol/negatif, dokumentasi). Satu profil dapat dihitung pada beberapa kebutuhan. Skor dokumentasi di bawah 75 menunjukkan aspek laporan mandiri belum penuh menurut model, bukan hasil verifikasi bank. Tidak ada skor kredit gabungan, rekam jejak perubahan, penyimpanan baru, atau pengiriman data. Filter hanya mengubah daftar; ekspor dan hapus semua tetap mencakup seluruh profil, dengan persetujuan existing. Jika ada konflik, ikuti instruksi muat ulang; jika profil rusak, jangan hapus storage.

## 4. Cara menggunakan

1. Buka beranda. Untuk belajar tanpa data pribadi, pilih **Coba contoh dulu**. Untuk simulasi pribadi setelah memahami batas aplikasi, pilih **Mulai dengan data saya**. Jangan gunakan data nyata dalam pengujian kandidat.
2. Pada **Profil dan rumah**, tentukan harga, wilayah, umur, tabungan dan jawaban syarat awal. Isi sewa/kos dengan benar agar tidak dihitung ganda saat pindah rumah.
3. Pada **Catatan keuangan**, isi enam bulan pemasukan bersih (setelah modal usaha), pengeluaran, tabungan dan bukti yang dimiliki. Jangan memasukkan nilai tebakan atau menganggap data yang tidak diketahui sebagai nol.
4. Pada **Cek kemampuan bayar**, perhatikan uang muka, tenor, biaya awal, pengeluaran rumah baru, skenario pendapatan turun, serta keterbatasan cadangan. Bandingkan harga dan rencana menuju Aman.
5. Pada **Pilihan pembiayaan**, lihat syarat awal FLPP/KPP serta kemampuan membayar secara terpisah. Konfirmasikan ketentuan aktual dengan bank.
6. Pada **Ringkasan kesiapan**, baca hasil dan langkah 30 hari. Berikan persetujuan sebelum tindakan ekspor yang memerlukannya; periksa isi dan tujuan sebelum berbagi.

**Navigasi:** `#beranda`, `#panduan`, `#keamanan`, `#persiapan`, `#app`; demo `#demo` dan `?demo=1`. Dalam simulasi tersedia lima langkah dan bagian Cara hitung dan sumber. Tema dapat diganti melalui tombol pada header. Mode pendamping serta uji pengguna berada pada Alat tambahan.

### Penggunaan pendamping dan uji pengguna

**Versi 1.9.0-alpha1:** gunakan satu tab saat mendampingi. Jika penyimpanan berubah di tab lain, daftar lama tidak lagi ditampilkan dan tindakan simpan, buka, hapus serta ekspor ditahan. Muat ulang setelah menyelesaikan isian yang masih diperlukan. Web Locks mengoordinasikan penulisan antar-tab yang memakai versi ini jika browser mendukungnya; jika tidak, pemeriksaan snapshot tetap dipakai tetapi tidak menjamin penulisan serentak. Tidak ada perubahan kunci atau schema data, enkripsi, akun, riwayat anggota atau pengumpulan baru. Uji dengan data sintetis sebelum pilot.

Jelaskan tujuan, data yang disimpan, dan siapa yang dapat mengakses perangkat sebelum meminta izin. Gunakan kode anggota, bukan identitas lengkap. Simpan, buka kembali, atau hapus profil melalui Mode pendamping. Kode yang sudah terpakai membutuhkan konfirmasi sebelum penggantian. Persetujuan ekspor diminta tersendiri. Ekspor CSV/JSON Uji pengguna meminta persetujuan setiap kali, dengan pemeriksaan snapshot sebelum dan sesudah dialog. File memuat kode dan komentar, tidak otomatis terenkripsi. Uji pengguna berisi lima pertanyaan sebelum dan sesudah, penilaian kemudahan serta isian singkat. Data mentah evaluasi bukan materi publik dan tidak perlu diunggah ke repositori. Gunakan kode dan data sintetis dalam pengujian teknis.

## 5. Metode dan keterbatasan

**Indikator baru:** Jika pemasukan berhenti, berapa bulan penuh sisa tabungan setelah biaya awal dapat menutup pengeluaran dan cicilan? Angka memakai rata-rata pengeluaran, sewa yang berhenti, biaya rumah baru, cadangan perbaikan, dan cicilan tertinggi untuk KPP, tanpa SBUM. Tidak mengubah status model. Jika cadangan tidak positif, tidak ada cadangan tersisa. Bila kurang dari satu bulan, tampilkan demikian. Baca [DOMAIN_VALIDATION.md](DOMAIN_VALIDATION.md) untuk hasil pencocokan harga/SBUM terhadap Kepmen PKP 1722/KPTS/M/2026, batas penawaran bank, dan validasi domain yang masih terbuka.


HUNIDAYA memberikan tiga hasil independen:

| Hasil | Arti |
|---|---|
| Kesiapan dokumentasi | Indikator catatan, bukti, kebiasaan menabung dan dokumen dasar |
| Ketahanan finansial | Status Aman, Waspada atau Berisiko menurut asumsi model |
| Kecocokan program | Syarat awal program menurut isian, bukan keputusan bank |

Untuk cicilan anuitas, bentuk dasar perhitungan adalah `P × r / (1 - (1 + r)^(-n))`, dengan pokok pinjaman P, bunga per periode r dan jumlah periode n. Rincian biaya, parameter produk, sisa kas dan penilaian mengikuti mesin hitung existing di `index.html`. Skenario ekstrem menggabungkan pemasukan minimum dan pengeluaran maksimum, yang dapat berasal dari bulan berbeda; ini bukan satu bulan aktual. Model juga menguji penurunan pemasukan (default 20%). Status dihitung konservatif tanpa mengandalkan SBUM yang belum pasti. KPP memakai dua masa bunga dengan asumsi pascasubsidi yang dapat diatur. Batas FLPP, KPP, tenor, usia dan wilayah harus dicek kembali terhadap aturan resmi yang berlaku.

**Batas penting:** kebijakan cadangan pada mesin existing masih perlu validasi, termasuk kemungkinan status Aman saat cadangan nol bila skenario model tidak defisit. Klasifikasi tidak menjamin kemampuan membayar saat kejadian di luar model. Angka harga aman dapat jauh lebih rendah dari harga rumah di pasar. Penghasilan, dokumen, SLIK, suku bunga, syarat dan persetujuan akhir tetap diperiksa bank.

### Contoh pembelajaran

Profil Bu Rina adalah data simulasi, bukan pengguna nyata. Pitch deck mencatat contoh rumah Rp182 juta, estimasi cicilan FLPP sekitar Rp1.189.108, sisa kas normal sekitar Rp160.892, dan skenario ekstrem gabungan sekitar minus Rp1.439.108. Angka ini adalah ilustrasi dari baseline, bukan hasil uji domain baru atau jaminan. Parameter dan hasil finansial tidak diubah pada v1.6.8.

### Alat tambahan Financial Intelligence (Langkah 3)

- **Empat kondisi:** bulan terburuk tercatat adalah minimum dari enam sisa kas bulanan berpasangan setelah biaya rumah dan angsuran. Ekstrem gabungan tetap dihitung dari pemasukan minimum dan pengeluaran maksimum; tidak mesti satu bulan aktual. KPP menggunakan pembayaran tertinggi sesuai mesin lama. Status model tetap sama. Cadangan tidak positif diberi peringatan tambahan pada tampilan simulasi.
- **Compare:** buka panel Bandingkan pilihan rumah (FLPP), isi harga A dan B, C opsional. Hasil mencakup cicilan, dana awal, sisa tabungan, sisa kas normal, aktual dan ekstrem. Biaya lain, tenor, DP, profil dan batas wilayah mengikuti model existing; tidak ada pemilihan otomatis, tidak menilai syarat kredit. Hasil hilang saat input utama berubah. Harga pembanding tidak mengubah profil.
- **Goal:** isi target dana, tabungan khusus rumah dan jumlah menabung per bulan. Contoh Rp15 juta, Rp3 juta dan Rp500 ribu menghasilkan kekurangan Rp12 juta dan 24 bulan. Tidak memperhitungkan inflasi, bunga atau kejadian tidak terduga. Rp0 per bulan dengan kekurangan positif tidak menghasilkan estimasi waktu. Kosong bukan nol.
- Kedua alat hanya dalam memori halaman; tidak menambah penyimpanan, ekspor atau jaringan. Reset panel secara manual, atau saat profil contoh/baru/pendamping dibuka. Hasil tidak disertakan dalam ekspor existing. Kolom CSV pendamping lama `bulan_terendah` tetap dipertahankan untuk kompatibilitas dan bermakna **skenario ekstrem gabungan**, bukan bulan nyata.
- Batas harga dan syarat tetap parameter baseline; bukan data resmi terkini yang dijamin. Rujukan awal: [BP Tapera FLPP](https://www.tapera.go.id/kpr-flpp/), [Permen PKP 13/2025](https://jdih.pkp.go.id/produk-hukum/permen-13-2025), [Permen PKP 2/2026](https://jdih.pkp.go.id/produk-hukum/permen-2-2026). Validasi pasal, parameter wilayah, tenor dan review ahli masih tertunda. Gunakan kandidat hanya untuk evaluasi sintetis.

## 6. Desain dan aksesibilitas

Antarmuka mengutamakan pengguna awam: halaman pengenalan terpisah, label langkah pada navigasi mobile, bahasa sehari-hari, bantuan istilah, serta isian per bulan pada layar kecil. Palet existing: navy `#080F1B`, azure `#329DD2`, vermilion `#FF4C2B`, permukaan terang dan mode gelap `#101828`. Header dan hero tetap navy; merah existing diperluas pada tombol aksi utama, menu aktif, judul, nomor langkah, kartu dan footer. Biru dipertahankan sebagai aksen sekunder, warna informasi dan identitas. Status finansial dan chart tidak diubah; mode gelap tetap menggunakan #101828. Warna ini merupakan palet HUNIDAYA dari source awal dan pitch deck, bukan klaim standar merek BTN resmi. Preferensi tema disimpan lokal jika penyimpanan tersedia. Google Fonts memakai fallback sistem bila font jaringan tidak tersedia. Foto hero lokal dan atribusi ditampilkan bersama. Footer memuat tiga pengembang di kiri pada halaman publik serta simulasi, mengikuti alur dokumen agar tidak menutup formulir. Pengujian aksesibilitas menyeluruh dan lintas perangkat belum selesai.

## 7. Arsitektur teknis

HTML, CSS dan JavaScript tanpa framework tambahan; PWA dengan manifest, ikon dan service worker. Tidak ada backend aplikasi, akun, database pusat, API AI berbayar atau proses build wajib.

```mermaid
flowchart TD
  A[Beranda dan panduan] --> B[Simulasi lima langkah]
  B --> C[Validasi input dan mesin hitung lokal]
  C --> D[Kesiapan dokumentasi]
  C --> E[Ketahanan keuangan]
  C --> F[Syarat awal program]
  D --> G[Ringkasan dan rencana persiapan]
  E --> G
  F --> G
  G --> H[Ekspor atas persetujuan]
  B --> I[Mode pendamping dan uji pengguna]
  I --> J[LocalStorage browser]
  K[Service worker] --> L[Cache aset PWA dalam scope]
```

| Komponen | Tanggung jawab |
|---|---|
| `index.html` | UI existing, halaman publik, domain finansial, pengelolaan profil, demo dan ekspor |
| `assets/ux.css` | Layout, tema dan responsivitas termasuk footer |
| `assets/planning.js` | Fungsi perencanaan lokal dan UI alat Compare/Goal |
| `assets/ux.js` | Navigasi fragmen, preferensi tema, pintasan dan fallback foto |
| `sw.js` | Cache shell dan aset lokal, namespace per scope pemasangan |
| `manifest.webmanifest` | Identitas dan konfigurasi pemasangan PWA |
| `assets/Housing.webp` | Foto hero lokal dengan atribusi CC BY 4.0 |

Isian utama berada dalam memori selama sesi dan tidak dijanjikan bertahan setelah reload. Data pendamping: `hunidaya.dampingan.v1`. Data uji: `hunidaya.uji.v1` (migrasi dari `jejakcicil.uji.v1` existing). Preferensi tema: `hunidaya.ui.theme.v1`. Nama kunci dan schema tidak diubah dalam batch ini.

## 8. Privasi dan keamanan

Perhitungan berlangsung dalam browser. Data profil berkode dan jawaban uji yang disimpan masih dapat bersifat pribadi. Tidak ada enkripsi khusus aplikasi atau login yang melindungi localStorage. Jangan gunakan perangkat bersama untuk data nyata; gunakan kunci layar, persetujuan, minimisasi data, dan hapus profil/hasil uji serta berkas unduhan saat tidak dibutuhkan.

Foto hero dilayani dari paket yang sama, bukan hotlink Wikimedia. Font Google masih dapat menerima permintaan eksternal; penyedia hosting/font dapat memperoleh informasi teknis jaringan. Tautan atribusi atau referensi mengarah keluar jika dibuka. Fitur suara mengutamakan suara Indonesia yang dilaporkan lokal; suara yang tidak dipastikan lokal meminta persetujuan setiap kali dan dapat menggunakan jaringan. Penanda lokal bukan jaminan mutlak. Ekspor, clipboard, kalender, QR, cetak dan berbagi melibatkan aplikasi lain; hasil berada di luar kendali HUNIDAYA setelah dibagikan. Jangan menyertakan NIK, rekening, kata sandi atau slip gaji. Tidak ada kemampuan penghapusan data jarak jauh.

Hardening existing mencakup isolasi cache per scope, penghindaran tabrakan kode profil, persetujuan ekspor dan penanganan gagal simpan pendamping. Risiko perangkat bersama, konflik dengan tab lama atau browser tanpa Web Locks, fitur suara serta modul uji pengguna masih memerlukan pengujian lebih lanjut. Penguncian antar-tab belum diverifikasi melalui browser nyata. Tidak ada klaim kepatuhan hukum atau audit independen. Baca [halaman keamanan](https://polkesrayapress.github.io/hunidaya/#keamanan).

### Lindungi file cadangan (baru)

Buka Keamanan > Lindungi file cadangan, atau `backup.html`. Pilih file JSON hasil ekspor Mode pendamping atau Uji pengguna yang sah. Gunakan frasa sandi unik 12–128 karakter, ulangi, beri persetujuan, proses, lalu unduh file `.hunibak`. Buka kembali file tersebut dengan pilihan Buka salinan cadangan dan frasa sandi yang sama; hasilnya JSON identik, **bukan impor atau pemulihan otomatis ke aplikasi**. Gunakan data sintetis selama evaluasi. Jangan hapus file asli sebelum verifikasi. JSON asli dan hasil buka tetap tidak terenkripsi. Tidak ada pemulihan frasa sandi; simpan terpisah di tempat aman. Format memakai Web Crypto AES-256-GCM, PBKDF2-HMAC-SHA256 600.000 iterasi, salt dan IV acak per file. Memerlukan konteks aman, dukungan browser, serta cache yang telah berhasil dipasang jika offline. Halaman tidak memuat aset eksternal atau memakai localStorage; tema mengikuti sistem dan dapat diganti selama sesi. Batas 2 MiB JSON. Enkripsi data browser, migrasi, dan riwayat pendamping belum diterapkan. Lihat [threat model](THREAT_MODEL_BACKUP.md).

## 9. Instalasi dan penggunaan offline

### Empat alat persiapan rumah

Pilih **Persiapan** di header. HomeCheck dan DocCheck mencatat status setiap butir; reset masing-masing tanpa memengaruhi alat lain. CostCheck menjumlahkan biaya awal dan bulanan secara terpisah. Kosong berarti belum diketahui, nol berarti tidak ada biaya yang telah dipastikan. Jangan menghitung tanda jadi atau biaya lain dua kali. Quiz menyediakan enam kategori dengan delapan soal masing-masing. Pilih kategori atau Semua kategori, jawab, lalu tekan **Periksa jawaban** untuk melihat jumlah benar, belum tepat, belum dijawab, nilai dari 100 dan pembahasan. Pindah kategori mempertahankan pilihan selama sesi; reset hanya mengulang pilihan kategori aktif (Semua kategori mengulang seluruh soal). Skor dihitung dari seluruh soal pada pilihan aktif, bukan hanya yang dijawab. Jawaban dan nilai kuis tidak tersimpan setelah reload. Lihat [bank soal](QUIZ_BANK.md). Semua alat baru bersifat edukatif, tanpa simpan permanen, ekspor, akun atau perubahan data simulasi. Konfirmasikan syarat dan biaya kepada pihak berwenang.

### GitHub Pages

Gunakan branch staging yang tidak menjadi sumber publikasi Pages. Selesaikan semua batch di branch tersebut, periksa struktur dan uji di lingkungan HTTPS terisolasi, lalu lakukan promosi ke branch Pages hanya setelah persetujuan pemilik. Mode upload ini tidak membutuhkan CLI, npm atau GitHub Desktop. Jika baseline repo tidak diketahui, gunakan FULL-WebUpload, bukan UPDATE.

1. Cadangkan versi yang sedang terpasang; uji kandidat di origin staging HTTPS yang terisolasi menggunakan data sintetis. Jangan memakai origin produksi bersama untuk data percobaan.
2. Ekstrak paket **FULL-WebUpload** dan ikuti [PANDUAN-UPLOAD.md](PANDUAN-UPLOAD.md). Unggah tiga bagian secara berurutan ke root branch staging yang sama: `assets/`, `icons/`, kemudian file root. Jangan unggah ZIP atau folder pembungkus batch. Paket developer lengkap tidak wajib diunggah.
3. Periksa semua path di branch staging. Jangan mengalihkan pengaturan Pages produksi ke branch staging. Untuk UAT gunakan origin HTTPS uji terpisah yang sudah diotorisasi. Setelah UAT dan persetujuan pemilik, gabungkan seluruh batch sekaligus ke branch sumber Pages existing.
4. Buka alamat staging, cek versi, foto, footer, panduan, keamanan, kedua tema, kelima langkah simulasi serta fitur pendamping. Promosi produksi hanya atas keputusan pemilik dan setelah gate wajib dipenuhi.

### Pasang di ponsel

- Android (Chrome atau browser yang mendukung): buka URL HTTPS, pilih **Instal aplikasi** atau **Tambahkan ke layar utama** bila tersedia.
- iPhone (Safari): buka URL HTTPS, **Bagikan > Tambahkan ke Layar Utama** bila tersedia.

PWA membutuhkan HTTPS atau localhost, service worker aktif dan precache berhasil. Setelah membuka aplikasi online, uji mode pesawat dan buka kembali. Hero WebP, ilustrasi fallback, CSS, JS, manifest dan ikon masuk daftar cache. Font atau suara yang bergantung jaringan mungkin tidak tersedia. Membuka HTML dari folder lokal dapat menampilkan aplikasi tetapi tidak membuktikan instalasi PWA. Offline aktual kandidat belum diuji.

## 10. Struktur repositori

Paket WebUpload berisi 28 file runtime dan 16 dokumen/marker. Struktur utama: root berisi `index.html`, `backup.html`, `sw.js`, `manifest.webmanifest`, `.nojekyll` dan dokumen publik; `assets/` berisi 20 file dan `icons/` berisi 4 file. Daftar lengkap path dan hash ada di `MANIFEST-DISTRIBUSI.json` (di luar batch upload). Pohon di bawah menggambarkan struktur paket developer, termasuk sebagian dokumen teknis yang tidak wajib diunggah.

```text
hunidaya/
├── index.html
├── backup.html
├── sw.js
├── manifest.webmanifest
├── assets/
│   ├── ux.css
│   ├── ux.js
│   ├── reserve.js
│   ├── test-store.js
│   ├── action-icons.js
│   ├── action-ui.css
│   ├── mentor-guard.js
│   ├── mentor-dashboard.js
│   ├── mentor-dashboard.css
│   ├── backup-crypto.js
│   ├── backup-ui.js
│   ├── backup.css
│   ├── quiz.js
│   ├── readiness.js
│   ├── readiness.css
│   ├── device-check.js
│   ├── journey.js
│   ├── planning.js
│   ├── Housing.webp
│   └── hero-fallback.svg
├── icons/
│   ├── icon-192.png
│   ├── icon-512.png
│   ├── maskable-512.png
│   └── apple-touch-icon.png
├── README.md
├── PHOTO_LICENSE.md
├── CHANGELOG.md
├── TEST_REPORT.md
├── RELEASE_MANIFEST.json
├── SPEC_v1.8.0.md
├── SPEC_v1.9.0-alpha1.md
├── SPEC_v1.9.0-alpha2.md
├── SPEC_v1.9.0-alpha3.md
├── SPEC_v1.9.0-beta1.md
├── SECURITY_REVIEW.md
├── PEDIA_114.md
├── UAT_INTEGRATION.md
├── THREAT_MODEL_BACKUP.md
├── SPEC_v1.8.0-alpha2.md
├── QUIZ_BANK.md
├── DOMAIN_VALIDATION.md
├── GRAPH_REPORT.md
├── tests/
└── ROLLBACK.md
```

Seluruh berkas runtime di atas harus diterbitkan bersamaan. WebUpload hanya memuat runtime dan dokumen pendamping publik yang dipakai README; riwayat `history/`, skrip `tests/`, spesifikasi dan graph internal disimpan di paket developer. Rujukan bukti internal pada laporan teknis dapat diperiksa di paket developer. Dokumentasi tidak perlu masuk precache. Tidak ada database pengguna, kredensial, atau data penelitian mentah dalam paket ini. Badge README menggunakan layanan Shields.io jika GitHub merendernya; bukan dependensi runtime aplikasi.

## 11. Pengujian dan status rilis

### Perbaikan UI dan Pedia beta2

- Ikon lokal pada tombol dan tautan aksi statis/dinamis, perubahan warna saat hover, tanpa garis bawah. Fokus keyboard tetap terlihat.
- 114 istilah ditulis ulang dalam paragraf 50–59 kata, dengan contoh dan kaitan. Lihat [PEDIA_114.md](PEDIA_114.md).
- Palet dan mesin finansial lama tetap dipertahankan. Pengujian browser terisolasi, bukan aplikasi penuh.

### Perbaikan integrasi beta1 (historis)

- Worker melayani HTML, halaman cadangan dan aset shell dari cache versi yang sama. Pembaruan tidak memaksa aktivasi saat tab lama masih terbuka. Jika cache hilang, pesan 503 tampil alih-alih mencampur versi. Tutup semua jendela aplikasi, buka kembali saat online; jika masih gagal, minta pengelola melakukan unregister worker khusus scope aplikasi dan reload. Jangan hapus seluruh data situs. Pemasangan saat berkas di server belum konsisten tetap berisiko; publikasi harus satu paket.
- Uji pengguna menyimpan setiap perubahan tahap sebelum memperbarui state atau menyatakan sukses. Jika penyimpanan gagal atau snapshot sudah berubah, tidak ada penulisan yang disengaja ke data lama. Gunakan satu tab; pemeriksaan snapshot bukan penguncian atomik. Kode peserta di-escape, skor lama divalidasi. Data tidak terbaca tidak otomatis dihapus.
- Data JEJAK CICIL lama, bila ada, hanya dibaca sebagai fallback jika kunci HUNIDAYA belum ada. Simpan atas tindakan pengguna menulis format HUNIDAYA existing; kunci lama tidak dihapus otomatis. Hapus hasil aktif tidak menghapus salinan lama; penghapusan menyeluruh perlu bantuan pengelola dan izin pengguna. Jangan hapus data atau cache origin bersama.
- Jangan masukkan informasi pribadi dalam komentar uji. Data pendamping dan uji pada browser masih tanpa enkripsi khusus aplikasi; file cadangan terenkripsi hanya melindungi salinan yang dibuat.

Lihat [UAT_INTEGRATION.md](UAT_INTEGRATION.md) untuk langkah pengujian end-to-end dan [SECURITY_REVIEW.md](SECURITY_REVIEW.md) untuk risiko tersisa.


**Untuk hasil kandidat 3.0.0-alpha1, baca [TEST_REPORT.md](TEST_REPORT.md).** Angka dan catatan versi sebelumnya adalah historis, bukan kelulusan kandidat ini.

Kandidat RC1 sebelumnya memakai POLKESRAYA AI ENGINEERING v2.1-alpha1 dengan scope koreksi jarak ikon dan teks, penghapusan kalimat teknis pada hero, serta distribusi per folder. Pengujian integrasi penuh belum dijalankan. Tidak ada penambahan fitur bisnis, perubahan skema data, kuis, mesin klasifikasi finansial atau palet dasar. Mesin hitung, parameter regulasi, fitur, kunci penyimpanan dan ikon dipertahankan. [TEST_REPORT.md](TEST_REPORT.md) memuat bukti aktual kandidat ini. [RELEASE_MANIFEST.json](RELEASE_MANIFEST.json) memuat hash file runtime. PASS dari versi lama adalah bukti historis, bukan kelulusan kandidat ini.

| Uji penerimaan staging | Kriteria |
|---|---|
| Beranda dan foto | Foto lokal tampil, atribusi terbaca, tidak ada request gambar Wikimedia |
| Footer | Ketiga nama benar, kiri bawah, tidak menutupi konten pada mobile |
| Tema | Foto dan footer terbaca pada terang dan gelap; pilihan bertahan setelah reload |
| Navigasi | Panduan, keamanan, persiapan, simulasi dan demo tetap berfungsi |
| Persiapan | Journey 30/60/90 hari, empat alat, validasi biaya, status checklist, reset, kuis dan pembahasan |
| Regresi | Profil Bu Rina, FLPP/KPP, harga aman, ekspor dan pendamping tidak berubah |
| Instalasi PWA | Cache baru, mode pesawat, pembaruan dari v1.9.0-alpha3, rollback dan preservasi data |
| Keamanan | Persetujuan ekspor, data sintetis, pengujian akses perangkat dan penyimpanan |
| Cadangan file | Enkripsi dan buka kembali file sintetis identik, salah sandi/korup ditolak, tanpa perubahan data aplikasi |

Domain pembiayaan, pengujian browser penuh, aksesibilitas, offline, multi-tab, upgrade dan rollback nyata masih harus dituntaskan sebelum STABLE. Status kandidat bukan izin deployment.

### Bukti historis dari pitch deck

Slide 4 melaporkan uji awal enam pengguna dengan data sendiri, skor pemahaman penilaian diri 1,8 menjadi 4,1 pada skala lima. Slide 2 melaporkan uji sensitivitas 1.000 profil sintetis. Dokumen persiapan juri menyebut 88 tes otomatis. Data mentah dan suite historis tidak terdapat dalam paket ini; hasil tersebut tidak diverifikasi ulang dan tidak membuktikan dampak pada populasi, persetujuan KPR atau penurunan kredit macet.

## 12. Pembaruan dan rollback

Untuk pembaruan, pertahankan salinan rilis lama, unggah aset secara konsisten, dan naikkan versi cache saat runtime berubah. Tutup semua tab/jendela PWA lama agar worker baru dapat aktif sesuai siklus browser. Jangan menghapus seluruh Cache Storage atau localStorage origin bersama. Data pendamping dan uji perlu dicadangkan hanya dengan izin yang sah dan perlindungan file.

Bila kandidat gagal, kembalikan seluruh runtime v2.0.0-RC3 yang tepat (atau baseline yang benar-benar terpasang sebelum upgrade), tutup tab lama dan verifikasi pembaruan serta data dengan fixture sintetis. Jangan kembali ke worker v1.6.2 yang memiliki risiko penghapusan cache lintas aplikasi. Lihat [ROLLBACK.md](ROLLBACK.md).

## 13. FAQ dan bantuan

| Pertanyaan | Jawaban |
|---|---|
| Apakah status Aman berarti KPR pasti diterima? | Tidak. Status mengikuti model dan asumsi simulasi; keputusan bank terpisah. |
| Apakah harus memiliki akun? | Tidak. Aplikasi berjalan di browser tanpa akun aplikasi. |
| Apakah rumah pada foto merupakan rumah subsidi? | Tidak ada klaim demikian. Foto hanya ilustrasi. |
| Apakah bisa dipakai tanpa internet? | Dirancang bisa setelah cache berhasil dipasang; uji mode pesawat terlebih dahulu. |
| Mengapa versi lama masih muncul? | Worker lama mungkin masih aktif; tutup seluruh tab/jendela lama, buka lagi dan cek versi. Jangan hapus semua data origin. |
| Apakah data otomatis tersimpan? | Isian simulasi utama tidak dijanjikan bertahan setelah reload. Profil pendamping, hasil uji dan tema menggunakan penyimpanan lokal sesuai fungsi. |
| Apakah data aman jika perangkat dipinjam? | Tidak dijamin. Gunakan perangkat pribadi, minimisasi data dan hapus saat selesai. |
| Bagaimana melaporkan bug? | Gunakan kanal pengelola proyek atau Issues repositori jika tersedia. Sertakan versi, browser, langkah, hasil aktual/harapan, dan screenshot yang telah disamarkan. Jangan sertakan data keuangan nyata. |

## 14. Roadmap dan tata kelola

Untuk pelaksanaan latihan komunitas, baca [SOP pilot](SOP_PILOT.md) dan [form evaluasi agregat](FORM_EVALUASI_PILOT.md). Panduan di aplikasi tidak menambah penyimpanan data. Belum ada persetujuan pilot institusi atau validasi penuh.

| Versi | Ruang lingkup | Status |
|---|---|---|
| 1.6.2 | Baseline PWA | Historis |
| 1.6.3 | Engineering Hardening | Kandidat historis |
| 1.6.4 | User Experience: beranda, panduan, keamanan, tema | Kandidat historis |
| 1.6.5 | README lengkap, foto lokal, kredit tim | CANDIDATE |
| 1.6.6 | Pemulihan palet navy, biru dan merah | CANDIDATE |
| 1.6.7 | Perluasan aksen merah existing pada antarmuka terang dan gelap | CANDIDATE |
| 1.7.0-beta1 | Financial Validation: indikator cadangan tanpa pemasukan, rujukan regulasi | CANDIDATE |
| 1.7.0-alpha1 | Financial Intelligence: empat skenario, Compare, Goal | CANDIDATE |
| 1.6.8 | Literacy Edition: 114 istilah, 16 topik tambahan, 8 FAQ | CANDIDATE |
| 1.7 | Financial Intelligence: definisi skenario, cadangan, validasi parameter | Usulan |
| 1.8.0-alpha1 | Home Ownership Readiness: HomeCheck, CostCheck, DocCheck, Quiz | CANDIDATE |
| 1.9.0-alpha2 | Privacy Hardening: salinan file ekspor terenkripsi | CANDIDATE |
| 1.9.0-alpha3 | Mentoring Dashboard: ringkasan terpisah, kebutuhan tindak lanjut dan filter | CANDIDATE (historis) |
| 1.9.0-beta1 | Integration & Security Validation: cache konsisten, simpan sesi tervalidasi | CANDIDATE |
| 1.9.0-beta2 | UI & Pedia Regression: ikon, hover, tanpa garis bawah, 114 definisi diperluas | CANDIDATE (historis) |
| 1.9.0-beta3 | GitHub WebUpload: paket per folder, manifest distribusi, pemeriksaan reassembly | CANDIDATE (historis) |
| 1.9.0-RC1 | UI Polish: jarak ikon, kalimat hero, verifikasi navigasi terisolasi | CANDIDATE |
| 1.9.0-RC2 | Verifikasi hash aset saat instalasi PWA, distribusi per folder | CANDIDATE |
| 1.9.0-alpha1 | Community & Mentoring: pemeriksaan konflik tab | CANDIDATE (historis) |
| 1.8.0-alpha2 | Quiz & Literacy Expansion: 48 soal, 6 kategori | CANDIDATE (historis) |
| 1.9 | Pendamping, privasi, evaluasi | Usulan |
| 2.0.0-RC1 | Institutional Edition: panduan, checklist, SOP dan evaluasi agregat | CANDIDATE (historis) |
| 2.0.0-RC2 | Persetujuan ekspor Uji pengguna, pemilihan suara lokal dan peringatan layanan luar | CANDIDATE |
| 2.0 STABLE | Setelah gate wajib terpenuhi | Belum |

Perubahan formula, data sensitif, arsitektur, atau deployment membutuhkan keputusan pemilik sesuai risiko. Pertahankan prinsip tanpa backend wajib, desain existing, validasi domain dan bukti aktual per versi. Rilis STABLE menunggu pengujian wajib dan penyelesaian temuan Critical/High; tidak ada klaim kelulusan karena sekadar sintaks valid.

## 15. Sumber dan lisensi

### Referensi domain

- [BP Tapera: KPR FLPP](https://www.tapera.go.id/kpr-flpp/).
- [BTN: KPP sisi permintaan](https://www.btn.co.id/id/business/produk-komersial/kredit-usaha-mikro-kecil-menengah/kredit-program-perumahan-btn-sisi-permintaan).
- Permenko Perekonomian 13/2025 dan Permen PKP 13/2025, sebagaimana dicantumkan pada bagian Cara hitung dan sumber existing.
- Pitch deck HUNIDAYA BTN Housingpreneur Batch 3 dan dokumen pertanyaan tajam juri, sebagai dokumentasi konsep dan bukti historis internal.

Rujukan ini bukan pernyataan bahwa semua ketentuan masih berlaku pada tanggal rilis. Rekonsiliasi parameter dengan sumber resmi merupakan pekerjaan tersendiri.

### Aset dan hak penggunaan

| Aset | Ketentuan |
|---|---|
| Foto hero | Housing.jpg oleh Awtux, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); [sumber](https://commons.wikimedia.org/wiki/File:Housing.jpg) dan [catatan lisensi](PHOTO_LICENSE.md) |
| QR Code Generator for JavaScript | Kazuhiko Arase, MIT; pemberitahuan lisensi di source existing |
| IBM Plex Sans | Font eksternal Google Fonts; penggunaan dan lisensi font mengikuti penyedia dan proyek font masing-masing |
| Kode, identitas dan materi HUNIDAYA | Tidak ada lisensi open-source keseluruhan yang ditetapkan dalam paket baseline; jangan menganggap lisensi foto berlaku bagi seluruh aplikasi |

## 16. Tim pengembang

**Tim Polkesraya** (sesuai pitch deck HUNIDAYA, slide 1)

| Nama | Peran dalam tim |
|---|---|
| Deddy Eko Heryanto, S.T. | Ketua |
| Yetti Wira Citerawati SY, S.Gz, M.Pd. | Anggota |
| Rizky Kusuma Wardani, S.Si, M.BioMed. | Anggota |

Identitas tim dicantumkan pada footer website. HUNIDAYA merupakan prototipe independen; penyebutan Tim Polkesraya tidak menyatakan pengesahan institusi atau kemitraan bank.

<p align="center"><strong>HUNIDAYA</strong><br>Pahami kemampuanmu, rencanakan rumahmu.</p>

### v2.0.0-RC3
Pemeriksaan perangkat read-only; kandidat, pengujian integrasi dan validasi domain masih terbuka.

### v2.1.0-alpha1
Personal Home Journey, pilihan jadwal 30/60/90 hari, empat aktivitas dan ringkasan checklist sesi. CANDIDATE; tanpa penyimpanan baru.

### v2.1.0-alpha2
Pada Persiapan > Personal Home Journey > Tindak lanjut saya, daftar diperbarui dari status HomeCheck, format dan kelengkapan CostCheck, serta DocCheck. Masalah didahulukan; nilai biaya tidak ditampilkan di daftar. Nol yang valid berbeda dari kosong. Daftar tidak menyimpan data, tidak mengubah tanda selesai, dan bukan verifikasi atau keputusan kredit.

### v3.0.0-alpha1
Persiapan > Pusat kesiapan 3.0: bandingkan progres sesi, uji tekanan arus kas mandiri, empat rujukan resmi, dan rekap edukasi komunitas manual. Tidak ada riwayat lintas sesi, skor kredit baru, integrasi bank, akses profil pendamping otomatis atau perubahan mesin finansial. Gunakan FULL jika baseline bukan alpha2 lengkap identik. Lihat PANDUAN-UPLOAD.md.
