import type { Theme } from '../../types';
import { cards } from './data';

function options(field: string) {
  return [...new Set(cards.map(card => card.values[field]))]
    .sort((a, b) => a.localeCompare(b, 'nb', { numeric: true }))
    .map(value => ({ value, label: value }));
}

const theme: Theme = {
  id: 'oscar',
  emoji: '🏆',
  title: 'Oscar for beste film',
  description: 'Hvilken film vant hovedprisen? Øv på utdelingene fra 1929 til 2026, eller kjenn igjen filmene på handlingen.',
  image: './themes/oscar/pingu.png',
  defaultModeId: 'aar-film',
  modes: [
    { id: 'aar-film', label: 'Utdelingsår → film', promptFields: ['utdeling'], answerFields: ['film'], order: 'random' },
    { id: 'film-aar', label: 'Film → utdelingsår', promptFields: ['film'], answerFields: ['utdeling'], order: 'random' },
    { id: 'film-regi', label: 'Film → regissør', promptFields: ['film'], answerFields: ['regi'], order: 'random' },
    { id: 'hint-film', label: 'Handling → film', promptFields: ['hint'], answerFields: ['film'], order: 'random' },
  ],
  filters: [
    { field: 'tiår', label: 'Utdelingstiår', options: options('tiår') },
    { field: 'sjanger', label: 'Sjanger', options: options('sjanger') },
    { field: 'priser', label: 'Antall Oscar-priser', options: options('priser') },
  ],
  identityLevels: [
    { prominent: true, fields: [{ field: 'film' }] },
    { fields: [{ field: 'regi', label: 'Regi' }] },
    { fields: [{ field: 'utdeling', label: 'Oscar' }, { field: 'filmår', label: 'Filmår' }] },
  ],
  cards,
};

export default theme;


