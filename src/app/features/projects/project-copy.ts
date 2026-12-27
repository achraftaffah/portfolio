import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { DEMO_SCREENS, DemoMeta } from '@core/data';

/**
 * Text half of a project card: badge, title, description, highlights, tags and
 * the "Try the demo" call to action. Shared by all three demo cards so their
 * copy and structure stay identical while their previews stay bespoke.
 */
@Component({
  selector: 'app-project-copy',
  imports: [MatIconModule],
  templateUrl: './project-copy.html',
  styleUrl: './project-copy.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'project-copy',
    '[class.project-copy--feature]': 'featured()',
  },
})
export class ProjectCopy {
  readonly demo = input.required<DemoMeta>();
  /** Short industry label shown next to the badge, e.g. "SaaS · Healthcare". */
  readonly category = input.required<string>();
  /** Feature cards span the full row and use a larger title/padding. */
  readonly featured = input(false);
  /** Emitted when the "Try the demo" button is clicked. */
  readonly tryDemo = output<void>();

  /** "4 screens · 2 min" — screen count comes from the demo's screen catalogue. */
  protected readonly footnote = computed(() => {
    const screens = DEMO_SCREENS[this.demo().id].length;
    return `${screens} screens · 2 min`;
  });
}
