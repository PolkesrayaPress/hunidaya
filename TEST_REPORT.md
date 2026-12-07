# TEST REPORT | HUNIDAYA v1.6.7 CANDIDATE

Batch HUN-UI-03; framework POLKESRAYA AI ENGINEERING v2.0-alpha3; baseline SHA-256 `fe556bf641c56556891c1afa8ebb1d0e8d484cde00fa5ee255c05a835a7473e1`; candidate CSS SHA-256 `25fb4de1f55dae6b6f0919601d4ce178edcba2e82d518c0bed7c1adb89853771`. Environment Python, tinycss2, BeautifulSoup and Node --check. No application scripts executed.

AC01 baseline lock; AC02 approved red expansion only; AC03 selected contrast/print guard; AC04 preserve behavior and assets; AC05 candidate package and rollback.

| ID | AC | Status | Criterion | Actual |
|---|---|---|---|---|
| T01 | AC01 | PASS | Baseline matches checkpoint; CRC and safe paths | SHA fe556bf641c56556891c1afa8ebb1d0e8d484cde00fa5ee255c05a835a7473e1; CRC None |
| T02 | AC02 | PASS | CSS append-only, screen-only | Baseline CSS prefix unchanged; one screen media rule appended |
| T03 | AC03 | PASS | No CSS syntax/declaration parser errors | Parsed 18 rules; errors [] |
| T04 | AC04 | PASS | HTML and inline scripts identical except version | Reverse version normalization byte-identical |
| T05 | AC04 | PASS | Service worker unchanged except version/cache | Reverse version normalization byte-identical |
| T06 | AC04 | PASS | All other files preserved including image/manifest/JS | Identical: PHOTO_LICENSE.md, assets/Housing.webp, assets/hero-fallback.svg, assets/ux.js, icons/apple-touch-icon.png, icons/icon-192.png, icons/icon-512.png, icons/maskable-512.png, manifest.webmanifest |
| T07 | AC02 | PASS | Static target selectors exist; KPI generated from existing JS template | {'.huni-header nav a': 4, '.huni-public .btn-primary': 3, '.content .btn-primary:not(#btnDemo)': 6, '.huni-intro .huni-kicker': 1, '.huni-public section:not(.huni-note) > h2': 7, '.huni-subhead h1': 2, '.content .sec-head h2': 8, '.huni-feature': 12, '.huni-steps li': 9, '.huni-symbol': 12, '.nav button.active .numb': 1, '.content #overviewKpis': 1, '.huni-footer': 1, '.huni-app-footer': 1, '.huni-developers strong': 2}; KPI template found in render code |
| T08 | AC03 | PASS | Selected normal text pairs >= 4.5:1 | Red action/nav (navy text): 5.78; Red hover (navy text): 4.94; Light heading on white: 5.58; Light heading on paper: 4.77; Light red badge: 4.92; Dark heading on navy: 10.78; Dark heading on dark paper: 9.97; Dark footer/heading on panel: 8.34; Dark red badge: 6.78 |
| JS01 | AC04 | PASS | Node --check (syntax only) | exit 0; 30016 chars |
| JS02 | AC04 | PASS | Node --check (syntax only) | exit 0; 56660 chars |
| JS03 | AC04 | PASS | Node --check (syntax only) | exit 0; 18163 chars |
| JS04 | AC04 | PASS | Node --check (syntax only) | exit 0; 12522 chars |
| JS05 | AC04 | PASS | Node --check (syntax only) | exit 0; 22455 chars |
| JS06 | AC04 | PASS | Node --check (syntax only) | exit 0; 3020 chars |
| JS07 | AC04 | PASS | Node --check (syntax only) | exit 0; 2164 chars |
| JS08 | AC04 | PASS | Node --check (syntax only) | exit 0; 240 chars |
| JS09 | AC04 | PASS | Node --check (syntax only) | exit 0; 3484 chars |
| JS10 | AC04 | PASS | Node --check (syntax only) | exit 0; 1545 chars |
| T09 | AC05 | PASS | Runtime manifest matches all 11 runtime files; no changes outside scope | All hashes and byte sizes recomputed |
| R01 | AC02/03 | NOT_RUN | Visual review all four views, desktop/mobile, light/dark, focus/hover | No browser render in this batch |
| R02 | AC04/05 | NOT_RUN | HTTPS PWA upgrade/offline/rollback, theme and data persistence | No runtime |
| R03 | AC04 | NOT_RUN | Full functional and financial regression/domain validation | No runtime or domain approval |
| R04 | AC04 | BLOCKED | Historical 88-test suite | Not available |

Prior PASS results are historical only. Static tests do not establish rendered contrast across all components or user acceptance. No deployment.
