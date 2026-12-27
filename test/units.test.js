const test = require('node:test');
const assert = require('node:assert/strict');
const U = require('../units.js');
const near = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e * Math.max(1, Math.abs(b)), a + ' vs ' + b);

test('exact definitions', () => {
  near(U.convert(1, 'in', 'cm', 'length'), 2.54);
  near(U.convert(1, 'mi', 'km', 'length'), 1.609344);
  near(U.convert(1, 'acre', 'cent', 'area'), 100);
  near(U.convert(1, 'cent', 'ft²', 'area'), 435.6);
  near(U.convert(1, 'ground', 'ft²', 'area'), 2400);
  near(U.convert(1, 'ha', 'acre', 'area'), 2.471053814671653);
  near(U.convert(1, 'lb', 'kg', 'weight'), 0.45359237);
  near(U.convert(1, 'tola', 'g', 'weight'), 11.6638038);
  near(U.convert(1, 'ozt', 'g', 'weight'), 31.1034768);
  near(U.convert(1, 'gal', 'L', 'volume'), 3.785411784);
  near(U.convert(100, 'km/h', 'm/s', 'speed'), 27.77777777777778);
  near(U.convert(1, 'GiB', 'MB', 'data'), 1073.741824);
  near(U.convert(1, 'kWh', 'kcal', 'energy'), 860.420650095602);
});

test('temperature and fuel', () => {
  near(U.convert(100, 'C', 'F', 'temperature'), 212);
  near(U.convert(-40, 'F', 'C', 'temperature'), -40);
  near(U.convert(0, 'K', 'C', 'temperature'), -273.15);
  near(U.convert(10, 'kmpl', 'l100', 'fuel'), 10);
  near(U.convert(30, 'mpg', 'l100', 'fuel'), 235.2145833333333 / 30);
  near(U.convert(U.convert(17, 'mpgimp', 'kmpl', 'fuel'), 'kmpl', 'mpgimp', 'fuel'), 17);
});

test('round trips in every category', () => {
  for (const [cat, c] of Object.entries(U.CATEGORIES)) {
    const keys = Object.keys(c.units);
    for (const a of keys) for (const b of keys) near(U.convert(U.convert(37.5, a, b, cat), b, a, cat), 37.5, 1e-9);
  }
});

test('format and parse', () => {
  assert.equal(U.format(1234567.891), '1,234,567.9');
  assert.equal(U.format(0.000123456789), '0.00012345679');
  assert.equal(U.format(1e20), '1e+20');
  assert.equal(U.parseValue('5 ft 6 in'), 5.5);
  assert.equal(U.parseValue('1,200.5'), 1200.5);
  assert.ok(isNaN(U.parseValue('')));
});

test('pressure and power', () => {
  near(U.convert(1, 'atm', 'psi', 'pressure'), 14.695948775513449);
  near(U.convert(32, 'psi', 'bar', 'pressure'), 2.2063223338138755);
  near(U.convert(1, 'TR', 'BTU/h', 'power'), 12000, 1e-6);
  near(U.convert(1, 'hp', 'kW', 'power'), 0.7456998715822702);
});

test('quick text conversion', () => {
  const q = U.quick('5 cent to sqft'); assert.equal(q.cat, 'area'); near(q.result, 2178);
  near(U.quick('22 pavan in g').result, 176);
  near(U.quick('98.6 F to C').result, 37);
  near(U.quick('1,000 sq.ft in cents').result, 1000 / 435.6);
  near(U.quick('2 TR to btuh').result, 24000, 1e-6);
  assert.match(U.quick('5 kg to m').error, /different things/);
  assert.match(U.quick('5 zorks to m').error, /Unknown unit/);
  assert.ok(U.quick('hello').error);
});

test('plot, gold, AC', () => {
  const p = U.plot(40, 60, 'ft'); near(p['ft²'], 2400); near(p.ground, 1); near(p.cent, 2400 / 435.6); near(p.perimeter.ft, 200);
  assert.equal(U.plot(-1, 5, 'm'), null);
  const g = U.goldValue(1, 'pavan', 22, 300); near(g.grams, 8); near(g.pureGrams, 22 / 3); near(g.value, 2200); near(g.pricePerGram, 275);
  const ac = U.acSize(20, true); assert.equal(ac.btuh, 17200); assert.equal(ac.pick, 1.5);
  assert.equal(U.acSize(10, false).pick, 0.75);
});

test('share links', () => {
  const st = { cat: 'area', from: 'cent', to: 'ft²', value: '5' };
  assert.deepEqual(U.unpack('#' + U.pack(st)), st);
  assert.equal(U.unpack('#area/nope/ft²/5'), null); assert.equal(U.unpack('#x'), null);
});
