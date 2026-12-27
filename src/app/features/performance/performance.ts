import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { Reveal } from '@shared/reveal.directive';
import { PerformanceLabDialog } from './lab';

/** Teaser section on the page; the full incident lab opens in a dialog. */
@Component({
  selector: 'app-performance',
  imports: [MatIconModule, Reveal],
  templateUrl: './performance.html',
  styleUrl: './performance.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Performance {
  private readonly dialog = inject(MatDialog);

  /** Decorative latency waveform inside the teaser card. */
  protected readonly bars = [
    22, 30, 26, 36, 30, 46, 38, 32, 26, 22, 40, 34, 28, 52, 36, 24, 20, 32, 28, 22, 44, 34, 28, 24, 38, 30, 42, 32, 24,
    20,
  ];

  protected openLab(): void {
    this.dialog.open(PerformanceLabDialog, {
      panelClass: 'perf-dialog',
      backdropClass: 'demo-backdrop',
      maxWidth: 'none',
      maxHeight: 'none',
      ariaLabel: 'Performance lab — orders API incident',
    });
  }
}
