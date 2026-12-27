import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { JOBS } from '@core/data';
import { Reveal } from '@shared/reveal.directive';

/** Experience timeline: five roles, with the current role expanded further on demand. */
@Component({
  selector: 'app-experience',
  imports: [MatIconModule, Reveal],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Experience {
  protected readonly jobs = JOBS;
  /** Index of the job whose extra highlights are open, if any. */
  protected readonly expandedJob = signal<number | null>(null);

  protected toggleMore(index: number): void {
    this.expandedJob.update((current) => (current === index ? null : index));
  }
}
