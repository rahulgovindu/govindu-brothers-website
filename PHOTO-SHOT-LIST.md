# Website Photo Shot List

One afternoon with a phone at the warehouse/market yard. Landscape orientation,
daylight, clean background where possible. Send originals (no WhatsApp compression —
use email or Drive). Run `npm run optimize-images` after adding them to the site.

## Priority 1 — hero images (replace stock-style heroes)

1. **Stacked export bags** — pallet or stack of printed rice bags, labels readable.
   → replaces basmati/parboiled page heroes
2. **Container stuffing** — open container half-loaded with bags, worker mid-action.
   → strongest single trust photo; use on /export-markets and parboiled hero
3. **Red chilli lot** — heap or spread of dried chillies at the market yard
   (Warangal/Guntur), preferably with grading in progress.
   → replaces red-chilli and chilli-powder heroes

## Priority 2 — trust strip / about page

4. **Grain close-up in hand** — palm full of basmati (shows grain length) and
   another of parboiled rice (shows golden colour)
5. **Sampling/inspection moment** — someone probing a bag with a sampling spear
   or checking moisture with a meter
6. **Sealed container with bolt seal** — doors closed, seal number visible-ish
7. **Team photo** at the office or warehouse (even 2–3 people)

## Priority 3 — nice to have

8. Weighbridge / truck being loaded
9. Lab sample bottles or COA paperwork on a desk (blur any confidential numbers)
10. Market yard wide shot showing scale

## Rules

- NEVER stage with someone else's branded bags in frame
- No competitor marks, no expired cert documents visible
- If a buyer's private-label bags are shown, get that buyer's OK first
- Faces: ask permission from anyone identifiable

## Where each photo goes (tell Claude / the developer)

| Photo | Replaces |
|---|---|
| Stacked bags | `src/assets/basmati_rice.webp` hero usage |
| Container stuffing | `src/assets/parboiled_rice.jpg` hero usage |
| Chilli lot | `src/assets/red-chilli-hero.webp` usage |
| Grain close-ups | variety cards on rice pages |
| Team/inspection | About page + a new "Our Operation" strip |
