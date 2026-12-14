# Publishing Cardzio to cardzio.kyledrobinson.com

`index.html` in this folder is the whole site: one file, no build step, no server, no database.
It runs the tracker in the visitor's browser on a sample collection and saves their changes in their browser only.

The site is deployed with cPanel's Git Version Control: GitHub holds the code, cPanel pulls it and copies
`site/index.html` into the subdomain folder. The copy step is defined in `.cpanel.yml` at the repo root.

## One-time setup

1. **Subdomain** (done): `cardzio.kyledrobinson.com`, document root `~/cardzio.kyledrobinson.com`.
2. **DNS**: the domain's DNS is on Cloudflare, so add the record there. Copy the existing record for
   `kyledrobinson.com` (same type and target), with the name `cardzio`.
3. **Connect the repo**: cPanel > Git Version Control > Create.
   - Clone URL: `https://github.com/kyledrobinson/cardzio.git`
   - Repository path: `repositories/cardzio` (not the document root)
   - Repository name: `cardzio`
4. Open the new repository > Manage > Pull or Deploy > **Update from Remote**, then **Deploy HEAD Commit**.
5. Open https://cardzio.kyledrobinson.com.

## Publishing an update

Push to `main` on GitHub, then in cPanel: Git Version Control > Manage > Pull or Deploy >
**Update from Remote** > **Deploy HEAD Commit**.

If the deploy button is greyed out, cPanel's copy of the repo has local changes or no `.cpanel.yml`; pull again.

## Preview copy

The `gh-pages` branch serves the same file at https://kyledrobinson.github.io/cardzio/. Delete that branch to remove it.

## What is different from the private tracker

- Data: sample collection in the browser (localStorage). No Google Sheet, nothing shared between visitors.
- Prices: "Update prices" calls the TCGdex API straight from the browser and returns real TCGplayer prices.
  The first visit runs it once automatically.
- USD to CAD rate: preset to a sample 1.40 so totals show; change it in Settings.
- Photo scan: switched off (it needs a private API key). The button explains this.
- Order number removed from the purchase notes. Stores and prices paid are still shown.
- About panel and footer credit TCGdex and state there is no affiliation with The Pokémon Company or Upper Deck.

Rebuild after changing the tracker: ask Claude to "rebuild the Cardzio site" from the files in `G:\cardzio\tracker`.
