import { ChangeDetectionStrategy, Component, DestroyRef, HostListener, afterNextRender, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { NAV_LINKS, PERSON } from '@core/data';
import { ThemeService } from '@core/theme.service';

/**
 * Sticky site header: brand, scroll-spy navigation, theme toggle,
 * "Hire me" call to action and the mobile menu.
 */
@Component({
  selector: 'app-header',
  imports: [MatButtonModule, MatIconModule, MatTooltipModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'closeMenu()' },
})
export class Header {
  protected readonly theme = inject(ThemeService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly person = PERSON;
  protected readonly links = NAV_LINKS;
  protected readonly active = signal('');
  protected readonly menuOpen = signal(false);
  protected readonly scrolled = signal(false);

  constructor() {
    afterNextRender(() => {
      // Sections tracked by scroll-spy; hero and contact clear the active link.
      const tracked = [...NAV_LINKS.map((link) => link.id), 'contact'];
      const sections = tracked
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);

      const hero = document.querySelector<HTMLElement>('.hero');
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const id = entry.target.id;
            this.active.set(id === 'contact' || entry.target === hero ? '' : id);
          }
        },
        { rootMargin: '-38% 0px -55% 0px', threshold: 0 },
      );
      if (hero) observer.observe(hero);
      sections.forEach((section) => observer.observe(section));
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  @HostListener('window:scroll')
  protected onScroll(): void {
    this.scrolled.set(window.scrollY > 12);
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
