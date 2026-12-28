import type { Theme } from './types';

// Fagområdene styrer bare registeret på forsiden.
const categories = [
  { id: 'geografi', label: 'Geografi' },
  { id: 'historie', label: 'Historie og politikk' },
  { id: 'kultur', label: 'Kultur og litteratur' },
  { id: 'natur', label: 'Naturvitenskap' },
  { id: 'sport', label: 'Sport' },
  { id: 'annet', label: 'Andre temaer' }
] as const;

type CategoryId = typeof categories[number]['id'];
const themeCategories: Record<string, CategoryId> = {
  elver: 'geografi',
  'karibiske-oyer': 'geografi',
  fredspris: 'historie',
  krigsslag: 'historie',
  vikingtid: 'historie',
  arkier: 'historie',
  presidenter: 'historie',
  statsministre: 'historie',
  'norske-konger': 'historie',
  'norske-forfattere': 'kultur',
  'dystopiske-boker': 'kultur',
  'greske-bokstaver': 'kultur',
  aviser: 'kultur',
  andeby: 'kultur',
  oscar: 'kultur',
  periodic: 'natur'
};

export function groupThemes(themes: Theme[]) {
  return categories.map(category => ({
    ...category,
    themes: themes.filter(theme => (themeCategories[theme.id] ?? 'annet') === category.id)
      .sort((a, b) => a.title.localeCompare(b.title, 'nb'))
  })).filter(category => category.themes.length);
}
