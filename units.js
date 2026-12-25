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
  return { CATEGORIES: C, convert: convert, format: format, parseValue: parseValue };
});
