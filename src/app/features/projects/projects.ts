import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { DEMOS, ENTERPRISE, DemoId } from '@core/data';
import { Reveal } from '@shared/reveal.directive';
import { DemoDialog } from './demos';
import { ProjectCopy } from './project-copy';

/**
 * "Projects you can try" section: three interactive product demos plus the
 * enterprise radiotherapy case study. Each demo card opens the shared dialog.
 */
@Component({
  selector: 'app-projects',
  imports: [MatIconModule, Reveal, ProjectCopy],
  templateUrl: './projects.html',
  styleUrls: ['./projects.css', './project-previews.css', './enterprise.css', './projects-responsive.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  private readonly dialog = inject(MatDialog);

  protected readonly demos = DEMOS;
  protected readonly enterprise = ENTERPRISE;

  protected openDemo(id: DemoId): void {
    this.dialog.open(DemoDialog, {
      data: { demoId: id },
      panelClass: 'demo-dialog',
      backdropClass: 'demo-backdrop',
      maxWidth: 'none',
      maxHeight: 'none',
      ariaLabel: `${DEMOS[id].title} interactive demo`,
    });
  }
}
