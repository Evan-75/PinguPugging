import type { Theme } from '../../types';
import { elements } from './data';
import { filterInfo } from './filter-info';

const categories: Record<string, string> = {
  alkali: 'Alkalimetaller', alkaline: 'Jordalkalimetaller', transition: 'Overgangsmetaller',
  post: 'Etter-overgangsmetaller', metalloid: 'Halvmetaller', nonmetal: 'Ikke-metaller',
  halogen: 'Halogener', noble: 'Edelgasser', lanthanide: 'Lantanider', actinide: 'Aktinider'
};

function elementFacts(element: (typeof elements)[number]): string[] {
  const name = element.navn;
  const additions = [
    `${name} har atomnummer ${element.nr}.`,
    `Det kjemiske symbolet for ${name} er ${element.symbol}.`,
    `${name} står i periode ${element.periode} i periodesystemet.`,
    `${name} tilhører ${element.block}-blokken.`,
    element.gruppe ? `${name} er plassert i gruppe ${element.gruppe}.` : '',
    element.name_la ? `Det latinske navnet som er oppgitt for ${name}, er ${element.name_la}.` : '',
    categories[element.serie] ? `${name} regnes blant ${categories[element.serie].toLowerCase()}.` : ''
  ];
  return [...new Set([...(element.fakta ?? []), ...additions].filter(Boolean))].slice(0, 10);
}

export const periodicTheme: Theme = {
  id: 'periodic',
  title: 'Det periodiske system',
  description: 'Pugg grunnstoffene, symbolene og plasseringen deres.',
  emoji: '⚛️',
  image: './brand/periodisk-system.png',
  identityLevels: [
    { prominent: true, fields: [{ field: 'navn' }] },
    { fields: [{ field: 'symbol', label: 'Symbol' }, { field: 'nr', label: 'Atomnummer' }] },
    { fields: [{ field: 'name_en', label: 'Engelsk' }, { field: 'name_la', label: 'Latinsk' }] }
  ],
  illustration: { kind: 'periodic-table', hidePositionForAnswerFields: ['nr'] },
  defaultModeId: 'number-name',
  modes: [
    { id: 'number-name', label: 'Nummer → grunnstoff', promptFields: ['nr'], answerFields: ['navn'], order: 'random' },
    { id: 'symbol-latin-number', label: 'Symbol + latinsk navn → nummer', promptFields: ['symbol', 'name_la'], answerFields: ['nr'], order: 'random' },
    { id: 'name-symbol', label: 'Grunnstoff → symbol', promptFields: ['navn'], answerFields: ['symbol'], order: 'random' },
    { id: 'symbol-name', label: 'Symbol → grunnstoff', promptFields: ['symbol'], answerFields: ['navn'], order: 'random' },
    { id: 'name-number', label: 'Grunnstoff → nummer', promptFields: ['navn'], answerFields: ['nr'], order: 'random' }
  ],
  filters: [
    { field: 'serie', label: 'Kategori', options: Object.entries(categories).map(([value, label]) => ({
      value, label, info: filterInfo.categories[value as keyof typeof filterInfo.categories]?.facts[0]
    })) },
    { field: 'block', label: 'Blokk', options: (['s', 'p', 'd', 'f'] as const).map((value) => ({
      value, label: value, info: filterInfo.blocks[value]?.facts[0]
    })) },
    { field: 'periode', label: 'Periode', options: (['1', '2', '3', '4', '5', '6', '7'] as const).map((value) => ({
      value, label: value, info: filterInfo.periods[value]?.facts[0]
    })) }
  ],
  cards: elements.map((element) => ({
    id: String(element.nr),
    values: {
      ...Object.fromEntries(Object.entries(element).filter(([key, value]) => typeof value === 'string' || typeof value === 'number').map(([key, value]) => [key, String(value)])),
      serie: element.nr === 57 ? 'lanthanide' : element.nr === 89 ? 'actinide' : element.serie
    },
    fasit: ['symbol', 'name_en', 'name_la', 'gruppe', 'periode', 'block', 'serie'].filter(field =>
      field !== 'gruppe' || element.gruppe != null
    ),
    facts: elementFacts(element),
    trivia: element.trivia ?? []
  }))
};

export default periodicTheme;
