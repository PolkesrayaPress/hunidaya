# v2.1.0-alpha2 | UAT tambahan (NOT_RUN pada aplikasi penuh)
- UAT34: Persiapan > Tindak lanjut saya. Awal tiga kelompok belum lengkap; tandai masalah DocCheck dan HomeCheck; masalah didahulukan dan label tepat.
- UAT35: isi 0, kosong, angka negatif, nominal terformat di CostCheck; daftar tidak menampilkan nominal dan membedakan valid/invalid/kosong. Reset biaya dan checklist, ubah Journey; verifikasi tidak ada mutasi lintas alat dan reload membersihkan sesi.
- UAT36: gunakan tiga tombol lompat dengan keyboard; uji 360/768/1440 dan kedua tema. Semua isian lengkap tetap bukan persetujuan kredit.
- UAT37: upgrade alpha1 ke alpha2; 28 aset pada diagnostik; uji offline dan rollback FULL alpha1; ulangi UAT01–33. Data sintetis saja.

# v2.1.0-alpha1 | UAT tambahan (NOT_RUN pada aplikasi penuh)
- UAT30: Buka #persiapan; pilih 30/60/90 hari; periksa empat interval berurutan dan progres 0–4. Tanda selesai tidak menjadi hasil kredit.
- UAT31: Ubah HomeCheck dan DocCheck, lihat ringkasan; reset masing-masing; reset Journey tidak menghapus alat lain.
- UAT32: Uji tombol lompat ke HomeCheck/CostCheck/DocCheck/Quiz dan tautan Panduan serta Simulasi > Alat tambahan > Goal. Kembali ke Persiapan tanpa reload; pilihan sesi tetap. Reload: Journey kembali ke kondisi awal. Uji keyboard dan kedua tema.
- UAT33: Upgrade RC3 ke alpha1, verifikasi 27 aset melalui Keamanan, uji mode pesawat dengan data sintetis, rollback FULL RC3. Ulangi UAT01–29 pada kandidat ini. Tidak ada data pengguna nyata.

# v2.0.0-RC3 | UAT tambahan (NOT_RUN)
Ulangi UAT01–27 dengan baseline v2.0.0-RC2 dan kandidat RC3, 26 aset; catatan lama di bawah bersifat historis.
- UAT28: buka Keamanan, tekan Periksa status perangkat; uji konteks HTTPS, worker aktif/belum aktif/menunggu, cache lengkap/kurang, browser tanpa dukungan; bandingkan dengan DevTools pada staging. Verifikasi pesan tidak menjamin offline atau keamanan.
- UAT29: lakukan upgrade RC2 ke RC3, tutup tab setelah menyimpan isian; uji mode pesawat, root dan backup, kedua tema serta keyboard. Jangan hapus data atau cache origin. Rollback ke RC2 penuh jika gagal.

# v2.0.0-RC2 | UAT wajib tambahan (NOT_RUN)
Gunakan staging HTTPS terisolasi dan data sintetis. Seluruh UAT01–24 historis tetap wajib; untuk semua langkah upgrade gunakan v2.0.0-RC1 sebagai baseline dan v2.0.0-RC2 sebagai kandidat.
- UAT25: simpan satu sesi sintetis. Klik unduh CSV lalu batalkan; tidak ada file. Klik ulang, setujui, verifikasi format. Ulangi JSON. Setiap klik memerlukan dialog baru. Pada tab lain ubah penyimpanan saat dialog terbuka; verifikasi stale tidak mengunduh. Jangan mengubah data nyata.
- UAT26: dengan suara Indonesia lokal dan nonlokal, pastikan lokal dipilih. Bila tidak ada lokal, batalkan dialog dan pastikan tidak ada utterance. Uji persetujuan dengan contoh saja. Bila tidak tersedia suara Indonesia, pesan lama tetap tampil. Uji tombol berhenti. Flag localService bukan jaminan privasi.
- UAT27: upgrade dari RC1, periksa 25 hash, worker aktif dan offline; uji rollback RC1 tanpa menghapus data lokal. Review domain, keamanan dan otorisasi pilot.

# v2.0.0-RC1 | UAT wajib (NOT_RUN)
- UAT21: Buka Panduan, buka/tutup empat panel komunitas melalui keyboard/touch, centang delapan item, periksa label, kedua tema, mobile dan fokus; pastikan tidak terjadi submit atau perubahan penyimpanan aplikasi.
- UAT22: Latihan sintetis menggunakan SOP, cek rekap template tanpa identitas dan rujukan keamanan; jangan gunakan data nyata sebelum gate.
- UAT23: Upgrade RC2 ke v2.0, verifikasi worker baru, cache 25 hash, offline, rollback RC2; ulangi UAT01–20 untuk kandidat ini.
- UAT24: Validasi ahli pembiayaan, keamanan dan persetujuan institusional.

Bagian berikut merupakan prosedur historis, bukan hasil lulus versi baru. Gunakan RC2 sebagai baseline dan v2.0.0-RC1 sebagai kandidat. Owner RC2 USER_REPORTED_PASS.

# RC2 | UAT tambahan wajib (NOT_RUN)
- UAT17: pasang RC1 pada staging HTTPS, unggah RC2 utuh; tutup semua tab; periksa worker RC2 aktif, 25 aset benar, root, demo, backup dan offline.
- UAT18: ubah satu aset pada staging terisolasi atau sajikan file lama; pastikan install RC2 gagal, worker RC1 tetap aktif, data tidak terhapus. Pulihkan byte aset, ulangi pembaruan.
- UAT19: uji instalasi baru, kegagalan jaringan/kuota, perangkat mobile, dan rollback. Periksa konsol serta lifecycle worker; periksa seluruh fungsi menggunakan data sintetis.
- UAT20: catat review domain dan keamanan, jangan gunakan data nyata sebelum gate selesai.

UAT historis di bawah tetap diperlukan, gunakan RC1 sebagai baseline dan RC2 sebagai kandidat, termasuk langkah upgrade dan rollback. Laporan owner RC1 berjalan lancar = USER_REPORTED_PASS, bukan PASS RC2.

# HUNIDAYA RC1 | Staging UAT (all NOT_RUN)
Run on isolated HTTPS origin/scope using synthetic profiles only. Record version, browser/device, steps, actual/expected, evidence and PASS/FAIL. No data from real members, no production action. Use initial baseline and upgraded candidate, not just screenshots.

| ID | Steps | Acceptance criteria |
|---|---|---|
| UAT01 | Fresh open #beranda, #panduan, #keamanan, #persiapan, #app, #demo, ?demo=1, backup.html; use keyboard and back | routes/focus/actions work; hero local attribution; 3 developer names; no errors |
| UAT02 | Light/dark reload; viewport 360/390/768/1440; labels, keyboard focus, error/readability | original palette, theme persistence and usable forms, no obstructive overflow |
| UAT03 | Bu Rina preset and boundary inputs; compare original baseline FLPP/KPP, report, safe price, four scenarios, reserve | exact baseline model output; extreme/actual labels distinct; no unrequested changes |
| UAT04 | Compare, Goal, HomeCheck, CostCheck blank vs zero, DocCheck, 48 quiz questions and 114 terms | calculate/reset/filter independently; no change to primary simulation; category score correct |
| UAT05 | Start pre, answer 5, complete simulation, post via both buttons, save and reload, export CSV/JSON | each persisted transition; one record; valid numeric values and correct version; no false success |
| UAT06 | Simulate blocked storage/quota; malformed and old-format study data in isolated origin | errors visible; no silent replacement; old key preserved; current empty data wins over old; no data deletion without explicit user action |
| UAT07 | Two tabs study and mentor, change snapshot and attempt save; Web Locks enabled/disabled | stale writes rejected when detected; test atomicity and document unsupported races; no false success |
| UAT08 | Mentor synthetic profiles: save/open/filter/delete/consent exports; cancel and reload | action targets correct profile, filter not data scope, old data protected; no silent deletion |
| UAT09 | Encrypt/decrypt synthetic JSON; wrong passphrase, tampered HUNIBAK, size limit | original bytes restored only on valid file/password; no network payload; download flow works |
| UAT10 | Install baseline beta3, activate RC1 from beta3 after all old tabs close, offline root/index?demo=1 and backup; inspect same-scope cache and unrelated cache | same version shell, assets and exports; no unrelated cache deletion; no worker mixing |
| UAT11 | Simulate failed deployment/missing asset in separate staging; recover and rollback | explicit error, restore full beta3, no user-data removal; verify after reopening all clients |
| UAT12 | Domain and privacy review by authorized qualified reviewer | authoritative program terms, formulas and classifications validated; sensitive storage/export policy approved |

Required test coverage includes negative cases, browser developer console and actual offline/online transitions. User-reported results should retain USER_REPORTED provenance; do not mark them as automated PASS. No STABLE unless all required gates met.

## UI tambahan beta2 (NOT_RUN pada integrasi penuh)
UAT13: semua halaman termasuk dialog Pedia, tombol yang dibuat ulang, demo, Uji pengguna, pendamping, cadangan, menu dan link; verifikasi ikon sesuai, hover berubah, tidak ada garis bawah, fokus jelas, label tidak terpotong, tindakan dan keyboard tetap bekerja, disabled tetap tidak aktif. UAT14: periksa 114 istilah, pencarian singkatan/kata majemuk, kategori dan tombol bantuan, isi dan contoh, 360/390/768/1440 kedua tema; review ahli.

UAT15: upload all FULL batches to same isolated staging branch; verify paths, count, version, asset requests, and no accidental publication. UPDATE only for verified beta3; run same integration tests. NOT_RUN.

UAT16: on actual staging desktop and mobile, verify navigation icon spacing, dynamic buttons, hover, focus, hero attribution and fallback, no underline. All NOT_RUN for full integration.

## v3.0.0-alpha1, semua NOT_RUN pada integrasi nyata
- UAT-V3-01: Persiapan > Pusat kesiapan 3.0. Ambil catatan awal, isi empat alat, bandingkan termasuk perubahan menurun, batal ganti, hapus, pastikan alat asal tidak berubah dan reload menghapus catatan.
- UAT-V3-02: stress 5 juta/4 juta/20%/500 ribu menghasilkan -500 ribu; nol valid, kosong tidak valid, 100% dan angka besar; cek bahwa Simulasi/Goal tetap sama.
- UAT-V3-03: empat tautan resmi dibuka hanya atas klik, tidak ada parameter data pribadi; cek tujuan dan kebijakan.
- UAT-V3-04: 20/10/5/15 menghasilkan 50%/50%/75%; penyebut kecil ditahan, relasi salah ditolak, reset tidak mengubah data lain.
- UAT-V3-05: ikon/hover/jarak/fokus, dua tema, mobile, navigasi jump; regresi semua UAT lama; cek console.
- UAT-V3-06: upload staging lengkap, worker verifikasi 29 aset; uji upgrade/offline, rollback; validasi ahli finansial dan keamanan sebelum rilis.
