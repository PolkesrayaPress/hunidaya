# P01/P04 scoped impact | beta2
6 files inspected for this reference graph, 7 direct extracted edges, no exhaustive call graph. Remaining runtime files reviewed for preservation, not full behavior. Source references in GRAPH.json. UI module touches dynamically generated controls by selector; this is inferred cross-module impact, not proof of integration. Pedia data preserved within existing G contract. Reuse existing renderer and event handlers, no rewrite. Main/backup consume new CSS and JS; worker precaches both. Nearest regression: original handlers, label changes, glossary and menu, light/dark, disabled controls, offline update. Full runtime and PWA NOT_RUN.
```mermaid
flowchart TD
 I[index.html] --> J[action-icons.js]
 I --> C[action-ui.css]
 I --> U[ux.css]
 B[backup.html] --> J
 B --> C
 S[sw.js] --> J
 S --> C
```
