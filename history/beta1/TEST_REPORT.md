# HUNIDAYA 1.7.0-beta1 | HUN-FIN-02 | 2026-12-08
Candidate runtime hashes: RELEASE_MANIFEST.json. Baseline SHA-256 9e021383d027c337142cab0e956d22f127538ea01b10c0bef5e600c2df34367d. Evidence from alpha1 moved to history/alpha1; historical only (test scripts there retain original paths; not current tests).

| ID | AC | Method / criterion | Actual | Status | Evidence |
|---|---|---|---|---|---|
| U01–09 | AC1 | Node v22.16.0, authored reserve.js unit tests (valid/invalid, no reserve, rounding, no mutation) | 9/9 | PASS | tests/RESERVE_RESULTS.txt; tests/reserve.test.cjs |
| S01–12, JS-* | AC2–4 | Python static/deterministic comparisons and node --check, no legacy scripts executed | 25/25 | PASS | tests/BETA_STATIC_RESULTS.json; tests/verify_beta.py |
| D01 | AC2 | Compare 11 pairs to manually transcribed official appendix | 11 matched | PASS (numeric comparison only) | DOMAIN_VALIDATION.md; S03 |
| D02 | AC2 | Official KPP Art 4 text and screenshots | partial review | STATIC | DOMAIN_VALIDATION.md |
| D03 | AC2 | Visual confirmation Kepmen PDF | screenshot inaccessible | BLOCKED | DOMAIN_VALIDATION.md |
| D04 | AC2 | Full domain and lender approval | unavailable | NOT_RUN | DOMAIN_VALIDATION.md |
| R01 | AC3–4 | Full browser integration, mobile, both themes | not executed | NOT_RUN | staging checklist |
| R02 | AC4 | PWA install/offline/upgrade/rollback | not executed | NOT_RUN | ROLLBACK.md |
| R03 | AC4 | RED first | not executed | NOT_RUN | no TDD claim |
| R04 | AC4 | Historical 88 tests | suite unavailable | BLOCKED | prior checkpoint |

Total fresh deterministic/unit checks 34 PASS; D01 is already included in S03, not extra. Full app and old scripts were not executed, consistent with project prohibition. New module reviewed and executed in isolation. No screenshots/actual user test. No production action. Open privacy issues and domain approval block STABLE. Candidate only.
