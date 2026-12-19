import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateCashRisk, calculatePositionSizing, calculateRiskReward, estimateUsdPipValue } from '../src/lib/calculators.ts';

test('position sizing calculates risk money and quantity estimate', () => {
  assert.deepEqual(calculatePositionSizing({ balance: 10_000, riskPercent: 1, entry: 2350, stop: 2340 }), { riskAmount: 100, stopDistance: 10, units: 10 });
});
test('position sizing handles zero stop distance and validates inputs', () => {
  assert.equal(calculatePositionSizing({ balance: 2500, riskPercent: 2, entry: 4, stop: 4 }).units, null);
  assert.throws(() => calculatePositionSizing({ balance: 0, riskPercent: 1, entry: 5, stop: 4 }), /Balance/);
  assert.throws(() => calculatePositionSizing({ balance: 100, riskPercent: 101, entry: 5, stop: 4 }), /Risk percentage/);
});
test('risk/reward is absolute distance ratio and undefined for no risk', () => {
  assert.equal(calculateRiskReward(100, 95, 110), 2);
  assert.equal(calculateRiskReward(100, 100, 120), null);
});
test('pip estimate matches documented USD-quoted major FX convention', () => {
  assert.equal(estimateUsdPipValue(0.1), 1);
  assert.equal(estimateUsdPipValue(1), 10);
  assert.throws(() => estimateUsdPipValue(-1), /negative/);
});
test('cash risk example', () => assert.equal(calculateCashRisk(20_000, 0.5), 100));
