import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { registerAppIcons } from '@core/icons';
import { Contact } from '@features/contact';
import { Credentials } from '@features/credentials';
import { Experience } from '@features/experience';
import { Footer } from '@features/footer';
import { Header } from '@features/header';
import { Hero } from '@features/hero';
import { Performance } from '@features/performance';
import { Projects } from '@features/projects';
import { Skills } from '@features/skills';

/**
 * Application shell: registers the SVG icon set, tracks the slim scroll-progress
 * bar and lays out the feature sections in page order.
 */
@Component({
  selector: 'app-root',
  imports: [Header, Hero, Projects, Experience, Performance, Skills, Credentials, Contact, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:scroll)': 'updateProgress()',
    '(window:resize)': 'updateProgress()',
  },
})
export class App {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  /** 0 → 1 scroll progress for the slim bar under the header. */
  protected readonly progress = signal(0);

  constructor() {
    registerAppIcons(inject(MatIconRegistry), inject(DomSanitizer));

    afterNextRender(() => {
      this.updateProgress();

      // The page height changes as sections expand (accordions, performance demo, dialogs), so keep tracking it.
      if (typeof ResizeObserver === 'undefined') return;
      const observer = new ResizeObserver(() => this.updateProgress());
      observer.observe(this.document.body);
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  protected updateProgress(): void {
    const doc = this.document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    this.progress.set(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
  }
}
