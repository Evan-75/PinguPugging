import { readFileSync, writeFileSync } from 'node:fs';

const source = readFileSync(new URL('../src/themes/periodic/data.ts', import.meta.url), 'utf8');
const elements = JSON.parse(source.slice(source.indexOf('['), source.lastIndexOf(']') + 1));
const rows = elements.map((element) => ({
  number: element.nr,
  name: element.navn,
  facts: element.fakta?.length ?? 0,
  trivia: element.trivia?.length ?? 0
}));
const incomplete = rows.filter((row) => row.facts < 10 || row.trivia < 5);
const report = [
  '# Innholdsoversikt for periodesystemet',
  '',
  'Oversikten teller opplysninger i den opprinnelige datalisten. Appen supplerer korte fakta med opplysninger fra grunnstoffets felt.',
  '',
  `Grunnstoffer: ${rows.length}. Kort med under fem triviaopplysninger: ${rows.filter((row) => row.trivia < 5).length}.`,
  '',
  '| Nummer | Grunnstoff | Fakta i kilden | Trivia i kilden |',
  '| --- | --- | --- | --- |',
  ...incomplete.map((row) => `| ${row.number} | ${row.name} | ${row.facts} | ${row.trivia} |`),
  ''
].join('\n');
writeFileSync(new URL('../PERIODIC_CONTENT_REPORT.md', import.meta.url), report);
console.log(`Skrev innholdsoversikt for ${rows.length} grunnstoffer.`);
