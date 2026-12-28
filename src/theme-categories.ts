import type { Theme } from './types';

// Fagområdene styrer bare registeret på forsiden.
const categories = [
  { id: 'geografi', label: 'Geografi', icon: 'globe' },
  { id: 'historie', label: 'Historie og politikk', icon: 'landmark' },
  { id: 'kultur', label: 'Kultur og litteratur', icon: 'book' },
  { id: 'natur', label: 'Naturvitenskap', icon: 'atom' },
  { id: 'sport', label: 'Sport', icon: 'trophy' },
  { id: 'annet', label: 'Andre temaer', icon: 'grid' }
] as const;

type CategoryId = typeof categories[number]['id'];
const themeCategories: Record<string, CategoryId> = {
  elver: 'geografi',
  'karibiske-oyer': 'geografi',
  presidenter: 'historie',
  statsministre: 'historie',
  'norske-forfattere': 'kultur',
  'dystopiske-boker': 'kultur',
  oscar: 'kultur',
  periodic: 'natur'
};

const icons: Record<typeof categories[number]['icon'], string> = {
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/>',
  landmark: '<path d="m3 9 9-6 9 6H3Zm2 11h14M7 11v7m5-7v7m5-7v7M3 22h18"/>',
  book: '<path d="M12 6c-3-2-6-2-9-1v13c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v13"/>',
  atom: '<ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
  trophy: '<path d="M7 3h10v6a5 5 0 0 1-10 0V3Zm0 2H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4m-5 3v5m-5 2h10m-8-2h6"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'
};

export function groupThemes(themes: Theme[]) {
  return categories.map(category => ({
    ...category,
    iconPath: icons[category.icon],
    themes: themes.filter(theme => (themeCategories[theme.id] ?? 'annet') === category.id)
      .sort((a, b) => a.title.localeCompare(b.title, 'nb'))
  })).filter(category => category.themes.length);
}
