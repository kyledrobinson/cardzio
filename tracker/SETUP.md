# Cardzio setup

The Google Sheet is the database. The website is served by Apps Script attached to that Sheet.
One-time setup, about five minutes.

## 1. Create the Sheet and paste the code

1. Go to sheets.new and name the spreadsheet `Cardzio`.
2. Extensions > Apps Script.
3. In the editor, replace the contents of `Code.gs` with the `Code.gs` from this folder.
4. Click + > Script, name it `Checklists`, paste `Checklists.gs`.
5. Click + > Script, name it `Seed`, paste `Seed.gs`.
6. Click + > HTML, name it `Index` (exactly, no extension), paste `Index.html`.
7. Save.

## 2. Build the tabs and load your collection

1. In the function dropdown at the top choose `setup`, click Run.
2. Approve the permission prompt (it is your own script asking for your own Sheet; photo upload also needs Drive).
3. Back in the Sheet you now have tabs: Sets, Cards, Packs, Purchases, PriceHistory, Settings, Summary.

`setup` is safe to re-run. It only seeds data when the Sets tab is empty.

**Already set up the first version?** Replace all the files with the new ones, add `Checklists`, run `setup` again,
then publish a new version (see step 3). It adds the new columns, fills in every card name and image, and merges
the cards that had no number into their numbered slot. Nothing you entered is removed.

## 3. Publish the site

1. In Apps Script: Deploy > New deployment > type: Web app.
2. Execute as: Me. Who has access: Only myself.
3. Deploy, copy the web app URL, open it on your phone and add it to the home screen.

After editing any code later: Deploy > Manage deployments > edit > Version: New version.

## 4. Optional: turn on photo scanning

In Log a pack, "Scan a photo" sends your picture of a laid-out pack to Claude, which lists the cards (with doubles
counted) for you to review before saving. It needs your own Anthropic API key and costs a few cents per photo.

1. Create a key at console.anthropic.com (API keys). Billing is separate from a Claude app subscription.
2. In Apps Script: Project Settings (gear icon) > Script properties > Add script property.
   Property `ANTHROPIC_API_KEY`, value = your key. Save. The key stays in your script; it is never in the Sheet or the page.
3. Optional: add `CLAUDE_MODEL` to choose the model (default `claude-sonnet-5-5`).
4. Run `setup` once more and approve the new "connect to an external service" permission, then publish a new version.

Without a key, "Paste a list" does the same job from text: one card per line, like `Jolteon #32`, `2x Magmar`, `#116 foil`.

## Finishes and variants

- **Pokémon:** each card has a labelled stepper per finish it exists in: Regular and Reverse holo for commons and
  uncommons, Holo and Reverse holo for rares, a single Copies row for ex cards and secret rares.
- **Two completion figures:** the plain set counts cards you own in their standard printing; the reverse holo set
  counts reverse holos. A reverse holo does not count toward the plain set.
- **Hockey and other sports:** a parallel is a named variant (Red, Outburst Silver) with its own row, count and
  price. Open a card > Variants of this card > Add a copy. The `variants` column on the Sets tab lists the names
  offered for that set; you can also type any name.
- Copies ticked as "foil / parallel" before variants existed are shown as "Parallel, not named" and valued at the
  base price until you name the variant.

## Market prices

- **Pokémon:** open a card > Get market price, or in the Binder tap "Update prices for cards I own". This pulls the
  TCGplayer market price (USD, based on recent TCGplayer sales) through the free TCGdex API, for regular and
  reverse holo, and records the date. No key needed. First use asks you to approve the external-service permission.
- **eBay sold listings:** every card has an "eBay sold listings" button that opens eBay.ca filtered to sold and
  completed, newest first. eBay does not offer sold-price data to ordinary developers, so the app cannot read it
  for you; check the page and type the value in.
- **Price check (Lists > Price check):** a queue of your cards that still need a price, rarest first. Each row has
  the eBay sold search, a box for the sold price and Save; Enter saves and jumps to the next card. "Recheck oldest"
  lists priced cards by how stale the price is. Every save is written to the PriceHistory tab with date and source.
- **Paste a price list:** one line per card (`#249 3.93`, `Topias Vilen 1.41`) to save a whole batch at once.
- **Hockey and other sports:** eBay sold button plus manual entry. A paid price API (SportsCardsPro / PriceCharting)
  could automate this later.

## Hunt

Lists > Hunt works on the cards missing from a set.
- **Pokémon sets:** "Scan the market" prices every missing card (TCGplayer market price and lowest current listing,
  through TCGdex), shows what finishing the set costs, and lists missing cards whose lowest listing is 20% or more
  under market. Each card links to TCGplayer, current eBay listings and eBay sold prices, and can go on the want list.
- **Hockey and other sports:** no free price feed, so Hunt lists the missing rookies and key cards with the same eBay
  links. Judge fair value from the sold prices and save it in Price check.
- Hunt never buys anything. A low listing can be a damaged card or carry high shipping: check before buying.

## The "Grade?" list

Lists > Grade? compares each card's raw value with its PSA 10 (and PSA 9) value minus the grading fee.
It starts with prices I looked up on 2026-11-29 for the Delta Reign chase cards and your two Young Guns; add a
"Value if graded PSA 10" on any other card to include it. The fee (PSA Value tier, US$39.99) is in Settings.
Mark a damaged card as Condition: Raw (flawed) and it is flagged to skip. Existing Sheets: run `setup` again to add this.

## How the data is laid out

| Tab | One row per | Notes |
|---|---|---|
| Sets | set | `total_cards` drives completion % |
| Cards | card (or empty checklist slot) | `qty` = regular copies, `qty_holo` = holo copies, `qty_foil` = reverse holo copies (foil / parallel for non-Pokémon sets), all on the same card row. `value`, `value_holo` and `value_foil` price each one. `printings` says which exist for the card (N regular, H holo, R reverse holo): for a rare marked `HR`, `qty` counts its standard holo printing. `checklist` FALSE = insert, energy: tracked but outside completion. `image_url` = card picture |
| Packs | pack opened | `card_ids` links to Cards; `contents` is the readable version |
| Purchases | sealed product bought | packs opened is counted from the Packs tab. `gift` TRUE = bought for someone else: listed, but kept out of spending totals and packs to open |
| PriceHistory | value change | written whenever a card's value changes in the app |
| Settings | key | `usd_cad` exchange rate |
| Summary | formulas only | totals and per-set completion |

You can edit any tab by hand; the site reads columns by header name, so reordering or adding columns is fine.
Don't rename headers or change the `*_id` values.

## Card names and images

- Pokémon names, numbers and pictures come from TCGdex (sets `me06`, `30th`, `30th-c`). Pictures load straight from
  their image server, so the app needs to be online to show them.
- Hockey names and teams come from the checklistcenter.com Series 1 checklist. There is no free picture source for
  hockey, so those cards show a coloured tile until you attach your own photo (open the card > Use my own photo).
- To add another Pokémon set later: Lists > Settings and new sets > enter its TCGdex set id. Names and pictures load
  automatically. For sports sets, enter the number ranges instead.
- Menu Cardzio > Refresh checklist names + images re-applies the built-in lists at any time.

## What was pre-loaded, and what to double-check

- 10 Delta Reign packs, 3 Upper Deck packs and the bonus die-cut pack from `card-tracker-prompt.md`, each card
  matched to its numbered checklist slot.
- 4 purchases from the deal log: Walmart packs, Walmart hockey box, and the 1 Collectables 1 box + blister.
- **Legendary Trench (Right) is loaded as #99.** Your notes had both halves as #98 with no #99; TCGdex and
  tcgwatchtower both list the right half as #99. Check the card and change it if yours really says 98.
- **Alex Ovechkin** (hockey pack 2) is not in the 1-200 base list I found, so he is in as an unnumbered card.
- **"Checklist 1-100 (Kyle Connor)"** is matched to #199 Jack Eichel / Kyle Connor.
- Set sizes now follow the published lists: 30th Celebration is #1-158 plus the three RGB Mew (161), and
  Upper Deck Series 1 is 250 including the #250 Young Guns checklist.
- No foil copies are pre-loaded: your notes did not say which pulls were reverse holo. Tick the foil button on those.
- Dates opened, tax on the Walmart buys, and the USD to CAD rate were not recorded, so they are empty.
  Until you set the rate (Settings in the app), the two USD values (Enamorus #110, Altaria #116) stay out of CAD totals.
- Hockey pack 3 has only the four cards you noted.
