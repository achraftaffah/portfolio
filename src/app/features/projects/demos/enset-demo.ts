import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { DEMO_SCREENS } from '@core/data';
import { formatMad, initials } from '@shared/utils';
import { DemoHost } from './demo-host';

type Screen = 'fees' | 'checkout' | 'receipts' | 'office';
type Step = 'card' | 'wait' | 'code' | 'done';
type Filter = 'all' | 'pending' | 'matched';
type TxStatus = 'matched' | 'pending';

interface Fee {
  id: number;
  name: string;
  date: string;
  amt: number;
  ref?: string;
}

type Tx = [ref: string, student: string, amount: number, method: string, status: TxStatus];

function initialFees(): Fee[] {
  return [
    { id: 1, name: 'Tuition, instalment 1', date: '15 Oct', amt: 4250, ref: 'ENS-24107' },
    { id: 2, name: 'Tuition, instalment 2', date: '15 Jan', amt: 4250 },
    { id: 3, name: 'Tuition, instalment 3', date: '15 Apr', amt: 4250 },
    { id: 4, name: 'Library and lab access', date: '31 Jan', amt: 380 },
  ];
}

function initialTx(): Tx[] {
  return [
    ['ENS-24391', 'Oumaima Rachidi', 4250, 'Card', 'matched'],
    ['ENS-24388', 'Anas Berrada', 4250, 'Transfer', 'pending'],
    ['ENS-24376', 'Meryem Alaoui', 380, 'Card', 'matched'],
    ['ENS-24369', 'Reda Sebti', 8500, 'Transfer', 'pending'],
    ['ENS-24107', 'Zineb Lahlou', 4250, 'Card', 'matched'],
  ];
}

/** Simulated student payment app: fees, checkout with bank check, receipts and finance office. */
@Component({
  selector: 'app-enset-demo',
  imports: [MatIconModule],
  templateUrl: './enset-demo.html',
  styleUrl: './enset-demo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EnsetDemo extends DemoHost<Screen> {
  protected readonly demoId = 'enset' as const;
  protected readonly initialScreen: Screen = 'fees';

  private readonly destroyRef = inject(DestroyRef);
  private timer?: ReturnType<typeof setTimeout>;

  protected readonly formatMad = formatMad;
  protected readonly initials = initials;
  protected readonly stepLabels = ['Card', 'Bank check', 'Done'];
  protected readonly filters: { key: Filter; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'pending', label: 'Pending' },
    { key: 'matched', label: 'Matched' },
  ];
  protected readonly screens = DEMO_SCREENS.enset;

  protected readonly fees = signal<Fee[]>(initialFees());
  protected readonly dueId = signal(2);
  protected readonly step = signal<Step>('card');
  protected readonly code = signal('');
  protected readonly err = signal('');
  protected readonly rec = signal('ENS-24107');
  protected readonly filter = signal<Filter>('all');
  protected readonly tx = signal<Tx[]>(initialTx());

  protected readonly paidFees = computed(() => this.fees().filter((f) => !!f.ref));
  protected readonly openFees = computed(() => this.fees().filter((f) => !f.ref));
  protected readonly paidTotal = computed(() => this.paidFees().reduce((n, f) => n + f.amt, 0));
  protected readonly openTotal = computed(() => this.openFees().reduce((n, f) => n + f.amt, 0));
  protected readonly total = computed(() => this.fees().reduce((n, f) => n + f.amt, 0));
  protected readonly paidPct = computed(() => (this.total() ? (this.paidTotal() / this.total()) * 100 : 0));
  protected readonly nextDue = computed(() => this.openFees()[0]);
  protected readonly dueFee = computed(() => this.fees().find((f) => f.id === this.dueId()) ?? this.fees()[0]);
  protected readonly stepIndex = computed(() => (this.step() === 'code' ? 1 : this.step() === 'done' ? 2 : 0));
  protected readonly receipt = computed(() => this.paidFees().find((f) => f.ref === this.rec()) ?? this.paidFees()[0]);
  protected readonly filteredTx = computed(() => {
    const filter = this.filter();
    return this.tx().filter((t) => filter === 'all' || t[4] === filter);
  });
  protected readonly pendingTx = computed(() => this.tx().filter((t) => t[4] === 'pending'));
  protected readonly matchedTx = computed(() => this.tx().filter((t) => t[4] === 'matched'));
  protected readonly pendingTotal = computed(() => this.pendingTx().reduce((n, t) => n + t[2], 0));

  constructor() {
    super();
    this.destroyRef.onDestroy(() => clearTimeout(this.timer));
  }

  protected start(id: number): void {
    this.dueId.set(id);
    this.step.set('card');
    this.err.set('');
    this.code.set('');
    this.go('checkout');
  }

  protected charge(): void {
    if (this.step() !== 'card') return;
    this.step.set('wait');
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      if (this.step() === 'wait') this.step.set('code');
    }, 1100);
  }

  protected onCode(event: Event): void {
    this.code.set((event.target as HTMLInputElement).value);
  }

  protected verify(event: Event): void {
    event.preventDefault();
    this.code.set(this.code().trim());
    if (this.code() !== '4821') {
      this.err.set('That code doesn’t match. Enter 4821.');
      return;
    }
    const fee = this.dueFee();
    const ref = `ENS-${24400 + fee.id * 7}`;
    this.fees.update((list) => list.map((f) => (f.id === fee.id ? { ...f, ref } : f)));
    this.tx.update((list) => [[ref, 'Zineb Lahlou', fee.amt, 'Card', 'matched'] as Tx, ...list]);
    this.rec.set(ref);
    this.step.set('done');
    this.err.set('');
  }

  protected openReceipt(ref: string | undefined): void {
    if (!ref) return;
    this.rec.set(ref);
    this.go('receipts');
  }

  protected match(ref: string): void {
    this.tx.update((list) => list.map((t) => (t[0] === ref ? ([t[0], t[1], t[2], t[3], 'matched'] as Tx) : t)));
  }
}
