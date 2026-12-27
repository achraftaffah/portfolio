import { Directive, OnInit, computed, output, signal } from '@angular/core';
import { DEMO_SCREENS, DemoId, DemoScreen } from '@core/data';

/**
 * Shared navigation contract between a simulated product demo and the dialog
 * shell that hosts it.
 *
 * The demo owns its own state; this base class only owns:
 *  - the active `screen` signal (typed per demo through `S`),
 *  - the `screenChange` output the shell listens to for its "Try this" hint,
 *  - `go(id)`, used by the demo menu, in-demo links and dialog thumbnails.
 */
@Directive()
export abstract class DemoHost<S extends string> implements OnInit {
  /** Emits whenever the visible screen changes so the shell can update its hint. */
  readonly screenChange = output<DemoScreen>();

  /** Demo key used to look up the screen catalogue. */
  protected abstract readonly demoId: DemoId;
  /** Screen shown before the first navigation call. */
  protected abstract readonly initialScreen: S;

  private readonly active = signal<S | null>(null);

  /** The screen currently on stage. */
  protected readonly screen = computed<S>(() => this.active() ?? this.initialScreen);

  ngOnInit(): void {
    this.announce();
  }

  /** Jump to a screen by id (local menu, in-demo links and dialog thumbnails). */
  go(id: string): void {
    this.active.set(id as S);
    this.onScreenChange();
    this.announce();
  }

  /** Hook for demos that clear transient UI (e.g. a flash message) on navigation. */
  protected onScreenChange(): void {}

  private announce(): void {
    const meta = DEMO_SCREENS[this.demoId].find((entry) => entry.id === this.screen());
    if (meta) this.screenChange.emit(meta);
  }
}
