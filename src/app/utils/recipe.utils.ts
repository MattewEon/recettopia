import { RecipeCard, RecipeVersion } from '../models/recipe.models';

export function recipeVersions(card: RecipeCard): RecipeVersion[] {
  return [
    {
      label: card.variantLabel ?? 'Originale',
      emoji: card.emoji,
      tag: card.tag,
      desc: card.desc,
      labels: card.labels,
      groups: card.groups,
      notes: card.notes,
    },
    ...(card.alternatives ?? []).map(alternative => ({
      label: alternative.label,
      emoji: alternative.emoji ?? card.emoji,
      tag: alternative.tag ?? card.tag,
      desc: alternative.desc ?? card.desc,
      labels: alternative.labels ?? card.labels,
      groups: alternative.groups,
      notes: alternative.notes ?? card.notes,
    })),
  ];
}