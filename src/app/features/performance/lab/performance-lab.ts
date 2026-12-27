import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import {
  LAB_BASELINE,
  LAB_STEPS,
  LAB_STRATEGIES,
  LabOutcome,
  LabStrategy,
  labStrategyLabel,
  resolveLabOutcome,
} from './performance-lab.data';

/**
 * Full-screen dialog for the Performance Lab (the teaser lives on the page).
 *
 * Flow: Reproduce (replay the slow request) → Explain (read the plan, optionally
 * add the missing FK index) → Fix (pick a loading strategy, run the benchmark
 * and compare against the baseline). Timers are scheduled through `schedule()`
 * so reduced-motion users skip the waiting states, and every pending timer is
 * cleared on reset or destroy.
 */
@Component({
  selector: 'app-performance-lab',
  imports: [MatIconModule],
  templateUrl: './performance-lab.html',
  styleUrls: ['./performance-lab.css', './performance-lab-steps.css', './performance-lab-panes.css', './performance-lab-responsive.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PerformanceLabDialog {
  private readonly dialogRef = inject<MatDialogRef<PerformanceLabDialog, void>>(MatDialogRef);
  private readonly destroyRef = inject(DestroyRef);
  private readonly resultEl = viewChild<ElementRef<HTMLElement>>('resultBox');
  private readonly reduced =
    typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  private timers: ReturnType<typeof setTimeout>[] = [];

  protected readonly baseline = LAB_BASELINE;
  protected readonly stepMeta = LAB_STEPS;
  protected readonly strategyOptions = LAB_STRATEGIES;

  protected readonly step = signal(0);
  protected readonly ran = signal(false);
  protected readonly running = signal(false);
  protected readonly hasExplain = signal(false);
  protected readonly indexCreated = signal(false);
  protected readonly buildingIndex = signal(false);
  protected readonly strategy = signal<LabStrategy>('lazy');
  protected readonly benchmarking = signal(false);
  protected readonly result = signal<LabOutcome | null>(null);
  protected readonly solved = computed(() => this.result()?.verdict === 'pass');

  constructor() {
    this.destroyRef.onDestroy(() => this.clearTimers());
  }

  protected canOpen(index: number): boolean {
    if (index === 0) return true;
    if (index === 1) return this.ran();
    return this.hasExplain();
  }

  protected selectStep(index: number): void {
    if (!this.canOpen(index) || this.running()) return;
    if (index >= 1) this.hasExplain.set(true);
    this.step.set(index);
  }

  protected runRequest(): void {
    if (this.running()) return;
    this.clearTimers();
    this.result.set(null);
    this.running.set(true);
    this.schedule(950, () => {
      this.running.set(false);
      this.ran.set(true);
    });
  }

  protected explainRepeated(): void {
    this.hasExplain.set(true);
    this.step.set(1);
  }

  protected goFix(): void {
    this.hasExplain.set(true);
    this.step.set(2);
  }

  protected createIndex(): void {
    if (this.indexCreated() || this.buildingIndex() || this.benchmarking()) return;
    this.result.set(null);
    this.buildingIndex.set(true);
    this.schedule(900, () => {
      this.indexCreated.set(true);
      this.buildingIndex.set(false);
    });
  }

  protected setStrategy(id: LabStrategy): void {
    if (this.benchmarking() || this.buildingIndex()) return;
    if (this.strategy() === id) return;
    this.strategy.set(id);
    this.result.set(null);
  }

  protected strategyLabel(): string {
    return labStrategyLabel(this.strategy());
  }

  protected runBenchmark(): void {
    if (this.benchmarking() || this.buildingIndex()) return;
    const outcome = resolveLabOutcome(this.strategy(), this.indexCreated());
    this.result.set(null);
    this.benchmarking.set(true);
    this.schedule(1050, () => {
      this.benchmarking.set(false);
      this.result.set(outcome);
      // Bring the verdict into view inside the lab's own scroll container.
      this.revealResult();
    });
  }

  protected reset(): void {
    this.clearTimers();
    this.step.set(0);
    this.ran.set(false);
    this.running.set(false);
    this.hasExplain.set(false);
    this.indexCreated.set(false);
    this.buildingIndex.set(false);
    this.strategy.set('lazy');
    this.benchmarking.set(false);
    this.result.set(null);
  }

  protected close(): void {
    this.dialogRef.close();
  }

  protected formatMs(ms: number): string {
    return `${ms.toLocaleString('en-US')} ms`;
  }

  protected meterPct(p95: number): number {
    return Math.max(4, Math.min(100, Math.round((p95 / LAB_BASELINE.p95) * 100)));
  }

  private revealResult(): void {
    // Wait for the result view to render, then nudge its own scroll container only if needed.
    const timer = setTimeout(() => {
      this.resultEl()?.nativeElement.scrollIntoView({ block: 'nearest', behavior: 'auto' });
    }, 60);
    this.timers.push(timer);
  }

  /** Runs `fn` after `ms`, or immediately when the user prefers reduced motion. */
  private schedule(ms: number, fn: () => void): void {
    if (this.reduced) {
      fn();
      return;
    }
    this.timers.push(setTimeout(fn, ms));
  }

  private clearTimers(): void {
    this.timers.forEach((timer) => clearTimeout(timer));
    this.timers = [];
  }
}
