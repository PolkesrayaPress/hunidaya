# HUN-MENTOR-02 test report | 1.9.0-alpha3
Runtime digest (SHA256 canonical JSON of runtime file hashes/sizes): 2643a040a3b7ba72f11182cb986eae56fc1545dae0870f6806e5fd7caeeed599. Baseline 95f2c82f8ae91b390cd5369437d6fee988d329176008d69d46322d7c45047bba. Date 2026-12-09. Synthetic only. No prior PASS imported.
| ID | AC | Environment / method | Actual / criterion | Status | Evidence |
|---|---|---|---|---|---|
| U01-10 | AC01-03 | Node.js v22.16.0 node --test tests/mentor_dashboard.test.cjs | 10/10 assertions suites, separate statuses, overlap, reserve 0, unknown values, filters, no mutation | PASS | tests/MENTOR_DASHBOARD_UNIT.txt |
| UI01-12 | AC01-02,04 | Chromium headless via Playwright set_content; only newly authored dashboard JS and baseline CSS, synthetic models and row callback | 12/12: initial/filter/empty/restore, six viewport+theme checks, disabled empty filter | PASS | tests/MENTOR_DASHBOARD_UI.txt |
| S01-17 groups | AC03-05 | Python static comparison + Node --check; no existing scripts executed | 51 individual checks, scope/diff/manifest/IDs/syntax pass | PASS | tests/MENTOR_DASHBOARD_STATIC.txt |
| RED | AC01 | baseline absence inspection | no prior dashboard mount; behavioral RED not executed | NOT_RUN | SPEC |
| I01 | AC02-03 | Full app with actual localStorage and two tabs | not run; isolated callback does not prove original integration | NOT_RUN | UAT in ROLLBACK.md |
| I02 | AC04 | install/offline/upgrade/rollback PWA | not run | NOT_RUN | ROLLBACK.md |
| I03 | AC04 | keyboard/accessibility full app, real devices | not run | NOT_RUN | ROLLBACK.md |
| I04 | AC01-03 | domain and independent privacy/security review | no review evidence | NOT_RUN | SPEC |
Result: 73 targeted checks PASS (10 unit + 12 isolated UI + 51 structural/syntax). No STABLE. No real user data or deployment. Screenshot separate, synthetic, not live site. Prior evidence retained in history and tests; not current PASS.
