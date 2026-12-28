import type { Theme } from '../../types';
import { cards } from './data';

const theme: Theme = {
  id: 'aviser',
  title: 'Aviser',
  emoji: '📰',
  description: 'Hvor hører avisen hjemme? Finn utgivelsesstedet eller hovedredaksjonen til norske og utenlandske aviser.',
  image: './themes/aviser/pingu.png',
  defaultModeId: 'sted-land',
  modes: [
    { id: 'sted-land', label: 'Avis → sted og land', promptFields: ['avis'], answerFields: ['sted', 'land'], order: 'random' },
    { id: 'sted', label: 'Avis → sted', promptFields: ['avis'], answerFields: ['sted'], order: 'random' },
    { id: 'land', label: 'Avis → land', promptFields: ['avis'], answerFields: ['land'], order: 'random' },
    { id: 'fylke', label: 'Avis → fylke (bare Norge)', promptFields: ['avis'], answerFields: ['fylke'], order: 'random', requiresField: 'fylke' }
  ],
  filters: [['område', 'Norge / Utland'], ['verdensdel', 'Verdensdel'], ['land', 'Land'], ['fylke', 'Norsk fylke'], ['status', 'Status']].map(([field, label]) => ({
    field, label, options: [...new Set(cards.map(c => c.values[field]).filter(Boolean))]
      .sort((a,b) => a.localeCompare(b, 'nb')).map(value => ({value, label: value}))
  })),
  identityLevels: [
    { prominent: true, fields: [{ field: 'avis' }] },
    { fields: [{ field: 'sted', label: 'Sted' }, { field: 'fylke', label: 'Fylke' }, { field: 'land', label: 'Land' }] },
    { fields: [{ field: 'status' }] }
  ],
  cards
};

export default theme;

