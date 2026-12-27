(function () {
  'use strict';
  var U = window.Units, $ = function (id) { return document.getElementById(id); }, KEY = 'unit-conv-v1';
  var DEF = { length: ['m', 'ft'], area: ['cent', 'ft²'], weight: ['tola', 'g'], volume: ['L', 'gal'], speed: ['km/h', 'mph'], data: ['GB', 'GiB'], time: ['h', 'min'], energy: ['kWh', 'kcal'], temperature: ['C', 'F'], fuel: ['kmpl', 'l100'], pressure: ['psi', 'bar'], power: ['TR', 'BTU/h'] };
  var st = { cat: 'area', from: {}, to: {} };
  try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && U.CATEGORIES[s.cat]) st = s; } catch (e) {}
  var recent = []; try { recent = JSON.parse(localStorage.getItem(KEY + '-recent')) || []; } catch (e) {}
  var link = U.unpack(location.hash);
  if (link) { st.cat = link.cat; st.from = st.from || {}; st.to = st.to || {}; st.from[link.cat] = link.from; st.to[link.cat] = link.to; document.getElementById('val').value = link.value; }
  function sig() { return Number($('sig').value) || 8; }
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
    $('out').textContent = U.format(r, sig()) + ' ' + t;
    $('formula').textContent = c.special ? '' : '1 ' + f + ' = ' + U.format(U.convert(1, f, t, st.cat), 10) + ' ' + t;
    clearTimeout(render.t); render.t = setTimeout(function () { remember(U.format(v) + ' ' + f + ' = ' + U.format(r, sig()) + ' ' + t, { cat: st.cat, from: f, to: t, value: String(v) }); }, 1200);
    $('allTitle').textContent = U.format(v) + ' ' + c.units[f][0] + ' is:';
    var tb = $('all'); tb.textContent = '';
    Object.keys(c.units).forEach(function (u) { if (u === f) return; var tr = el('tr'); tr.appendChild(el('td', null, c.units[u][0])); tr.appendChild(el('td', 'n', U.format(U.convert(v, f, u, st.cat), sig()) + ' ' + u)); tb.appendChild(tr); });
  }
  $('val').addEventListener('input', render); $('from').addEventListener('change', render); $('to').addEventListener('change', render);
  $('swap').onclick = function () { var a = $('from').value; $('from').value = $('to').value; $('to').value = a; render(); };
  function remember(label, state) {
    recent = recent.filter(function (x) { return x.label !== label; }); recent.unshift({ label: label, state: state }); recent = recent.slice(0, 8);
    try { localStorage.setItem(KEY + '-recent', JSON.stringify(recent)); } catch (e) {} drawRecent();
  }
  function drawRecent() {
    var box = $('recent'); box.textContent = ''; if (!recent.length) return; box.appendChild(el('span', 'note', 'Recent: '));
    recent.forEach(function (x) { var b = el('button', 'chip', x.label); b.type = 'button'; b.onclick = function () { apply(x.state); }; box.appendChild(b); });
  }
  function apply(o) { st.cat = o.cat; fill(); $('from').value = o.from; $('to').value = o.to; $('val').value = o.value; render(); }
  function copy(t, b) { if (navigator.clipboard) navigator.clipboard.writeText(t); var o = b.textContent; b.textContent = 'Copied'; setTimeout(function () { b.textContent = o; }, 1000); }
  $('copyRes').onclick = function () { copy($('out').textContent, $('copyRes')); };
  $('share').onclick = function () { copy(location.href.split('#')[0] + '#' + U.pack({ cat: st.cat, from: $('from').value, to: $('to').value, value: String(U.parseValue($('val').value)) }), $('share')); };
  $('sig').addEventListener('change', render);
  $('quick').addEventListener('input', function () {
    var q = U.quick($('quick').value), o = $('quickOut');
    if (!$('quick').value.trim()) { o.textContent = ''; return; }
    if (q.error) { o.textContent = q.error; o.className = 'note'; return; }
    o.className = 'big small'; o.textContent = U.format(q.value) + ' ' + q.from + ' = ' + U.format(q.result, sig()) + ' ' + q.to;
    apply({ cat: q.cat, from: q.from, to: q.to, value: String(q.value) });
  });
  function plot() {
    var p = U.plot(U.parseValue($('pl').value), U.parseValue($('pw').value), $('pu').value), tb = $('plotOut'); tb.textContent = '';
    if (!p) { tb.appendChild(el('tr')).appendChild(el('td', null, 'Enter a length and width.')); return; }
    [['Square feet', p['ft²'], 'ft²'], ['Square metres', p['m²'], 'm²'], ['Cents', p.cent, 'cent'], ['Grounds', p.ground, 'ground'], ['Acres', p.acre, 'acre'], ['Perimeter', p.perimeter.ft, 'ft (' + U.format(p.perimeter.m, 5) + ' m)']].forEach(function (r) {
      var tr = el('tr'); tr.appendChild(el('td', null, r[0])); tr.appendChild(el('td', 'n', U.format(r[1], 6) + ' ' + r[2])); tb.appendChild(tr);
    });
  }
  ['pl', 'pw', 'pu'].forEach(function (k) { $(k).addEventListener('input', plot); $(k).addEventListener('change', plot); });
  function gold() {
    var g = U.goldValue(U.parseValue($('gw').value), $('gu').value, $('gk').value, U.parseValue($('gp').value) || 0), out = $('goldOut');
    if (!isFinite(g.grams)) { out.textContent = '—'; return; }
    out.textContent = U.format(g.grams, 6) + ' g of ' + $('gk').value + 'K (' + U.format(g.pureGrams, 5) + ' g pure gold)' + (U.parseValue($('gp').value) > 0 ? ' ≈ ' + U.format(g.value, 7) + ' at ' + U.format(g.pricePerGram, 6) + ' per gram' : '');
    try { localStorage.setItem(KEY + '-gold', $('gp').value); } catch (e) {}
  }
  try { $('gp').value = localStorage.getItem(KEY + '-gold') || ''; } catch (e) {}
  ['gw', 'gu', 'gk', 'gp'].forEach(function (k) { $(k).addEventListener('input', gold); $(k).addEventListener('change', gold); });
  function ac() {
    var a = U.parseValue($('al').value) * U.parseValue($('aw').value); if (!(a > 0)) { $('acOut').textContent = '—'; return; }
    var r = U.acSize(a, $('ahot').checked); $('acOut').textContent = U.format(a, 4) + ' m² needs about ' + U.format(r.btuh) + ' BTU/h: a ' + r.pick + ' ton AC';
  }
  ['al', 'aw', 'ahot'].forEach(function (k) { $(k).addEventListener('input', ac); $(k).addEventListener('change', ac); });
  fill(); render(); drawRecent(); plot(); gold(); ac();
})();
