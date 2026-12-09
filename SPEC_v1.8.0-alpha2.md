# HUN-QUIZ-02 | 1.8.0-alpha2 | STANDARD
Baseline 1.8.0-alpha1 SHA-256 61788cbfa3c0f9eaf4f0c0998f919f8095b0a383b89c97cf76b5b09063bdb69d. Framework 2.1-alpha1; P07/P01/P02/P03/P06/P05. Scope: quiz content and navigation only, relevant documentation, version and cache manifest. No changes to sensitive storage, calculation, URL, other tools, design tokens, hero or footer (except version).
- AC01: 48 unique questions, 6 categories of 8; preserve the 10 old learning objectives; simple language, three choices, one correct answer and explanation each.
- AC02: choose category or all; selected category score, progress and explicit unanswered count; no score until check; no wrong classification for unanswered; answers retained when switching category in same session.
- AC03: reset only selected category (all only if explicitly selected), feedback invalidated when answer/category changes; no persistence, export, network or credit score.
- AC04: mobile and desktop, light/dark; use existing semantic CSS tokens; keyboard-accessible labeled select, fieldsets, radio, buttons, live summary.
- AC05: preserve non-quiz runtime bytes except version, script reference and quiz entry description; new local JS in PWA cache; update README, changelog, test evidence and rollback.
Required gates: baseline/scope, AC, focused unit/UI and regression diff, review, package, full integration and PWA upgrade before STABLE. No domain/production approval implied. Existing domain validation remains open. New items educational only, no changing thresholds or current rates.
