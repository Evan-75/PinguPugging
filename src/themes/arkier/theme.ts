import type { Theme } from '../../types';
import { cards } from './data';

const theme: Theme = {
  id: 'arkier', title: 'Makt og styreformer', emoji: '👑', image: './themes/arkier/pingu.png',
  description: 'Hvem styrer, og hvem kan si nei? Utforsk 46 begreper fra folkestyre og kongemakt til vetorett og statsforbund.',
  defaultModeId: 'betydning',
  modes: [
    { id: 'betydning', label: 'Betydning → begrep', promptFields: ['meaning'], answerFields: ['name'], order: 'random' },
    { id: 'begrep', label: 'Begrep → betydning', promptFields: ['name'], answerFields: ['meaning'], order: 'random' },
    { id: 'eksempel', label: 'Eksempel → begrep', promptFields: ['example'], answerFields: ['name'], order: 'random' }
  ],
  filters: [['level', 'Vanskelighetsgrad'], ['kind', 'Emne']].map(([field, label]) => ({
    field, label, options: [...new Set(cards.map(c => c.values[field]))].map(value => ({ value, label: value }))
  })),
  identityLevels: [
    { prominent: true, fields: [{ field: 'name' }] },
    { fields: [{ field: 'meaning' }] }
  ],
  cards
};

export default theme;
