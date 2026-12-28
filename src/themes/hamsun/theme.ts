import type { Theme } from '../../types';
import { cards } from './data';

const theme: Theme = {
  id: 'hamsun',
  title: 'Bøker av Knut Hamsun',
  description: 'Kjenn igjen 39 bøker fra 1877 til 1949 på handling, personer og motiver. Øv på hele utvalget eller start med åtte hovedverk.',
  image: './themes/hamsun/pingu.png',
  emoji: '📖',
  defaultModeId: 'handling',
  modes: [
    { id: 'handling', label: 'Handling eller innhold → boktittel', promptFields: ['plot'], answerFields: ['title'], order: 'random' },
    { id: 'aar', label: 'Boktittel → utgivelsesår', promptFields: ['title'], answerFields: ['year'], order: 'random' },
    { id: 'bok', label: 'Boktittel → handling eller innhold', promptFields: ['title'], answerFields: ['plot'], order: 'random' },
    { id: 'person', label: 'Person eller kjennetegn → boktittel', promptFields: ['person'], answerFields: ['title'], order: 'random' }
  ],
  filters: [['selection', 'Utvalg'], ['genre', 'Sjanger'], ['period', 'Utgivelsesperiode']].map(([field, label]) => ({
    field, label, options: [...new Set(cards.map(card => card.values[field]))].sort().map(value => ({ value, label: value }))
  })),
  identityLevels: [
    { prominent: true, fields: [{ field: 'title' }] },
    { fields: [{ field: 'genre' }, { field: 'year', label: 'Første bokutgave' }] },
    { fields: [{ field: 'plot', label: 'Innhold' }] }
  ],
  cards
};

export default theme;
