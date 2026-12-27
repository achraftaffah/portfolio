import {
  LAB_BASELINE,
  LAB_BUDGET_MS,
  LAB_STEPS,
  LAB_STRATEGIES,
  labStrategyLabel,
  resolveLabOutcome,
} from './performance-lab.data';

describe('performance lab data', () => {
  it('defines three gated steps and three loading strategies', () => {
    expect(LAB_STEPS.map((step) => step.label)).toEqual(['Reproduce', 'Explain', 'Fix']);
    expect(LAB_STRATEGIES.map((strategy) => strategy.id)).toEqual(['lazy', 'join', 'batch']);
    expect(LAB_BASELINE).toEqual({ p95: 1840, queries: 101, dbPct: 97 });
  });

  it('only passes when the N+1 fix is applied together with the FK index', () => {
    expect(resolveLabOutcome('lazy', false).verdict).toBe('fail');
    expect(resolveLabOutcome('lazy', true).verdict).toBe('fail');
    expect(resolveLabOutcome('join', false).verdict).toBe('fail');
    expect(resolveLabOutcome('batch', false).verdict).toBe('fail');
    expect(resolveLabOutcome('join', true).verdict).toBe('pass');
    expect(resolveLabOutcome('batch', true).verdict).toBe('pass');
  });

  it('keeps passing outcomes under budget and every index fix faster than baseline', () => {
    for (const strategy of ['lazy', 'join', 'batch'] as const) {
      const indexed = resolveLabOutcome(strategy, true);
      const plain = resolveLabOutcome(strategy, false);
      expect(indexed.p95).toBeLessThan(plain.p95);
      expect(indexed.p95).toBeLessThan(LAB_BASELINE.p95);
      if (indexed.verdict === 'pass') expect(indexed.p95).toBeLessThanOrEqual(LAB_BUDGET_MS);
    }
  });

  it('resolves human-readable strategy labels', () => {
    expect(labStrategyLabel('lazy')).toBe('Lazy N+1');
    expect(labStrategyLabel('join')).toBe('JOIN FETCH');
    expect(labStrategyLabel('batch')).toBe('@BatchSize(100)');
  });
});
