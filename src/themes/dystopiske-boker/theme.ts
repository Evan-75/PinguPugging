import type { Theme } from '../../types';
import { cards } from './data';

const theme: Theme = {
  id: 'dystopiske-boker',
  title: 'Dystopiske bøker',
  description: 'Fra overvåkede samfunn til verdener etter katastrofen. Kjenn igjen 50 bøker på personer og handling, eller øv på forfattere og utgivelsesår.',
  emoji: '📚',
  image: './themes/dystopiske-boker/pingu.png',
  defaultModeId: 'forfatter',
  modes: [
    { id: 'forfatter', label: 'Boktittel → forfatter', promptFields: ['title'], answerFields: ['author'], order: 'random' },
    { id: 'handling', label: 'Handling → boktittel', promptFields: ['plot'], answerFields: ['title'], order: 'random' },
    { id: 'person', label: 'Personer → boktittel', promptFields: ['person'], answerFields: ['title'], order: 'random' },
    { id: 'aar', label: 'Boktittel → første utgivelsesår', promptFields: ['title'], answerFields: ['year'], order: 'random' },
  ],
  filters: [['period', 'Utgivelsesperiode'], ['audience', 'Målgruppe'], ['category', 'Type dystopi']].map(([field, label]) => ({
    field, label, options: [...new Set(cards.map(card => card.values[field]))].map(value => ({ value, label: value }))
  })),
  identityLevels: [
    { prominent: true, fields: [{ field: 'title' }] },
    { fields: [{ field: 'author' }, { field: 'year', label: 'Først utgitt' }] },
    { fields: [{ field: 'original', label: 'Originaltittel' }] },
    { fields: [{ field: 'plot', label: 'Handling' }] }
  ],
  cards
};

export default theme;
