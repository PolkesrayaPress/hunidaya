# Focused graph HUN-FIN-02
All baseline runtime paths inventoried/hash checked S01 (12 files). Scoped graph covers 3 edited/new runtime files; other 10 runtime files unchanged (S05), not full function coverage.
- index -> reserve: script load, index.html:500
- simulation -> reserve: call, index.html:632
- report -> reserve: call, index.html:648
- txt -> reserve: call, index.html:650
- sw -> reserve: precache, sw.js:5
Impact: simulation and report/text export, offline shell. No write edge to classification or storage in new module. Dynamic legacy wrappers and runtime dispatch remain unknown. GRAPH.json records file hashes, six nodes and five direct edges.
