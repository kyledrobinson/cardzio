# Publishing Cardzio to cardzio.kyledrobinson.com

`index.html` in this folder is the whole site: one file, no build step, no server, no database.
It runs the tracker in the visitor's browser on a sample collection and saves their changes in their browser only.

kyledrobinson.com is served through Cloudflare, so the simplest route is Cloudflare Pages.

## Cloudflare Pages (direct upload)

1. Cloudflare dashboard > Workers & Pages > Create > Pages > Upload assets.
2. Project name: `cardzio`. Drag this folder in (only `index.html` is needed). Deploy.
3. Open the project > Custom domains > Set up a custom domain > `cardzio.kyledrobinson.com`.
   Cloudflare adds the DNS record itself because the domain is already on your account.
4. Wait for the certificate (a minute or two), then open https://cardzio.kyledrobinson.com.

To update later: Pages project > Create deployment > upload the new `index.html`.

## If the main site lives on another host

Create a subdomain `cardzio` there (or a folder mapped to it), upload `index.html`, and add a DNS record
for `cardzio` in Cloudflare pointing at that host.

## What is different from the private tracker

- Data: sample collection in the browser (localStorage). No Google Sheet, nothing shared between visitors.
- Prices: "Update prices" calls the TCGdex API straight from the browser and returns real TCGplayer prices.
  The first visit runs it once automatically.
- USD to CAD rate: preset to a sample 1.40 so totals show; change it in Settings.
- Photo scan: switched off (it needs a private API key). The button explains this.
- Order number removed from the purchase notes. Stores and prices paid are still shown.
- About panel and footer credit TCGdex and state there is no affiliation with The Pokémon Company or Upper Deck.

Rebuild after changing the tracker: ask Claude to "rebuild the Cardzio site" from the files in `G:\cardzio\tracker`.
