<p align="center"><img src="icons/icon-192.png" alt="Logo HUNIDAYA" width="96"></p>

<h1 align="center">HUNIDAYA</h1>
<p align="center"><strong>Pahami kemampuanmu, rencanakan rumahmu.</strong><br>Asisten kesiapan pembiayaan rumah bagi pekerja berpenghasilan tidak tetap</p>
<p align="center"><img alt="Versi" src="https://img.shields.io/badge/versi-1.6.7-FF4C2B"> <img alt="Status" src="https://img.shields.io/badge/status-CANDIDATE-orange"> <img alt="Platform" src="https://img.shields.io/badge/platform-PWA-080F1B"> <img alt="Bahasa" src="https://img.shields.io/badge/bahasa-Indonesia-329DD2"></p>
<p align="center"><a href="https://polkesrayapress.github.io/hunidaya/">Buka HUNIDAYA</a> · <a href="https://polkesrayapress.github.io/hunidaya/#panduan">Panduan</a> · <a href="https://polkesrayapress.github.io/hunidaya/#keamanan">Keamanan</a> · <a href="CHANGELOG.md">Riwayat versi</a></p>

![Lingkungan perumahan dengan pepohonan](assets/Housing.webp)

*Foto ilustrasi: [Housing.jpg](https://commons.wikimedia.org/wiki/File:Housing.jpg) oleh Awtux, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Versi WebP dari unggahan (ukuran dan format berbeda dari JPEG asli), tanpa pengeditan tambahan pada batch ini. Hero aplikasi menggunakan pemotongan visual. Bukan foto penawaran rumah subsidi. Lihat [PHOTO_LICENSE.md](PHOTO_LICENSE.md).*

> **Status:** v1.6.7 Red Accent Edition CANDIDATE, 7 Desember 2026. Prototipe independen, bukan layanan resmi BTN, BP Tapera atau lembaga pemberi kredit. Hasil simulasi bukan persetujuan kredit maupun nasihat keuangan personal. URL di atas merupakan alamat proyek existing; versi terpasang belum diverifikasi. Gunakan data sintetis untuk evaluasi kandidat.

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
| Kamus istilah | 39 istilah dalam bahasa sehari-hari dan bantuan kontekstual |
| Bacakan hasil | Ringkasan suara jika layanan perangkat mendukung |
| Mode pendamping | Simpan profil berkode, lihat rekap, ekspor CSV/JSON atas persetujuan, hapus profil |
| Uji pengguna | Kuesioner sebelum/sesudah, kemudahan, komentar dan ekspor dengan kode serta versi |
| Demo | Contoh Bu Rina dan alur demonstrasi |
| Panduan dan keamanan | Petunjuk penggunaan, batas model, pengelolaan data dan risiko |
| Tema terang/gelap dan PWA | Preferensi tampilan, pemasangan dan cache offline pada browser yang mendukung |

## 4. Cara menggunakan

1. Buka beranda. Untuk belajar tanpa data pribadi, pilih **Coba contoh dulu**. Untuk simulasi pribadi setelah memahami batas aplikasi, pilih **Mulai dengan data saya**. Jangan gunakan data nyata dalam pengujian kandidat.
2. Pada **Profil dan rumah**, tentukan harga, wilayah, umur, tabungan dan jawaban syarat awal. Isi sewa/kos dengan benar agar tidak dihitung ganda saat pindah rumah.
3. Pada **Catatan keuangan**, isi enam bulan pemasukan bersih (setelah modal usaha), pengeluaran, tabungan dan bukti yang dimiliki. Jangan memasukkan nilai tebakan atau menganggap data yang tidak diketahui sebagai nol.
4. Pada **Cek kemampuan bayar**, perhatikan uang muka, tenor, biaya awal, pengeluaran rumah baru, skenario pendapatan turun, serta keterbatasan cadangan. Bandingkan harga dan rencana menuju Aman.
5. Pada **Pilihan pembiayaan**, lihat syarat awal FLPP/KPP serta kemampuan membayar secara terpisah. Konfirmasikan ketentuan aktual dengan bank.
6. Pada **Ringkasan kesiapan**, baca hasil dan langkah 30 hari. Berikan persetujuan sebelum tindakan ekspor yang memerlukannya; periksa isi dan tujuan sebelum berbagi.

**Navigasi:** `#beranda`, `#panduan`, `#keamanan`, `#app`; demo `#demo` dan `?demo=1`. Dalam simulasi tersedia lima langkah dan bagian Cara hitung dan sumber. Tema dapat diganti melalui tombol pada header. Mode pendamping serta uji pengguna berada pada Alat tambahan.

### Penggunaan pendamping dan uji pengguna

Jelaskan tujuan, data yang disimpan, dan siapa yang dapat mengakses perangkat sebelum meminta izin. Gunakan kode anggota, bukan identitas lengkap. Simpan, buka kembali, atau hapus profil melalui Mode pendamping. Kode yang sudah terpakai membutuhkan konfirmasi sebelum penggantian. Persetujuan ekspor diminta tersendiri. Uji pengguna berisi lima pertanyaan sebelum dan sesudah, penilaian kemudahan serta isian singkat. Data mentah evaluasi bukan materi publik dan tidak perlu diunggah ke repositori. Gunakan kode dan data sintetis dalam pengujian teknis.

## 5. Metode dan keterbatasan

HUNIDAYA memberikan tiga hasil independen:

| Hasil | Arti |
|---|---|
| Kesiapan dokumentasi | Indikator catatan, bukti, kebiasaan menabung dan dokumen dasar |
| Ketahanan finansial | Status Aman, Waspada atau Berisiko menurut asumsi model |
| Kecocokan program | Syarat awal program menurut isian, bukan keputusan bank |

Untuk cicilan anuitas, bentuk dasar perhitungan adalah `P × r / (1 - (1 + r)^(-n))`, dengan pokok pinjaman P, bunga per periode r dan jumlah periode n. Rincian biaya, parameter produk, sisa kas dan penilaian mengikuti mesin hitung existing di `index.html`. Skenario ekstrem menggabungkan pemasukan minimum dan pengeluaran maksimum, yang dapat berasal dari bulan berbeda; ini bukan satu bulan aktual. Model juga menguji penurunan pemasukan (default 20%). Status dihitung konservatif tanpa mengandalkan SBUM yang belum pasti. KPP memakai dua masa bunga dengan asumsi pascasubsidi yang dapat diatur. Batas FLPP, KPP, tenor, usia dan wilayah harus dicek kembali terhadap aturan resmi yang berlaku.

**Batas penting:** kebijakan cadangan pada mesin existing masih perlu validasi, termasuk kemungkinan status Aman saat cadangan nol bila skenario model tidak defisit. Klasifikasi tidak menjamin kemampuan membayar saat kejadian di luar model. Angka harga aman dapat jauh lebih rendah dari harga rumah di pasar. Penghasilan, dokumen, SLIK, suku bunga, syarat dan persetujuan akhir tetap diperiksa bank.

### Contoh pembelajaran

Profil Bu Rina adalah data simulasi, bukan pengguna nyata. Pitch deck mencatat contoh rumah Rp182 juta, estimasi cicilan FLPP sekitar Rp1.189.108, sisa kas normal sekitar Rp160.892, dan skenario ekstrem gabungan sekitar minus Rp1.439.108. Angka ini adalah ilustrasi dari baseline, bukan hasil uji domain baru atau jaminan. Parameter dan hasil finansial tidak diubah pada v1.6.7.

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
| `assets/ux.js` | Navigasi fragmen, preferensi tema, pintasan dan fallback foto |
| `sw.js` | Cache shell dan aset lokal, namespace per scope pemasangan |
| `manifest.webmanifest` | Identitas dan konfigurasi pemasangan PWA |
| `assets/Housing.webp` | Foto hero lokal dengan atribusi CC BY 4.0 |

Isian utama berada dalam memori selama sesi dan tidak dijanjikan bertahan setelah reload. Data pendamping: `hunidaya.dampingan.v1`. Data uji: `hunidaya.uji.v1` (migrasi dari `jejakcicil.uji.v1` existing). Preferensi tema: `hunidaya.ui.theme.v1`. Nama kunci dan schema tidak diubah dalam batch ini.

## 8. Privasi dan keamanan

Perhitungan berlangsung dalam browser. Data profil berkode dan jawaban uji yang disimpan masih dapat bersifat pribadi. Tidak ada enkripsi khusus aplikasi atau login yang melindungi localStorage. Jangan gunakan perangkat bersama untuk data nyata; gunakan kunci layar, persetujuan, minimisasi data, dan hapus profil/hasil uji serta berkas unduhan saat tidak dibutuhkan.

Foto hero dilayani dari paket yang sama, bukan hotlink Wikimedia. Font Google masih dapat menerima permintaan eksternal; penyedia hosting/font dapat memperoleh informasi teknis jaringan. Tautan atribusi atau referensi mengarah keluar jika dibuka. Fitur suara bergantung pada layanan perangkat dan dapat menggunakan jaringan. Ekspor, clipboard, kalender, QR, cetak dan berbagi melibatkan aplikasi lain; hasil berada di luar kendali HUNIDAYA setelah dibagikan. Jangan menyertakan NIK, rekening, kata sandi atau slip gaji. Tidak ada kemampuan penghapusan data jarak jauh.

Hardening existing mencakup isolasi cache per scope, penghindaran tabrakan kode profil, persetujuan ekspor dan penanganan gagal simpan pendamping. Risiko perangkat bersama, penyimpanan multi-tab, fitur suara serta modul uji pengguna masih memerlukan pengujian lebih lanjut. Tidak ada klaim kepatuhan hukum atau audit independen. Baca [halaman keamanan](https://polkesrayapress.github.io/hunidaya/#keamanan).

## 9. Instalasi dan penggunaan offline

### GitHub Pages

1. Cadangkan versi yang sedang terpasang; uji kandidat di origin staging HTTPS yang terisolasi menggunakan data sintetis. Jangan memakai origin produksi bersama untuk data percobaan.
2. Ekstrak ZIP. Unggah seluruh isi paket ke root repositori staging, termasuk `assets/` dan `icons/`. Jangan hanya mengganti `index.html`.
3. Pilih **Settings > Pages > Deploy from a branch**, cabang yang disetujui dan folder `/ (root)`. Periksa hasil deployment melalui GitHub Pages.
4. Buka alamat staging, cek versi, foto, footer, panduan, keamanan, kedua tema, kelima langkah simulasi serta fitur pendamping. Promosi produksi hanya atas keputusan pemilik dan setelah gate wajib dipenuhi.

### Pasang di ponsel

- Android (Chrome atau browser yang mendukung): buka URL HTTPS, pilih **Instal aplikasi** atau **Tambahkan ke layar utama** bila tersedia.
- iPhone (Safari): buka URL HTTPS, **Bagikan > Tambahkan ke Layar Utama** bila tersedia.

PWA membutuhkan HTTPS atau localhost, service worker aktif dan precache berhasil. Setelah membuka aplikasi online, uji mode pesawat dan buka kembali. Hero WebP, ilustrasi fallback, CSS, JS, manifest dan ikon masuk daftar cache. Font atau suara yang bergantung jaringan mungkin tidak tersedia. Membuka HTML dari folder lokal dapat menampilkan aplikasi tetapi tidak membuktikan instalasi PWA. Offline aktual kandidat belum diuji.

## 10. Struktur repositori

```text
hunidaya/
├── index.html
├── sw.js
├── manifest.webmanifest
├── assets/
│   ├── ux.css
│   ├── ux.js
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
└── ROLLBACK.md
```

Seluruh berkas runtime di atas harus diterbitkan bersamaan. Dokumentasi juga dapat berada di root repositori, tetapi tidak perlu masuk precache. Tidak ada database pengguna, kredensial, atau data penelitian mentah dalam paket ini. Badge README menggunakan layanan Shields.io jika GitHub merendernya; bukan dependensi runtime aplikasi.

## 11. Pengujian dan status rilis

Kandidat ini memakai POLKESRAYA AI ENGINEERING v2.0-alpha3 dengan scope terfokus: perluasan penggunaan merah existing atas permintaan pemilik, tanpa perubahan fungsi, layout atau palet dasar. Mesin hitung, parameter regulasi, fitur, kunci penyimpanan dan ikon dipertahankan. [TEST_REPORT.md](TEST_REPORT.md) memuat bukti aktual kandidat ini. [RELEASE_MANIFEST.json](RELEASE_MANIFEST.json) memuat hash file runtime. PASS dari versi lama adalah bukti historis, bukan kelulusan kandidat ini.

| Uji penerimaan staging | Kriteria |
|---|---|
| Beranda dan foto | Foto lokal tampil, atribusi terbaca, tidak ada request gambar Wikimedia |
| Footer | Ketiga nama benar, kiri bawah, tidak menutupi konten pada mobile |
| Tema | Foto dan footer terbaca pada terang dan gelap; pilihan bertahan setelah reload |
| Navigasi | Panduan, keamanan, simulasi dan demo tetap berfungsi |
| Regresi | Profil Bu Rina, FLPP/KPP, harga aman, ekspor dan pendamping tidak berubah |
| Instalasi PWA | Cache baru, mode pesawat, pembaruan dari v1.6.6, rollback dan preservasi data |
| Keamanan | Persetujuan ekspor, data sintetis, pengujian akses perangkat dan penyimpanan |

Domain pembiayaan, pengujian browser penuh, aksesibilitas, offline, multi-tab, upgrade dan rollback nyata masih harus dituntaskan sebelum STABLE. Status kandidat bukan izin deployment.

### Bukti historis dari pitch deck

Slide 4 melaporkan uji awal enam pengguna dengan data sendiri, skor pemahaman penilaian diri 1,8 menjadi 4,1 pada skala lima. Slide 2 melaporkan uji sensitivitas 1.000 profil sintetis. Dokumen persiapan juri menyebut 88 tes otomatis. Data mentah dan suite historis tidak terdapat dalam paket ini; hasil tersebut tidak diverifikasi ulang dan tidak membuktikan dampak pada populasi, persetujuan KPR atau penurunan kredit macet.

## 12. Pembaruan dan rollback

Untuk pembaruan, pertahankan salinan rilis lama, unggah aset secara konsisten, dan naikkan versi cache saat runtime berubah. Tutup semua tab/jendela PWA lama agar worker baru dapat aktif sesuai siklus browser. Jangan menghapus seluruh Cache Storage atau localStorage origin bersama. Data pendamping dan uji perlu dicadangkan hanya dengan izin yang sah dan perlindungan file.

Bila kandidat gagal, kembalikan runtime v1.6.6 yang tepat, tutup tab lama dan verifikasi pembaruan serta data dengan fixture sintetis. Jangan kembali ke worker v1.6.2 yang memiliki risiko penghapusan cache lintas aplikasi. Lihat [ROLLBACK.md](ROLLBACK.md).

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

| Versi | Ruang lingkup | Status |
|---|---|---|
| 1.6.2 | Baseline PWA | Historis |
| 1.6.3 | Engineering Hardening | Kandidat historis |
| 1.6.4 | User Experience: beranda, panduan, keamanan, tema | Kandidat historis |
| 1.6.5 | README lengkap, foto lokal, kredit tim | CANDIDATE |
| 1.6.6 | Pemulihan palet navy, biru dan merah | CANDIDATE |
| 1.6.7 | Perluasan aksen merah existing pada antarmuka terang dan gelap | CANDIDATE |
| 1.7 | Financial Intelligence: definisi skenario, cadangan, validasi parameter | Usulan |
| 1.8 | Pilot Edition: pendamping, privasi, evaluasi | Usulan |
| 2.0 | Institutional Edition setelah pilot | Usulan |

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
