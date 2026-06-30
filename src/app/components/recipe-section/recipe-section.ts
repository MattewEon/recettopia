import { Component, computed, input } from '@angular/core';
import { Label, RecipeCard, RecipeSection } from '../../models/recipe.models';
import { RecipeCardComponent } from '../recipe-card/recipe-card';
import { IntroComponent } from '../intro/intro';
import { ALWAYS_AVAILABLE, cardIngredientNames } from '../../utils/ingredient.utils';

@Component({
  selector: 'app-recipe-section',
  templateUrl: './recipe-section.html',
  styleUrl: './recipe-section.scss',
  imports: [RecipeCardComponent, IntroComponent],
})
export class RecipeSectionComponent {
  section = input.required<RecipeSection>();
  sectionIndex = input.required<number>();
  activeFilters = input<string[]>([]);
  selectedIngredients = input<string[]>([]);
  fridgeMode = input<boolean>(false);
  fridgeMissingLimit = input<number>(0);
  alwaysExcluded = input<string[]>([]);

  private fridgeSet = computed(() => {
    const effectiveAlways = new Set([...ALWAYS_AVAILABLE].filter(n => !this.alwaysExcluded().includes(n)));
    return new Set([...this.selectedIngredients(), ...effectiveAlways]);
  });

  fridgeGroups = computed((): { missing: number; cards: RecipeCard[] }[] | null => {
    const fridge = this.fridgeMode();
    const ingredientFilters = this.selectedIngredients();
    if (!fridge || ingredientFilters.length === 0) return null;

    const limit = this.fridgeMissingLimit();
    const labelFilters = this.activeFilters();
    const fridgeSet = this.fridgeSet();
    const groups = new Map<number, RecipeCard[]>();

    for (const card of this.section().cards) {
      const passesLabels =
        labelFilters.length === 0 || labelFilters.every(f => (card.labels ?? []).includes(f as Label));
      if (!passesLabels) continue;

      const missing = cardIngredientNames(card).filter(ing => !fridgeSet.has(ing)).length;
      if (missing <= limit) {
        if (!groups.has(missing)) groups.set(missing, []);
        groups.get(missing)!.push(card);
      }
    }

    return Array.from(groups.entries())
      .sort(([a], [b]) => a - b)
      .map(([missing, cards]) => ({ missing, cards }));
  });

  hasVisibleCards = computed(() => {
    const groups = this.fridgeGroups();
    if (groups !== null) return groups.length > 0;

    const labelFilters = this.activeFilters();
    const ingredientFilters = this.selectedIngredients();
    const fridge = this.fridgeMode();
    const excluded = this.alwaysExcluded();
    return this.section().cards.some(card =>
      this.isCardVisible(card, labelFilters, ingredientFilters, fridge, excluded),
    );
  });

  isCardVisible(
    card: RecipeCard,
    labelFilters = this.activeFilters(),
    ingredientFilters = this.selectedIngredients(),
    fridge = this.fridgeMode(),
    alwaysExcluded = this.alwaysExcluded(),
  ): boolean {
    const passesLabels =
      labelFilters.length === 0 || labelFilters.every(f => (card.labels ?? []).includes(f as Label));

    let passesIngredients: boolean;
    if (fridge && ingredientFilters.length > 0) {
      const effectiveAlways = new Set([...ALWAYS_AVAILABLE].filter(n => !alwaysExcluded.includes(n)));
      const fridgeSet = new Set([...ingredientFilters, ...effectiveAlways]);
      passesIngredients = cardIngredientNames(card).every(ing => fridgeSet.has(ing));
    } else {
      const ingredientNames = new Set(cardIngredientNames(card));
      passesIngredients =
        ingredientFilters.length === 0 || ingredientFilters.every(sel => ingredientNames.has(sel));
    }

    return passesLabels && passesIngredients;
  }
}
