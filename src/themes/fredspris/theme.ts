import type { Theme } from '../../types';
import { cards } from './data';

function options(field: string) {
  return [...new Set(cards.map(card => card.values[field]))].filter(Boolean)
    .sort((a,b) => a.localeCompare(b, 'nb')).map(value => ({ value, label: value }));
}

const theme: Theme = {
  id: 'fredspris',
  title: 'Nobels fredspris',
  emoji: '🕊️',
  description: 'Hvem fikk fredsprisen? Øv på personer og organisasjoner fra 1901 til 2026. Ved delte priser viser årsquizen alle vinnerne.',
  image: './themes/fredspris/pingu.png',
  defaultModeId: 'pris',
  modes: [
    { id: 'pris', label: 'År og ledetråd → vinner', promptFields: ['år','hint'], answerFields: ['navn'], order: 'random' },
    { id: 'tid', label: 'Vinner → alle prisår', promptFields: ['navn'], answerFields: ['prisår'], order: 'random' },
    { id: 'hint', label: 'Ledetråd → vinner', promptFields: ['hint'], answerFields: ['navn'], order: 'random' },
    { id: 'alle', label: 'År → alle vinnere', promptFields: ['år'], answerFields: ['vinnere'], order: 'random' },
  ],
  filters: [
    { field: 'tiår', label: 'Tiår', options: options('tiår') },
    { field: 'type', label: 'Mottaker', options: options('type') },
    { field: 'verdensdel', label: 'Verdensdel ved fødsel eller stiftelse', options: options('verdensdel') },
    { field: 'deling', label: 'Tildeling', options: options('deling') },
    { field: 'kjønn', label: 'Kjønn (personer)', options: options('kjønn') },
  ],
  cards,
};
export default theme;
