import { ChangeDetectionStrategy, Component, computed, inject, signal, viewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { DEMO_ORDER, DEMOS, DEMO_SCREENS, DemoId, DemoScreen } from '@core/data';
import { AcademyDemo } from './academy-demo';
import { DemoThumb } from './demo-thumb';
import { EnsetDemo } from './enset-demo';
import { PatientsDemo } from './patients-demo';

/** Payload accepted by the demo dialog. */
export interface DemoDialogData {
  demoId: DemoId;
}

/**
 * Full-screen stage for the three simulated products.
 * Keeps the dialog chrome (top bar, thumbnails, sidebar copy) in sync with
 * whichever demo is mounted; the demo itself only reports `screenChange`.
 */
@Component({
  selector: 'app-demo-dialog',
  imports: [MatDialogModule, MatButtonModule, MatIconModule, PatientsDemo, EnsetDemo, AcademyDemo, DemoThumb],
  templateUrl: './demo-dialog.html',
  styleUrl: './demo-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DemoDialog {
  private readonly dialogRef = inject<MatDialogRef<DemoDialog, void>>(MatDialogRef);
  private readonly data = inject<DemoDialogData>(MAT_DIALOG_DATA);
  // Concrete queries: an abstract base-class token does not match view children here.
  private readonly patients = viewChild(PatientsDemo);
  private readonly enset = viewChild(EnsetDemo);
  private readonly academy = viewChild(AcademyDemo);

  protected readonly demoId = signal<DemoId>(this.data.demoId);
  protected readonly meta = computed(() => DEMOS[this.demoId()]);
  protected readonly screens = computed(() => DEMO_SCREENS[this.demoId()]);
  protected readonly screenId = signal(this.screens()[0].id);
  protected readonly hint = computed(() => this.screens().find((s) => s.id === this.screenId())?.hint ?? '');
  protected readonly screenLabel = computed(() => this.screens().find((s) => s.id === this.screenId())?.label ?? '');
  /** Bumped to remount the active demo from scratch. */
  protected readonly resetRound = signal(0);

  protected onScreen(screen: DemoScreen): void {
    this.screenId.set(screen.id);
  }

  protected goScreen(id: string): void {
    const host = this.patients() ?? this.enset() ?? this.academy();
    host?.go(id);
  }

  protected reset(): void {
    this.screenId.set(this.screens()[0].id);
    this.resetRound.update((n) => n + 1);
  }

  protected next(): void {
    const nextId = DEMO_ORDER[(DEMO_ORDER.indexOf(this.demoId()) + 1) % DEMO_ORDER.length];
    this.demoId.set(nextId);
    this.screenId.set(DEMO_SCREENS[nextId][0].id);
    this.resetRound.update((n) => n + 1);
  }

  protected close(): void {
    this.dialogRef.close();
  }
}
