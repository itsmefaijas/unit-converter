/* Unit conversion tables (factor to SI base unit). Browser: window.Units. Node: require('./units.js'). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Units = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var C = {
    length: { label: 'Length', base: 'm', units: { mm: ['Millimetre', 0.001], cm: ['Centimetre', 0.01], m: ['Metre', 1], km: ['Kilometre', 1000], in: ['Inch', 0.0254], ft: ['Foot', 0.3048], yd: ['Yard', 0.9144], mi: ['Mile', 1609.344], nmi: ['Nautical mile', 1852] } },
    area: { label: 'Area & land', base: 'm²', units: { 'm²': ['Square metre', 1], 'km²': ['Square kilometre', 1e6], 'ft²': ['Square foot', 0.09290304], 'yd²': ['Square yard (gaj)', 0.83612736], are: ['Are', 100], cent: ['Cent (Kerala, 1/100 acre)', 40.468564224], ground: ['Ground (Tamil Nadu, 2,400 ft²)', 222.967296], dunam: ['Dunam (metric)', 1000], acre: ['Acre', 4046.8564224], ha: ['Hectare', 10000], feddan: ['Feddan (≈4,200 m²)', 4200.83] } },
    weight: { label: 'Weight & gold', base: 'kg', units: { mg: ['Milligram', 1e-6], g: ['Gram', 0.001], kg: ['Kilogram', 1], t: ['Tonne', 1000], oz: ['Ounce', 0.028349523125], lb: ['Pound', 0.45359237], st: ['Stone', 6.35029318], ozt: ['Troy ounce (gold)', 0.0311034768], tola: ['Tola (gold, 11.66 g)', 0.0116638038], pavan: ['Pavan / sovereign (8 g)', 0.008] } },
    volume: { label: 'Volume', base: 'L', units: { mL: ['Millilitre', 0.001], L: ['Litre', 1], 'm³': ['Cubic metre', 1000], tsp: ['Teaspoon (US)', 0.00492892159375], tbsp: ['Tablespoon (US)', 0.01478676478125], cup: ['Cup (US)', 0.2365882365], 'fl oz': ['Fluid ounce (US)', 0.0295735295625], gal: ['Gallon (US)', 3.785411784], 'imp gal': ['Gallon (UK)', 4.54609], bbl: ['Oil barrel', 158.987294928] } },
    speed: { label: 'Speed', base: 'm/s', units: { 'm/s': ['Metre per second', 1], 'km/h': ['Kilometre per hour', 1 / 3.6], mph: ['Mile per hour', 0.44704], kn: ['Knot', 1852 / 3600] } },
    data: { label: 'Data', base: 'B', units: { bit: ['Bit', 0.125], B: ['Byte', 1], KB: ['Kilobyte (1000)', 1e3], MB: ['Megabyte', 1e6], GB: ['Gigabyte', 1e9], TB: ['Terabyte', 1e12], KiB: ['Kibibyte (1024)', 1024], MiB: ['Mebibyte', 1048576], GiB: ['Gibibyte', 1073741824] } },
    time: { label: 'Time', base: 's', units: { s: ['Second', 1], min: ['Minute', 60], h: ['Hour', 3600], d: ['Day', 86400], wk: ['Week', 604800], yr: ['Year (365 days)', 31536000] } },
    energy: { label: 'Energy', base: 'J', units: { J: ['Joule', 1], kJ: ['Kilojoule', 1000], cal: ['Calorie', 4.184], kcal: ['Kilocalorie', 4184], Wh: ['Watt-hour', 3600], kWh: ['Kilowatt-hour', 3.6e6], BTU: ['BTU', 1055.05585262] } },
    pressure: { label: 'Pressure', base: 'Pa', units: { Pa: ['Pascal', 1], kPa: ['Kilopascal', 1000], bar: ['Bar', 100000], psi: ['Pound per square inch (tyres)', 6894.757293168361], atm: ['Atmosphere', 101325], mmHg: ['Millimetre of mercury (blood pressure)', 133.322387415] } },
    power: { label: 'Power & AC', base: 'W', units: { W: ['Watt', 1], kW: ['Kilowatt', 1000], hp: ['Horsepower (mechanical)', 745.69987158227022], 'BTU/h': ['BTU per hour', 0.29307107017222], TR: ['Ton of refrigeration (AC ton)', 3516.8528420667] } },
    temperature: { label: 'Temperature', special: true, units: { C: ['Celsius'], F: ['Fahrenheit'], K: ['Kelvin'] } },
    fuel: { label: 'Fuel economy', special: true, units: { kmpl: ['Kilometres per litre'], l100: ['Litres per 100 km'], mpg: ['Miles per gallon (US)'], mpgimp: ['Miles per gallon (UK)'] } }
  };
  function toKelvin(v, u) { return u === 'C' ? v + 273.15 : u === 'F' ? (v - 32) * 5 / 9 + 273.15 : v; }
  function fromKelvin(k, u) { return u === 'C' ? k - 273.15 : u === 'F' ? (k - 273.15) * 9 / 5 + 32 : k; }
  // fuel via km per litre
  var KM_PER_MILE = 1.609344, L_PER_GAL = 3.785411784, L_PER_IMPGAL = 4.54609;
  function toKmpl(v, u) { if (u === 'kmpl') return v; if (u === 'l100') return v ? 100 / v : Infinity; if (u === 'mpg') return v * KM_PER_MILE / L_PER_GAL; return v * KM_PER_MILE / L_PER_IMPGAL; }
  function fromKmpl(k, u) { if (u === 'kmpl') return k; if (u === 'l100') return k ? 100 / k : Infinity; if (u === 'mpg') return k * L_PER_GAL / KM_PER_MILE; return k * L_PER_IMPGAL / KM_PER_MILE; }
  function convert(value, from, to, cat) {
    var v = Number(value); if (!isFinite(v)) return NaN;
    var c = C[cat]; if (!c || !c.units[from] || !c.units[to]) throw new Error('Unknown unit');
    if (cat === 'temperature') return fromKelvin(toKelvin(v, from), to);
    if (cat === 'fuel') return fromKmpl(toKmpl(v, from), to);
    return v * c.units[from][1] / c.units[to][1];
  }
  /** readable number: up to `sig` significant digits, no exponent for everyday sizes */
  function format(n, sig) {
    if (!isFinite(n)) return n > 0 ? '∞' : '—';
    if (n === 0) return '0';
    sig = sig || 8; var a = Math.abs(n);
    if (a >= 1e15 || a < 1e-7) return n.toExponential(Math.min(sig - 1, 6)).replace(/\.?0+e/, 'e');
    var s = Number(n.toPrecision(sig)), parts = String(s).split('.');
    return Number(parts[0]).toLocaleString('en-US') + (parts[1] ? '.' + parts[1] : '');
  }
  /** parse "5 ft 10 in" or "1,200.5" */
  function parseValue(s) {
    var t = String(s || '').replace(/,/g, '').trim(), m = /^(-?[\d.]+)\s*ft\s*([\d.]+)\s*in$/i.exec(t);
    if (m) return Number(m[1]) + Number(m[2]) / 12;
    return t === '' ? NaN : Number(t);
  }

  /** Words people type for each unit, matched case-insensitively. */
  var ALIAS = {
    mm: 'millimetre millimeter millimetres millimeters', cm: 'centimetre centimeter cms', m: 'metre meter metres meters mtr', km: 'kilometre kilometer kms kilometres kilometers',
    in: 'inch inches "', ft: 'foot feet \'', yd: 'yard yards', mi: 'mile miles', nmi: 'nautical',
    'm²': 'm2 sqm sq.m sqmeter sqmetre square-metre square-meter', 'km²': 'km2 sqkm', 'ft²': 'ft2 sqft sq.ft sqfeet square-feet square-foot', 'yd²': 'yd2 sqyd gaj gaz', cent: 'cents', ground: 'grounds', dunam: 'dunams donum', acre: 'acres', ha: 'hectare hectares', feddan: 'feddans',
    mg: 'milligram milligrams', g: 'gram grams gm gms', kg: 'kilo kilos kilogram kilograms kgs', t: 'tonne tonnes ton tons', oz: 'ounce ounces', lb: 'pound pounds lbs', st: 'stone stones', ozt: 'troy', tola: 'tolas tole', pavan: 'pavans sovereign sovereigns pawan',
    mL: 'ml millilitre milliliter', L: 'l litre liter litres liters ltr', 'm³': 'm3 cubic-metre', gal: 'gallon gallons usgal', 'imp gal': 'impgal ukgal', cup: 'cups', tsp: 'teaspoon teaspoons', tbsp: 'tablespoon tablespoons', 'fl oz': 'floz', bbl: 'barrel barrels',
    'km/h': 'kmh kph kmph', 'm/s': 'mps', mph: 'mph', kn: 'knot knots kt',
    C: 'c °c celsius centigrade', F: 'f °f fahrenheit', K: 'kelvin',
    kmpl: 'km/l kmperlitre', l100: 'l/100km l/100', mpg: 'mpg', mpgimp: 'ukmpg',
    s: 'sec secs second seconds', min: 'mins minute minutes', h: 'hr hrs hour hours', d: 'day days', wk: 'week weeks', yr: 'year years',
    Pa: 'pascal', kPa: 'kpa', bar: 'bars', psi: 'psi', atm: 'atmosphere', mmHg: 'mmhg',
    W: 'watt watts', kW: 'kw kilowatt kilowatts', hp: 'horsepower', 'BTU/h': 'btuh btu/hr', TR: 'ton-of-refrigeration tr ac-ton'
  };
  function findUnit(word) {
    var w = String(word || '').trim(), lw = w.toLowerCase(), hits = [];
    Object.keys(C).forEach(function (cat) { Object.keys(C[cat].units).forEach(function (u) {
      if (u === w || u.toLowerCase() === lw || (ALIAS[u] || '').split(' ').indexOf(lw) >= 0 || (ALIAS[u] || '').split(' ').indexOf(lw.replace(/\s+/g, '-')) >= 0) hits.push({ cat: cat, unit: u });
    }); });
    return hits;
  }
  /** "5 cent to sqft", "22 pavan in g", "98.6 F to C" → { value, from, to, cat, result } */
  function quick(text) {
    var m = /^\s*(-?[\d.,]+)\s*(.+?)\s+(?:to|in|into|=|as|->)\s+(.+?)\s*$/i.exec(String(text || ''));
    if (!m) return { error: 'Try: 5 cent to sqft, 22 pavan in g, 100 km/h to mph' };
    var v = Number(m[1].replace(/,/g, '')), a = findUnit(m[2]), b = findUnit(m[3]);
    if (!a.length) return { error: 'Unknown unit: ' + m[2] }; if (!b.length) return { error: 'Unknown unit: ' + m[3] };
    for (var i = 0; i < a.length; i++) for (var j = 0; j < b.length; j++) if (a[i].cat === b[j].cat) return { value: v, from: a[i].unit, to: b[j].unit, cat: a[i].cat, result: convert(v, a[i].unit, b[j].unit, a[i].cat) };
    return { error: m[2] + ' and ' + m[3] + ' measure different things.' };
  }
  /** Plot of length × width in a length unit: area in m², ft², cent, ground, acre. */
  function plot(len, wid, unit) {
    var L = convert(len, unit, 'm', 'length'), W = convert(wid, unit, 'm', 'length'), a = L * W;
    if (!(a >= 0)) return null;
    var out = { 'm²': a }; ['ft²', 'cent', 'ground', 'acre', 'ha'].forEach(function (u) { out[u] = convert(a, 'm²', u, 'area'); });
    out.perimeter = { m: 2 * (L + W), ft: convert(2 * (L + W), 'm', 'ft', 'length') };
    return out;
  }
  /** Value of gold: weight in a weight unit, karat, price per gram of 24K. */
  function goldValue(weight, unit, karat, price24) {
    var g = convert(weight, unit, 'g', 'weight'), pure = g * Number(karat) / 24;
    return { grams: g, pureGrams: pure, value: pure * Number(price24), pricePerGram: Number(price24) * Number(karat) / 24 };
  }
  /** Rough AC size for a room (tonnes of refrigeration), with a hot-climate factor. */
  function acSize(areaM2, hot) {
    var btu = areaM2 * (hot ? 860 : 650), tr = btu / 12000, sizes = [0.75, 1, 1.5, 2, 2.5, 3, 4, 5];
    var pick = sizes.filter(function (s) { return s >= tr; })[0] || Math.ceil(tr);
    return { btuh: Math.round(btu), tr: tr, pick: pick };
  }
  function pack(st) { return [st.cat, st.from, st.to, st.value].map(encodeURIComponent).join('/'); }
  function unpack(h) {
    var p = String(h || '').replace(/^#/, '').split('/').map(function (x) { try { return decodeURIComponent(x); } catch (e) { return ''; } });
    if (p.length < 4 || !C[p[0]] || !C[p[0]].units[p[1]] || !C[p[0]].units[p[2]] || !isFinite(Number(p[3]))) return null;
    return { cat: p[0], from: p[1], to: p[2], value: p[3] };
  }

  return { findUnit: findUnit, quick: quick, plot: plot, goldValue: goldValue, acSize: acSize, pack: pack, unpack: unpack, CATEGORIES: C, convert: convert, format: format, parseValue: parseValue };
});
