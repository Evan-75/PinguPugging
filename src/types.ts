export type QuizMode = {
  id: string;
  label: string;
  requiresField?: string;
  promptFields: string[];
  answerFields: string[];
  order: 'random' | 'ascending';
};

export type ThemeCard = {
  id: string;
  values: Record<string, string>;
  fasit: string[];
  facts: string[];
  trivia: string[];
};

export type Theme = {
  id: string;
  title: string;
  description: string;
  emoji: string;
  image: string;
  identityLevels?: { fields: { field: string; label?: string; lineSeparator?: string }[]; prominent?: boolean }[];
  illustration?: { kind: 'periodic-table'; hidePositionForAnswerFields: string[] } | { kind: 'card-map' };
  defaultModeId: string;
  modes: QuizMode[];
  filters: { field: string; label: string; options: { value: string; label: string; info?: string }[] }[];
  cards: ThemeCard[];
};
