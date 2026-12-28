import type { Theme } from '../../types';
import { cards } from './data';

const theme: Theme = {
  id: 'andeby',
  title: 'Figurer i Andeby',
  emoji: '🦆',
  description: 'Hvem er hvem i Andeby? Kjenn igjen figurer fra Donald Duck & Co på særtrekk, slektskap og engelske navn.',
  image: './themes/andeby/pingu.png',
  defaultModeId: 'hint-navn',
  modes: [
    { id: 'hint-navn', label: 'Ledetråd → norsk navn', promptFields: ['hint'], answerFields: ['navn'], order: 'random' },
    { id: 'en-no', label: 'Engelsk → norsk navn', promptFields: ['engelsk'], answerFields: ['navn'], order: 'random' },
    { id: 'no-en', label: 'Norsk → engelsk navn', promptFields: ['navn'], answerFields: ['engelsk'], order: 'random' },
    { id: 'navn-rolle', label: 'Norsk navn → kjennetegn og rolle', promptFields: ['navn'], answerFields: ['rolle'], order: 'random' }
  ],
  filters: [
    ['nivå', 'Kjennskap', 'Velkjente', 'Mindre kjente', 'Ekspertnivå'],
    ['gruppe', 'Gruppe', 'Familie', 'Venner', 'Skurker', 'Øvrige'],
    ['type', 'Figurtype', 'Ender', 'Hunder', 'Andre']
  ].map(([field, label, ...items]) => ({ field, label, options: items.map(value => ({ value, label: value })) })),
  identityLevels: [
    { prominent: true, fields: [{ field: 'navn' }] },
    { fields: [{ field: 'engelsk', label: 'Engelsk' }] },
    { fields: [{ field: 'rolle' }] }
  ],
  cards
};

export default theme;

