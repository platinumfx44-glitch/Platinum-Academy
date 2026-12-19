export type PositionSizingInput = { balance: number; riskPercent: number; entry: number; stop: number };
export type PositionSizingResult = { riskAmount: number; stopDistance: number; units: number | null };
const finite = (value: number, name: string) => { if (!Number.isFinite(value)) throw new Error(`${name} must be a finite number`); return value; };
export function calculatePositionSizing({ balance, riskPercent, entry, stop }: PositionSizingInput): PositionSizingResult {
  finite(balance, 'Balance'); finite(riskPercent, 'Risk percentage'); finite(entry, 'Entry'); finite(stop, 'Stop');
  if (balance <= 0) throw new Error('Balance must be greater than zero');
  if (riskPercent < 0 || riskPercent > 100) throw new Error('Risk percentage must be between zero and 100');
  const riskAmount = balance * riskPercent / 100, stopDistance = Math.abs(entry - stop);
  return { riskAmount, stopDistance, units: stopDistance > 0 ? riskAmount / stopDistance : null };
}
export function calculateRiskReward(entry: number, stop: number, target: number): number | null {
  finite(entry, 'Entry'); finite(stop, 'Stop'); finite(target, 'Target');
  const risk = Math.abs(entry - stop); return risk > 0 ? Math.abs(target - entry) / risk : null;
}
/** Approximation for standard-lot USD-quoted major FX: $10/pip/lot. Not universal. */
export function estimateUsdPipValue(lots: number): number {
  finite(lots, 'Lot size'); if (lots < 0) throw new Error('Lot size cannot be negative'); return lots * 10;
}
export function calculateCashRisk(balance: number, percent: number): number { return calculatePositionSizing({ balance, riskPercent: percent, entry: 1, stop: 0 }).riskAmount; }
