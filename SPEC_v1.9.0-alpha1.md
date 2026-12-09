# HUN-MENTOR-01 | v1.9.0-alpha1
Scope STANDARD, Community & Mentoring first slice. Baseline 1.8.0-alpha2 SHA256 2fe05c89f15480f9b5764e2277cb012488c1604710d8fa941d89b1dfcc4aceaf. Installed version unknown. Framework v2.1-alpha1.
- AC01: existing key and schema unchanged; guard compares exact stored snapshot, refuses stale or unreadable data, failed write leaves state unchanged.
- AC02: writes by cooperating tabs serialized with Web Locks when available; fallback snapshot check and explicit single-tab advice; concurrent click refused. No guarantee against old/non-cooperating tabs.
- AC03: stale mentor page hides profile/actions, offers explicit reload with warning about unsaved simulation; storage event and re-entry check; opening/export checks freshness; no new data, no automatic deletion.
- AC04: preserve financial engine, CSS, quiz, routes, photo, names, existing consent and export formats (version excepted); documentation and cache version consistent.
- AC05: actual unit tests for new guard with synthetic storage, syntax/diff/manifest/CRC; whole app, genuine multi-tab, PWA and accessibility remain required before stable.
Non-goals: no encryption migration, new personal data, history or central accounts, no production deployment. Sensitive schema/access changes require explicit owner authorization. Domain engine unchanged; inherited domain gate remains.
