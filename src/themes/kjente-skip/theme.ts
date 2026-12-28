import type { Theme } from '../../types';
import { cards } from './data';

const theme: Theme = {
  id: 'kjente-skip',
  title: 'Kjente skip og båter',
  description: 'Fra vikingskip til sjørøverskuter. Kjenn igjen virkelige og fiktive fartøy på reisen, mannskapet eller hendelsen.',
  emoji: '⛵',
  image: './themes/kjente-skip/pingu.png',
  defaultModeId: 'navn',
  modes: [
    ['navn', 'Ledetråd → navn', 'clue', 'name'],
    ['kjent', 'Navn → kjent for', 'name', 'clue'],
    ['opphav', 'Navn → land eller verk', 'name', 'origin'],
    ['type', 'Navn → fartøytype', 'name', 'kind']
  ].map(([id,label,prompt,answer]) => ({
    id, label, promptFields: [prompt], answerFields: [answer], order: 'random' as const
  })),
  filters: [['reality','Virkelig eller fiktivt'],['kind','Fartøytype'],['period','Periode'],['link','Tilknytning']].map(([field,label]) => ({
    field, label, options: [...new Set(cards.map(c => c.values[field]))].map(value => ({value,label:value}))
  })),
  identityLevels: [
    { prominent: true, fields: [{field:'name'}] },
    { fields: [{field:'kind'},{field:'origin',label:'Land eller verk'}] },
    { fields: [{field:'clue',label:'Kjent for'}] }
  ],
  cards
};
export default theme;