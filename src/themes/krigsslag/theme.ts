import type { Theme } from '../../types';
import { cards } from './data';

const theme: Theme = {
  id: 'krigsslag',
  title: 'Slag i andre verdenskrig',
  description: 'Kjenn igjen 50 slag, beleiringer og operasjoner fra 1939 til 1945. Perioden følger startåret, og typen viser hvor hovedkampene foregikk.',
  emoji: '🗺️',
  image: './themes/krigsslag/pingu.png',
  defaultModeId: 'hint',
  modes: [
    { id: 'hint', label: 'Ledetråd og år → slag', promptFields: ['hint', 'år'], answerFields: ['navn'], order: 'random' },
    ...[['år', 'årstall'], ['sted', 'sted'], ['utfall', 'utfall']].map(([id, label]) => ({
      id, label: 'Slag → ' + label, promptFields: ['navn'], answerFields: [id], order: 'random' as const
    }))
  ],
  filters: [['front', 'Krigsskueplass'], ['type', 'Type'], ['periode', 'Startår']].map(([field, label]) => ({
    field, label, options: [...new Set(cards.map(card => card.values[field]))].map(value => ({ value, label: value }))
  })),
  identityLevels: [
    { prominent: true, fields: [{ field: 'navn' }] },
    { fields: [{ field: 'år' }, { field: 'sted' }] },
    { fields: [{ field: 'utfall' }] }
  ],
  cards
};

export default theme;

