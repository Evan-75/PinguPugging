import type { Theme } from '../../types';
import { cards } from './data';

const theme: Theme = {
  id: 'norske-forfattere',
  title: 'Norske forfattere',
  description: 'Hvem skrev verkene? Bli kjent med 100 norske forfattere fra 1800-tallet til i dag.',
  emoji: '📚',
  image: './themes/norske-forfattere/pingu.png',
  defaultModeId: 'verk',
  modes: [
    { id: 'verk', label: 'Verk → forfatter', promptFields: ['verk'], answerFields: ['navn'], order: 'random' },
    { id: 'navn', label: 'Forfatter → utvalgte verk', promptFields: ['navn'], answerFields: ['verk'], order: 'random' },
    { id: 'bio', label: 'Biografi → forfatter', promptFields: ['bio'], answerFields: ['navn'], order: 'random' },
    { id: 'figur', label: 'Litterær figur → forfatter', promptFields: ['figur'], answerFields: ['navn'], order: 'random' },
  ],
  filters: [
    ['periode', 'Litteraturhistorisk periode'], ['sjanger', 'Hovedsjanger'],
    ['kjonn', 'Kjønn'], ['niva', 'Vanskelighetsgrad'],
  ].map(([field, label]) => ({
    field, label, options: [...new Set(cards.map(card => card.values[field]))].map(value => ({ value, label: value })),
  })),
  identityLevels: [
    { prominent: true, fields: [{ field: 'navn' }] },
    { fields: [{ field: 'verk', label: 'Utvalgte verk', lineSeparator: ' · ' }] },
    { fields: [{ field: 'figur', label: 'Figur' }] },
  ],
  cards,
};

export default theme;
