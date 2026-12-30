# Star Wars Saga Edition Character Creator

Browser-first character construction workspace. Built with React, TypeScript and Vite.

## Run locally
1. Install Node.js 20+.
2. Run `npm install`.
3. Run `npm run dev`.

## First build
- Holographic-inspired responsive UI.
- Species, classes, feats and talents registry views.
- Search and sourcebook filters across the 14 selected/expanded sourcebook groups.
- Character core: name, level 1–20, species, heroic class, GM override toggle.
- JSON export.

## Important data status
This is the first functional foundation, **not a complete Saga Edition rules database**. The included catalog entries are compact seed records to establish the UI and data shape. They are deliberately marked partial and are not an authoritative rules reference. Species modifiers, exact traits, prerequisites, class progression, feat effects, talent trees and cross-sourcebook interactions still need source-by-source verification and automated rules tests.

No third-party character-sheet code or rulebook prose has been copied into this project. Future catalog additions should use concise factual fields, sourcebook/page provenance, and a verification status; avoid reproducing copyrighted descriptive text.

## Next implementation stages
1. Complete species and class records, including structured traits, modifiers, class progression and page provenance.
2. Expand feat prerequisites and mechanical effects as structured data.
3. Expand talent trees, class eligibility, and prerequisite graphs.
4. Implement strict validation, GM overrides, ability generation (point buy, dice, array), and save/import migrations.