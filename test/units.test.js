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
