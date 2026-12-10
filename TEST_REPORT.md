# HUNIDAYA v2.0.0-RC2 | TEST_REPORT
CANDIDATE. Baseline 32945eac3a8ffb10918d58d663987bacee22fc58bfc85095837c9b29de21de20; runtime digest 05a9ca0080083cf70e79fd7c8d572c927ee7c497234390f664a7f73f05b1a11d.

46 executed assertions before packaging: 14 isolated helper unit tests, 32 structure/diff/syntax assertions. No legacy runtime scripts executed. No browser, PWA lifecycle, domain reviewer or independent security tests. See Developer tests/V2_RC2_TEST_TRACE.json (post-package evidence distributed separately).

| ID | Status | Criterion |
|---|---|---|
| B01 | PASS | baseline hash and CRC exact |
| B02 | PASS | 26 baseline hashes match |
| D01 | PASS | only 3 intended runtime paths differ |
| D02 | PASS | inline CSS equal |
| D03 | PASS | all static IDs unchanged |
| D04 | PASS | backup version only |
| D05 | PASS | no SW logic change beyond version and table |
| D06 | PASS | 25 SW hashes match exact file bytes |
| D07 | PASS | both export handlers guarded before download |
| D08 | PASS | guard before constructing utterance |
| D09 | PASS | extracted helper identical to candidate |
| U01 | PASS | ready and confirmed |
| U02 | PASS | cancel does not export |
| U03 | PASS | stale before consent |
| U04 | PASS | unreadable before consent |
| U05 | PASS | stale after consent |
| U06 | PASS | each export requests confirmation |
| U07 | PASS | prefer local Indonesian voice even if remote listed first |
| U08 | PASS | remote Indonesian voice fallback |
| U09 | PASS | missing Indonesian voice |
| U10 | PASS | local voice needs no additional confirmation |
| U11 | PASS | remote declined |
| U12 | PASS | remote accepted |
| U13 | PASS | unknown localService requires confirmation |
| U14 | PASS | no voice blocks action |
| JS-assets/action-icons.js | PASS | syntax valid |
| JS-assets/backup-crypto.js | PASS | syntax valid |
| JS-assets/backup-ui.js | PASS | syntax valid |
| JS-assets/mentor-dashboard.js | PASS | syntax valid |
| JS-assets/mentor-guard.js | PASS | syntax valid |
| JS-assets/planning.js | PASS | syntax valid |
| JS-assets/quiz.js | PASS | syntax valid |
| JS-assets/readiness.js | PASS | syntax valid |
| JS-assets/reserve.js | PASS | syntax valid |
| JS-assets/test-store.js | PASS | syntax valid |
| JS-assets/ux.js | PASS | syntax valid |
| JS-sw.js | PASS | syntax valid |
| JS-index.html-5 | PASS | syntax valid |
| JS-index.html-6 | PASS | syntax valid |
| JS-index.html-7 | PASS | syntax valid |
| JS-index.html-8 | PASS | syntax valid |
| JS-index.html-9 | PASS | syntax valid |
| JS-index.html-10 | PASS | syntax valid |
| JS-index.html-11 | PASS | syntax valid |
| JS-index.html-12 | PASS | syntax valid |
| JS-index.html-16 | PASS | syntax valid |

NOT_RUN: full browser integration, actual export/voice dialog, actual PWA install/upgrade/offline, multi-tab, domain/security reviews and institution approval. RED not run before patch; prior RC1 source lacks export consent and local voice prioritization (STATIC).
