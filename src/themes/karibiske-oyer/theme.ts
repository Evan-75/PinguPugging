import type { Theme } from '../../types';
import { cards } from './data';

function filter(field: string, label: string) {
  const values = [...new Set(cards.map(card => card.values[field]))];
  return { field, label, options: values.map(value => ({ value, label: value })) };
}

const theme: Theme = {
  id: 'karibiske-oyer',
  title: 'Karibiske øyer',
  emoji: '🏝️',
  description: 'Hvilken øy ligger stedet på? Utforsk 40 øyer fra Bahamas til Trinidad. På delte øyer får du to stedsnavn.',
  image: './themes/karibiske-oyer/pingu.png',
  defaultModeId: 'sted-oy',
  modes: [
    { id: 'sted-oy', label: 'Sted → øy', promptFields: ['sted'], answerFields: ['oy'], order: 'random' },
    { id: 'oy-sted', label: 'Øy → sted', promptFields: ['oy'], answerFields: ['sted'], order: 'random' },
    { id: 'oy-land', label: 'Øy → tilhørighet', promptFields: ['oy'], answerFields: ['land'], order: 'random' },
    { id: 'hint-oy', label: 'Kjennetegn → øy', promptFields: ['hint'], answerFields: ['oy'], order: 'random' },
  ],
  filters: [filter('gruppe', 'Øygruppe'), filter('status', 'Politisk status'), filter('niva', 'Vanskelighetsgrad')],
  identityLevels: [
    { fields: [{ field: 'oy' }], prominent: true },
    { fields: [{ field: 'sted', label: 'Sted' }] },
    { fields: [{ field: 'land', label: 'Tilhørighet' }] },
  ],
  cards,
};

export default theme;

