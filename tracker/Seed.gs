/**
 * Starting data for Cardzio, taken from card-tracker-prompt.md and the Watches & Purchases tab of
 * canadian-stores-deal-log.xlsx. Runs once, from setup(), only when the Sets tab is empty.
 * Card names, numbers and images come from Checklists.gs.
 *
 * Pack items are "Name #number | rarity | variant | note". Number, rarity, variant and note are optional.
 */

var SEED_SETS = [
  { set_id: 'delta-reign', name: 'Pokémon — Mega Evolution: Delta Reign', game: 'Pokémon',
    release_date: '2026-11-06', total_cards: 141, pack_price_cad: 8.98,
    notes: 'Base #1-103, secret rares #104-141. Reverse holo: foil everywhere except the artwork.' },
  { set_id: '30th-celebration', name: 'Pokémon — 30th Celebration', game: 'Pokémon',
    release_date: '2026-09-16', total_cards: 161, pack_price_cad: '',
    notes: 'Base #1-128 (30 Pikachu at #23-52, one per pack), secret rares #129-158, plus the three RGB Mew cards. 6 cards per pack.' },
  { set_id: '30th-classic', name: 'Pokémon — 30th Celebration Classic Collection', game: 'Pokémon',
    release_date: '2026-09-16', total_cards: 30, pack_price_cad: '',
    notes: '30 reprints. Listed 1-30 here; the printed cards carry their original set numbers. No card images available yet.' },
  { set_id: 'ud-2026-27-s1', name: 'Hockey — 2026-27 Upper Deck Series 1', game: 'Hockey',
    release_date: '2026-10-07', total_cards: 250, pack_price_cad: 5.57, variants: 'Outburst Silver, Clear Cut',
    notes: 'Base #1-198, checklists #199-200, Young Guns #201-249, YG checklist #250. Matthew Schaefer is base #109, not a Young Guns. Inserts are tracked outside the 250.' },
  { set_id: 'ud-rdt', name: 'Hockey — 1994-95 Rookie Die-Cut (UD S1 bonus)', game: 'Hockey',
    release_date: '', total_cards: 10, pack_price_cad: '',
    notes: 'Bonus set RDT-1 to RDT-10. The Red parallel is tracked as its own variant, outside the 10.',
    slots: 'RDT-|1-10:Rookie Die-Cut', named: { 'RDT-1': 'Anton Frondell' }, variants: 'Red' }
];

var SEED_PURCHASES = [
  {
    purchase_id: 'buy-walmart-delta', date: '', store: 'Walmart Canada (in-store)',
    product: 'Delta Reign booster packs x11', set_id: 'delta-reign', packs_total: 11,
    price_cad: 98.78, tax_cad: '', shipping_cad: '', total_cad: 98.78, status: 'Opened',
    notes: '11 of the 14 packs bought at Walmart at $8.98 each. Purchase dates and tax not recorded.'
  },
  {
    purchase_id: 'buy-walmart-delta-gift', date: '', store: 'Walmart Canada (in-store)',
    product: 'Delta Reign booster packs x3 (Christmas gift)', set_id: 'delta-reign', packs_total: '',
    price_cad: 26.94, tax_cad: '', shipping_cad: '', total_cad: 26.94, status: 'Staying sealed', gift: true,
    notes: 'The other 3 of the 14 Walmart packs at $8.98 each. A gift: kept out of collection spending and out of packs to open.'
  },
  {
    purchase_id: 'buy-walmart-ud', date: '2026-11-26', store: 'Walmart Canada',
    product: '2026-27 Upper Deck Series 1 6+1 box', set_id: 'ud-2026-27-s1', packs_total: 7,
    price_cad: 38.98, tax_cad: '', shipping_cad: '', total_cad: 38.98, status: 'Opened',
    notes: 'Black Friday flyer price Nov 26 - Dec 2 (from $64.98). 6 regular packs + 1 bonus die-cut pack. Date is the flyer start; tax not recorded.'
  },
  {
    purchase_id: 'buy-1c1-box', date: '2026-11-27', store: '1 Collectables 1',
    product: 'Delta Reign Booster Display Box (36 packs)', set_id: 'delta-reign', packs_total: 36,
    price_cad: 215.96, tax_cad: 28.07, shipping_cad: 0, total_cad: 244.03, status: 'Opening',
    notes: 'List $239.95, Black Friday -$23.99. Shipped Nov 28 via UPS. Tax is this item\'s share of the $29.00 order tax.'
  },
  {
    purchase_id: 'buy-1c1-blister', date: '2026-11-27', store: '1 Collectables 1',
    product: 'Delta Reign Checklane Blister', set_id: 'delta-reign', packs_total: 1,
    price_cad: 7.16, tax_cad: 0.93, shipping_cad: 0, total_cad: 8.09, status: 'Shipped',
    notes: 'List $7.95, Black Friday -$0.79.'
  }
];

// Pack contents and finishes below were read from Kyle's photos of each opened pack (G:\\cardzio\\images), 2026-12-15.
// "~R" after a card marks a reverse holo copy. Dates are the photo dates.
var SEED_PACKS = [
  { set: 'delta-reign', buy: 'buy-walmart-delta', cost: 8.98, date: '2026-11-21', label: 'Delta Reign pack 1', items: [
    'Aarune #89', 'Purrloin #64', 'Kilowattrel #41', 'Hypno #44', 'Grass Energy|Energy', 'Cacnea #4 ~R',
    'Azurill #80', 'Jolteon #32 ~R', 'Sableye #60', 'Altaria #82', 'Arboliva #17'] },
  { set: 'delta-reign', buy: 'buy-walmart-delta', cost: 8.98, date: '2026-11-21', label: 'Delta Reign pack 2', items: [
    'Floragato #13', 'Nidorina #56', 'Magmar #20', 'Smoliv #15', 'Tornadus #85 ~R', 'Torkoal #22',
    'Nidorina #56 ~R', 'Onix #51', 'Nidoqueen #57', 'Landorus #54', 'Psychic Energy|Energy'] },
  { set: 'delta-reign', buy: 'buy-walmart-delta', cost: 8.98, date: '2026-11-21', label: 'Delta Reign pack 3', items: [
    'Magmar #20', 'Frillish #27', 'Landorus #54', 'Surskit #2', 'Kecleon #83 ~R', 'Fletchinder #87',
    'Mega Rayquaza Cap #100 ~R', 'Inkay #68', 'Wishiwashi ex #29', "Zinnia's Trust #103",
    'Water Energy|Energy'] },
  { set: 'delta-reign', buy: 'buy-walmart-delta', cost: 8.98, date: '2026-11-21', label: 'Delta Reign pack 4', items: [
    'Shaymin #8', "Emcee's Hype #92", 'Tornadus #85', 'Wimpod #10', 'Grass Energy|Energy', 'Cacturne #5 ~R',
    'Purrloin #64', 'Onix #51 ~R', 'Hypno #44', 'Groudon #53', 'Mega Rayquaza Cap #100'] },
  { set: 'delta-reign', buy: 'buy-walmart-delta', cost: 8.98, date: '2026-11-24', label: 'Delta Reign pack 5', items: [
    'Custom Vest #91', 'Liepard #65', 'Miraidon #42', 'Drowzee #43', 'Fighting Energy|Energy',
    'Electabuzz #30 ~R', 'Nidoran♀ #55', 'Inkay #68 ~R', 'Cacnea #4', 'Kyogre #26', 'Druddigon #72'] },
  { set: 'delta-reign', buy: 'buy-walmart-delta', cost: 8.98, date: '', label: 'Delta Reign pack 6', best: 'Enamorus #110 Illustration Rare', notes: 'Contents from your notes; this pack has no photo.', items: [
    'Enamorus #110', 'Virizion #9', 'Rotom #34', 'Adventure Lantern #90', 'Kecleon #83', 'Arboliva #17 ~R',
    'Masquerain #3', 'Hakamo-o #74', 'Delibird #79', 'Arcanine #19', 'Fire Energy|Energy'] },
  { set: 'delta-reign', buy: 'buy-walmart-delta', cost: 8.98, date: '2026-11-24', label: 'Delta Reign pack 7', items: [
    'Delibird #79', 'Cyclizar #76', 'Druddigon #72', 'Pawmi #37', 'Darkrai #63 ~R', 'Ariados #59',
    'Swablu #81 ~R', 'Sprigatito #12', 'Cacturne #5', "Tate & Liza's Training #102"] },
  { set: 'delta-reign', buy: 'buy-walmart-delta', cost: 8.98, date: '2026-11-23', label: 'Delta Reign pack 8', best: 'Legendary Pyroduct panorama, both halves (#94 + #95)', items: [
    'Legendary Pyroduct (Right) #95', 'Dolliv #16', 'Legendary Pyroduct (Left) #94', 'Spinarak #58',
    'Drowzee #43 ~R', 'Heatmor #24', 'Kommo-o #75 ~R', 'Sandshrew #49', 'Steelix #52', 'Electivire #31',
    'Metal Energy|Energy'] },
  { set: 'delta-reign', buy: 'buy-walmart-delta', cost: 8.98, date: '2026-11-25', label: 'Delta Reign pack 9', best: 'Legendary Trench panorama, both halves (#98 + #99)', items: [
    'Legendary Trench (Right) #99', 'Sprigatito #12', 'Legendary Trench (Left) #98', 'Growlithe #18',
    'Mantine #25 ~R', 'Eevee #78', 'Giratina #45 ~R', 'Electabuzz #30', 'Fire Energy|Energy', 'Magmortar #21',
    'Jolteon #32'] },
  { set: 'delta-reign', buy: 'buy-walmart-delta', cost: 8.98, date: '2026-11-26', label: 'Delta Reign pack 10', best: 'Altaria #116 Illustration Rare', items: [
    'Landorus #54', 'Hakamo-o #74', 'Magmar #20', 'Dolliv #16', 'Thundurus #35 ~R', 'Spinarak #58',
    'Altaria #116', 'Heatmor #24', 'Kyogre #26', "Zinnia's Trust #103", 'Darkness Energy|Energy'] },
  { set: 'delta-reign', buy: 'buy-walmart-delta', cost: 8.98, date: '2026-11-27', label: 'Delta Reign pack 11', items: [
    'Aarune #89', 'Metal Energy|Energy', 'Jellicent #28', 'Kommo-o #75 ~R', 'Fletchinder #87',
    'Steelix #52 ~R', 'Carvanha #61', 'Surskit #2', 'Shaymin #8 ~R', 'Frillish #27', 'Enamorus #48'] },
  { set: 'delta-reign', buy: 'buy-1c1-box', cost: 6.78, date: '2026-12-12', label: 'Delta Reign pack 12', items: [
    'Kecleon #83', 'Pawmi #37', 'Sprigatito #12', 'Sandshrew #49', 'Tornadus #85', 'Jellicent #28',
    'Miraidon #42 ~R', 'Cacturne #5 ~R', 'Landorus #54 ~R', 'Nidoqueen #57', 'Metal Energy|Energy'] },
  { set: 'delta-reign', buy: 'buy-1c1-box', cost: 6.78, date: '2026-12-12', label: 'Delta Reign pack 13', best: 'Legendary Summit panorama, both halves (#96 + #97)', items: [
    'Metal Energy|Energy', 'Zorua #66', 'Heracross #1', 'Eevee #78', 'Pincurchin #36', 'Delibird #79',
    'Legendary Summit (Right) #97', 'Legendary Summit (Left) #96', 'Thundurus #35 ~R', 'Nidoran♀ #55',
    'Nidoqueen #57'] },
  { set: 'delta-reign', buy: 'buy-1c1-box', cost: 6.78, date: '2026-12-13', label: 'Delta Reign pack 14', best: 'Mega Golurk ex #137 Special Illustration Rare', items: [
    'Adventure Lantern #90', 'Sprigatito #12', 'Jolteon #32', 'Growlithe #18', 'Floragato #13 ~R', 'Eevee #78',
    'Mega Golurk ex #137', 'Electabuzz #30', 'Steelix #52', 'Shaymin #8'] },
  { set: 'delta-reign', buy: 'buy-1c1-box', cost: 6.78, date: '2026-12-13', label: 'Delta Reign pack 15', items: [
    'Virizion #9', 'Hakamo-o #74', 'Thundurus #35', 'Nidoran♀ #55', 'Fletchinder #87 ~R', 'Pincurchin #36',
    'Electivire #31 ~R', 'Fletchling #86', 'Arcanine #19', 'Enamorus #48', 'Darkness Energy|Energy'] },
  { set: 'delta-reign', buy: 'buy-1c1-box', cost: 6.78, date: '2026-12-13', label: 'Delta Reign pack 16', items: [
    'Arboliva #17', 'Cyclizar #76', 'Enamorus #48', 'Spinarak #58', 'Kilowattrel #41 ~R', 'Drowzee #43',
    'Azurill #80 ~R', 'Cacnea #4', 'Kommo-o #75', 'Mega Rayquaza Cap #100', 'Fighting Energy|Energy'] },
  { set: 'delta-reign', buy: 'buy-1c1-box', cost: 6.78, date: '2026-12-14', label: 'Delta Reign pack 17', best: 'Legendary Summit panorama, both halves (#96 + #97)', items: [
    'Legendary Summit (Right) #97', 'Carvanha #61', 'Legendary Summit (Left) #96', 'Frillish #27',
    'Heracross #1 ~R', 'Surskit #2', 'Pawmot #39 ~R', 'Fletchinder #87', 'Altaria #82', 'Druddigon #72',
    'Grass Energy|Energy'] },
  // Packs 18-22: read from five photos sent 2026-12-20 (dates opened not recorded).
  // Kyle lays packs out in two rows; the foils are the right end of the second row.
  { set: 'delta-reign', buy: 'buy-1c1-box', cost: 6.78, date: '', label: 'Delta Reign pack 18', items: [
    'Landorus #54', 'Electabuzz #30', 'Grisham #93', 'Growlithe #18', 'Virizion #9 ~R', 'Pawmo #38',
    'Spinarak #58 ~R', 'Surskit #2', 'Giratina #45', 'Electivire #31', 'Fighting Energy|Energy'] },
  { set: 'delta-reign', buy: 'buy-1c1-box', cost: 6.78, date: '', label: 'Delta Reign pack 19', best: 'Masquerain #104 Illustration Rare', items: [
    'Druddigon #72', 'Pawmo #38', 'Kilowattrel #41', 'Nidorina #56', 'Sprigatito #12 ~R', 'Swablu #81',
    'Masquerain #104', 'Nidoran♀ #55', 'Arcanine #19', 'Morpeko #70', 'Grass Energy|Energy'] },
  { set: 'delta-reign', buy: 'buy-1c1-box', cost: 6.78, date: '', label: 'Delta Reign pack 20', best: 'Mega Golisopod ex #11', items: [
    'Adventure Lantern #90', 'Fletchinder #87', 'Zarude #71', 'Purrloin #64', 'Electabuzz #30 ~R', 'Wattrel #40',
    'Mega Golisopod ex #11', 'Wimpod #10', 'Surskit #2 ~R', 'Pawmot #39', 'Darkness Energy|Energy'] },
  { set: 'delta-reign', buy: 'buy-1c1-box', cost: 6.78, date: '', label: 'Delta Reign pack 21', items: [
    'Electivire #31', 'Inkay #68', 'Virizion #9', "Emcee's Hype #92", 'Ariados #59 ~R', 'Wimpod #10',
    'Arcanine #19', 'Purrloin #64', 'Surskit #2 ~R', 'Aarune #89', 'Lightning Energy|Energy'] },
  { set: 'delta-reign', buy: 'buy-1c1-box', cost: 6.78, date: '', label: 'Delta Reign pack 22', items: [
    'Cacturne #5', 'Tauros #77 ~R', 'Sandshrew #49 ~R', 'Aarune #89', 'Magmar #20', 'Jolteon #32',
    'Tasty Rice Ball #101', 'Azurill #80', "Emcee's Hype #92", 'Swablu #81'] },
  { set: 'ud-2026-27-s1', buy: 'buy-walmart-ud', cost: 5.57, date: '2026-11-26', label: 'UD Series 1 pack 1', items: [
    'Trevor Zegras|Fan Faves', 'Colton Parayko #152', 'Rasmus Dahlin|Ovation', 'Jack Quinn #14',
    'Thatcher Demko #174', 'Troy Terry #3', 'Martin Fehervary #186', 'Adam Klapka #21', 'Steven Lorentz #162',
    'Sean Monahan|Sizzle Reel', 'Oliver Kapanen #89', 'Adam Gaudette #141'] },
  { set: 'ud-rdt', buy: 'buy-walmart-ud', cost: 5.57, date: '2026-11-26', label: 'UD Series 1 bonus die-cut pack', best: 'Anton Frondell RDT-1 Red parallel', items: [
    'Anton Frondell #RDT-1|Rookie Die-Cut|Red|Nail press on the top edge. Not a PSA 10 candidate.',
    'Cole Hutson #RDT-10', 'Carter Yakemchuk #RDT-3'] },
  { set: 'ud-2026-27-s1', buy: 'buy-walmart-ud', cost: 5.57, date: '2026-11-27', label: 'UD Series 1 pack 2', best: 'Carter Yakemchuk #249 Young Guns', items: [
    'Neal Pionk #198', 'Urho Vaakanainen #115', 'Tyler Toffoli #140', 'Jimmy Snuggerud #150',
    'Igor Shesterkin|UD Portraits', 'Ryan Leonard #192', 'Jordan Kyrou #151', 'Carter Yakemchuk #249',
    'Alexander Romanov #110', 'Tage Thompson #13', 'Thatcher Demko|Repping|Green foil', 'Jonas Brodin #85'] },
  { set: 'ud-2026-27-s1', buy: 'buy-walmart-ud', cost: 5.57, date: '2026-11-30', label: 'UD Series 1 pack 3', best: 'Topias Vilen #204 Young Guns', items: [
    'Owen Power #18', 'Linus Karlsson #176', 'Brock Boeser #177', 'Oskar Back #52', 'Radek Faksa #55',
    'Mathew Barzal #ST-78|Stencils|Silver', 'Wyatt Kaiser #33', 'Travis Konecny|Vibe Check',
    'Luke Evangelista #97', 'Topias Vilen #204', 'Tyler Kleven #124'] },
  { set: 'ud-2026-27-s1', buy: 'buy-walmart-ud', cost: 5.57, date: '2026-11-30', label: 'UD Series 1 pack 4', best: 'Theo Lindstein #229 Young Guns', items: [
    'Dylan Larkin #56', 'Mikko Rantanen #54', 'Steven Stamkos #99', 'Ivan Demidov #94', 'Dmitry Orlov #137',
    'Filip Chytil #179', 'Tim Stutzle|Vibe Check', 'Josh Manson #39', 'Theo Lindstein #229',
    'Spencer Knight #35', 'Mathew Barzal / John Tavares|Here We Go!', 'Mika Zibanejad #116'] },
  { set: 'ud-2026-27-s1', buy: 'buy-walmart-ud', cost: 5.57, date: '2026-11-30', label: 'UD Series 1 pack 5', best: 'Anton Frondell Dazzlers (blue)', items: [
    'Mattias Samuelsson #15', 'Cole Caufield #90', 'Sam Malinski #41', 'Yaroslav Askarov #142',
    'Anton Frondell|Dazzlers|Blue', 'Andre Burakovsky #32', 'Mark Stone|Ovation', 'Philipp Grubauer #145',
    'Kris Letang|Stencils', 'Mattias Ekholm #65',
    'Nico Sturm #86|||Cut off in the photo; read as Nico Sturm from the visible letters, team and number. Confirm.'] },
  { set: 'ud-2026-27-s1', buy: 'buy-walmart-ud', cost: 5.57, date: '2026-11-30', label: 'UD Series 1 pack 6', best: 'James Hagens Debut Dates', items: [
    'Matt Duchene #53', 'Cole Caufield / Auston Matthews #200', 'Kaiden Guhle #93', 'J.T. Miller #113',
    'Jack Eichel / Kyle Connor #199', 'Alex Iafallo #195', 'James Hagens|Debut Dates', 'Zeev Buium #178',
    'Jaccob Slavin|UD Canvas', 'Nick Seeler #130', 'Robert Thomas|Ovation', 'Travis Sanheim #126',
    'Ryan Donato #31'] }
];

// Cards seen in the sleeved photos of 2026-12-03 that are not in any pack logged above (about three packs' worth).
var SEED_OWNED = [
  { set: 'delta-reign', number: '5' },
  { set: 'delta-reign', number: '7' },
  { set: 'delta-reign', number: '8' },
  { set: 'delta-reign', number: '10' },
  { set: 'delta-reign', number: '18' },
  { set: 'delta-reign', number: '30' },
  { set: 'delta-reign', number: '31' },
  { set: 'delta-reign', number: '32' },
  { set: 'delta-reign', number: '33' },
  { set: 'delta-reign', number: '43' },
  { set: 'delta-reign', number: '48' },
  { set: 'delta-reign', number: '49' },
  { set: 'delta-reign', number: '55' },
  { set: 'delta-reign', number: '58' },
  { set: 'delta-reign', number: '61' },
  { set: 'delta-reign', number: '63' },
  { set: 'delta-reign', number: '65', qty: 2 },
  { set: 'delta-reign', number: '70' },
  { set: 'delta-reign', number: '74' },
  { set: 'delta-reign', number: '75' },
  { set: 'delta-reign', number: '78' },
  { set: 'delta-reign', number: '85' },
  { set: 'delta-reign', number: '87' },
  { set: 'delta-reign', number: '92' },
  { set: 'delta-reign', number: '93' }
];

// Market values recorded in the prompt (USD, date not recorded).
var SEED_VALUES = [
  { set: 'delta-reign', number: '110', value: 2.46, currency: 'USD' },
  { set: 'delta-reign', number: '116', value: 4.50, currency: 'USD' },
  // Kyle's eBay.ca sold-listing check, 2026-11-30.
  { set: 'ud-rdt', number: 'RDT-1', variant: 'Red', value: 4, currency: 'CAD', date: '2026-11-30' }
];

function parseItem_(s) {
  var p = s.split('|').map(function (x) { return x.trim(); });
  var f = /\s+~([RH])$/.exec(p[0]), finish = f ? (f[1] === 'R' ? 'reverse' : 'holo') : '';
  if (f) p[0] = p[0].slice(0, f.index);
  var m = /^(.*?)\s+#(\S+)$/.exec(p[0]);
  return { name: m ? m[1] : p[0], number: m ? m[2] : '', rarity: p[1] || '', variant: p[2] || '', notes: p[3] || '', finish: finish };
}

/** Sets, purchases and settings. */
function seedBase_() {
  var sets = new Table_('Sets'), cards = new Table_('Cards'), buys = new Table_('Purchases'), settings = new Table_('Settings');
  SEED_SETS.forEach(function (d) {
    var s = blank_('Sets');
    TABLES.Sets.forEach(function (k) { if (d[k] !== undefined) s[k] = d[k]; });
    sets.rows.push(s);
    if (d.slots) {
      slots_(d.set_id, d.slots).forEach(function (c) {
        if (d.named && d.named[c.number]) c.name = d.named[c.number];
        cards.rows.push(c);
      });
    }
  });
  SEED_PURCHASES.forEach(function (d) {
    var b = blank_('Purchases');
    TABLES.Purchases.forEach(function (k) { if (d[k] !== undefined) b[k] = d[k]; });
    buys.rows.push(b);
  });
  // Left blank on purpose: set your own USD to CAD rate in the app. USD values stay out of CAD totals until then.
  settings.rows.push({ key: 'usd_cad', value: '' });
  sets.save(); cards.save(); buys.save(); settings.save();
}

/** The packs already opened. Runs after the checklists exist so every pull lands on its numbered card. */
function seedPacks_() {
  var cards = new Table_('Cards'), packs = new Table_('Packs');
  SEED_PACKS.forEach(function (p) {
    var r = applyItems_(cards, p.set, p.items.map(parseItem_), { date: p.date || '', label: p.label });
    var row = blank_('Packs');
    row.pack_id = id_('p'); row.set_id = p.set; row.purchase_id = p.buy; row.label = p.label; row.date = p.date || '';
    row.cost_cad = p.cost; row.best_pull = p.best || ''; row.notes = p.notes || '';
    row.card_ids = r.ids.join(',');
    row.contents = contents_(cards, r.ids);
    packs.rows.push(row);
  });
  SEED_OWNED.forEach(function (o) {
    var c = cards.rows.filter(function (r) { return r.set_id === o.set && str_(r.number) === o.number && str_(r.variant) === ''; })[0];
    if (c) { c.qty = num_(c.qty) + (o.qty || 1); if (o.notes && !str_(c.notes)) c.notes = o.notes; if (!str_(c.source)) c.source = 'Sleeved cards, photographed 2026-12-03'; }
  });
  SEED_VALUES.forEach(function (v) {
    var c = cards.rows.filter(function (r) { return r.set_id === v.set && str_(r.number) === v.number && str_(r.variant) === (v.variant || ''); })[0];
    if (c) { c.value = v.value; c.value_currency = v.currency; c.value_date = v.date || ''; c.value_source = v.date ? 'eBay sold' : 'Kyle\'s notes'; }
  });
  cards.save(); packs.save();
}

/**
 * Fills every checklist slot with its real name, rarity, team and card image, creates any missing slots,
 * and folds cards that were logged without a number into their numbered slot. Safe to re-run any time.
 */
function refreshChecklists() {
  return locked_(function () {
    var lists = checklists_(), C = new Table_('Cards'), P = new Table_('Packs'), S = new Table_('Sets'), remap = {};
    var COPY = ['date_acquired', 'source', 'notes', 'value', 'value_currency', 'value_date', 'price_paid_cad',
      'photo_url', 'condition', 'grade'];
    // Variant lists for the built-in sets, and the die-cut parallel's short name.
    SEED_SETS.forEach(function (d) { var s0 = S.find(d.set_id); if (s0 && d.variants && !str_(s0.variants)) s0.variants = d.variants; });
    C.rows.forEach(function (r) { if (r.set_id === 'ud-rdt' && str_(r.variant) === 'Red parallel') r.variant = 'Red'; });
    // Earlier versions loaded Legendary Trench (Right) as a second #98. It is #99.
    C.rows.forEach(function (r) {
      if (r.set_id === 'delta-reign' && str_(r.number) === '98' && /\(Right\)/.test(str_(r.name))) r.number = '99';
    });
    Object.keys(lists).forEach(function (setId) {
      var s = S.find(setId);
      if (!s) return;
      var inSet = function () { return C.rows.filter(function (r) { return str_(r.set_id) === setId && str_(r.variant) === ''; }); };
      var byNum = {};
      inSet().forEach(function (r) { if (str_(r.number) !== '' && !byNum[str_(r.number)]) byNum[str_(r.number)] = r; });
      lists[setId].forEach(function (e) {
        var row = byNum[e.number];
        if (!row) {
          row = blank_('Cards');
          row.card_id = id_('c'); row.set_id = setId; row.number = e.number; row.qty = 0; row.qty_holo = 0; row.qty_foil = 0;
          C.rows.push(row); byNum[e.number] = row;
        }
        row.name = e.name; row.rarity = e.rarity; row.checklist = true;
        if (e.printings) row.printings = e.printings;
        if (e.team) row.team_or_type = e.team;
        if (e.image && !str_(row.image_url)) row.image_url = e.image;
        if (str_(row.qty_holo) === '') row.qty_holo = 0;
        if (str_(row.qty_foil) === '') row.qty_foil = 0;
      });
      inSet().filter(function (r) { return str_(r.number) === '' && truthy_(r.checklist); }).forEach(function (u) {
        var slot = inSet().filter(function (r) { return str_(r.number) !== '' && lc_(r.name) === lc_(u.name); })[0];
        if (!slot) return;
        slot.qty = num_(slot.qty) + num_(u.qty);
        slot.qty_holo = num_(slot.qty_holo) + num_(u.qty_holo);
        slot.qty_foil = num_(slot.qty_foil) + num_(u.qty_foil);
        COPY.forEach(function (k) { if (!str_(slot[k])) slot[k] = u[k]; });
        remap[u.card_id] = slot.card_id;
      });
      s.total_cards = lists[setId].length;
    });
    MARKET.forEach(function (m) {
      var c = C.rows.filter(function (r) { return r.set_id === m[0] && str_(r.number) === m[1] && str_(r.variant) === ''; })[0];
      if (!c || str_(c.value) !== '' || str_(c.value_graded) !== '') return;
      c.value = m[2]; c.value_graded = m[3]; c.value_grade9 = m[4]; c.value_currency = 'USD'; c.value_date = MARKET_DATE; c.value_source = 'Price guide';
    });
    var G = new Table_('Settings');
    if (!G.find('grade_fee_usd')) { G.rows.push({ key: 'grade_fee_usd', value: GRADE_FEE_USD }); G.save(); }
    C.rows = C.rows.filter(function (r) { return !remap[r.card_id]; });
    P.rows.forEach(function (p) {
      var ids = str_(p.card_ids).split(',').filter(String), changed = false;
      ids = ids.map(function (id) {
        var q = id.split(':');
        if (remap[q[0]]) { changed = true; return remap[q[0]] + (q[1] ? ':' + q[1] : ''); }
        return id;
      });
      if (changed) { p.card_ids = ids.join(','); p.contents = contents_(C, ids); }
    });
    C.save(); P.save(); S.save();
  });
}
