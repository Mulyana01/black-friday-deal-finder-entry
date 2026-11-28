// DealHunt — renders the checked deals from data.js and wires the finder:
// text search, category chips, store chips, minimum-discount filter,
// real-deals-only toggle and four sort orders. Everything runs locally
// from the files in app/ — no network request is made by this page.
(function () {
  'use strict';

  var GLYPHS = {
    Tech: '<svg viewBox="0 0 48 48" fill="none" stroke="#0c0d10" stroke-width="3"><rect x="5" y="9" width="38" height="25" rx="3"/><path d="M18 41h12M24 34v7"/></svg>',
    Gaming: '<svg viewBox="0 0 48 48" fill="none" stroke="#0c0d10" stroke-width="3"><path d="M10 16h28a8 8 0 0 1 8 8v6a6 6 0 0 1-10.2 4.2L31 29H17l-4.8 5.2A6 6 0 0 1 2 30v-6a8 8 0 0 1 8-8z" transform="scale(0.92) translate(2 2)"/><path d="M14 22v8M10 26h8"/><circle cx="33" cy="23" r="1.6" fill="#0c0d10"/><circle cx="38" cy="28" r="1.6" fill="#0c0d10"/></svg>',
    Home: '<svg viewBox="0 0 48 48" fill="none" stroke="#0c0d10" stroke-width="3"><path d="M6 24L24 8l18 16"/><path d="M12 21v19h24V21"/><path d="M20 40V29h8v11"/></svg>',
    Appliances: '<svg viewBox="0 0 48 48" fill="none" stroke="#0c0d10" stroke-width="3"><rect x="12" y="5" width="24" height="38" rx="3"/><circle cx="24" cy="26" r="8"/><circle cx="24" cy="26" r="3"/><path d="M17 11h.5M22 11h.5"/></svg>',
    Toys: '<svg viewBox="0 0 48 48" fill="none" stroke="#0c0d10" stroke-width="3"><rect x="7" y="20" width="15" height="15"/><rect x="26" y="20" width="15" height="15"/><rect x="16" y="6" width="15" height="15"/></svg>',
    Fashion: '<svg viewBox="0 0 48 48" fill="none" stroke="#0c0d10" stroke-width="3"><path d="M16 8l-9 9c4 1 6 4 6 8v13h22V25c0-4 2-7 6-8l-9-9a8 8 0 0 1-8 5 8 8 0 0 1-8-5z"/></svg>'
  };

  function pctOff(deal) { return Math.round((1 - deal.sale / deal.was) * 100); }
  function saving(deal) { return deal.was - deal.sale; }
  function signalOf(pct) {
    if (pct >= 40) return { key: 'real', label: 'REAL DEAL' };
    if (pct >= 25) return { key: 'strong', label: 'STRONG' };
    if (pct >= 15) return { key: 'decent', label: 'DECENT' };
    return { key: 'weak', label: 'WEAK' };
  }
  function money(n) {
    return '$' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  var deals = window.DEALS.map(function (d) {
    var pct = pctOff(d);
    return { product: d.product, store: d.store, url: d.url, sale: d.sale, was: d.was,
             category: d.category, checked: d.checked, pct: pct, save: saving(d), signal: signalOf(pct) };
  });

  var state = { q: '', category: 'All', store: 'All', min: 0, realOnly: false, sort: 'discount' };

  // Hash presets (used for screenshots and shareable views):
  // #cat=Gaming, #min=40, #store=Walmart, #q=lego — applied on load.
  (function readHash() {
    var h = new URLSearchParams(location.hash.replace(/^#\/?/, ''));
    if (h.get('cat')) state.category = h.get('cat');
    if (h.get('store')) state.store = h.get('store');
    if (h.get('min')) state.min = parseInt(h.get('min'), 10) || 0;
    if (h.get('q')) state.q = h.get('q');
  })();

  function uniq(key) {
    var seen = {}, out = [];
    deals.forEach(function (d) { if (!seen[d[key]]) { seen[d[key]] = 1; out.push(d[key]); } });
    return out.sort();
  }

  function renderStats() {
    var biggest = deals.reduce(function (a, d) { return d.pct > a ? d.pct : a; }, 0);
    var totalSave = deals.reduce(function (a, d) { return a + d.save; }, 0);
    var realCount = deals.filter(function (d) { return d.signal.key === 'real'; }).length;
    document.getElementById('stats').innerHTML =
      '<div class="stat"><b>' + deals.length + '</b><span>deals checked</span></div>' +
      '<div class="stat"><b>' + biggest + '%</b><span>biggest discount</span></div>' +
      '<div class="stat"><b>' + money(Math.round(totalSave)) + '</b><span>total savings found</span></div>' +
      '<div class="stat"><b>' + realCount + '</b><span>rated REAL DEAL</span></div>';
  }

  function renderChips(elId, values, current, cls) {
    var el = document.getElementById(elId);
    el.innerHTML = '';
    ['All'].concat(values).forEach(function (v) {
      var b = document.createElement('button');
      b.className = 'chip ' + cls + (v === current ? ' on' : '');
      b.textContent = v === 'All' ? (cls === 'store' ? 'All stores' : 'All categories') : v;
      b.addEventListener('click', function () {
        if (cls === 'store') state.store = v; else state.category = v;
        render();
      });
      el.appendChild(b);
    });
  }

  function visible() {
    var q = state.q.trim().toLowerCase();
    var out = deals.filter(function (d) {
      if (state.category !== 'All' && d.category !== state.category) return false;
      if (state.store !== 'All' && d.store !== state.store) return false;
      if (d.pct < state.min) return false;
      if (state.realOnly && d.signal.key !== 'real') return false;
      if (q && (d.product + ' ' + d.store + ' ' + d.category).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
    var by = {
      'discount': function (a, b) { return b.pct - a.pct || b.save - a.save; },
      'saving': function (a, b) { return b.save - a.save; },
      'price-low': function (a, b) { return a.sale - b.sale; },
      'price-high': function (a, b) { return b.sale - a.sale; }
    };
    return out.sort(by[state.sort]);
  }

  function card(d) {
    return '<article class="card">' +
      '<div class="card-art art-' + d.category + '"><span class="glyph">' + (GLYPHS[d.category] || GLYPHS.Tech) + '</span>' +
      '<span class="pct">−' + d.pct + '%</span></div>' +
      '<div class="card-body">' +
        '<div class="card-top"><span class="store">' + d.store + '</span><span class="cat">' + d.category + '</span>' +
        '<span class="signal ' + d.signal.key + '">' + d.signal.label + '</span></div>' +
        '<h3>' + d.product + '</h3>' +
        '<div class="prices"><span class="sale">' + money(d.sale) + '</span><span class="was">' + money(d.was) + '</span>' +
        '<span class="save">Save ' + money(d.save) + '</span></div>' +
        '<div class="card-foot"><span class="checked">Checked ' + d.checked + '</span>' +
        '<a class="buy" href="' + d.url + '" target="_blank" rel="noopener">View at ' + d.store + ' →</a></div>' +
      '</div></article>';
  }

  function render() {
    renderChips('category-chips', uniq('category'), state.category, 'cat');
    renderChips('store-chips', uniq('store'), state.store, 'store');
    var list = visible();
    document.getElementById('grid').innerHTML = list.map(card).join('');
    document.getElementById('empty').hidden = list.length > 0;
    document.getElementById('result-count').innerHTML =
      'Showing <strong>' + list.length + '</strong> of ' + deals.length + ' checked deals';
  }

  document.getElementById('search').addEventListener('input', function (e) { state.q = e.target.value; render(); });
  document.getElementById('sort').addEventListener('change', function (e) { state.sort = e.target.value; render(); });
  document.getElementById('min-discount').addEventListener('change', function (e) { state.min = parseInt(e.target.value, 10) || 0; render(); });
  document.getElementById('real-only').addEventListener('change', function (e) { state.realOnly = e.target.checked; render(); });

  var searchEl = document.getElementById('search');
  if (state.q) searchEl.value = state.q;
  var minEl = document.getElementById('min-discount');
  if (state.min) minEl.value = String(state.min);

  renderStats();
  render();
})();
