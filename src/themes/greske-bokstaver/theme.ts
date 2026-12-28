import type { Theme } from '../../types';
import { cards } from './data';

const theme: Theme = {
  id: 'greske-bokstaver',
  title: 'Greske bokstaver',
  description: 'Lær de 24 bokstavene fra alfa til omega. Kjenn igjen store og små tegn, og se hvordan de brukes i språk og vitenskap.',
  emoji: 'Ω',
  image: './themes/greske-bokstaver/pingu.png',
  defaultModeId: 'tegn',
  modes: [
    { id: 'tegn', label: 'Stor og liten bokstav → navn', promptFields: ['pair'], answerFields: ['name'], order: 'random' },
    { id: 'navn', label: 'Navn → stor og liten bokstav', promptFields: ['name'], answerFields: ['pair'], order: 'random' },
    { id: 'stor', label: 'Stor bokstav → navn', promptFields: ['upper'], answerFields: ['name'], order: 'random' },
    { id: 'liten', label: 'Liten bokstav → navn', promptFields: ['lower'], answerFields: ['name'], order: 'random' }
  ],
  filters: [['kind', 'Bokstavtype'], ['half', 'Del av alfabetet']].map(([field, label]) => ({
    field, label, options: [...new Set(cards.map(c => c.values[field]))].map(value => ({ value, label: value }))
  })),
  identityLevels: [
    { prominent: true, fields: [{ field: 'pair' }, { field: 'name' }] },
    { fields: [{ field: 'position', label: 'Plass' }, { field: 'kind' }] },
    { fields: [{ field: 'sound', label: 'Nygresk lyd' }] }
  ],
  cards
};

export default theme;

