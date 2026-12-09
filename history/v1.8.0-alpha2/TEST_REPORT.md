# HUNIDAYA 1.8.0-alpha2 | HUN-QUIZ-02 | 2026-12-09
Baseline 61788cbfa3c0f9eaf4f0c0998f919f8095b0a383b89c97cf76b5b09063bdb69d; candidate runtime manifest digest 1da7f6eeab555ac53b791bd8a1da0ce02b8572a363d959d3991692bbcc3d2060. Framework v2.1-alpha1. No production action. Single-model review, not independent.

| ID | AC | Environment / method | Actual | Status / evidence |
|---|---|---|---|---|
| RED01 | AC01 | Python static count baseline | 10 < 40, expected failure | FAIL expected baseline, tests/QUIZ_RED.txt |
| U01-U08 | AC01-03 | Node 22, node --test tests/quiz.test.cjs; new module only | 8/8 tests | PASS, tests/QUIZ_UNIT_RESULTS.txt |
| UI01-UI21 | AC02-04 | Chromium via Playwright, inert baseline HTML/CSS + new quiz.js; no network; 360,390,1440 | 21 checks | PASS, tests/QUIZ_UI_RESULTS.txt |
| S01-S30 | AC01/04/05 | Python parse/diff and node --check | 30 checks | PASS, tests/QUIZ_STATIC_RESULTS.txt |
| I01 | AC05 | Full app integration, keyboard journey, PWA offline/upgrade | not executed | NOT_RUN |
| D01 | AC01 | Expert review of educational/domain material | not executed | NOT_RUN |

Total 59 focused PASS, excluding archive checks. Prior tests are historical only (history/v1.8.0-alpha1). Source diff verifies unchanged financial scripts and other tools; not runtime evidence. No new persistent data. Review findings: category answers retained in DOM for session, no privacy-sensitive export; no new financial assumptions; prior inherited risks remain. Candidate only; stable blocked by full runtime, PWA and domain review. No claim of complete accessibility compliance. Screenshot from isolated browser only.
