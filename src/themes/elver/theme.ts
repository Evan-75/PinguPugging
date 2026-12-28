import type { Theme } from '../../types';
import { cards } from './data';

const theme: Theme = {
  id: 'elver',
  title: 'Elver i verden',
  description: 'Hvilke byer ligger langs elva? Følg 100 elver nedstrøms. Øv på et utvalg byer, land og utløp.',
  emoji: '🏞️',
  image: './themes/elver/pingu.png',
  illustration: { kind: 'card-map' },
  defaultModeId: 'elv-byer',
  modes: [
    { id: 'elv-byer', label: 'Elv → utvalgte byer', promptFields: ['elv'], answerFields: ['byer'], order: 'random' },
    { id: 'byer-elv', label: 'Byer → elv', promptFields: ['byer'], answerFields: ['elv'], order: 'random' },
    { id: 'elv-land', label: 'Elv → land', promptFields: ['elv'], answerFields: ['land'], order: 'random' },
    { id: 'elv-utlop', label: 'Elv → utløp', promptFields: ['elv'], answerFields: ['utlop'], order: 'random' },
  ],
  filters: [['verdensdel','Verdensdel'],['niva','Vanskelighetsgrad'],['hovedstad','Hovedstad i svaret']].map(([field,label]) => ({
    field, label, options: [...new Set(cards.map(c => c.values[field]))].map(value => ({ value, label: value }))
  })),
  identityLevels: [
    { prominent: true, fields: [{ field: 'elv' }] },
    { fields: [{ field: 'byer', label: 'Utvalgte byer' }] },
    { fields: [{ field: 'land', label: 'Land' }] },
    { fields: [{ field: 'utlop', label: 'Utløp' }] },
  ],
  cards,
};

export default theme;
