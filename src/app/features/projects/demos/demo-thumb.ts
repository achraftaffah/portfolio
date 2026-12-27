import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { DemoId } from '@core/data';

/**
 * Decorative miniature of a single demo screen, used as the preview tile in the
 * dialog's screen switcher. Built from lightweight blocks so every screen gets
 * its own recognisable layout without rendering a second live demo.
 */
@Component({
  selector: 'app-demo-thumb',
  templateUrl: './demo-thumb.html',
  styleUrl: './demo-thumb.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'demo-thumb',
    '[class.demo-thumb--enset]': "demo() === 'enset'",
    '[class.demo-thumb--academy]': "demo() === 'academy'",
    'aria-hidden': 'true',
  },
})
export class DemoThumb {
  readonly demo = input.required<DemoId>();
  readonly screen = input.required<string>();
}
