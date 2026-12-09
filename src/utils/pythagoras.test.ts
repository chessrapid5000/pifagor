import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeRightTriangleGeometry,
  formatNumber,
  simplifySquareRoot,
  solvePythagoras,
} from './pythagoras';

test('solves classic 3-4-5 triangle for hypotenuse c', () => {
  const res = solvePythagoras({ target: 'c', a: '3', b: '4', c: '' });
  assert.equal(res.ok, true);
  if (res.ok) {
    assert.equal(res.c, 5);
    assert.equal(res.missingValue, 5);
    assert.equal(res.isPythagoreanTriple, true);
    assert.equal(res.steps.length, 3);
  }
});

test('solves 5-12-13 triangle for leg a and detects triple', () => {
  const res = solvePythagoras({ target: 'a', a: '', b: '12', c: '13' });
  assert.equal(res.ok, true);
  if (res.ok) {
    assert.equal(res.a, 5);
    assert.equal(res.isPythagoreanTriple, true);
  }
});

test('solves 8-15-17 triangle for leg b', () => {
  const res = solvePythagoras({ target: 'b', a: '8', b: '', c: '17' });
  assert.equal(res.ok, true);
  if (res.ok) {
    assert.equal(res.b, 15);
    assert.equal(res.isPythagoreanTriple, true);
  }
});

test('simplifies radicals accurately (e.g. sqrt(52) = 2√13)', () => {
  const radical = simplifySquareRoot(52);
  assert.ok(radical);
  assert.equal(radical.coefficient, 2);
  assert.equal(radical.radicand, 13);
  assert.equal(radical.isExactInteger, false);
  assert.equal(radical.formatted, '2√13');

  const res = solvePythagoras({ target: 'c', a: '4', b: '6', c: '' });
  assert.equal(res.ok, true);
  if (res.ok) {
    assert.equal(res.missingSquare, 52);
    assert.equal(res.radical?.formatted, '2√13');
    assert.equal(res.isPythagoreanTriple, false);
  }
});

test('validates hypotenuse strictly longer than leg', () => {
  const equalRes = solvePythagoras({ target: 'a', a: '', b: '10', c: '10' });
  assert.equal(equalRes.ok, false);
  if (!equalRes.ok) {
    assert.equal(equalRes.field, 'c');
    assert.match(equalRes.message, /katta bo‘lishi shart/);
  }

  const shorterRes = solvePythagoras({ target: 'b', a: '12', b: '', c: '5' });
  assert.equal(shorterRes.ok, false);
  if (!shorterRes.ok) {
    assert.equal(shorterRes.field, 'c');
  }
});

test('validates non-positive or missing inputs', () => {
  const emptyRes = solvePythagoras({ target: 'c', a: '', b: '4', c: '' });
  assert.equal(emptyRes.ok, false);

  const negativeRes = solvePythagoras({ target: 'c', a: '-3', b: '4', c: '' });
  assert.equal(negativeRes.ok, false);
  if (!negativeRes.ok) {
    assert.equal(negativeRes.field, 'a');
  }
});

test('accepts comma decimal separator in Uzbek locale input', () => {
  const res = solvePythagoras({ target: 'c', a: '1,5', b: '2', c: '' });
  assert.equal(res.ok, true);
  if (res.ok) {
    assert.equal(formatNumber(res.c), '2.5');
  }
});

test('computes right triangle SVG geometry and perpendicular altitude foot', () => {
  const geom = computeRightTriangleGeometry(3, 4, {
    originX: 40,
    originY: 240,
    maxWidth: 240,
    maxHeight: 240,
  });

  // Altitude vector CD must be perpendicular to hypotenuse AB
  const abx = geom.B.x - geom.A.x;
  const aby = geom.B.y - geom.A.y;
  const cdx = geom.altitudeFoot.x - geom.C.x;
  const cdy = geom.altitudeFoot.y - geom.C.y;
  const dot = abx * cdx + aby * cdy;
  assert.ok(Math.abs(dot) < 1e-6);
  assert.ok(Math.abs(geom.angleAdeg + geom.angleBdeg - 90) < 1e-6);
});
