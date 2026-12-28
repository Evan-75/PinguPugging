import type { Theme } from './types';

export function validateTheme(theme: Theme): string[] {
  const issues: string[] = [];
  const ids = new Set<string>();
  const modeIds = new Set(theme.modes.map((mode) => mode.id));
  if (!theme.title || !theme.image) issues.push('Temaet mangler navn eller bilde.');
  if (!modeIds.has(theme.defaultModeId)) issues.push('Standardmodusen finnes ikke.');
  if (!theme.modes.length || !theme.cards.length) issues.push('Temaet må ha quizretninger og kort.');
  for (const card of theme.cards) {
    if (ids.has(card.id)) issues.push(`Kort-ID ${card.id} brukes flere ganger.`);
    ids.add(card.id);
    for (const mode of theme.modes) {
      if (mode.requiresField && !card.values[mode.requiresField]) continue;
      for (const field of [...mode.promptFields, ...mode.answerFields]) {
        if (!card.values[field]) issues.push(`Kort ${card.id} mangler feltet ${field} i ${mode.label}.`);
      }
    }
    for (const field of card.fasit) {
      if (!(field in card.values)) issues.push(`Kort ${card.id} har ukjent fasitfelt ${field}.`);
    }
    if (card.facts.length < 2 || card.trivia.length < 1) {
      issues.push(`Kort ${card.id} har for lite fakta eller trivia til visning.`);
    }
  }
  return issues;
}
