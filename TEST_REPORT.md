# 2.0.0-RC1 | Evidence
36 PASS on focused archive/HTML/diff/hash/syntax checks. No browser, PWA lifecycle, actual user data, independent security or domain review. RED01 baseline lacks checklist (expected). See developer tests/V2_RC1_TEST_TRACE.json. Distribution reconstruction is checked separately after packaging.

| ID | Method | Status |
|---|---|---|
| B01 | baseline SHA256 and CRC | PASS |
| B02 | all 26 baseline runtime hashes match | PASS |
| U01 | section inserted within existing guide | PASS |
| U02 | four native disclosure panels | PASS |
| U03 | eight checkbox labels associated, no duplicate IDs | PASS |
| U04 | no form/JS/name or event handlers in inserted section | PASS |
| U05 | route links match existing views | PASS |
| R01 | index reverse diff exact | PASS |
| R02 | backup reverse diff exact | PASS |
| R03 | 23 unchanged runtime byte comparisons | PASS |
| R04 | SW logic exact outside hashes/version | PASS |
| R05 | 25 expected asset hashes exact | PASS |
| D01 | README references new documents and version | PASS |
| L14 | node --check assets/action-icons.js | PASS |
| L15 | node --check assets/backup-crypto.js | PASS |
| L16 | node --check assets/backup-ui.js | PASS |
| L17 | node --check assets/mentor-dashboard.js | PASS |
| L18 | node --check assets/mentor-guard.js | PASS |
| L19 | node --check assets/planning.js | PASS |
| L20 | node --check assets/quiz.js | PASS |
| L21 | node --check assets/readiness.js | PASS |
| L22 | node --check assets/reserve.js | PASS |
| L23 | node --check assets/test-store.js | PASS |
| L24 | node --check assets/ux.js | PASS |
| L25 | node --check sw.js | PASS |
| L26 | node --check index.html inline 6 | PASS |
| L27 | node --check index.html inline 7 | PASS |
| L28 | node --check index.html inline 8 | PASS |
| L29 | node --check index.html inline 9 | PASS |
| L30 | node --check index.html inline 10 | PASS |
| L31 | node --check index.html inline 11 | PASS |
| L32 | node --check index.html inline 12 | PASS |
| L33 | node --check index.html inline 13 | PASS |
| L34 | node --check index.html inline 17 | PASS |
| D02 | all public paths present | PASS |
| D03 | batches under 90 files | PASS |

RC2 owner report: USER_REPORTED_PASS, not evidence for candidate. All UAT and expert review NOT_RUN.
