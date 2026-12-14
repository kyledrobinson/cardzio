# Cardzio

A collection tracker for trading cards (Pokémon and hockey so far): what I own, what I'm missing,
what it's worth, and what each pack gave me.

**Demo:** the `site/` folder is the public demo, built for https://cardzio.kyledrobinson.com (sample data, saved in your browser only)

## What it does

- Binder view of every set with card art, regular and foil counts on the same card
- Pack log that adds pulls to inventory and counts doubles; paste a list or scan a photo
- Purchases with cost per pack and what is still sealed
- Market prices: live TCGplayer prices for Pokémon (via TCGdex), a price-check queue for everything else,
  every saved price dated and kept in a history
- Grading maths: raw value against PSA 9 / PSA 10 value after fees
- Duplicates and want lists

## Layout

| Folder | What it is |
|---|---|
| `tracker/` | The working app: Google Sheet as the database, Apps Script back end (`Code.gs`, `Checklists.gs`, `Seed.gs`), one-page front end (`Index.html`). Setup steps in `tracker/SETUP.md`. |
| `site/` | The public demo: one static `index.html` that runs the same code in the browser on sample data. Deploy notes in `site/DEPLOY.md`. |
| `tools/` | `build_site.py` rebuilds `site/index.html` from `tracker/`. `mock.js` stands in for the Sheet; `site_shim.js` is the demo runtime. |

Plain HTML, CSS and JavaScript. No framework, no build step for the tracker itself.

## Rebuild the demo

```
python3 tools/build_site.py
```

## Credits

Pokémon card data, images and prices: [TCGdex](https://tcgdex.dev) and TCGplayer. Hockey checklist from published
Upper Deck checklists. Card names and images belong to their owners; this is an independent project with no
affiliation with The Pokémon Company or Upper Deck.
