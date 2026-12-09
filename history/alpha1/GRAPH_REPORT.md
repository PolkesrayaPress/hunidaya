# HUN-FIN-01 | Scoped dependency graph
Coverage: all 17 baseline file paths inventoried; all 11 baseline runtime file hashes verified against manifest. Behavior inspection focused on index.html, sw.js, assets/ux.css and ux.js, with docs and checkpoint. Not a complete call graph. Dynamic wrappers of render/navigate and storage modules are only partially inspected; runtime dispatch unknown.

Direction: caller/dependent -> callee/dependency. Candidate source edges (EXTRACTED):
- index.html:499 -> assets/planning.js (script order, before domain initialization; verify with S09).
- index.html:620 render -> assets/planning.js:43–46 invalidate; clears comparison after main render.
- index.html:630 renderSimulation -> planning.js:5 actualWorst; additional display only.
- index.html:645 reportText -> planning.js:5 actualWorst; plain-text labels corrected, no change to JSON schema.
- index.html:607,610,3333 -> planning.js reset; clear new transient fields on preset/blank/mentor load.
- index.html:3439 -> planning.js:26 init; getModel callback reads lastModel; engine object JC passed in.
- planning.js:16–24 compare -> injected engine.classifyFinancial / amortization; baseline JC definitions index.html:529–547 and JC export at 653. Mock testing confirms contract only; full runtime integration NOT_RUN.
- planning.js:26–46 init -> #hpCompare/#hpGoal controls (index.html:460–461); DOM textContent for output, no network or persistence.
- sw.js:5 -> assets/planning.js (precache addition), install/activate/fetch otherwise unchanged.
- assets/ux.css final appended rules -> hp-tool/hp-result markup; existing CSS exact prefix.

TO-BE implemented: existing five-step form -> lastModel -> planning adapter -> comparison output (transient); separate goal inputs -> simple target arithmetic -> transient output. Existing classifyFinancial remains responsible for status, paired monthly indicator has no write path to it. No new backend, storage schema, route or external service. Runtime dependency evidence is static; unknown wrapper interactions require full regression. P01/P04 scope limited to modified paths. See runtime hashes in RELEASE_MANIFEST.json; tests T01–14, UI01–08, S01–14, JS01–12 cover affected paths.
