import type { Theme } from '../../types';
import { cards } from './data';

function options(field: 'parti' | 'epoke') {
  const values = [...new Set(cards.map(card => card.values[field]))];
  if (field === 'parti') values.sort((a, b) => a.localeCompare(b, 'nb'));
  return values.map(value => ({ value, label: value }));
}

const theme: Theme = {
  id: 'presidenter',
  title: 'Amerikanske presidenter',
  description: 'Kjenn igjen USAs presidenter på embetsperioder og historiske ledetråder.',
  emoji: '🇺🇸',
  image: './brand/amerikanske-presidenter.png',
  defaultModeId: 'periode-navn',
  modes: [
    { id: 'periode-navn', label: 'Periode → navn', promptFields: ['periode'], answerFields: ['navn'], order: 'random' },
    { id: 'navn-periode', label: 'Navn → periode', promptFields: ['navn'], answerFields: ['periode'], order: 'random' },
    { id: 'hint-navn', label: 'Historisk ledetråd → navn', promptFields: ['hint'], answerFields: ['navn'], order: 'random' },
    { id: 'navn-parti', label: 'Navn → parti', promptFields: ['navn'], answerFields: ['parti'], order: 'random' },
  ],
  filters: [
    { field: 'epoke', label: 'Epoke ved første tiltredelse', options: options('epoke') },
    { field: 'parti', label: 'Parti ved første tiltredelse', options: options('parti') },
  ],
  identityLevels: [
    { prominent: true, fields: [{ field: 'navn' }] },
    { fields: [{ field: 'nummer', label: 'Nr.' }, { field: 'parti' }] },
    { fields: [{ field: 'periode', lineSeparator: ', ' }] },
  ],
  cards,
};

export default theme;
