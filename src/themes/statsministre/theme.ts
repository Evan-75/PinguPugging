import type { Theme } from '../../types';
import { cards } from './data';

function options(field: 'parti' | 'epoke') {
  const values = [...new Set(cards.map(card => card.values[field]))];
  if (field === 'parti') values.sort((a, b) => a.localeCompare(b, 'nb'));
  return values.map(value => ({ value, label: value }));
}

const theme: Theme = {
  id: 'statsministre',
  title: 'Norske statsministre',
  description: 'Kjenner du igjen Norges statsministre fra 1814 til i dag på ledetråder og perioder?',
  emoji: '🇳🇴',
  image: './brand/norske-statsministre.png',
  defaultModeId: 'hint-navn',
  modes: [
    { id: 'hint-navn', label: 'Ledetråd → navn', promptFields: ['hint'], answerFields: ['navn'], order: 'random' },
    { id: 'perioder-navn', label: 'Perioder → navn', promptFields: ['perioder'], answerFields: ['navn'], order: 'random' },
    { id: 'navn-perioder', label: 'Navn → perioder', promptFields: ['navn'], answerFields: ['perioder'], order: 'random' },
    { id: 'navn-parti', label: 'Navn → parti', promptFields: ['navn'], answerFields: ['parti'], order: 'random' },
  ],
  filters: [
    { field: 'epoke', label: 'Første tiltredelse', options: options('epoke') },
    { field: 'parti', label: 'Parti', options: options('parti') },
  ],
  identityLevels: [
    { prominent: true, fields: [{ field: 'navn' }] },
    { fields: [{ field: 'parti' }] },
    { fields: [{ field: 'perioder', label: 'Statsminister', lineSeparator: ', ' }] },
  ],
  cards,
};

export default theme;
