(function () {
  'use strict';
  var U = window.Units, $ = function (id) { return document.getElementById(id); }, KEY = 'unit-conv-v1';
  var DEF = { length: ['m', 'ft'], area: ['cent', 'ft²'], weight: ['tola', 'g'], volume: ['L', 'gal'], speed: ['km/h', 'mph'], data: ['GB', 'GiB'], time: ['h', 'min'], energy: ['kWh', 'kcal'], temperature: ['C', 'F'], fuel: ['kmpl', 'l100'] };
  var st = { cat: 'area', from: {}, to: {} };
  try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && U.CATEGORIES[s.cat]) st = s; } catch (e) {}
  function el(tag, c, text) { var e = document.createElement(tag); if (c) e.className = c; if (text != null) e.textContent = text; return e; }
  Object.keys(U.CATEGORIES).forEach(function (k) { var b = el('button', null, U.CATEGORIES[k].label); b.type = 'button'; b.dataset.k = k; b.onclick = function () { st.cat = k; fill(); render(); }; $('cats').appendChild(b); });
  function fill() {
    var c = U.CATEGORIES[st.cat];
    ['from', 'to'].forEach(function (id, i) {
      var s = $(id); s.textContent = '';
      Object.keys(c.units).forEach(function (u) { var o = el('option', null, c.units[u][0] + ' (' + u + ')'); o.value = u; s.appendChild(o); });
      s.value = (st[id] && st[id][st.cat]) || DEF[st.cat][i];
    });
    Array.prototype.forEach.call($('cats').children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.k === st.cat)); });
  }
  function render() {
    var c = U.CATEGORIES[st.cat], f = $('from').value, t = $('to').value, v = U.parseValue($('val').value);
    st.from = st.from || {}; st.to = st.to || {}; st.from[st.cat] = f; st.to[st.cat] = t;
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
    if (isNaN(v)) { $('out').textContent = '—'; $('formula').textContent = 'Type a number (or 5 ft 6 in for length).'; return; }
    var r = U.convert(v, f, t, st.cat);
    $('out').textContent = U.format(r) + ' ' + t;
    $('formula').textContent = c.special ? '' : '1 ' + f + ' = ' + U.format(U.convert(1, f, t, st.cat), 10) + ' ' + t;
    $('allTitle').textContent = U.format(v) + ' ' + c.units[f][0] + ' is:';
    var tb = $('all'); tb.textContent = '';
    Object.keys(c.units).forEach(function (u) { if (u === f) return; var tr = el('tr'); tr.appendChild(el('td', null, c.units[u][0])); tr.appendChild(el('td', 'n', U.format(U.convert(v, f, u, st.cat)) + ' ' + u)); tb.appendChild(tr); });
  }
  $('val').addEventListener('input', render); $('from').addEventListener('change', render); $('to').addEventListener('change', render);
  $('swap').onclick = function () { var a = $('from').value; $('from').value = $('to').value; $('to').value = a; render(); };
  fill(); render();
})();
