import { Group, IngredientItem, RecipeCard } from '../models/recipe.models';
import { recipeVersions } from './recipe.utils';

export const ALWAYS_AVAILABLE: ReadonlySet<string> = new Set([
  'Sel',
  'Poivre',
  'Eau',
  'Huile',
  'Sucre',
]);

export function canonicalIngredient(name: string): string {
  return name.replace(/\s*\([^)]*\)/g, '').trim();
}

export function cardIngredientNames(card: RecipeCard): string[] {
  return [...new Set(recipeVersions(card).flatMap(version => groupIngredientNames(version.groups)))];
}

export function groupIngredientNames(groups: Group[]): string[] {
  return groups
    .filter(g => g.type === 'ingredients')
    .flatMap(g => (g.items as IngredientItem[]).map(i => i.key ?? canonicalIngredient(i.name)));
}
