import type { Theme } from '../../types';
import { cards } from './data';

function filter(field: string, label: string) {
  const options = [...new Set(cards.map(card => card.values[field]))]
    .map(value => ({ value, label: value }));
  return { field, label, options };
}

const theme: Theme = {
  id: 'vikingtid',
  title: 'Merkedager i vikinghistorien',
  description: 'Fra Lindisfarne til Stamford Bridge. Øv på årstall, steder og personer i vikingtiden.',
  emoji: '⛵',
  image: './themes/vikingtid/pingu.png',
  defaultModeId: 'aar',
  modes: [
    { id: 'aar', label: 'Hendelse → årstall', promptFields: ['hendelse'], answerFields: ['aar'], order: 'random' },
    { id: 'hendelse', label: 'Årstall og ledetråd → hendelse', promptFields: ['aar', 'hint'], answerFields: ['hendelse'], order: 'random' },
    { id: 'sted', label: 'Hendelse → sted', promptFields: ['stedSpm'], answerFields: ['sted'], order: 'random' },
    { id: 'person', label: 'Hendelse → person', requiresField: 'person', promptFields: ['personSpm'], answerFields: ['person'], order: 'random' }
  ],
  filters: [
    filter('nivaa', 'Vanskelighetsgrad'),
    filter('region', 'Geografi'),
    filter('type', 'Hendelsestype'),
    filter('periode', 'Århundre')
  ],
  identityLevels: [
    { prominent: true, fields: [{ field: 'hendelse' }] },
    { fields: [{ field: 'aar' }] }
  ],
  cards
};

export default theme;
