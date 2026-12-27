import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CODE_FILES, MARQUEE_STACK, PERSON } from '@core/data';

/**
 * Hero section: positioning, quick stats, CV link, tabbed code window
 * and the looping technology marquee.
 */
@Component({
  selector: 'app-hero',
  imports: [MatIconModule],
  templateUrl: './hero.html',
  styleUrls: ['./hero.css', './hero-code.css', './hero-marquee.css', './hero-responsive.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  protected readonly person = PERSON;
  protected readonly files = CODE_FILES;
  protected readonly active = signal(0);
  protected readonly activeFile = computed(() => this.files[this.active()]);
  /** Doubled so the CSS marquee loops seamlessly at -50%. */
  protected readonly marquee = [...MARQUEE_STACK, ...MARQUEE_STACK];

  protected select(index: number): void {
    this.active.set(index);
  }

  protected onTabKeydown(event: KeyboardEvent, index: number): void {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const next = (index + (event.key === 'ArrowRight' ? 1 : -1) + this.files.length) % this.files.length;
    this.active.set(next);
    const tab = (event.currentTarget as HTMLElement).parentElement?.children[next] as HTMLElement | undefined;
    tab?.focus();
  }
}
