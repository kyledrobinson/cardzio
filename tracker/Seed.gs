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
    notes: 'Base #1-103, secret rares #104-141. Many cards also come in holo and reverse holo: tick H or R on the same card.' },
  { set_id: '30th-celebration', name: 'Pokémon — 30th Celebration', game: 'Pokémon',
    release_date: '2026-09-16', total_cards: 161, pack_price_cad: '',
    notes: 'Base #1-128 (30 Pikachu at #23-52, one per pack), secret rares #129-158, plus the three RGB Mew cards. 6 cards per pack.' },
  { set_id: '30th-classic', name: 'Pokémon — 30th Celebration Classic Collection', game: 'Pokémon',
    release_date: '2026-09-16', total_cards: 30, pack_price_cad: '',
    notes: '30 reprints. Listed 1-30 here; the printed cards carry their original set numbers. No card images available yet.' },
  { set_id: 'ud-2026-27-s1', name: 'Hockey — 2026-27 Upper Deck Series 1', game: 'Hockey',
    release_date: '2026-10-07', total_cards: 250, pack_price_cad: 5.57,
    notes: 'Base #1-198, checklists #199-200, Young Guns #201-249, YG checklist #250. Matthew Schaefer is base #109, not a Young Guns. Inserts are tracked outside the 250.' },
  { set_id: 'ud-rdt', name: 'Hockey — 1994-95 Rookie Die-Cut (UD S1 bonus)', game: 'Hockey',
    release_date: '', total_cards: 10, pack_price_cad: '',
    notes: 'Bonus set RDT-1 to RDT-10. Red parallels are tracked as variants outside the 10.',
    slots: 'RDT-|1-10:Rookie Die-Cut', named: { 'RDT-1': 'Anton Frondell' } }
];

var SEED_PURCHASES = [
  {
    purchase_id: 'buy-walmart-delta', date: '', store: 'Walmart Canada (in-store)',
    product: 'Delta Reign booster packs x10', set_id: 'delta-reign', packs_total: 10,
    price_cad: 89.80, tax_cad: '', shipping_cad: '', total_cad: 89.80, status: 'Opened',
    notes: '10 packs at $8.98 each. Purchase date and tax not recorded.'
  },
  {
    purchase_id: 'buy-walmart-ud', date: '2026-11-26', store: 'Walmart Canada',
    product: '2026-27 Upper Deck Series 1 6+1 box', set_id: 'ud-2026-27-s1', packs_total: 7,
    price_cad: 38.98, tax_cad: '', shipping_cad: '', total_cad: 38.98, status: 'Opening',
    notes: 'Black Friday flyer price Nov 26 - Dec 2 (from $64.98). 6 regular packs + 1 bonus die-cut pack. Date is the flyer start; tax not recorded.'
  },
  {
    purchase_id: 'buy-1c1-box', date: '2026-11-27', store: '1 Collectables 1',
    product: 'Delta Reign Booster Display Box (36 packs)', set_id: 'delta-reign', packs_total: 36,
    price_cad: 215.96, tax_cad: 28.07, shipping_cad: 0, total_cad: 244.03, status: 'Shipped',
    notes: 'List $239.95, Black Friday -$23.99. Shipped Nov 28 via UPS. Tax is this item\'s share of the $29.00 order tax.'
  },
  {
    purchase_id: 'buy-1c1-blister', date: '2026-11-27', store: '1 Collectables 1',
    product: 'Delta Reign Checklane Blister', set_id: 'delta-reign', packs_total: 1,
    price_cad: 7.16, tax_cad: 0.93, shipping_cad: 0, total_cad: 8.09, status: 'Shipped',
    notes: 'List $7.95, Black Friday -$0.79.'
  }
];

var SEED_PACKS = [
  { set: 'delta-reign', buy: 'buy-walmart-delta', cost: 8.98, label: 'Delta Reign pack 1', items: [
    'Cacnea', 'Jolteon #32', 'Altaria #82', 'Aarune #89', 'Purrloin', 'Kilowattrel', 'Hypno', 'Azurill',
    'Sableye', 'Arboliva', 'Grass Energy|Energy'] },
  { set: 'delta-reign', buy: 'buy-walmart-delta', cost: 8.98, label: 'Delta Reign pack 2', items: [
    'Floragato', 'Nidorina', 'Nidorina', 'Magmar', 'Smoliv', 'Tornadus #85', 'Torkoal', 'Nidoqueen #57',
    'Onix', 'Landorus #54', 'Psychic Energy|Energy'] },
  { set: 'delta-reign', buy: 'buy-walmart-delta', cost: 8.98, label: 'Delta Reign pack 3', items: [
    'Magmar', 'Frillish', 'Landorus', 'Surskit', 'Kecleon #83', 'Fletchinder', 'Mega Rayquaza Cap #100',
    'Inkay', 'Wishiwashi ex #29', "Zinnia's Trust #103", 'Water Energy|Energy'] },
  { set: 'delta-reign', buy: 'buy-walmart-delta', cost: 8.98, label: 'Delta Reign pack 4', items: [
    'Shaymin', "Emcee's Hype #92", 'Tornadus', 'Wimpod', 'Cacturne', 'Purrloin', 'Onix', 'Hypno',
    'Groudon #53', 'Mega Rayquaza Cap #100', 'Grass Energy|Energy'] },
  { set: 'delta-reign', buy: 'buy-walmart-delta', cost: 8.98, label: 'Delta Reign pack 5', items: [
    'Kyogre #26', 'Miraidon #42', 'Druddigon #72', 'Custom Vest #91', 'Liepard #65', 'Drowzee #43',
    'Electabuzz #30', 'Nidoran♀ #55', 'Inkay #68', 'Cacnea #4', 'Fighting Energy|Energy'] },
  { set: 'delta-reign', buy: 'buy-walmart-delta', cost: 8.98, label: 'Delta Reign pack 6',
    best: 'Enamorus #110 Illustration Rare', items: [
    'Enamorus #110', 'Virizion #9', 'Rotom #34', 'Adventure Lantern #90', 'Kecleon #83', 'Arboliva #17',
    'Masquerain #3', 'Hakamo-o #74', 'Delibird #79', 'Arcanine #19', 'Fire Energy|Energy'] },
  { set: 'delta-reign', buy: 'buy-walmart-delta', cost: 8.98, label: 'Delta Reign pack 7', items: [
    'Delibird #79', 'Cyclizar #76', 'Druddigon #72', 'Pawmi #37', 'Darkrai #63', 'Ariados #59',
    'Swablu #81', 'Sprigatito #12', 'Cacturne #5', "Tate & Liza's Training #102"] },
  { set: 'delta-reign', buy: 'buy-walmart-delta', cost: 8.98, label: 'Delta Reign pack 8',
    best: 'Legendary Pyroduct panorama, both halves (#94 + #95)', items: [
    'Legendary Pyroduct (Left) #94', 'Legendary Pyroduct (Right) #95', 'Dolliv #16', 'Spinarak #58',
    'Drowzee #43', 'Heatmor #24', 'Kommo-o #75', 'Sandshrew #49', 'Steelix #52', 'Electivire #31',
    'Metal Energy|Energy'] },
  { set: 'delta-reign', buy: 'buy-walmart-delta', cost: 8.98, label: 'Delta Reign pack 9',
    best: 'Legendary Trench panorama, both halves (#98 + #99)', items: [
    'Legendary Trench (Left) #98', 'Legendary Trench (Right) #99', 'Giratina #45', 'Sprigatito #12',
    'Growlithe #18', 'Mantine #25', 'Eevee #78', 'Electabuzz #30', 'Magmortar #21', 'Jolteon #32',
    'Fire Energy|Energy'] },
  { set: 'delta-reign', buy: 'buy-walmart-delta', cost: 8.98, label: 'Delta Reign pack 10',
    best: 'Altaria #116 Illustration Rare', items: [
    'Altaria #116', 'Kyogre #26', "Zinnia's Trust #103", 'Landorus #54', 'Hakamo-o #74', 'Magmar #20',
    'Dolliv #16', 'Thundurus #35', 'Spinarak #58', 'Heatmor #24', 'Darkness Energy|Energy'] },

  { set: 'ud-2026-27-s1', buy: 'buy-walmart-ud', cost: 5.57, label: 'UD Series 1 pack 1',
    notes: 'No Young Guns.', items: [
    'Colton Parayko', 'Jack Quinn', 'Thatcher Demko', 'Troy Terry', 'Martin Fehervary', 'Adam Klapka',
    'Steven Lorentz', 'Oliver Kapanen', 'William Eklund', 'Trevor Zegras|Fan Faves', 'Rasmus Dahlin|Ovation',
    'Sean Monahan|Sizzle'] },
  { set: 'ud-rdt', buy: 'buy-walmart-ud', cost: 5.57, label: 'UD Series 1 bonus die-cut pack',
    best: 'Anton Frondell RDT-1 Red parallel', items: [
    'Anton Frondell #RDT-1|Rookie Die-Cut|Red parallel|Nail press on the top edge. Not a PSA 10 candidate.',
    'Cole Hutson #RDT-10', 'Carter Yakemchuk #RDT-3'] },
  { set: 'ud-2026-27-s1', buy: 'buy-walmart-ud', cost: 5.57, label: 'UD Series 1 pack 2',
    best: 'Carter Yakemchuk #249 Young Guns', items: [
    'Carter Yakemchuk #249', 'Igor Shesterkin|UD Portraits', 'Thatcher Demko|Repping|Green foil',
    'Neal Pionk', 'Urho Vaakanainen', 'Tyler Toffoli', 'Jimmy Snuggerud', 'Jordan Kyrou', 'Alex Ovechkin',
    'Alexander Romanov', 'Tage Thompson', 'Jonas Brodin'] },
  { set: 'ud-2026-27-s1', buy: 'buy-walmart-ud', cost: 5.57, label: 'UD Series 1 pack 3',
    best: 'Topias Vilen #204 Young Guns', notes: 'Only these four cards were recorded for this pack.', items: [
    'Topias Vilen #204', 'Mathew Barzal #ST-78|Stencils|Silver', 'Travis Konecny|Vibe Check',
    'Jack Eichel / Kyle Connor #199|||Logged as "Checklist 1-100 (Kyle Connor)"; matched to checklist card #199.'] }
];

// Cards Kyle has told me he owns that are not in any logged pack.
var SEED_OWNED = [
  { set: 'delta-reign', number: '33', notes: 'Regular Double Rare version. Which pack it came from was not recorded.' }
];

// Market values recorded in the prompt (USD, date not recorded).
var SEED_VALUES = [
  { set: 'delta-reign', number: '110', value: 2.46, currency: 'USD' },
  { set: 'delta-reign', number: '116', value: 4.50, currency: 'USD' },
  // Kyle's eBay.ca sold-listing check, 2026-11-30.
  { set: 'ud-rdt', number: 'RDT-1', variant: 'Red parallel', value: 4, currency: 'CAD', date: '2026-11-30' }
];

function parseItem_(s) {
  var p = s.split('|').map(function (x) { return x.trim(); });
  var m = /^(.*?)\s+#(\S+)$/.exec(p[0]);
  return { name: m ? m[1] : p[0], number: m ? m[2] : '', rarity: p[1] || '', variant: p[2] || '', notes: p[3] || '' };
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
    var r = applyItems_(cards, p.set, p.items.map(parseItem_), { date: '', label: p.label });
    var row = blank_('Packs');
    row.pack_id = id_('p'); row.set_id = p.set; row.purchase_id = p.buy; row.label = p.label;
    row.cost_cad = p.cost; row.best_pull = p.best || ''; row.notes = p.notes || '';
    row.card_ids = r.ids.join(',');
    row.contents = contents_(cards, r.ids);
    packs.rows.push(row);
  });
  SEED_OWNED.forEach(function (o) {
    var c = cards.rows.filter(function (r) { return r.set_id === o.set && str_(r.number) === o.number && str_(r.variant) === ''; })[0];
    if (c) { c.qty = num_(c.qty) + 1; if (!str_(c.notes)) c.notes = o.notes; }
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
