import { Component, computed, input, signal } from '@angular/core';
import { RecipeCard, RecipeVersion } from '../../models/recipe.models';
import { IngredientsGroupComponent } from '../ingredients-group/ingredients-group';
import { StepsGroupComponent } from '../steps-group/steps-group';
import { VariantesGroupComponent } from '../variantes-group/variantes-group';
import { NoteComponent } from '../note/note';
import { recipeVersions } from '../../utils/recipe.utils';

const LABEL_NAMES: Record<string, string> = {
  'vegetarien': '🌿 Végétarien',
  'sans-gluten': '🌾 Sans gluten',
  'sans-lactose': '🥛 Sans lactose',
  'lactose-reduit': '🥛 Faible en lactose',
};

@Component({
  selector: 'app-recipe-card',
  templateUrl: './recipe-card.html',
  styleUrl: './recipe-card.scss',
  imports: [IngredientsGroupComponent, StepsGroupComponent, VariantesGroupComponent, NoteComponent],
})
export class RecipeCardComponent {
  card = input.required<RecipeCard>();
  versions = input.required<RecipeVersion[]>();
  cardId = input.required<string>();
  private selectedVersion = signal<string | null>(null);
  currentVersion = computed(() => {
    const availableVersions = this.versions();
    return (
      availableVersions.find(version => version.label === this.selectedVersion()) ??
      availableVersions[0] ??
      recipeVersions(this.card())[0]
    );
  });

  selectVersion(label: string): void {
    this.selectedVersion.set(label);
  }

  labelName(id: string): string {
    return LABEL_NAMES[id] ?? id;
  }
}
