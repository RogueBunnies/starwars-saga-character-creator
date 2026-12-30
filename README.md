# Star Wars Saga Edition Character Creator

Browser-first character construction workspace built with React, TypeScript and Vite.

## Run locally
1. Install Node.js 20+.
2. Run `npm install`.
3. Run `npm run dev`.

## Current build
- Holographic-inspired responsive interface.
- Searchable species, heroic/prestige class, feat and talent registries.
- Sourcebook enable/disable filters.
- Character identity, level 1–20, species and heroic-class selection.
- Ability score entry plus 4d6-drop-lowest rolling and editable standard-array assignment.
- A configurable point-allocation helper with an explicitly provisional cost table.
- Feat and talent selection lists.
- Core-field validation notices and GM override flag.
- Versioned JSON character export.
- Typed catalog records with sourcebook and verification provenance fields.

## Rules/data accuracy
**This is not yet a complete or authoritative Saga Edition rules database.** The current catalog contains 15 species identities, 10 class identities, 4 feat identities and 4 talent/tree seed records. They are marked `needs-verification`; exact species modifiers and traits, class progressions, prerequisites, feat mechanics and talent definitions have intentionally not been guessed.

The ability rolling helper implements 4d6 drop lowest. The displayed standard array is editable. The point-buy cost schedule is a configurable campaign helper and is **not asserted to be an official Saga Edition point-buy rule**. Core validation currently checks identity, level range and enabled class sourcebook only; it does not validate mechanical prerequisites or progression. GM override is stored in export data but does not bypass a fully implemented rules engine yet.

No third-party character-sheet source code or rulebook prose has been copied. Future data expansion should use concise factual fields, exact sourcebook/page provenance, verification status and regression tests. Do not copy copyrighted descriptive text.

## Next work
1. Transcribe and verify species traits/modifiers and full class progressions against licensed primary sources.
2. Add complete feat records and prerequisite expressions.
3. Add talent trees, eligibility, prerequisite expressions and selection limits.
4. Implement tested character progression, defenses, hit points, skills, multiclassing, prestige entry and GM override audit behavior.
5. Add import/migration and persistent local character storage.

## Sourcebook filters
The current filter list covers the 14 configured sourcebook groups in `src/data.ts`. It is a starting selection, not a claim that every Saga Edition publication is represented.
