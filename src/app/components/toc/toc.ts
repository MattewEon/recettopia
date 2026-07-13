import { Component, computed, input, output, signal } from '@angular/core';
import { Label, RecipeCard, RecipeSection } from '../../models/recipe.models';

export interface AlphaEntry {
  card: RecipeCard;
  fragment: string;
}

export interface AlphaGroup {
  letter: string;
  entries: AlphaEntry[];
}

@Component({
  selector: 'app-toc',
  templateUrl: './toc.html',
  styleUrl: './toc.scss',
  host: { '[class.open]': 'open()' },
})
export class TocComponent {
  sections = input.required<RecipeSection[]>();
  open = input<boolean>(false);
  activeFilters = input<string[]>([]);

  linkClicked = output<void>();
  clearFiltersAndGo = output<string>();

  mode = signal<'section' | 'alpha'>('section');

  setMode(mode: 'section' | 'alpha'): void {
    this.mode.set(mode);
  }

  alphaGroups = computed<AlphaGroup[]>(() => {
    const entries: AlphaEntry[] = [];
    this.sections().forEach((section, si) => {
      section.cards.forEach((card, ci) => {
        entries.push({ card, fragment: `recipe-${si}-${ci}` });
      });
    });
    entries.sort((a, b) => sortKey(a.card.title).localeCompare(sortKey(b.card.title), 'fr'));

    const groups: AlphaGroup[] = [];
    for (const entry of entries) {
      const letter = firstLetter(entry.card.title);
      const last = groups[groups.length - 1];
      if (last && last.letter === letter) {
        last.entries.push(entry);
      } else {
        groups.push({ letter, entries: [entry] });
      }
    }
    return groups;
  });

  isCardFiltered(card: RecipeCard): boolean {
    const filters = this.activeFilters();
    if (filters.length === 0) return false;
    return !filters.every(f => (card.labels ?? []).includes(f as Label));
  }

  onFilteredClick(event: Event, fragment: string): void {
    event.preventDefault();
    this.clearFiltersAndGo.emit(fragment);
  }
}

function sortKey(title: string): string {
  return title.replace(/^[^\p{L}\p{N}]+/u, '');
}

function firstLetter(title: string): string {
  return sortKey(title)
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .charAt(0)
    .toUpperCase();
}
