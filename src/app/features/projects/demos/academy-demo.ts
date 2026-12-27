import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { DEMO_SCREENS } from '@core/data';
import { formatMad, initials } from '@shared/utils';
import { DemoHost } from './demo-host';

type Screen = 'site' | 'dash' | 'courses' | 'payments';

interface Course {
  id: number;
  name: string;
  len: string;
  price: number;
  n: number;
  on: boolean;
  art: string;
}

interface Client {
  id: number;
  name: string;
  c: number;
  paid: boolean;
}

const REV_LABELS = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'];

function initialCourses(): Course[] {
  return [
    { id: 1, name: 'Java from zero', len: '8 weeks', price: 890, n: 34, on: true, art: '{ }' },
    { id: 2, name: 'Spring Boot APIs', len: '6 weeks', price: 1150, n: 27, on: true, art: '/api' },
    { id: 3, name: 'Angular in practice', len: '5 weeks', price: 940, n: 19, on: true, art: '<ng>' },
    { id: 4, name: 'SQL for developers', len: '3 weeks', price: 520, n: 12, on: false, art: 'SQL' },
  ];
}

function initialClients(): Client[] {
  return [
    { id: 1, name: 'Ilyas Mansouri', c: 2, paid: true },
    { id: 2, name: 'Hiba Kettani', c: 1, paid: false },
    { id: 3, name: 'Othmane Filali', c: 3, paid: true },
    { id: 4, name: 'Rania Skalli', c: 2, paid: false },
  ];
}

/** Simulated academy business: public landing page, admin dashboard, courses and client payments. */
@Component({
  selector: 'app-academy-demo',
  imports: [MatIconModule],
  templateUrl: './academy-demo.html',
  styleUrl: './academy-demo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AcademyDemo extends DemoHost<Screen> {
  protected readonly demoId = 'academy' as const;
  protected readonly initialScreen: Screen = 'site';

  protected readonly initials = initials;
  protected readonly formatMad = formatMad;
  protected readonly revLabels = REV_LABELS;
  protected readonly screens = DEMO_SCREENS.academy;

  protected readonly pick = signal<number | null>(null);
  protected readonly flash = signal('');
  protected readonly enrolName = signal('Aya Bennis');
  protected readonly courses = signal<Course[]>(initialCourses());
  protected readonly clients = signal<Client[]>(initialClients());
  protected readonly rev = signal<number[]>([9340, 11870, 10620, 14480, 17250, 13960]);

  protected readonly pickedCourse = computed(() => this.courses().find((c) => c.id === this.pick()) ?? null);
  protected readonly liveCourses = computed(() => this.courses().filter((c) => c.on));
  protected readonly students = computed(() => this.courses().reduce((n, c) => n + c.n, 0));
  protected readonly topStudents = computed(() => Math.max(...this.courses().map((c) => c.n), 1));
  protected readonly maxRev = computed(() => Math.max(...this.rev(), 1));
  protected readonly pendingClients = computed(() => this.clients().filter((c) => !c.paid));
  protected readonly pendingTotal = computed(() =>
    this.pendingClients().reduce((sum, client) => sum + this.courseOf(client.c).price, 0),
  );

  /** Leaving a screen dismisses any status message from the previous one. */
  protected override onScreenChange(): void {
    this.flash.set('');
  }

  protected courseOf(id: number): Course {
    return this.courses().find((c) => c.id === id) ?? this.courses()[0];
  }

  protected onName(event: Event): void {
    this.enrolName.set((event.target as HTMLInputElement).value);
  }

  protected enrol(event: Event): void {
    event.preventDefault();
    const name = this.enrolName().trim();
    const course = this.pickedCourse();
    if (!name || !course) return;

    this.courses.update((list) => list.map((c) => (c.id === course.id ? { ...c, n: c.n + 1 } : c)));
    this.clients.update((list) => [{ id: Date.now(), name, c: course.id, paid: false }, ...list]);
    this.pick.set(null);
    this.flash.set(`${name} is enrolled in ${course.name}. Open the admin panel to see the pending payment.`);
  }

  protected toggle(courseId: number): void {
    this.courses.update((list) => list.map((c) => (c.id === courseId ? { ...c, on: !c.on } : c)));
    if (this.pick() === courseId) this.pick.set(null);
  }

  protected markPaid(clientId: number): void {
    const client = this.clients().find((c) => c.id === clientId);
    if (!client || client.paid) return;
    const price = this.courseOf(client.c).price;
    this.clients.update((list) => list.map((c) => (c.id === clientId ? { ...c, paid: true } : c)));
    this.rev.update((values) => values.map((v, i) => (i === values.length - 1 ? v + price : v)));
    this.flash.set(`${formatMad(price)} received from ${client.name}.`);
  }
}
