import type { Theme } from '../../types';
import { cards as airports } from './data';

// Samme by skal gi samme svar uansett hvilket flyplasskort som trekkes.
const cards: Theme['cards'] = airports.map(card => {
  const { by } = card.values;
  const flyplasser = airports
    .filter(other => other.values.by === by)
    .map(({ values: { flyplass, kode } }) => {
      const navn = flyplass.startsWith(by + ' ') ? flyplass.slice(by.length + 1) : flyplass;
      return `${navn} (${kode})`;
    })
    .join(' · ');
  return { ...card, values: { ...card.values, flyplasser } };
});

const theme: Theme = {
  id: 'flyplasskoder',
  title: 'Flyplasskoder',
  description: 'Kjenner du de tre bokstavene på bagasjelappen? Øv på 200 IATA-koder fra Norge og resten av verden.',
  emoji: '✈️',
  image: './themes/flyplasskoder/pingu.png',
  defaultModeId: 'kode-flyplass',
  modes: [
    { id: 'kode-flyplass', label: 'Kode → Flyplass', promptFields: ['kode'], answerFields: ['flyplass'], order: 'random' },
    { id: 'flyplass-kode', label: 'Flyplass → Kode', promptFields: ['flyplass'], answerFields: ['kode'], order: 'random' },
    { id: 'kode-by', label: 'Kode → By eller sted', promptFields: ['kode'], answerFields: ['by'], order: 'random' },
    { id: 'by-flyplass', label: 'By → Flyplass', promptFields: ['by'], answerFields: ['flyplasser'], order: 'random' },
  ],
  filters: [['utvalg','Norge eller utlandet'],['verdensdel','Verdensdel'],['land','Land eller område'],['niva','Vanskelighetsgrad']].map(([field,label]) => ({
    field, label, options: [...new Set(cards.map(c => c.values[field]))].sort((a,b) => a.localeCompare(b,'nb')).map(value => ({value,label:value}))
  })),
  identityLevels: [
    { prominent: true, fields: [{ field: 'kode' }] },
    { fields: [{ field: 'flyplass' }] },
    { fields: [{ field: 'land' }] },
  ],
  cards,
};

export default theme;
