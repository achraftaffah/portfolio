import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { DEMO_SCREENS } from '@core/data';
import { formatMad, initials } from '@shared/utils';
import { DemoHost } from './demo-host';

type Screen = 'list' | 'record' | 'schedule' | 'billing';
type PayMethod = 'card' | 'cash' | 'insurance';
type PatientState = 'Follow-up' | 'Lab pending' | 'Stable';

interface Patient {
  id: number;
  name: string;
  age: number;
  sex: string;
  blood: string;
  allergy: string;
  last: string;
  state: PatientState;
  bp: number[];
  fee: number;
  notes: [string, string][];
}

const MONTHS = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'];
const DAYS = ['Mon 12', 'Tue 13', 'Wed 14', 'Thu 15', 'Fri 16'];
const HOURS = ['09:00', '10:00', '11:00', '14:00', '15:00'];

const PAY: Record<PayMethod, { label: string; desc: string }> = {
  card: { label: 'Card', desc: 'Patient pays the full amount by card.' },
  cash: { label: 'Cash', desc: 'Paid at the desk. A receipt is printed.' },
  insurance: { label: 'Insurance', desc: 'The insurer is billed for 70%, the patient pays the rest.' },
};

function initialPatients(): Patient[] {
  return [
    {
      id: 1, name: 'Salma Benjelloun', age: 47, sex: 'F', blood: 'A+', allergy: 'Penicillin', last: '08 Jan', state: 'Follow-up',
      bp: [148, 144, 139, 141, 134, 128], fee: 640,
      notes: [
        ['08 Jan', 'Blood pressure is responding to treatment. Same dose, review in four weeks.'],
        ['11 Dec', 'Reports fewer headaches. Lab panel requested.'],
      ],
    },
    {
      id: 2, name: 'Youssef Amrani', age: 62, sex: 'M', blood: 'O+', allergy: 'None', last: '07 Jan', state: 'Lab pending',
      bp: [139, 142, 145, 138, 136, 137], fee: 870,
      notes: [['07 Jan', 'HbA1c and lipid profile sent to the lab.']],
    },
    {
      id: 3, name: 'Imane Ouazzani', age: 29, sex: 'F', blood: 'B-', allergy: 'Latex', last: '05 Jan', state: 'Stable',
      bp: [116, 118, 114, 117, 115, 118], fee: 350,
      notes: [['05 Jan', 'Annual check-up. No concerns.']],
    },
    {
      id: 4, name: 'Hamza Tazi', age: 35, sex: 'M', blood: 'AB+', allergy: 'None', last: '22 Dec', state: 'Stable',
      bp: [124, 121, 126, 122, 120, 123], fee: 420,
      notes: [['22 Dec', 'Knee pain after running. Rest and physiotherapy.']],
    },
    {
      id: 5, name: 'Khadija El Fassi', age: 71, sex: 'F', blood: 'O-', allergy: 'Aspirin', last: '19 Dec', state: 'Follow-up',
      bp: [151, 149, 152, 146, 143, 140], fee: 760,
      notes: [['19 Dec', 'Adjusted dosage. Family informed.']],
    },
  ];
}

function initialSlots(): Record<string, number> {
  return { '0-0': 2, '0-3': 4, '1-1': 5, '2-0': 3, '2-2': 2, '3-4': 5, '4-1': 4 };
}

/** Simulated clinical workspace: directory, consultation record, scheduling and billing. */
@Component({
  selector: 'app-patients-demo',
  imports: [MatIconModule],
  templateUrl: './patients-demo.html',
  styleUrl: './patients-demo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientsDemo extends DemoHost<Screen> {
  protected readonly demoId = 'patients' as const;
  protected readonly initialScreen: Screen = 'list';

  protected readonly initials = initials;
  protected readonly formatMad = formatMad;
  protected readonly months = MONTHS;
  protected readonly days = DAYS;
  protected readonly hours = HOURS;
  protected readonly gridLines = [110, 130, 150];
  protected readonly payOptions = (Object.keys(PAY) as PayMethod[]).map((key) => ({ key, label: PAY[key].label }));
  protected readonly screens = DEMO_SCREENS.patients;

  protected readonly patients = signal<Patient[]>(initialPatients());
  protected readonly selectedId = signal(1);
  protected readonly query = signal('');
  protected readonly pay = signal<PayMethod>('insurance');
  protected readonly settled = signal<Partial<Record<number, PayMethod>>>({});
  protected readonly slots = signal<Record<string, number>>(initialSlots());
  protected readonly flash = signal('');
  protected readonly note = signal('');

  protected readonly selected = computed(() => this.patients().find((p) => p.id === this.selectedId()) ?? this.patients()[0]);
  protected readonly attention = computed(() => this.patients().filter((p) => p.state !== 'Stable').length);
  protected readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return this.patients();
    return this.patients().filter((p) => `${p.name} ${p.allergy}`.toLowerCase().includes(q));
  });
  protected readonly payInfo = computed(() => {
    const fee = this.selected().fee;
    const method = this.pay();
    return {
      desc: PAY[method].desc,
      own: method === 'insurance' ? fee * 0.3 : fee,
      ins: method === 'insurance' ? fee * 0.7 : 0,
    };
  });
  protected readonly bpDelta = computed(() => {
    const bp = this.selected().bp;
    return bp[0] - bp[bp.length - 1];
  });
  protected readonly bpPoints = computed(() =>
    this.selected()
      .bp.map((n, i) => `${this.bpX(i)},${this.bpY(n)}`)
      .join(' '),
  );
  protected readonly bpArea = computed(() => {
    const bp = this.selected().bp;
    const line = bp.map((n, i) => `L ${this.bpX(i)} ${this.bpY(n)}`).join(' ');
    return `M ${this.bpX(0)} 130 ${line} L ${this.bpX(bp.length - 1)} 130 Z`;
  });
  protected readonly sparkPoints = computed(() =>
    this.selected()
      .bp.map((n, i) => `${this.sparkX(i)},${this.sparkY(n)}`)
      .join(' '),
  );
  protected readonly bpLabel = computed(() => {
    const p = this.selected();
    return `Systolic blood pressure over six visits: ${p.bp.join(', ')} mmHg`;
  });
  protected readonly bandTop = this.bpY(140);
  protected readonly bandHeight = this.bpY(120) - this.bpY(140);

  /** Leaving a screen dismisses any status message from the previous one. */
  protected override onScreenChange(): void {
    this.flash.set('');
  }

  protected tone(state: PatientState): string {
    return state === 'Follow-up' ? 'warn' : state === 'Lab pending' ? 'info' : 'ok';
  }

  protected payLabel(method: PayMethod): string {
    return PAY[method].label.toLowerCase();
  }

  protected payDesc(method: PayMethod): string {
    return PAY[method].desc;
  }

  protected bpX(i: number): number {
    return 40 + i * 88;
  }

  protected bpY(n: number): number {
    return 130 - (n - 100) * 1.8;
  }

  protected sparkX(i: number): number {
    return 10 + i * 26;
  }

  protected sparkY(n: number): number {
    return 38 - (n - 100) * 0.55;
  }

  protected trendText(): string {
    const delta = this.bpDelta();
    if (delta > 0) return `${delta} mmHg lower over 6 visits`;
    if (delta < 0) return `${-delta} mmHg higher over 6 visits`;
    return 'Stable over 6 visits';
  }

  protected onSearch(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  protected onNoteInput(event: Event): void {
    this.note.set((event.target as HTMLTextAreaElement).value);
  }

  /** Highlight a patient in the directory; the chart opens from the arrow or snapshot. */
  protected selectPatient(id: number): void {
    this.selectedId.set(id);
  }

  protected openPatient(id: number): void {
    this.selectedId.set(id);
    this.go('record');
  }

  protected saveNote(event: Event): void {
    event.preventDefault();
    const text = this.note().trim();
    if (!text) {
      this.flash.set('Write something before saving.');
      return;
    }
    const id = this.selectedId();
    this.patients.update((list) =>
      list.map((p) => (p.id === id ? { ...p, notes: [['Today', text] as [string, string], ...p.notes] } : p)),
    );
    this.note.set('');
    this.flash.set('Note saved.');
  }

  protected slotPatient(col: number, row: number): Patient | undefined {
    const id = this.slots()[`${col}-${row}`];
    return id ? this.patients().find((p) => p.id === id) : undefined;
  }

  protected toggleSlot(col: number, row: number): void {
    const key = `${col}-${row}`;
    const at = `${DAYS[col]} at ${HOURS[row]}`;
    const slots = { ...this.slots() };
    const current = slots[key];
    if (!current) {
      slots[key] = this.selectedId();
      this.slots.set(slots);
      this.flash.set(`${this.selected().name} is booked for ${at}.`);
    } else if (current === this.selectedId()) {
      delete slots[key];
      this.slots.set(slots);
      this.flash.set(`The booking for ${at} is cancelled.`);
    } else {
      this.flash.set(`${at} is already taken. Choose a free slot.`);
    }
  }

  protected settle(): void {
    this.settled.update((map) => ({ ...map, [this.selectedId()]: this.pay() }));
  }

  protected reopen(): void {
    const map = { ...this.settled() };
    delete map[this.selectedId()];
    this.settled.set(map);
  }
}
