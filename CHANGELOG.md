# v3.0.0-alpha1 | Housing Readiness Ecosystem (CANDIDATE)
- Empat slice roadmap dalam satu panel: Progress, Resilience, Housing references, Community recap.
- Semua sesi saja; tanpa migrasi, akun, API baru atau perubahan rumus existing.
- 29 aset hash PWA; dua aset update.
- 14 unit + 6 skenario browser terisolasi; full integration belum diuji.

# v2.1.0-alpha2 | Personal Action Plan (CANDIDATE)
- Tindak lanjut berdasarkan masalah dan kelengkapan tiga alat Persiapan; mengikuti sesi.
- Reuse validator CostCheck; tidak mengubah perhitungan atau skema penyimpanan.
- 28 aset hash PWA; 3 aset update.

# v2.1.0-alpha1 | Personal Home Journey (CANDIDATE)
- Menu Persiapan: jadwal 30/60/90 hari, empat aktivitas, progres dan tindak lanjut.
- Ringkasan read-only status HomeCheck/DocCheck; reset Journey tidak mengubah alat lain.
- 27 aset hash PWA dan diagnostik disinkronkan; tanpa perubahan rumus, CSS, hak akses, atau skema data.
- Pengujian unit, UI terisolasi, diff dan paket; runtime penuh belum diuji.

# v2.0.0-RC3 | Operational Diagnostics (CANDIDATE)
- Panel pemeriksaan perangkat pada Keamanan, tanpa mutasi penyimpanan atau jaringan.
- Status worker, pembaruan menunggu, 26 aset cache kandidat, jaringan dan dukungan API.
- Tidak ada perubahan desain, rumus, data, akses, atau navigasi.
- Uji unit baru dan pemeriksaan struktur/paket; UAT nyata masih wajib.

# v2.0.0-RC2 | Institutional Privacy & Pilot Readiness (CANDIDATE)
- Konfirmasi setiap ekspor CSV/JSON Uji pengguna; snapshot diperiksa sebelum dan sesudah dialog.
- Suara Indonesia lokal diprioritaskan; konfirmasi sebelum suara yang tidak dipastikan lokal.
- Format data, rumus, palet, ikon, navigasi dan 23 berkas runtime lain tetap.
- Verifikasi unit guard terisolasi, sintaks, hash dan paket; browser/PWA/domain belum diverifikasi.

# v2.0.0-RC1 | Institutional Edition Candidate
- Panduan komunitas/lembaga dan delapan butir checklist native di Panduan.
- SOP pilot dan template evaluasi agregat tanpa identitas.
- Versi runtime dan 25 hash SW diperbarui; desain, mesin finansial, data dan URL tetap.
- RC2 dilaporkan berjalan oleh owner; tidak ada deployment. Browser/PWA/domain/security belum lulus.

# v1.9.0-RC2 (2026-12-09)
- Verifikasi SHA-256 25 aset sebelum install PWA; penolakan file hilang atau salah versi.
- Cache-first untuk aset runtime yang memiliki query string.
- Identitas versi HTML; fitur dan palet tetap.
- FULL 40 / UPDATE 11 file. CANDIDATE; browser belum diuji.

# v1.9.0-RC1 | UI Polish | CANDIDATE

- Hapus kalimat teknis pada caption hero; foto, lisensi dan fallback tetap.
- Jarak ikon navigasi desktop 8 px; vertikal mobile 5 px. Spasi ikon tombol dan tautan diperluas tanpa mengubah warna.
- FULL/UPDATE WebUpload per folder; UPDATE khusus beta3.
- Regresi visual navigasi terisolasi; integrasi penuh dan PWA belum diuji.

# v1.9.0-beta3 | GitHub WebUpload & Packaging | CANDIDATE

- Pisahkan arsip engineering dari distribusi GitHub: FULL dan UPDATE per bagian, maksimum 90 berkas per bagian.
- Runtime hanya mengganti nomor versi pada index.html, backup.html dan sw.js; tanpa perubahan fitur, desain, data, akses atau rumus.
- Tambahkan .nojekyll, panduan upload, manifest distribusi dan verifikasi perakitan.
- UAT aplikasi penuh, PWA nyata dan validasi domain masih terbuka.

# v1.9.0-beta2 | UI & Pedia Regression | CANDIDATE
- Seluruh tombol HTML dan tautan aksi mendapat ikon lokal (ikon existing dipertahankan), termasuk kontrol dinamis. Hover terang/gelap memakai palet existing; garis bawah dihapus, focus tetap terlihat.
- 114 definisi Pedia diperluas; ID, kategori dan alias dipertahankan.
- Cache versi dan dua aset baru; tidak ada perubahan rumus atau penyimpanan.
- Pengujian terfokus lulus; integrasi penuh, domain dan PWA belum diuji.

# 1.9.0-beta1 | 2026-12-09 | CANDIDATE
- Fix: shell cache version coherence for index, backup and assets; 503 when installed shell is missing; no eager activation.
- Fix: user-study persistence before UI transition, stale/unreadable storage guard, escaped participant code and numeric score validation, shared post transition. No auto-deletion of legacy key. Existing active data format retained. Neutral wording for changes in mean.
- No domain changes, palette changes, new business features, sensitive data collection or deployment. Full integration and PWA runtime remain NOT_RUN. See TEST_REPORT.md and UAT_INTEGRATION.md.

# 1.9.0-alpha3 | 2026-12-09 | CANDIDATE
- Dashboard pendamping: statistik FLPP/KPP terpisah, empat kebutuhan tindak lanjut, filter nonpersisten; mempertahankan indeks asli dan cakupan ekspor/hapus semua.
- Render menolak profil yang tidak dapat dihitung; tidak mengubah penyimpanan.
- 10 unit, 12 UI terisolasi, 51 pemeriksaan diff/struktur/sintaks PASS. Integrasi aplikasi, PWA dan review domain/security NOT_RUN.

# 1.9.0-alpha2 | 2026-12-09 | CANDIDATE
- Alat lokal cadangan JSON terenkripsi dan buka kembali file; AES-GCM/PBKDF2, tanpa akses storage atau impor otomatis. Link pada Keamanan, precache aset baru, pembaruan dokumentasi.
- Uji unit baru 12 PASS; browser BLOCKED, integrasi dan PWA NOT_RUN. Tidak ada perubahan klasifikasi, schema, palet, foto atau quiz.

# 1.9.0-alpha1 | 2026-12-09 | CANDIDATE
- Guard snapshot dan Web Locks untuk penulisan pendamping; blokir penulisan dari snapshot lama; tolak klik ganda ketika sedang menyimpan.
- Daftar lama disembunyikan saat data berubah; periksa sebelum buka/ekspor/hapus. Panduan dan keamanan diperbarui.
- Kunci dan schema, consent, data, palet dan semua fitur lain tetap; tanpa enkripsi atau migrasi.
- Lihat TEST_REPORT.md. Browser dua tab BLOCKED.

# 1.8.0-alpha2 | 2026-12-09 | CANDIDATE
- Quiz: 48 soal, enam kategori, pembahasan, progres, skor per kategori/gabungan, reset kategori, navigasi berikutnya. Sepuluh tujuan belajar lama dipertahankan dan 38 ditambahkan.
- Modul quiz.js lokal, panduan dan README diperbarui; cache versi baru. Tidak ada perubahan rumus, data, palet, foto, footer selain versi.
- Hasil uji: TEST_REPORT.md. Tidak ada deployment; integrasi penuh dan PWA belum diuji.

# v1.8.0-alpha1 Home Ownership Readiness CANDIDATE (2026-12-08)
- Added #persiapan with HomeCheck (12), CostCheck (17), DocCheck (12), Quiz (10); no financial engine or persistence changes.
- Existing header navigation extended, home and guide linked; existing brand tokens only. New assets cached.
- 10 unit, 16 isolated Chromium, 35 source/syntax checks PASS. Full integration, PWA and expert review NOT_RUN.

# 1.7.0-beta1 Financial Validation CANDIDATE (2026-12-08)
- Added no-income reserve runway on FLPP/KPP simulation, report, and TXT. No classification change.
- Reconciled price caps/SBUM against Kepmen 1722/2026 text; corrected KPP source link and clarified bank-specific assumptions. Domain validation partial.
- Added reserve.js to precache; unchanged visual palette, legacy engine and storage.
- See TEST_REPORT.md and DOMAIN_VALIDATION.md.

# v1.7.0-alpha1 Financial Intelligence (CANDIDATE)
- Empat kondisi, pemisahan bulan terburuk tercatat dan ekstrem gabungan, peringatan cadangan nonpositif.
- Compare 2–3 harga FLPP dan Goal; lokal, tanpa penyimpanan tambahan.
- Klarifikasi panduan, metode, demo, ringkasan teks dan suara; CSV lama tetap kompatibel dengan penjelasan semantik.
- Mesin status dan parameter lama, palet, footer, foto, 114 istilah tetap. Validasi domain dan integrasi PWA belum lulus gate.

# v1.6.8 Literacy Edition (CANDIDATE)
- 75 istilah baru, 39 ID lama dipertahankan, dua kategori baru, pencarian multi-kata dan penghitung hasil.
- Panduan Academy: 16 topik tambahan, 8 FAQ, akses kamus publik, sumber resmi.
- Klarifikasi istilah lama mengenai skenario ekstrem, privasi, dan keterbatasan model.
- Palet, mesin finansial, aset dan penyimpanan tidak berubah.

# HUNIDAYA v1.6.7 | Red Accent Edition CANDIDATE
- Owner-approved expansion of existing vermilion #FF4C2B: primary task buttons, active navigation, heading emphasis, feature borders, step badges, KPI borders and developer footer.
- Navy and blue retained; semantic financial colors, chart, print, layout, all feature contracts and data schema unchanged.
- Screen-only CSS; version/cache bump. Browser acceptance and PWA upgrade remain NOT_RUN.

## Historical v1.6.6
# HUNIDAYA v1.6.6 | Brand Palette Restoration Candidate
- Restore navy header and landing hero in both modes; azure primary controls, red accents, original light cashbook surface and rules. Preserve dark surfaces, semantic status colors, focus styles and print.
- No route, feature, data schema, engine, photo, footer content or layout rewrite. Version/cache bump only.
- Design reference: v1.6.2 source and pitch deck slide 1; not official BTN brand certification.
- Candidate: browser visual and PWA upgrade not yet verified.

## Historical v1.6.5
# HUNIDAYA v1.6.5 | Documentation & Attribution Candidate
- Baseline v1.6.4 User Experience Candidate, immutable.
- Replaced root README with comprehensive Indonesian GitHub documentation, including usage, features, architecture, security, setup, tests, rollback, FAQ, roadmap, licenses and developer credits.
- Bundled the owner-supplied Housing.webp without modifying bytes, replaced external hero image URL with relative local asset, corrected attribution and privacy page. Added asset to service-worker precache and advanced cache/application version.
- Added three developer names on the left of public and simulation footers. Layout follows document flow, not a fixed overlay. Existing colors and financial behavior preserved.
- CANDIDATE: browser/HTTPS PWA and domain validation remain pending.

## Historical v1.6.4
- Baseline: v1.6.3 Engineering Hardening Candidate (immutable).
- Added welcome landing page, feature overview, complete practical guide, security/privacy page, navigation via same-document fragments, theme switch with local preference and system fallback.
- Improved spacing, readable task controls, mobile labels, per-month cashflow layout, dark surfaces and print styles. Existing five-step flow, IDs, icons and manifest kept. Existing inline JavaScript unchanged apart from application version strings; no financial rule or storage schema changes.
- Added local CSS, JS and SVG fallback to PWA cache. Remote licensed hero photo referenced, not bundled: download blocked in sandbox; verify on actual hosting. Attribution included.
- This release is a CANDIDATE. Actual URL runtime, service worker, localStorage persistence and complete regression remain pending.
