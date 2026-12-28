import type { Theme } from '../../types';
import { cards } from './data';

const theme: Theme = {
  id: 'arkier', title: '-arkier', emoji: '👑', image: './themes/arkier/pingu.png',
  description: 'Hvem har makten? Lær sju ord på -arki og de beslektede begrepene patriarkat og matriarkat.',
  defaultModeId: 'betydning',
  modes: [
    { id: 'betydning', label: 'Betydning → begrep', promptFields: ['meaning'], answerFields: ['name'], order: 'random' },
    { id: 'begrep', label: 'Begrep → betydning', promptFields: ['name'], answerFields: ['meaning'], order: 'random' },
    { id: 'eksempel', label: 'Eksempel → begrep', promptFields: ['example'], answerFields: ['name'], order: 'random' }
  ],
  filters: [['level', 'Vanskelighetsgrad'], ['kind', 'Type maktordning']].map(([field, label]) => ({
    field, label, options: [...new Set(cards.map(c => c.values[field]))].map(value => ({ value, label: value }))
  })),
  identityLevels: [
    { prominent: true, fields: [{ field: 'name' }] },
    { fields: [{ field: 'meaning' }] }
  ],
  cards
};

export default theme;
