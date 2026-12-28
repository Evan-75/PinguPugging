import type { Theme } from '../../types';
import { cards } from './data';

const theme: Theme = {
  id: 'fotball-vm',
  title: 'Vinnere av fotball-VM for herrer',
  emoji: '⚽',
  image: './themes/fotball-vm/pingu.png',
  description: 'Hvem løftet pokalen? Øv på verdensmestere, sølvvinnere og arrangørland fra 1930 til 2026.',
  defaultModeId: 'gold',
  modes: [
    { id: 'gold', label: 'År → verdensmester', promptFields: ['year'], answerFields: ['gold'], order: 'random' },
    { id: 'silver', label: 'År → sølvvinner', promptFields: ['year'], answerFields: ['silver'], order: 'random' },
    { id: 'host', label: 'År → arrangørland', promptFields: ['year'], answerFields: ['host'], order: 'random' },
    { id: 'both', label: 'År → gull og sølv', promptFields: ['year'], answerFields: ['gold', 'silver'], order: 'random' },
  ],
  filters: ['period', 'continent'].map(field => ({
    field, label: field === 'period' ? 'Tidsperiode' : 'Vinnerens verdensdel',
    options: [...new Set(cards.map(card => card.values[field]))].map(value => ({ value, label: value })),
  })),
  identityLevels: [
    { prominent: true, fields: [{ field: 'gold', label: 'Gull' }] },
    { fields: [{ field: 'silver', label: 'Sølv' }, { field: 'bronze', label: 'Bronse' }] },
    { fields: [{ field: 'year' }, { field: 'host', label: 'Vertskap' }] },
    { fields: [{ field: 'match' }] },
    { fields: [{ field: 'scorer', label: 'Flest mål' }] },
  ],
  cards,
};

export default theme;

