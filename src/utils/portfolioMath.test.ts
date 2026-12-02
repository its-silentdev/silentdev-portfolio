import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateMarqueeOffset,
  calculateStickyCardScale,
  calculateMagnetOffset,
  calculateCharOpacityRange,
  validateContactForm,
} from './portfolioMath';

test('calculateMarqueeOffset matches scroll delta formula', () => {
  assert.equal(calculateMarqueeOffset(1000, 800, 900), 330);
  assert.equal(calculateMarqueeOffset(0, 900, 900), 0);
});

test('calculateStickyCardScale computes progressive resting scales', () => {
  assert.equal(Number(calculateStickyCardScale(0, 3).toFixed(2)), 0.94);
  assert.equal(Number(calculateStickyCardScale(1, 3).toFixed(2)), 0.97);
  assert.equal(Number(calculateStickyCardScale(2, 3).toFixed(2)), 1.0);
});

test('calculateMagnetOffset activates inside padding and resets outside', () => {
  const rect = { left: 100, top: 100, width: 200, height: 200 };
  const inside = calculateMagnetOffset(230, 170, rect, 150, 3);
  assert.equal(inside.active, true);
  assert.equal(inside.x, 10);
  assert.equal(inside.y, -10);

  const outside = calculateMagnetOffset(600, 600, rect, 150, 3);
  assert.deepEqual(outside, { active: false, x: 0, y: 0 });
});

test('calculateCharOpacityRange returns sequential normalized bounds', () => {
  assert.deepEqual(calculateCharOpacityRange(0, 4), [0, 0.25]);
  assert.deepEqual(calculateCharOpacityRange(3, 4), [0.75, 1]);
});

test('validateContactForm detects empty/invalid fields and accepts valid input', () => {
  const invalid = validateContactForm({
    name: '',
    email: 'not-an-email',
    service: '',
    message: 'hi',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.service);
  assert.ok(invalid.message);

  const valid = validateContactForm({
    name: 'Test User',
    email: 'test@example.com',
    service: 'AI Web Apps',
    message: 'Looking for an AI web app for our school.',
  });
  assert.deepEqual(valid, {});
});
