/**
 * Cardzio — card inventory + pricing tracker.
 * Google Sheet = database (source of truth). This script serves the web app and its API.
 *
 * First run: open the Sheet > Extensions > Apps Script, paste Code.gs, Checklists.gs, Seed.gs and
 * Index.html, run setup() once, then Deploy > New deployment > Web app.
 */

var TABLES = {
  Sets: ['set_id', 'name', 'game', 'release_date', 'total_cards', 'pack_price_cad', 'variants', 'notes'],
  Cards: ['card_id', 'set_id', 'number', 'name', 'team_or_type', 'rarity', 'variant', 'checklist', 'printings', 'qty', 'qty_holo', 'qty_foil',
    'condition', 'grade', 'price_paid_cad', 'value', 'value_holo', 'value_foil', 'value_graded', 'value_grade9', 'value_currency', 'value_date', 'value_source', 'date_acquired',
    'source', 'want', 'target_price_cad', 'photo_url', 'image_url', 'notes'],
  Packs: ['pack_id', 'date', 'set_id', 'purchase_id', 'label', 'cost_cad', 'contents', 'card_ids',
    'best_pull', 'singles_value_cad', 'notes'],
  Purchases: ['purchase_id', 'date', 'store', 'product', 'set_id', 'packs_total', 'price_cad', 'tax_cad',
    'shipping_cad', 'total_cad', 'status', 'gift', 'notes'],
  PriceHistory: ['card_id', 'date', 'value', 'currency', 'source'],
  Settings: ['key', 'value']
};
// Columns kept as plain text so "098", "RDT-1" and dates are never reinterpreted by Sheets.
var TEXT_COLS = ['set_id', 'card_id', 'pack_id', 'purchase_id', 'number', 'card_ids', 'release_date',
  'date', 'value_date', 'date_acquired', 'key'];

/* ---------- web app ---------- */

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Cardzio')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover');
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Cardzio')
    .addItem('Run setup (safe to re-run)', 'setup')
    .addItem('Refresh checklist names + images', 'refreshChecklists')
    .addItem('Rebuild Summary tab', 'rebuildSummary')
    .addToUi();
}

/* ---------- helpers ---------- */

function ss_() { return SpreadsheetApp.getActiveSpreadsheet(); }
function str_(x) { return x === undefined || x === null ? '' : String(x); }
function lc_(x) { return str_(x).trim().toLowerCase(); }
function num_(x) { var n = Number(x); return isNaN(n) ? 0 : n; }
function truthy_(x) { return x === true || lc_(x) === 'true'; }
function id_(p) { return p + '_' + Utilities.getUuid().replace(/-/g, '').slice(0, 10); }
function today_() { return Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd'); }
function norm_(x) {
  if (x instanceof Date) return Utilities.formatDate(x, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  return x;
}
function colLetter_(table, key) {
  var sh = ss_().getSheetByName(table);
  var head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(String);
  var i = head.indexOf(key) + 1, s = '';
  while (i > 0) { var m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = (i - m - 1) / 26; }
  return s;
}
function locked_(fn) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try { return fn(); } finally { lock.releaseLock(); }
}

/** In-memory view of one tab. Reads by header name, so columns can be reordered or added in the Sheet. */
function Table_(name) {
  this.name = name;
  this.sh = ss_().getSheetByName(name);
  if (!this.sh) throw new Error('Missing tab "' + name + '". Run Cardzio > Run setup.');
  var v = this.sh.getDataRange().getValues();
  var h = this.h = v[0].map(String);
  this.rows = v.slice(1).filter(function (r) { return str_(r[0]) !== ''; }).map(function (r) {
    var o = {};
    h.forEach(function (k, i) { o[k] = norm_(r[i]); });
    return o;
  });
}
Table_.prototype.find = function (id) {
  var k = this.h[0];
  for (var i = 0; i < this.rows.length; i++) if (str_(this.rows[i][k]) === str_(id)) return this.rows[i];
  return null;
};
Table_.prototype.remove = function (id) {
  var k = this.h[0];
  this.rows = this.rows.filter(function (r) { return str_(r[k]) !== str_(id); });
};
Table_.prototype.save = function () {
  var h = this.h, last = this.sh.getLastRow();
  if (last > 1) this.sh.getRange(2, 1, last - 1, h.length).clearContent();
  if (this.rows.length) {
    this.sh.getRange(2, 1, this.rows.length, h.length).setValues(this.rows.map(function (o) {
      return h.map(function (k) { return o[k] === undefined || o[k] === null ? '' : o[k]; });
    }));
  }
};

function blank_(table) {
  var o = {};
  TABLES[table].forEach(function (k) { o[k] = ''; });
  return o;
}
function assign_(target, src, table) {
  TABLES[table].forEach(function (k, i) { if (i > 0 && src[k] !== undefined) target[k] = src[k]; });
}
function settings_() {
  var o = {};
  new Table_('Settings').rows.forEach(function (r) { o[r.key] = r.value; });
  return o;
}

/* ---------- read ---------- */

function getAll() {
  return {
    sets: new Table_('Sets').rows,
    cards: new Table_('Cards').rows,
    packs: new Table_('Packs').rows,
    purchases: new Table_('Purchases').rows,
    settings: settings_(),
    sheetUrl: ss_().getUrl()
  };
}

function getPriceHistory(cardId) {
  return new Table_('PriceHistory').rows.filter(function (r) { return str_(r.card_id) === str_(cardId); });
}

/* ---------- cards ---------- */

function saveCard(card) {
  return locked_(function () {
    var T = new Table_('Cards'), removed = [];
    var c = card.card_id ? T.find(card.card_id) : null;
    if (!c) { c = blank_('Cards'); c.card_id = id_('c'); c.qty = 0; c.checklist = true; T.rows.push(c); }
    var oldVal = str_(c.value), oldCur = str_(c.value_currency);
    assign_(c, card, 'Cards');
    c.qty = Math.max(0, num_(c.qty));
    c.qty_holo = Math.max(0, num_(c.qty_holo));
    c.qty_foil = Math.max(0, num_(c.qty_foil));

    // A card that was logged without a number folds into its empty checklist slot once numbered.
    if (str_(c.number) !== '' && str_(c.variant) === '') {
      var slot = T.rows.filter(function (r) {
        return r !== c && str_(r.set_id) === str_(c.set_id) && str_(r.number) === str_(c.number) &&
          str_(r.variant) === '' && num_(r.qty) + num_(r.qty_holo) + num_(r.qty_foil) === 0 &&
          (str_(r.name) === '' || lc_(r.name) === lc_(c.name));
      })[0];
      if (slot) {
        if (str_(c.rarity) === '' || c.rarity === 'Base') c.rarity = slot.rarity || c.rarity;
        ['name', 'notes', 'image_url', 'team_or_type'].forEach(function (k) { if (!str_(c[k])) c[k] = slot[k]; });
        c.checklist = true;
        T.remove(slot.card_id);
        removed.push(slot.card_id);
      }
    }

    if (str_(c.value) !== '' && (str_(c.value) !== oldVal || str_(c.value_currency) !== oldCur)) {
      if (!str_(c.value_currency)) c.value_currency = 'CAD';
      if (!card.value_date) c.value_date = today_();
      if (card.value_source === undefined) c.value_source = 'Manual';
      ss_().getSheetByName('PriceHistory').appendRow([c.card_id, c.value_date, c.value, c.value_currency, c.value_source]);
    }
    T.save();
    return { cards: [c], removed: { cards: removed } };
  });
}

/**
 * kind picks which printing of the same card to count: '' regular, 'holo' holofoil,
 * 'foil' (or true) reverse holo for Pokémon, foil / parallel for other sets.
 */
function adjustQty(cardId, delta, kind) {
  return locked_(function () {
    var T = new Table_('Cards'), c = T.find(cardId), k = kind === 'holo' ? 'qty_holo' : kind ? 'qty_foil' : 'qty';
    if (!c) throw new Error('Card not found');
    c[k] = Math.max(0, num_(c[k]) + num_(delta));
    if (c[k] > 0 && !str_(c.date_acquired)) c.date_acquired = today_();
    T.save();
    return { cards: [c] };
  });
}

function deleteCard(cardId) {
  return locked_(function () {
    var T = new Table_('Cards');
    T.remove(cardId);
    T.save();
    return { removed: { cards: [cardId] } };
  });
}

/** Full photo goes to Drive; the small thumbnail is stored in the Sheet so the grid can show it. */
function uploadPhoto(cardId, dataUrl, thumb) {
  var m = /^data:(image\/[a-z+]+);base64,(.+)$/.exec(dataUrl);
  if (!m) throw new Error('Not an image');
  var folders = DriveApp.getFoldersByName('Cardzio Photos');
  var folder = folders.hasNext() ? folders.next() : DriveApp.createFolder('Cardzio Photos');
  var file = folder.createFile(Utilities.newBlob(Utilities.base64Decode(m[2]), m[1], cardId + '.jpg'));
  var upd = { card_id: cardId, photo_url: file.getUrl() };
  if (thumb && thumb.length < 45000) upd.image_url = thumb;
  return saveCard(upd);
}

/* ---------- packs ---------- */

/**
 * Adds pulled cards to inventory. Each item is {card_id} or {name, number, rarity, variant, checklist, notes},
 * plus finish:'holo' or finish:'reverse' (or foil:true) for a foil copy. Pulled ids are stored as "id", "id:h" (holo)
 * or "id:f" (reverse holo / foil).
 * Returns the ids pulled (in order, repeats allowed) and the card rows touched.
 */
function applyItems_(T, setId, items, ctx) {
  var ids = [], touched = {};
  items.forEach(function (it) {
    var c = it.card_id ? T.find(it.card_id) : null;
    // A named parallel of a known card (hockey "Red", "Outburst Silver"): its own row, so it has its own count and price.
    if (c && str_(it.variant).trim() && lc_(c.variant) !== lc_(it.variant)) c = variantRow_(T, c, str_(it.variant).trim());
    if (!c) {
      var num = str_(it.number).trim(), name = str_(it.name).trim(), variant = str_(it.variant).trim();
      var rarity = str_(it.rarity).trim();
      var inSet = T.rows.filter(function (r) { return str_(r.set_id) === str_(setId); });
      if (num !== '') {
        var cand = inSet.filter(function (r) { return str_(r.number) === num && str_(r.variant) === variant; });
        c = cand.filter(function (r) { return lc_(r.name) === lc_(name); })[0] ||
          cand.filter(function (r) { return str_(r.name) === ''; })[0] || cand[0] || null;
      } else {
        var same = function (r) { return lc_(r.name) === lc_(name) && str_(r.variant) === variant; };
        if (rarity === '' || rarity === 'Base') {
          // A plain card with no number: the lowest-numbered checklist card of that name, else an unnumbered one.
          c = (variant === '' && inSet.filter(function (r) { return str_(r.number) !== '' && truthy_(r.checklist) && same(r); })[0]) ||
            inSet.filter(function (r) { return str_(r.number) === '' && truthy_(r.checklist) && same(r); })[0] || null;
        } else {
          c = inSet.filter(function (r) { return str_(r.number) === '' && str_(r.rarity) === rarity && same(r); })[0] || null;
        }
      }
      if (!c) {
        c = blank_('Cards');
        c.card_id = id_('c');
        c.set_id = setId; c.number = num; c.name = name; c.variant = variant;
        c.rarity = rarity || 'Base';
        c.team_or_type = str_(it.team_or_type);
        c.checklist = it.checklist === undefined ? (c.rarity === 'Base' && variant === '') : !!it.checklist;
        c.qty = 0; c.qty_holo = 0; c.qty_foil = 0;
        T.rows.push(c);
      }
    }
    if (!str_(c.name) && it.name) c.name = it.name;
    var fin = it.finish === 'holo' ? 'h' : (it.finish === 'reverse' || it.foil) ? 'f' : '';
    var qk = fin === 'h' ? 'qty_holo' : fin === 'f' ? 'qty_foil' : 'qty';
    c[qk] = num_(c[qk]) + 1;
    if (!str_(c.date_acquired) && ctx.date) c.date_acquired = ctx.date;
    if (!str_(c.source) && ctx.label) c.source = ctx.label;
    if (it.notes && !str_(c.notes)) c.notes = it.notes;
    ids.push(c.card_id + (fin ? ':' + fin : ''));
    touched[c.card_id] = c;
  });
  return { ids: ids, cards: Object.keys(touched).map(function (k) { return touched[k]; }) };
}

function describe_(c) {
  return (c.name || '(unnamed)') + (str_(c.number) ? ' #' + c.number : '') +
    (c.rarity && ['Base', 'Common', 'Uncommon', 'Rare'].indexOf(c.rarity) < 0 ? ' [' + c.rarity + ']' : '') + (c.variant ? ' (' + c.variant + ')' : '');
}
function contents_(T, ids) {
  return ids.map(function (id) {
    var p = String(id).split(':'), c = T.find(p[0]);
    return c ? describe_(c) + (p[1] === 'h' ? ' (holo)' : p[1] === 'f' ? (tcgdexId_(c) ? ' (reverse holo)' : ' (foil)') : '') : '';
  }).filter(String).join('; ');
}

/** New pack: pass items[] to add pulls to inventory. Existing pack: edits details only. */
function savePack(pack) {
  return locked_(function () {
    var P = new Table_('Packs'), out = {};
    var p = pack.pack_id ? P.find(pack.pack_id) : null;
    if (!p) {
      p = blank_('Packs'); p.pack_id = id_('p'); P.rows.push(p);
      assign_(p, pack, 'Packs');
      var T = new Table_('Cards');
      var r = applyItems_(T, p.set_id, pack.items || [], { date: p.date, label: p.label });
      p.card_ids = r.ids.join(',');
      p.contents = contents_(T, r.ids);
      T.save();
      out.cards = r.cards;
    } else {
      assign_(p, pack, 'Packs');
    }
    P.save();
    out.packs = [p];
    return out;
  });
}

/** Finds or creates the row for a named variant (parallel) of a card. One row per card + variant. */
function variantRow_(T, base, variant) {
  var v = T.rows.filter(function (r) {
    return str_(r.set_id) === str_(base.set_id) && str_(r.number) === str_(base.number) && lc_(r.name) === lc_(base.name) &&
      str_(r.rarity) === str_(base.rarity) && lc_(r.variant) === lc_(variant);
  })[0];
  if (!v) {
    v = blank_('Cards');
    ['set_id', 'number', 'name', 'team_or_type', 'rarity', 'image_url'].forEach(function (k) { v[k] = base[k]; });
    v.card_id = id_('c'); v.variant = variant; v.checklist = false; v.qty = 0; v.qty_holo = 0; v.qty_foil = 0;
    T.rows.push(v);
  }
  return v;
}

/**
 * Adds copies of a named variant of a card. With fromUnspecified, the copies are moved out of the card's old
 * "foil / parallel, not specified" count instead of being added on top.
 */
function addVariant(cardId, variant, qty, fromUnspecified) {
  return locked_(function () {
    var T = new Table_('Cards'), base = T.find(cardId), n = Math.max(1, Math.round(num_(qty)) || 1);
    variant = str_(variant).trim();
    if (!base) throw new Error('Card not found');
    if (!variant) throw new Error('Name the variant, for example Red or Outburst Silver.');
    var v = variantRow_(T, base, variant);
    v.qty = num_(v.qty) + n;
    if (!str_(v.date_acquired)) v.date_acquired = str_(base.date_acquired) || today_();
    if (!str_(v.source)) v.source = base.source;
    if (fromUnspecified) base.qty_foil = Math.max(0, num_(base.qty_foil) - n);
    T.save();
    return { cards: [base, v] };
  });
}

/** Deleting a pack takes its pulls back out of inventory. */
function deletePack(packId) {
  return locked_(function () {
    var P = new Table_('Packs'), p = P.find(packId), touched = {};
    if (!p) return {};
    var T = new Table_('Cards');
    str_(p.card_ids).split(',').forEach(function (id) {
      var p = id.split(':'), c = p[0] && T.find(p[0]), k = p[1] === 'h' ? 'qty_holo' : p[1] === 'f' ? 'qty_foil' : 'qty';
      if (c) { c[k] = Math.max(0, num_(c[k]) - 1); touched[p[0]] = c; }
    });
    T.save();
    P.remove(packId);
    P.save();
    return { cards: Object.keys(touched).map(function (k) { return touched[k]; }), removed: { packs: [packId] } };
  });
}

/* ---------- market prices (Pokémon, via TCGdex) ---------- */

function tcgdexId_(c) {
  var m = /assets\.tcgdex\.net\/[a-z-]+\/[^\/]+\/([^\/]+)\/([^\/]+)\//.exec(str_(c.image_url));
  return m ? m[1] + '-' + m[2] : '';
}
/** Picks the TCGplayer market price (USD) for the regular and the reverse-holo printing. */
function tcgPrices_(json) {
  var p = json && json.pricing && json.pricing.tcgplayer, out = { value: '', holo: '', foil: '', updated: '', low: '', pid: '' };
  var base = null;
  if (!p) return out;
  out.updated = str_(p.updated).slice(0, 10);
  Object.keys(p).forEach(function (k) {
    var v = p[k];
    if (!v || typeof v !== 'object' || v.marketPrice == null) return;
    if (/reverse/i.test(k)) out.foil = v.marketPrice;
    else if (/holo/i.test(k)) { out.holo = v.marketPrice; if (!base) base = v; }
    else { out.value = v.marketPrice; base = v; }
  });
  // Lowest current listing and the TCGplayer product, for the standard printing (used by the deal hunt).
  if (base) { out.low = base.lowPrice == null ? '' : base.lowPrice; out.pid = base.productId || ''; }
  // A card with no non-holo printing (rares, ex, secret rares): its holo price is its regular price.
  if (out.value === '' && out.holo !== '') out.value = out.holo;
  return out;
}
/**
 * Updates market values from TCGplayer (through the free TCGdex API) for one card, or for every owned
 * Pokémon card in a set. Values are saved in USD with the price date, and logged to PriceHistory.
 */
function updatePrices(setId, cardId) {
  return locked_(function () {
    var T = new Table_('Cards'), H = ss_().getSheetByName('PriceHistory');
    var todo = T.rows.filter(function (c) {
      return tcgdexId_(c) && (cardId ? c.card_id === cardId : (setId === '*' || str_(c.set_id) === str_(setId)) && num_(c.qty) + num_(c.qty_holo) + num_(c.qty_foil) > 0);
    });
    var changed = [], missing = 0;
    for (var i = 0; i < todo.length; i += 20) {
      var part = todo.slice(i, i + 20);
      UrlFetchApp.fetchAll(part.map(function (c) {
        return { url: 'https://api.tcgdex.net/v2/en/cards/' + tcgdexId_(c), muteHttpExceptions: true };
      })).forEach(function (res, j) {
        var c = part[j], pr = res.getResponseCode() === 200 ? tcgPrices_(JSON.parse(res.getContentText())) : { value: '' };
        if (pr.value === '' && (pr.foil === '' || pr.foil === undefined)) { missing++; return; }
        if (pr.value !== '') c.value = pr.value;
        if (pr.holo !== '' && pr.holo !== undefined) c.value_holo = pr.holo;
        if (pr.foil !== '') c.value_foil = pr.foil;
        c.value_currency = 'USD'; c.value_date = pr.updated || today_(); c.value_source = 'TCGplayer';
        H.appendRow([c.card_id, c.value_date, c.value, 'USD', 'TCGplayer']);
        changed.push(c);
      });
    }
    T.save();
    return { cards: changed, priced: changed.length, missing: missing, asked: todo.length };
  });
}

/**
 * Deal hunt: prices every card still missing from a set's plain set (TCGplayer market price and lowest current
 * listing, through TCGdex). Saves the market value on each card and returns the listing data for the Hunt screen.
 * Nothing is bought or reserved; the app only shows where the gaps and the low listings are.
 */
function huntSet(setId) {
  return locked_(function () {
    var T = new Table_('Cards'), hunt = [], changed = [];
    var todo = T.rows.filter(function (c) {
      return tcgdexId_(c) && str_(c.set_id) === str_(setId) && truthy_(c.checklist) && num_(c.qty) + num_(c.qty_holo) === 0;
    });
    for (var i = 0; i < todo.length; i += 20) {
      var part = todo.slice(i, i + 20);
      UrlFetchApp.fetchAll(part.map(function (c) {
        return { url: 'https://api.tcgdex.net/v2/en/cards/' + tcgdexId_(c), muteHttpExceptions: true };
      })).forEach(function (res, j) {
        var c = part[j], pr = res.getResponseCode() === 200 ? tcgPrices_(JSON.parse(res.getContentText())) : { value: '' };
        if (pr.value === '') { hunt.push({ card_id: c.card_id }); return; }
        c.value = pr.value; if (pr.holo !== '') c.value_holo = pr.holo; if (pr.foil !== '') c.value_foil = pr.foil;
        c.value_currency = 'USD'; c.value_date = pr.updated || today_(); c.value_source = 'TCGplayer';
        changed.push(c);
        hunt.push({ card_id: c.card_id, market: pr.value, low: pr.low, pid: pr.pid, rev: pr.foil });
      });
    }
    T.save();
    return { cards: changed, hunt: hunt, asked: todo.length, when: today_() };
  });
}

/**
 * Saves a batch of looked-up prices in one go: [{card_id, value, currency, source, date}].
 * Each one updates the card and adds a dated row to PriceHistory, so every check is on record.
 */
function savePrices(list) {
  return locked_(function () {
    var T = new Table_('Cards'), H = ss_().getSheetByName('PriceHistory'), changed = [], rows = [];
    list.forEach(function (p) {
      var c = T.find(p.card_id);
      if (!c || str_(p.value) === '' || isNaN(Number(p.value))) return;
      c.value = Number(p.value); c.value_currency = p.currency || 'CAD';
      if (p.value_holo !== undefined && p.value_holo !== '') c.value_holo = Number(p.value_holo);
      if (p.value_foil !== undefined && p.value_foil !== '') c.value_foil = Number(p.value_foil);
      c.value_date = p.date || today_(); c.value_source = p.source || 'Manual';
      rows.push([c.card_id, c.value_date, c.value, c.value_currency, c.value_source]);
      changed.push(c);
    });
    T.save();
    if (rows.length) H.getRange(H.getLastRow() + 1, 1, rows.length, 5).setValues(rows);
    return { cards: changed, saved: changed.length };
  });
}

/* ---------- photo scan ---------- */

/**
 * Reads a photo of cards with Claude and matches each one to the set's checklist.
 * Needs a Script property ANTHROPIC_API_KEY (Project Settings > Script properties). Optional: CLAUDE_MODEL.
 * Returns {items:[{card_id | name/number/rarity, count, foil, unsure}], notes}. Nothing is saved here:
 * the app shows the list for review and the pack is only logged when you press Save.
 */
function scanCards(setId, dataUrl) {
  var props = PropertiesService.getScriptProperties();
  var key = props.getProperty('ANTHROPIC_API_KEY');
  if (!key) throw new Error('Photo scan needs an Anthropic API key. Add ANTHROPIC_API_KEY under Project Settings > Script properties (see SETUP.md).');
  var m = /^data:(image\/[a-z+]+);base64,(.+)$/.exec(dataUrl);
  if (!m) throw new Error('Not an image');
  var set = new Table_('Sets').find(setId) || { name: '' };
  var rows = new Table_('Cards').rows.filter(function (r) { return str_(r.set_id) === str_(setId); });
  var list = rows.filter(function (r) { return str_(r.number) !== '' && str_(r.variant) === ''; })
    .map(function (r) { return r.number + '|' + r.name + '|' + r.rarity + (r.team_or_type ? '|' + r.team_or_type : ''); }).join('\n');
  var prompt = 'This photo shows trading cards from the set "' + set.name + '", usually one opened pack laid out.\n' +
    'List every card whose FRONT is visible. Work through the photo card by card so none are skipped.\n' +
    'Rules:\n' +
    '- Read the collector number printed on the card when it is legible (for example 032/103 means number 32) and the card name. Use the checklist below to confirm the pair; when the printed number and name disagree with the checklist, trust what is printed and set sure=false.\n' +
    '- The same name can appear at several numbers (regular and secret-rare versions). Pick the number you can actually read; if you cannot read it, choose by artwork style only when obvious, otherwise use the lowest number and set sure=false.\n' +
    '- If the same card appears more than once, return it once with count set to how many copies.\n' +
    '- Cards not on the checklist (inserts, parallels, basic energy): return number "" (or the printed insert number), the name, and "insert" set to the insert or card type printed on it, e.g. "Fan Faves", "Energy".\n' +
    '- finish: "reverse" only when a reverse-holo pattern is clearly visible across the card body, "holo" only when just the artwork box is clearly holographic on a card that also exists non-holo, otherwise "normal".\n' +
    '- Ignore card backs, code cards, wrappers and anything that is not a card front.\n' +
    '- Never guess a card you cannot identify: return name "Unreadable card" with sure=false and a short note on where it is.\n' +
    'Reply with ONLY a JSON array, no other text: [{"number":"32","name":"Jolteon","count":1,"finish":"normal","sure":true,"insert":"","note":""}]\n\n' +
    'Checklist (number|name|rarity|team):\n' + list;
  var res = UrlFetchApp.fetch('https://api.anthropic.com/v1/messages', {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01' },
    payload: JSON.stringify({
      model: props.getProperty('CLAUDE_MODEL') || 'claude-sonnet-5-5', max_tokens: 4000,
      messages: [{ role: 'user', content: [
        { type: 'image', source: { type: 'base64', media_type: m[1], data: m[2] } },
        { type: 'text', text: prompt }] }]
    })
  });
  var body = JSON.parse(res.getContentText());
  if (res.getResponseCode() !== 200) throw new Error('Photo scan failed: ' + (body.error && body.error.message || res.getResponseCode()));
  var text = (body.content || []).map(function (b) { return b.text || ''; }).join('');
  var a = text.indexOf('['), z = text.lastIndexOf(']');
  if (a < 0 || z < a) throw new Error('Photo scan returned no card list.');
  return matchScan_(rows, JSON.parse(text.slice(a, z + 1)));
}

function matchScan_(rows, found) {
  var items = [], notes = [];
  found.forEach(function (e) {
    var num = str_(e.number).replace(/^#/, '').split('/')[0].trim();
    if (/^\d+$/.test(num)) num = String(Number(num));
    var name = str_(e.name).trim(), insert = str_(e.insert).trim(), c = null, unsure = e.sure === false;
    if (/^unreadable/i.test(name)) { notes.push('One card could not be read' + (e.note ? ' (' + e.note + ')' : '') + '. Add it by hand.'); return; }
    if (!insert) {
      var byNum = num === '' ? [] : rows.filter(function (r) { return str_(r.number) === num && str_(r.variant) === ''; });
      c = byNum.filter(function (r) { return lc_(r.name) === lc_(name); })[0] || null;
      if (!c && byNum.length) { c = byNum[0]; unsure = true; }
      if (!c) {
        c = rows.filter(function (r) { return lc_(r.name) === lc_(name) && str_(r.variant) === '' && truthy_(r.checklist); })[0] || null;
        if (c && num !== '') unsure = true;
      }
    }
    var it = c ? { card_id: c.card_id } : { name: name, number: num, rarity: insert || 'Insert' };
    it.count = Math.max(1, Math.round(num_(e.count)) || 1);
    it.finish = e.finish === 'holo' ? 'holo' : (e.finish === 'reverse' || e.foil === true) ? 'reverse' : '';
    it.unsure = unsure || (!c && !insert);
    items.push(it);
  });
  return { items: items, notes: notes };
}

/* ---------- purchases, sets, settings ---------- */

function savePurchase(purchase) {
  return locked_(function () {
    var T = new Table_('Purchases');
    var p = purchase.purchase_id ? T.find(purchase.purchase_id) : null;
    if (!p) { p = blank_('Purchases'); p.purchase_id = id_('b'); T.rows.push(p); }
    assign_(p, purchase, 'Purchases');
    if (str_(p.total_cad) === '') p.total_cad = num_(p.price_cad) + num_(p.tax_cad) + num_(p.shipping_cad);
    T.save();
    return { purchases: [p] };
  });
}

function deletePurchase(purchaseId) {
  return locked_(function () {
    var T = new Table_('Purchases');
    T.remove(purchaseId);
    T.save();
    return { removed: { purchases: [purchaseId] } };
  });
}

/**
 * Expands a slot spec into empty checklist rows.
 * "1-200:Base; 201-249:Young Guns" or with a prefix "RDT-|1-10:Rookie Die-Cut".
 */
function slots_(setId, spec, skip) {
  var rows = [];
  str_(spec).split(';').forEach(function (part) {
    part = part.trim();
    if (!part) return;
    var prefix = '';
    if (part.indexOf('|') >= 0) { prefix = part.split('|')[0]; part = part.split('|')[1]; }
    var m = /^(\d+)(?:\s*-\s*(\d+))?\s*(?::\s*(.+))?$/.exec(part.trim());
    if (!m) throw new Error('Could not read slot range "' + part + '"');
    var a = Number(m[1]), b = Number(m[2] || m[1]);
    for (var n = a; n <= b; n++) {
      if (skip && skip.indexOf(n) >= 0) continue;
      var c = blank_('Cards');
      c.card_id = id_('c'); c.set_id = setId; c.number = prefix + n;
      c.rarity = (m[3] || 'Base').trim(); c.checklist = true; c.qty = 0; c.qty_holo = 0; c.qty_foil = 0;
      rows.push(c);
    }
  });
  return rows;
}

/** New set: pass slots (spec string) to pre-build its numbered checklist. */
function saveSet(set) {
  return locked_(function () {
    var T = new Table_('Sets'), out = {};
    var s = set.set_id ? T.find(set.set_id) : null;
    if (!s) {
      s = blank_('Sets'); s.set_id = id_('s'); T.rows.push(s);
      assign_(s, set, 'Sets');
      if (set.slots || set.tcgdex_id) {
        var C = new Table_('Cards');
        var rows = set.tcgdex_id ? tcgdexRows_(s.set_id, set.tcgdex_id) : slots_(s.set_id, set.slots);
        C.rows = C.rows.concat(rows);
        C.save();
        out.cards = rows;
        if (str_(s.total_cards) === '') s.total_cards = rows.length;
      }
    } else {
      assign_(s, set, 'Sets');
    }
    T.save();
    rebuildSummary();
    out.sets = [s];
    return out;
  });
}

/** Pulls names, numbers and card images for any Pokémon set from the free TCGdex API (e.g. id "me06"). */
function tcgdexRows_(setId, tcgdexId) {
  var res = UrlFetchApp.fetch('https://api.tcgdex.net/v2/en/sets/' + encodeURIComponent(tcgdexId), { muteHttpExceptions: true });
  if (res.getResponseCode() !== 200) throw new Error('TCGdex has no set "' + tcgdexId + '"');
  return JSON.parse(res.getContentText()).cards.map(function (k) {
    var c = blank_('Cards');
    c.card_id = id_('c'); c.set_id = setId; c.name = k.name;
    c.number = /^\d+$/.test(k.localId) ? String(Number(k.localId)) : k.localId;
    c.image_url = k.image ? k.image + '/low.webp' : '';
    c.checklist = true; c.qty = 0; c.qty_holo = 0; c.qty_foil = 0;
    return c;
  });
}

function saveSetting(key, value) {
  return locked_(function () {
    var T = new Table_('Settings'), r = T.find(key);
    if (!r) { r = { key: key, value: value }; T.rows.push(r); } else r.value = value;
    T.save();
    var o = {}; o[key] = value;
    return { settings: o };
  });
}

/* ---------- setup + summary ---------- */

function ensureSheet_(name) {
  var sh = ss_().getSheetByName(name), fresh = false;
  if (!sh) { sh = ss_().insertSheet(name); fresh = true; }
  if (sh.getLastRow() === 0) {
    var h = TABLES[name];
    sh.getRange(1, 1, 1, h.length).setValues([h]).setFontWeight('bold');
    sh.setFrozenRows(1);
    h.forEach(function (k, i) {
      if (TEXT_COLS.indexOf(k) >= 0) sh.getRange(1, i + 1, sh.getMaxRows(), 1).setNumberFormat('@');
    });
    fresh = true;
  } else {
    // Add any columns introduced by a newer version of the script.
    var head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(String);
    TABLES[name].forEach(function (k) {
      if (head.indexOf(k) < 0) { head.push(k); sh.getRange(1, head.length, 1, 1).setValues([[k]]).setFontWeight('bold'); }
    });
  }
  return fresh;
}

/** Creates any missing tabs and, if the Sets tab is empty, loads the starting collection. Safe to re-run. */
function setup() {
  Object.keys(TABLES).forEach(ensureSheet_);
  var first = new Table_('Sets').rows.length === 0;
  if (first) seedBase_();
  refreshChecklists();
  if (first) seedPacks_();
  rebuildSummary();
}

function rebuildSummary() {
  var sh = ss_().getSheetByName('Summary') || ss_().insertSheet('Summary');
  sh.clear();
  var L = function (t, k) { var c = colLetter_(t, k); return t + '!' + c + '2:' + c; };
  var v = L('Cards', 'value'), vf = L('Cards', 'value_foil'), vh = L('Cards', 'value_holo');
  var valueCad = 'IFERROR((' + L('Cards', 'qty') + '*' + v + '+' + L('Cards', 'qty_holo') + '*IF(' + vh + '="",' + v + ',' + vh + ')+' +
    L('Cards', 'qty_foil') + '*IF(' + vf + '="",' + v + ',' + vf + '))*IF(' + L('Cards', 'value_currency') +
    '="USD",N(INDEX(FILTER(Settings!B2:B,Settings!A2:A="usd_cad"),1)),1),0)';
  var rows = [
    ['Cardzio summary', '', '', '', '', ''],
    ['Collection value (CAD)', '=SUM(ARRAYFORMULA(' + valueCad + '))', '', '', '', ''],
    ['Spent on sealed product (CAD)', '=SUMPRODUCT((' + L('Purchases', 'gift') + '<>TRUE)*' + L('Purchases', 'total_cad') + ')', '', '', '', ''],
    ['Spent on gifts, kept separate (CAD)', '=SUMPRODUCT((' + L('Purchases', 'gift') + '=TRUE)*' + L('Purchases', 'total_cad') + ')', '', '', '', ''],
    ['Spent on singles (CAD)', '=SUM(' + L('Cards', 'price_paid_cad') + ')', '', '', '', ''],
    ['Cards owned (all copies)', '=SUM(' + L('Cards', 'qty') + ')+SUM(' + L('Cards', 'qty_holo') + ')+SUM(' + L('Cards', 'qty_foil') + ')', '', '', '', ''],
    ['Packs opened', '=COUNTA(' + L('Packs', 'pack_id') + ')', '', '', '', ''],
    ['', '', '', '', '', ''],
    ['Set', 'Checklist size', 'Owned (plain set)', 'Complete', 'Packs opened', 'Value (CAD)']
  ];
  new Table_('Sets').rows.forEach(function (s) {
    var r = rows.length + 1, id = '"' + s.set_id + '"';
    rows.push([
      s.name, num_(s.total_cards),
      '=SUMPRODUCT((' + L('Cards', 'set_id') + '=' + id + ')*(' + L('Cards', 'checklist') + '=TRUE)*((' + L('Cards', 'qty') + '+' + L('Cards', 'qty_holo') + ')>0))',
      '=IF(B' + r + '>0,C' + r + '/B' + r + ',"")',
      '=COUNTIF(' + L('Packs', 'set_id') + ',' + id + ')',
      '=SUM(ARRAYFORMULA(IF(' + L('Cards', 'set_id') + '=' + id + ',' + valueCad + ',0)))'
    ]);
  });
  sh.getRange(1, 1, rows.length, 6).setValues(rows);
  sh.getRange(1, 1, 1, 6).setFontWeight('bold');
  sh.getRange(9, 1, 1, 6).setFontWeight('bold');
  sh.getRange(10, 4, Math.max(1, rows.length - 9), 1).setNumberFormat('0%');
  sh.getRange(2, 2, 4, 1).setNumberFormat('$#,##0.00');
  sh.getRange(10, 6, Math.max(1, rows.length - 9), 1).setNumberFormat('$#,##0.00');
}
