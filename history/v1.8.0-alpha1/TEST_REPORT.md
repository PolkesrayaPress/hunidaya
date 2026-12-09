# 1.8.0-alpha1 | TEST REPORT | 2026-12-08
Baseline 9ed938342f45a152d1a5be08009b7ae3f4e015244264666ffbd07f1b5e63ad53. Current evidence in tests/READINESS_*; beta1 reports historical under history/beta1 and prior test files (do not treat as current). Node v22.16.0, Chromium via Playwright, Python/BeautifulSoup in sandbox. Candidate identity bound to runtime SHA-256 in RELEASE_MANIFEST.json.
| ID / AC | Method | Expected / actual | Status |
|---|---|---|---|
| U01-U10 / AC02-04 | node --test tests/readiness.test.cjs | 10 unit assertions/groups pass (blank, zero, parse, invalid, sums, check counts, scoring) | PASS |
| UI01-UI16 / AC01-04 | python tests/readiness_ui.py | 10 interactions and 6 viewport/theme no-overflow checks pass; actual new HTML/CSS, only new JS executed | PASS |
| S01-S35 / AC01-06 | python tests/verify_readiness.py BASELINE.zip | 35 checks pass, old inline JS normalized version, CSS, IDs, photo, footer, route, precache, syntax | PASS |
| D01 / AC05 | official source notes | educational source review, no bank/domain reviewer | STATIC |
| RED | prior code lacks new module; no intended failing test run | not executed | NOT_RUN |
| I01 | full app browser / route transitions / financial regression | inherited scripts not executed | NOT_RUN |
| I02 | install/upgrade/offline PWA, real device | not executed | NOT_RUN |
| I03 | expert domain, accessibility full, mentor privacy | not executed | NOT_RUN |
| I04 | original 88 tests | suite absent | BLOCKED |
Current 61 focused checks PASS; not a production readiness percentage. Screenshots isolated fixture only. Release CANDIDATE. Scope decisions: no storage/export; no automatic fee or eligibility claims; header adds only one route; no change to financial status. Existing High risks (mentor data, domain validation, integration) remain open. No production deployment.
