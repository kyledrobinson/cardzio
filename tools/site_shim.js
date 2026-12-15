/* ---- Public demo runtime: the same back-end code, running in the browser on sample data ---- */
var __KEY = 'cardzio-demo-v1';
function __persist() {
  try { var o = {}; Object.keys(__sheets).forEach(function (k) { o[k] = __sheets[k].d; }); localStorage.setItem(__KEY, JSON.stringify(o)); } catch (e) {}
}
function __restore() {
  try {
    var o = JSON.parse(localStorage.getItem(__KEY) || 'null');
    if (!o || !o.Cards || !o.Sets) return false;
    Object.keys(o).forEach(function (k) { var sh = __sheets[k] = __mk(k); o[k].forEach(function (r) { sh.d.push(r); }); });
    return true;
  } catch (e) { return false; }
}
/* Functions that need the network or Google services get a browser version here. */
var __local = {
  scanCards: function () { return Promise.reject(new Error('Photo scanning is switched off in this public demo. In the full version it reads the photo and lists the cards for review.')); },
  uploadPhoto: function (cardId, full, thumb) { return Promise.resolve(saveCard({ card_id: cardId, image_url: thumb || full })); },
  huntSet: function (setId) {
    var todo = new Table_('Cards').rows.filter(function (c) {
      return tcgdexId_(c) && String(c.set_id) === String(setId) && truthy_(c.checklist) && num_(c.qty) + num_(c.qty_holo) === 0;
    });
    return Promise.all(todo.map(function (c) {
      return fetch('https://api.tcgdex.net/v2/en/cards/' + tcgdexId_(c)).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
        .then(function (j) { var p = tcgPrices_(j); return p.value === '' ? { card_id: c.card_id } : { card_id: c.card_id, market: p.value, low: p.low, pid: p.pid, rev: p.foil, holo: p.holo, updated: p.updated }; });
    })).then(function (hunt) {
      var r = savePrices(hunt.filter(function (h) { return h.market !== undefined; }).map(function (h) {
        return { card_id: h.card_id, value: h.market, value_holo: h.holo, value_foil: h.rev, currency: 'USD', source: 'TCGplayer', date: h.updated };
      }));
      return { cards: r.cards, hunt: hunt, asked: todo.length, when: new Date().toISOString().slice(0, 10) };
    });
  },
  updatePrices: function (setId, cardId) {
    var todo = new Table_('Cards').rows.filter(function (c) {
      return tcgdexId_(c) && (cardId ? c.card_id === cardId : (setId === '*' || String(c.set_id) === String(setId)) && num_(c.qty) + num_(c.qty_holo) + num_(c.qty_foil) > 0);
    });
    return Promise.all(todo.map(function (c) {
      return fetch('https://api.tcgdex.net/v2/en/cards/' + tcgdexId_(c)).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
        .then(function (j) { var p = tcgPrices_(j); return p.value === '' ? null : { card_id: c.card_id, value: p.value, value_holo: p.holo, value_foil: p.foil, currency: 'USD', source: 'TCGplayer', date: p.updated }; });
    })).then(function (list) {
      var good = list.filter(Boolean), r = savePrices(good);
      return { cards: r.cards, priced: r.saved, missing: todo.length - good.length, asked: todo.length };
    });
  }
};
function __runner(s, f) {
  return new Proxy({}, { get: function (_, k) {
    if (k === 'withSuccessHandler') return function (h) { return __runner(h, f); };
    if (k === 'withFailureHandler') return function (h) { return __runner(s, h); };
    return function () {
      var a = arguments;
      setTimeout(function () {
        Promise.resolve().then(function () { return (__local[k] || window[k]).apply(null, a); })
          .then(function (r) { __persist(); s && s(JSON.parse(JSON.stringify(r || null))); })
          .catch(function (e) { console.error(e); f && f(e); });
      }, 20);
    };
  } });
}
var google = { script: { run: __runner() } };
var __first = !__restore();
if (__first) {
  setup();
  saveSetting('usd_cad', 1.4);   // sample rate so totals show in CAD; visitors can change it in Settings
  __persist();
  // First visit: pull today's real market prices for the sample collection.
  window.addEventListener('load', function () {
    setTimeout(function () { google.script.run.withSuccessHandler(function (r) { if (r && r.priced && window.patch && window.S) patch(r); }).updatePrices('*', ''); }, 600);
  });
}

document.addEventListener('click', function (e) {
  var el = e.target.closest('[data-demo]'); if (!el) return;
  e.preventDefault();
  if (el.dataset.demo === 'reset') {
    if (window.confirm('Reset the demo to the starting collection?')) { try { localStorage.removeItem(__KEY); } catch (x) {} location.reload(); }
  } else {
    document.querySelector('#sheet').innerHTML = document.querySelector('#about-tpl').innerHTML;
    document.querySelector('#modal').classList.add('on');
  }
});
