import type { Theme, QuizMode } from '../../types';
import { cards } from './data';

function mode(prompt: string, answer: string, label: string): QuizMode {
  return { id: prompt + '-' + answer, promptFields: [prompt], answerFields: [answer], label, order: 'random' };
}

function filter(field: string, label: string) {
  const values = [...new Set(cards.map(card => card.values[field]))];
  if (field === 'slekt') values.sort((a, b) => a.localeCompare(b, 'nb'));
  return { field, label, options: values.map(value => ({ value, label: value })) };
}

const theme: Theme = {
  id: 'norske-konger',
  title: 'Norske konger',
  description: 'Kjenn igjen norske regenter på regjeringstid og historiske spor, fra vikingtiden til i dag.',
  emoji: '👑',
  image: './themes/norske-konger/pingu.png',
  defaultModeId: 'periode-navn',
  modes: [
    mode('periode', 'navn', 'Regjeringstid → navn'),
    mode('navn', 'periode', 'Navn → regjeringstid'),
    mode('hint', 'navn', 'Ledetråd → navn'),
    mode('navn', 'slekt', 'Navn → kongeslekt eller parti')
  ],
  filters: [filter('epoke', 'Periode ved tiltredelse'), filter('slekt', 'Kongeslekt eller parti')],
  identityLevels: [
    { prominent: true, fields: [{ field: 'navn' }] },
    { fields: [{ field: 'tilnavn', label: 'Tilnavn' }] },
    { fields: [{ field: 'annet', label: 'Også kjent som' }] },
    { fields: [{ field: 'periode' }] },
    { fields: [{ field: 'slekt' }] }
  ],
  cards
};

export default theme;
