# v3.0.0-alpha1 | STATIC + isolated tests
Catatan pembanding berada dalam closure, hanya jumlah status. Form nominal stress dan rekap tanpa name/form submit/network/persistence; output textContent. Input browser dapat dipulihkan oleh browser/OS, bukan enkripsi. Tautan eksternal statis target blank noreferrer/noopener. Persentase penyebut kecil ditahan, bukan jaminan anonimitas; jangan publikasi rekap kecil. Tidak membaca profil pendamping. Review adversarial: kosong, nol, batas besar, salah denominator, pembatalan ganti snapshot, reset, output usang, status salah, tidak ada skor kelayakan. Risiko lama: localStorage plaintext, race nonatomik, keamanan host/cache, akses perangkat bersama, review ahli dan independen belum selesai. Tidak ada audit independen. Gunakan data sintetis.

# v2.1.0-alpha1 | Scope review (STATIC + isolated tests)
Journey membaca status non-nominal HomeCheck/DocCheck dari kontrol yang ada. Tidak membaca isi localStorage/sessionStorage, nominal biaya atau profil. Tidak ada ekspor, upload, network, form submit atau penyimpanan baru. DOM output menggunakan textContent dari pilihan terbatas. Reset Journey hanya mengatur durasi dan empat checkbox. Progres tidak menilai kelayakan kredit. Browser/OS dapat memulihkan tab; jangan anggap sesi sebagai enkripsi. Risiko penyimpanan internal existing, konkurensi, validasi domain, audit independen dan persetujuan institusi tetap terbuka. Jangan gunakan data nyata untuk pilot sebelum gate wajib terpenuhi.

# v2.0.0-RC3 | STATIC + unit terisolasi
Panel hanya membaca getRegistration, controller, CacheStorage.match pada nama cache versi dan URL aset yang telah ditentukan, dan flag dukungan browser. Tidak membaca payload respons, data pengguna, atau mengirim jaringan. Tidak mengubah cache atau memaksa reload. Informasi keberadaan aset bukan validasi ulang hash, status offline, atau jaminan keamanan. Risiko localStorage tidak terenkripsi, konkurensi, domain dan audit independen tetap terbuka.

# v2.0.0-RC2 | Review terfokus (STATIC + uji unit guard)
- Uji pengguna: kedua jalur unduh meminta persetujuan per tindakan; snapshot diperiksa sebelum/sesudah. Pembatalan dan stale menahan tindakan. Ini tidak mengesahkan izin, mencegah seluruh race, atau mengenkripsi file.
- Suara: prioritas localService===true untuk bahasa Indonesia; jika tidak lokal atau tidak diketahui, persetujuan tambahan sebelum membentuk utterance. Flag browser bukan bukti bahwa OS tidak mengirim data. Tidak ada layanan baru.
- Data nyata tidak digunakan. Enkripsi localStorage, konkurensi atomik Uji pengguna, risiko perangkat bersama, audit ahli dan validasi domain tetap terbuka. Tidak ada audit independen; UI/lifecycle browser NOT_RUN.

# v2.0.0-RC1 | STATIC scope review
Penambahan hanya HTML edukasi dan checkbox tanpa form, name, handler atau penyimpanan. Tidak ada pengumpulan data atau izin tambahan. Risiko RC2 tetap berlaku: localStorage belum dienkripsi, ekspor uji, TTS, konkurensi dan validasi domain. Jangan gunakan data nyata untuk pilot sebelum gate terpenuhi. Tidak ada audit independen.

# RC2 | Review terbatas (STATIC)
Hash aset yang dibundel pada worker menahan publikasi campuran/korupsi saat install, bukan signature digital atau pertahanan terhadap host yang telah dikompromikan. Tidak ada verifikasi ulang setiap fetch; cache eviction/tampering setelah install tetap mungkin. Kegagalan tulis dapat meninggalkan cache kandidat parsial, namun worker install ditolak; cache lama tidak dihapus hingga aktivasi worker baru. Instalasi pertama tanpa worker belum terlindungi. Tidak ada perubahan penyimpanan internal, izin ekspor atau TTS; risiko High sebelumnya tetap terbuka.

# Review beta2 (scope presentation)
No new storage, network, data collection or access controls. SVG paths constant; DOM API, not innerHTML; existing handlers untouched. Backup CSP unchanged. Static review only; independent security, actual app, PWA and multi-tab remain open. Prior findings below remain relevant and not revalidated.

# HUN-INTEG-01 | Defensive review (single model)
Scope: inspected source paths in GRAPH.json. No penetration test, no real data, no actual browser execution. Findings are STATIC unless linked to executed synthetic assertions.

| ID | Finding / evidence | Risk | Candidate treatment |
|---|---|---|---|
| I01 | Baseline sw.js fetch handler network-first navigation and cache-first assets | High: mixed releases; errors may break launch | new coherent installed shell, cache-missing 503; W01-W08 PASS mock, real update NOT_RUN |
| I02 | Baseline index.html Uji save()/persist() swallowed localStorage errors and advanced state | High: false success/lost study records | shared save path, write before state, stale guard, S01-S10 helper PASS; UI integration NOT_RUN |
| I03 | Stored participant code interpolated into study HTML and test bar | High if storage poisoned by other same-origin code | escape existing code via esc(), structural check; live exploit NOT_RUN |
| I04 | Legacy key automatically removed on load | Medium: destructive side effect | no automatic deletion; current key has precedence; legacy retained, clear-active wording |
| I05 | localStorage of member and study data unencrypted | High | open; encrypted backup only; migration requires explicit owner consent and design/security review |
| I06 | Concurrent writing: study snapshot check not atomic; mentor Web Locks only cooperating tabs | High | open; single-tab instructions; real multi-tab tests required |
| I07 | External font requests, voice selection not restricted to local service | Medium/High depending on data and platform | open; no TTS network privacy claim; avoid sensitive read-aloud on untrusted services; review separately |
| I08 | Uji pengguna export has no separate consent check and free text may contain private information | High for sensitive use | open; warn in UI; change to export consent policy requires review/owner approval; synthetic data only |
| I09 | Cache eviction can make shell unavailable; install during non-atomic publication could still cache mixed release | Medium/High | open; explicit failure and recovery runbook; actual staging install/upgrade required |
| I10 | Domain reconciliation not complete; no lender or independent expert approval | High | open; no changes to finance or classification; see DOMAIN_VALIDATION.md |

Trust boundaries: browser storage and files, same-origin scripts/service worker, external font and voice providers, user-operated export; no back-end or account added. Threats include corrupted/overwritten state, stale cache, unauthorized access to device, and accidental sharing. Do not run real-data pilot until security/domain gates addressed. No claim of independent security audit.

## Alpha2 | scope tambahan (review statis satu model)
Action Plan membaca nilai field lokal untuk status valid/kosong/tidak valid melalui validator existing, tidak memindahkan nominal ke output, tidak menyimpan atau mengirim nilai. Label ditulis dengan textContent. Input tidak lengkap gagal tertutup. Tidak ada kontrol akses baru. Riwayat temuan di atas tetap historis; tidak ada penutupan risiko penyimpanan internal/konkurensi/domain. Browser nyata dan audit independen belum dijalankan.
