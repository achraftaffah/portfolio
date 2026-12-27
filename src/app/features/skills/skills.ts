import { ChangeDetectionStrategy, Component, ElementRef, computed, signal, viewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { SKILLS } from '@core/data';
import { Reveal } from '@shared/reveal.directive';

/** One skill chip with its search-hit flag. */
interface SkillItemView {
  name: string;
  hit: boolean;
}

/** One category row with its search state. */
interface SkillView {
  index: string;
  name: string;
  icon: string;
  primary: boolean;
  items: SkillItemView[];
  hidden: boolean;
}

/** Skills & stack section with live, case-insensitive filtering across categories and items. */
@Component({
  selector: 'app-skills',
  imports: [MatIconModule, Reveal],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skills {
  private readonly searchInput = viewChild<ElementRef<HTMLInputElement>>('searchInput');

  protected readonly query = signal('');
  protected readonly total = SKILLS.reduce((sum, category) => sum + category.items.length, 0);

  protected readonly views = computed<SkillView[]>(() => {
    const term = this.query().trim().toLowerCase();
    return SKILLS.map((category, index) => {
      const categoryMatch = !!term && category.name.toLowerCase().includes(term);
      const items = category.items.map((name) => ({
        name,
        hit: !!term && name.toLowerCase().includes(term),
      }));
      const itemHits = items.filter((item) => item.hit).length;
      return {
        index: String(index + 1).padStart(2, '0'),
        name: category.name,
        icon: category.icon,
        primary: category.primary,
        items,
        hidden: !!term && !categoryMatch && itemHits === 0,
      };
    });
  });

  protected readonly matchCount = computed(() =>
    this.views().reduce((sum, view) => sum + view.items.filter((item) => item.hit).length, 0),
  );
  protected readonly empty = computed(() => this.views().every((view) => view.hidden));
  protected readonly countLabel = computed(() => {
    if (!this.query().trim()) return `${this.total} skills`;
    const hits = this.matchCount();
    return `${hits} match${hits === 1 ? '' : 'es'}`;
  });

  protected onSearch(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  protected clear(): void {
    this.query.set('');
    this.searchInput()?.nativeElement.focus();
  }
}
