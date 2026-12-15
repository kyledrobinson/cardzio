# Cardzio — Foil / Reverse Holo Clarity: Drop-In Spec

Date: 2026-12-15
Scope: three UI fixes from the foil/reverse-holo UX review. No data-model migration required for Fix 1 and Fix 2. Fix 3 adds one optional field.

Current state (verified on the live demo, 2026-12-15):
- Card detail dialog already labels variants in full words ("Regular copies", "Reverse holo copies", "Holo copies (the standard printing)") and prices them separately. Keep it as the reference wording.
- Binder grid uses unexplained badges ("×N", "R"/"R2", "H") and a small "R" toggle under each tile. The toggle is on/off only, even though badges can show "R2".
- The −/+ stepper silently changes meaning by rarity: regular on commons/Energy, holo on rares.
- Pack logging defaults to regular with nothing saying so; tapping "R" only changes colour.
- Hockey uses one "✦" tick for foil-or-parallel, so variants cannot be priced separately (e.g. Anton Frondell RDT-1 Red shows the $4.00 base die-cut price instead of ~C$10.50 for the Red parallel, US$7.50 raw on 2026-12-15).

Design rules for all three fixes:
1. Words, not letters. Anywhere a user chooses a finish, the choice is labelled "Regular", "Reverse holo", "Holo", or the variant name — never only "R", "H", or "✦".
2. State is never colour-only. Selected state gets text, weight, or a check in addition to colour.
3. Counts are settable where they are shown. If a badge can read "R2", the control beside it can set 2.
4. One meaning per control. A stepper labelled "Regular" always edits regular copies, on every rarity.
5. Accessible names match visible labels. No "Add one regular" on a holo rare.

---

## Fix 1 — Binder tiles: labelled finish steppers

### Problem
Binder tiles show "×N" / "R2" / "H" badges and a −/+ pair plus an "R" toggle. New users must memorize the code from the set intro; the R toggle cannot set a count above 1; −/+ means regular on commons and holo on rares.

### Change
Replace the under-tile control row (`−  +  R`) with one labelled stepper row per finish the card actually has:

- Common / uncommon: two rows — `Regular  − 1 +` and `Reverse holo  − 2 +`
- Rare (holo standard): two rows — `Holo  − 1 +` and `Reverse holo  − 0 +`
- Energy (three printings): three rows — `Regular`, `Holo`, `Reverse holo`
- ex / secret rare (one printing): one row — `Copies  − 1 +`

Keep the image badges, but make them match the rows: `×1` stays for regular, `R2` becomes `Reverse ×2` (or keep `R2` only if space forces it, since the row below now spells it out), `H` becomes `Holo ×1`.

If tile height is a concern in the 3-column grid, use the compact form: one row per finish with the label abbreviated to "Regular" / "Reverse" — never a single letter.

### Behaviour
- Steppers write to the same fields the detail dialog already uses (regular copies, reverse holo copies, holo copies). No schema change.
- Minimum 0, no maximum. Decrement at 0 is disabled, not hidden.
- Tapping the tile image still opens card detail; stepper taps must not trigger it (stopPropagation on the control row).
- Owned state at a glance: a tile with regular 0 and reverse 1 must read as owned. Keep the existing lit treatment, driven by total copies > 0 across finishes.

### Markup sketch
```html
<div class="finish-controls" data-card-id="...">
  <div class="finish-row">
    <span class="finish-label">Regular</span>
    <button class="step" data-finish="regular" data-delta="-1"
            aria-label="Remove one regular copy of Heracross">−</button>
    <span class="finish-count" aria-live="polite">1</span>
    <button class="step" data-finish="regular" data-delta="1"
            aria-label="Add one regular copy of Heracross">+</button>
  </div>
  <div class="finish-row">
    <span class="finish-label">Reverse holo</span>
    <button class="step" data-finish="reverse" data-delta="-1"
            aria-label="Remove one reverse holo copy of Heracross">−</button>
    <span class="finish-count" aria-live="polite">2</span>
    <button class="step" data-finish="reverse" data-delta="1"
            aria-label="Add one reverse holo copy of Heracross">+</button>
  </div>
</div>
```

### CSS notes
- Minimum tap target 36×36 px per button; rows separated enough that adjacent steppers are not fat-fingered in a 3-column grid.
- Count uses tabular numbers so rows do not jitter.
- Dim the label (not the whole row) when its count is 0.

### Acceptance criteria
- [ ] Every binder tile shows finish names in words; no bare "R"/"H" control remains.
- [ ] Reverse holo count can be set to 2+ from the binder without opening detail.
- [ ] On a holo rare, the stepper is labelled "Holo" and its aria-label says holo.
- [ ] List view gets the same labelled steppers (it currently shows a bare number plus "R" toggle; Mantine "0 + lit R" must read as owned-reverse).
- [ ] Set intro legend can shrink to one line, since tiles now self-explain.

---

## Fix 2 — Pack logging: visible finish pick

### Problem
In "Log a pack", search results show only name/rarity/"+ add". Finish is chosen after adding via a small "R" button; cards default to regular with nothing saying so; tapping R only changes colour. Pack history tiles show no visible foil badge (variant exists only in alt/title text).

### Change
Each added pack card gets a segmented finish control with the default visibly selected:

```
[ Regular | Reverse holo ]     counts toward: plain set / foil set
```

- Commons/uncommons: segments `Regular` / `Reverse holo`.
- Rares: segments `Holo` / `Reverse holo` (holo is the standard printing; label it "Holo (standard)" if space allows).
- Energy: `Regular` / `Holo` / `Reverse holo`.
- ex / secret rares: no control; show a static "One printing" note instead of an empty slot.
- Under the control, one helper line naming the consequence, e.g. "Counts toward the plain set" for Regular/Holo and "Counts toward the foil set only" for Reverse holo. This mirrors the counting rule collectors actually use: a foil never counts toward the plain set.

Selected segment: filled background + bold label + `aria-pressed="true"`. Unselected: plain background, `aria-pressed="false"`. Colour is a bonus, never the only signal.

### Behaviour
- Default selection is the standard printing (Regular, or Holo for rares) and it is visibly selected from the moment the card is added — no invisible default.
- Changing the segment updates the draft entry's finish field only; counts, pack totals, and "new card" detection recompute from it.
- "New" detection must be finish-aware: pulling a reverse holo of a card owned only as regular is a new foil variant, and the UI should say so ("New foil variant") rather than "Already owned".

### Pack history
- Add a visible badge on history tiles for non-standard finishes: `Reverse holo` (full words at detail size, `Reverse` on small tiles). Standard printing gets no badge.
- Keep the existing alt/title text; the badge is the sighted equivalent.

### Markup sketch
```html
<div class="finish-pick" role="group" aria-label="Finish for Pawmot">
  <button class="segment is-selected" data-finish="regular" aria-pressed="true">Regular</button>
  <button class="segment" data-finish="reverse" aria-pressed="false">Reverse holo</button>
</div>
<p class="finish-note">Counts toward the plain set</p>
```

### Acceptance criteria
- [ ] A freshly added pack card visibly shows its finish selected; no card is ever in an unlabelled default state.
- [ ] Finish names are full words; the letter-only "R" button and its colour-only state are gone.
- [ ] Helper line updates with the selection and states which set the copy counts toward.
- [ ] Pack history tiles visibly badge reverse holo pulls.
- [ ] Screen-reader labels match visible text ("Finish: reverse holo" is fine; it must not be the only place the state exists).

---

## Fix 3 — Hockey: variant choice instead of one foil tick

### Problem
Hockey cards get a single "✦" toggle labelled "Foil or parallel copy". Foil and parallel are indistinguishable, so pricing cannot tell variants apart. Live example: Anton Frondell Rookie Die-Cut RDT-1 — base die-cut raw US$3.25 vs Red parallel raw US$7.50 (2026-12-15). Cardzio shows $4.00, i.e. base pricing, undervaluing the Red copy by roughly 2.5×.

### Change
Replace the ✦ toggle with a variant picker driven by the set checklist data:

- Each hockey card entry gains an optional `variant` field (string, default `"Base"`).
- The checklist defines allowed variants per card or per insert set, e.g. Rookie Die-Cut: `["Base", "Red"]`; Young Guns: `["Base", "Outburst Silver", "UD Exclusives /100", ...]` as far as the checklist data goes.
- UI: in card detail, a labelled select or segmented control — `Variant: [ Base | Red ]`. In binder/list, show the variant name as a badge when it is not Base (e.g. `Red`), replacing the ✦.
- Copies: variant is per-copy, not per-card. If a user owns base and Red of the same card, they are two inventory lines (or a copies list with variant per copy). Simplest model that survives contact with reality:

```js
// before: { cardId, copies: 2, foil: true }
// after:  { cardId, copies: [ { variant: "Base" }, { variant: "Red" } ] }
```

  If the Google Sheet backing store makes per-copy rows awkward, use one row per (cardId, variant) with a count column — same shape as Pokémon finishes, which the sheet already handles.

- Pricing: the price-check queue keys on (cardId, variant). Queue entries display the variant name so a manual price check prices the Red, not the base. Existing queued prices with no variant migrate to `"Base"`.
- Filter: replace "✦ Holo / foil" style lumping on the hockey side with `Variant: Any / Base / Parallel` at minimum; per-variant filtering is a nice-to-have.

### Migration
- Existing `foil: true` copies become `variant: "Foil/parallel (unspecified)"` so nothing is silently repriced as Base. Prompt once in the UI to specify; until specified, exclude from value totals or value at Base with a visible "variant unspecified" flag — pick one and label it, do not silently treat as Base.
- Pokémon side is unaffected; its finishes are already distinct fields.

### Acceptance criteria
- [ ] Frondell RDT-1 can be recorded as Red and prices from the Red queue entry (~C$10.50 at US$7.50 × 1.40), not the $4.00 base price.
- [ ] Binder badge shows the variant name in words for non-Base copies; no bare ✦ remains.
- [ ] Owning Base + Red of one card shows both, with separate counts and prices.
- [ ] Pre-existing foil ticks survive migration as "unspecified" and are visibly flagged, never silently valued as Base.

---

## Suggested order

1. Fix 2 (pack logging) — smallest change, removes the invisible default where data enters the system.
2. Fix 1 (binder/list steppers) — reuses the same finish vocabulary; pure presentation over existing fields.
3. Fix 3 (hockey variants) — the only one touching the data model and price queue; do it when you next touch the sheet schema.

## Out of scope
- Explaining what a reverse holo physically looks like (pattern across the card body vs holo art box). Worth one line in the set intro eventually: "Reverse holo: foil everywhere except the artwork." Not required by any fix above.
- Splitting the Pokémon "✦ Holo / foil" filter into Holo vs Reverse holo. Same lumping problem as hockey; five-minute change once Fix 1 wording exists.
