# HUN-INTEG-01 scoped graph
24 runtime files inventoried and hashed; 11 scoped nodes, 14 extracted source edges with location; 13 other runtime files only checked by hash/reference. No exhaustive call graph, no dynamic runtime proof. Reverse impact: index.html -> test-store.js and test bar -> shared transition; ux.js reads study state; sw.js -> index/backup and test-store. Neighbors: mentor and finance source preserved; UAT05-11 needed.

```mermaid
graph TD
  SW[Service worker] --> IDX[index.html]
  SW --> BK[backup.html]
  SW --> TS[test-store.js]
  IDX --> TS
  TB[Test bar in index] --> IDX
  UX[ux.js] --> IDX
  IDX --> M[mentor guard/dashboard]
  BK --> BC[backup UI/crypto]
```
Diagram is conceptual mapping of extracted edges, not execution proof.
