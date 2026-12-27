/**
 * Content and outcome tables for the Performance Lab.
 * Everything here describes a fictional orders sandbox generated in the browser.
 */

export type LabStrategy = 'lazy' | 'join' | 'batch';

export interface LabOutcome {
  p95: number;
  queries: number;
  dbPct: number;
  verdict: 'pass' | 'fail';
  headline: string;
  note: string;
}

export interface LabStepMeta {
  label: string;
  hint: string;
}

/** Gated steps: each one unlocks the next. */
export const LAB_STEPS: readonly LabStepMeta[] = [
  { label: 'Reproduce', hint: 'Run & measure' },
  { label: 'Explain', hint: 'Read the plan' },
  { label: 'Fix', hint: 'Change & verify' },
];

/** Loading strategies selectable in the Fix step. */
export const LAB_STRATEGIES: readonly { id: LabStrategy; label: string }[] = [
  { id: 'lazy', label: 'Lazy N+1' },
  { id: 'join', label: 'JOIN FETCH' },
  { id: 'batch', label: '@BatchSize(100)' },
];

/** Baseline incident numbers shown in every "before" comparison. */
export const LAB_BASELINE = { p95: 1840, queries: 101, dbPct: 97 } as const;
/** Performance budget for p95 latency, in milliseconds. */
export const LAB_BUDGET_MS = 300;

/** Benchmark outcomes keyed by `${strategy}:${'indexed' | 'no-index'}`. */
const OUTCOMES: Record<string, LabOutcome> = {
  'lazy:no-index': {
    p95: 1840,
    queries: 101,
    dbPct: 97,
    verdict: 'fail',
    headline: 'Same incident: 1,840 ms p95.',
    note: 'Nothing applied yet. You still run 101 queries and scan all 1.42M order_items rows on every lookup. Try one or both fixes above.',
  },
  'lazy:indexed': {
    p95: 390,
    queries: 101,
    dbPct: 21,
    verdict: 'fail',
    headline: 'Closer — 390 ms, but 100 round trips remain.',
    note: 'The index cut each lookup to ~0.3 ms, yet the endpoint still issues 101 queries and pays a round trip per order. Over the 300 ms budget: fix the N+1 pattern too.',
  },
  'join:no-index': {
    p95: 460,
    queries: 2,
    dbPct: 84,
    verdict: 'fail',
    headline: 'One query — but the planner still scans order_items.',
    note: 'Join fetch removed 100 round trips, yet without an FK index PostgreSQL hash-joins all 1.42M item rows. 460 ms is over budget: index the foreign key next.',
  },
  'batch:no-index': {
    p95: 485,
    queries: 2,
    dbPct: 85,
    verdict: 'fail',
    headline: 'Two queries — but the IN lookup still scans everything.',
    note: 'Batching collapsed 100 item queries into one, but without an index that lookup still scans 1.42M rows. 485 ms is over budget: index order_items.order_id next.',
  },
  'join:indexed': {
    p95: 148,
    queries: 2,
    dbPct: 46,
    verdict: 'pass',
    headline: 'Solved — 148 ms p95, 12× faster.',
    note: 'One page query + one join fetch through the indexed FK. Queries dropped from 101 → 2 and database time from 97% → 46%.',
  },
  'batch:indexed': {
    p95: 162,
    queries: 2,
    dbPct: 43,
    verdict: 'pass',
    headline: 'Solved — 162 ms p95, 11× faster.',
    note: 'Batch fetch turns 100 item lookups into a single IN query, and the FK index turns it into an index scan. Queries dropped from 101 → 2.',
  },
};

/** Resolves the benchmark outcome for a strategy and whether the FK index exists. */
export function resolveLabOutcome(strategy: LabStrategy, indexed: boolean): LabOutcome {
  return OUTCOMES[`${strategy}:${indexed ? 'indexed' : 'no-index'}`];
}

/** Label of the currently selected strategy (shown on the Fix card badge). */
export function labStrategyLabel(strategy: LabStrategy): string {
  return LAB_STRATEGIES.find((option) => option.id === strategy)?.label ?? '';
}
