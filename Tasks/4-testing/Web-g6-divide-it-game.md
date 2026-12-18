# G6 division game "Divide it" on the Labs page

- **Owner:** Claude (for VANN Seavlong)
- **Started / updated:** 2026-12-17 / 2026-12-18
- **Tier:** T1 · static HTML game in public/ plus one labs.ts entry, no new route or shared component
- **Touches:** public/games/divide-it.html, src/content/labs.ts

## Goal
Tap-to-play division game for a Grade 6 student who avoids long text: sharing sweets onto plates (levels 1 to 2), then long division as a Divide, Multiply, Subtract, Bring down loop (levels 3 to 6), picture hints, stars.

## Done when
- [x] eslint, tsc and npm run build pass
- [x] Big numbers levels 7 to 10 (3 to 5 digit ÷ 2 digit) played through on a phone-size screen
- [x] Card shows on /labs and opens /games/divide-it.html; all six levels played through on a phone-size screen
- [ ] Owner tried it with the student

## Feedback
- 2026-12-18, owner: "only for basic understanding, not practical for big and long number divided". Added a Big numbers section (levels 7 to 10: 3-digit ÷ 11 to 19, 3-digit ÷ 12 to 29 with remainders, 4-digit ÷ 12 to 49, 5-digit ÷ 12 to 99) with a tappable times ladder for the divisor, a column subtraction hint for big subtractions, 2-digit divisor columns in the grid, a grid that grows row by row, and a sticky question plus 2-row number pad at the bottom of the screen.
