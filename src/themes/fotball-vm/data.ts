import type { ThemeCard } from '../../types';

const tournaments = [
  ["1930","Uruguay","Uruguay","Argentina","USA","4–2","Guillermo Stábile (8)","Argentina ledet 2–1 ved pause. Etter sidebyttet scoret Uruguay tre ganger. Héctor Castro satte punktum rett før slutt.",""],
  ["1934","Italia","Italia","Tsjekkoslovakia","Tyskland","2–1 e.e.o.","Oldřich Nejedlý (5)","Italia var ti minutter unna å tape på hjemmebane. Raimundo Orsi utlignet i det 81. minutt. Angelo Schiavio trengte bare fem minutter av ekstraomgangene på å avgjøre.","3–2 mot Østerrike"],
  ["1938","Frankrike","Italia","Ungarn","Brasil","4–2","Leônidas (7)","Italia fordelte de fire finalemålene likt mellom to spillere. Gino Colaussi åpnet scoringen og satte inn 3–1. Silvio Piola sto for både 2–1 og 4–2.","4–2 mot Sverige"],
  ["1950","Brasil","Uruguay","Brasil","Sverige","2–1","Ademir","Fire lag spilte om tittelen i en sluttgruppe. Brasil trengte bare uavgjort og tok ledelsen. Uruguay snudde kampen da Juan Schiaffino utlignet og Alcides Ghiggia satte inn seiersmålet.",""],
  ["1954","Sveits","Vest-Tyskland","Ungarn","Østerrike","3–2","Sándor Kocsis (11)","Ungarn slo Vest-Tyskland 8–3 i gruppespillet. Etter ni minutter av finalen ledet ungarerne allerede 2–0. Helmut Rahn sørget både for utligningen og for at revansjen ble fullført.","3–1 mot Uruguay"],
  ["1958","Sverige","Brasil","Sverige","Frankrike","5–2","Just Fontaine (13)","Sverige tok ledelsen på hjemmebane etter bare fire minutter. Vavá svarte med to mål før pause. Etter pause scoret også Pelé to ganger, det siste helt på tampen.","6–3 mot Vest-Tyskland"],
  ["1962","Chile","Brasil","Tsjekkoslovakia","Chile","3–1","Flórián Albert, Garrincha, Valentin Ivanov, Dražan Jerković, Leonel Sánchez og Vavá (4 hver)","I gruppespillet klarte ingen av finalistene å score mot hverandre. I finalen ga Josef Masopust Tsjekkoslovakia ledelsen. Bare to minutter senere utlignet Amarildo, før Brasil dro fra i andre omgang.","1–0 mot Jugoslavia"],
  ["1966","England","England","Vest-Tyskland","Portugal","4–2 e.e.o.","Eusébio (9)","Geoff Hurst hadde bare ett mål i finalen da ordinær tid var ute. Wolfgang Weber hadde akkurat utlignet for Vest-Tyskland. I ekstraomgangene scoret Hurst to ganger til og fullførte sitt hattrick.","2–1 mot Sovjetunionen"],
  ["1970","Mexico","Brasil","Italia","Vest-Tyskland","4–1","Gerd Müller (10)","Brasil og Italia hadde to VM-titler hver før avspark. Ved pause sto det fremdeles likt. Tre brasilianske mål i andre omgang gjorde Brasil til det første laget med tre gull.","1–0 mot Uruguay"],
  ["1974","Vest-Tyskland","Vest-Tyskland","Nederland","Polen","2–1","Grzegorz Lato (7)","Begge lag åpnet målkontoen fra straffemerket. Johan Neeskens scoret først, så utlignet Paul Breitner. Gerd Müller avgjorde før pause med finalens eneste spillemål.","1–0 mot Brasil"],
  ["1978","Argentina","Argentina","Nederland","Brasil","3–1 e.e.o.","Mario Kempes (6)","Dick Nanninga ga Nederland nytt håp med en sen utligning. Mario Kempes, som hadde åpnet scoringen, slo til igjen i ekstraomgangene. Daniel Bertoni punkterte kampen fem minutter før slutt.","2–1 mot Italia"],
  ["1982","Spania","Italia","Vest-Tyskland","Polen","3–1","Paolo Rossi (6)","Italia spilte uavgjort i alle de tre første kampene. Så slo laget både Argentina og Brasil i neste gruppespill. Paolo Rossi scoret alle Italias tre mål mot Brasil og åpnet også scoringen i finalen.","3–2 mot Frankrike"],
  ["1986","Mexico","Argentina","Vest-Tyskland","Frankrike","3–2","Gary Lineker (6)","Argentina ledet 2–0 med under tjue minutter igjen. Vest-Tyskland hentet inn forspranget på åtte minutter. Tre minutter etter utligningen sendte Jorge Burruchaga Argentina tilbake i ledelsen.","4–2 mot Belgia etter ekstraomganger"],
  ["1990","Italia","Vest-Tyskland","Argentina","Italia","1–0","Salvatore Schillaci (6)","De samme lagene hadde spilt en femmålsfinale fire år tidligere. Nå gikk det 85 minutter før det første målet kom. Andreas Brehme avgjorde fra straffemerket og ga Vest-Tyskland revansj.","2–1 mot England"],
  ["1994","USA","Brasil","Italia","Sverige","0–0 e.e.o. (3–2 på straffer)","Oleg Salenko og Hristo Stoitsjkov (6 hver)","Begge lag mislyktes på sitt første forsøk i straffesparkkonkurransen. Dunga satte Brasil i ledelsen 3–2. Da Roberto Baggio skjøt over, slapp Brasil å ta sitt siste spark.","4–0 mot Bulgaria"],
  ["1998","Frankrike","Frankrike","Brasil","Kroatia","3–0","Davor Šuker (6)","Zinédine Zidane sendte Frankrike foran etter 27 minutter. Rett før pause doblet han ledelsen. Brasil jaktet på en redusering, men kampens siste mål kom i motsatt ende ved Emmanuel Petit.","2–1 mot Nederland"],
  ["2002","Japan og Sør-Korea","Brasil","Tyskland","Tyrkia","2–0","Ronaldo (8)","Ronaldo var også på banen da Brasil tapte finalen i 1998. Fire år senere sto det fortsatt målløst etter en time. Så scoret han begge finalemålene i løpet av tolv minutter.","3–2 mot Sør-Korea"],
  ["2006","Tyskland","Italia","Frankrike","Tyskland","1–1 e.e.o. (5–3 på straffer)","Miroslav Klose (5)","Zinédine Zidane ga Frankrike ledelsen på straffe. Marco Materazzi utlignet og scoret også i straffesparkkonkurransen. Mens David Trezeguet traff tverrliggeren, satte Italia alle fem forsøkene i mål.","3–1 mot Portugal"],
  ["2010","Sør-Afrika","Spania","Nederland","Tyskland","1–0 e.e.o.","Diego Forlán, Thomas Müller, Wesley Sneijder og David Villa (5 hver)","Spania åpnet med tap mot Sveits. Fra åttedelsfinalen til og med finalen vant spanjolene fire ganger på rad med 1–0. Det siste målet kom først i det 116. minutt ved Andrés Iniesta.","3–2 mot Uruguay"],
  ["2014","Brasil","Tyskland","Argentina","Nederland","1–0 e.e.o.","James Rodríguez (6)","Tyskland scoret sju ganger mot Brasil i semifinalen. I finalen gikk hele den ordinære spilletiden uten mål. Innbytteren Mario Götze avgjorde da det gjensto sju minutter av ekstraomgangene.","3–0 mot Brasil"],
  ["2018","Russland","Frankrike","Kroatia","Belgia","4–2","Harry Kane (6)","Mario Mandžukić scoret både det første og det siste målet i finalen. Det første var et selvmål som ga Frankrike ledelsen. Det siste var en redusering for Kroatia.","2–0 mot England"],
  ["2022","Qatar","Argentina","Frankrike","Kroatia","3–3 e.e.o. (4–2 på straffer)","Kylian Mbappé (8)","Kylian Mbappé utlignet to ganger, først til 2–2 og så til 3–3. Han scoret også på Frankrikes første forsøk i straffesparkkonkurransen. Likevel var det Argentinas Gonzalo Montiel som fikk avgjøre.","2–1 mot Marokko"],
  ["2026","Canada, Mexico og USA","Spania","Argentina","England","1–0 e.e.o.","Kylian Mbappé (10)","Spania vant sin første VM-finale i 2010 på et mål i ekstraomgangene. Mot Argentina gjentok historien seg. Ferran Torres kom inn fra benken og avgjorde i det 106. minutt.","6–4 mot Frankrike"],
];

const titles = new Map<string, number>();
export const cards: ThemeCard[] = tournaments.map(([year, host, gold, silver, bronze, result, scorer, story, playoff]) => {
  const team = gold === 'Vest-Tyskland' ? 'Tyskland' : gold;
  const count = (titles.get(team) ?? 0) + 1;
  titles.set(team, count);
  const period = year < '1966' ? '1930–1962' : year < '1998' ? '1966–1994' : '1998–2026';
  const continent = ['Uruguay', 'Brasil', 'Argentina'].includes(gold) ? 'Sør-Amerika' : 'Europa';
  const match = (year === '1950' ? 'Avgjørende kamp' : 'Finale') + ' · ' + result.replace('e.e.o.', 'etter ekstraomganger');
  return {
    id: 'vm-' + year,
    values: { year, host, gold, silver, bronze, match, scorer, period, continent },
    fasit: ['gold', 'silver', 'bronze', 'year', 'host', 'match', 'scorer'],
    facts: [
      'Dette var ' + team + 's ' + ['','første','andre','tredje','fjerde','femte'][count] + ' VM-gull.',
      year === '1930' ? 'Begge semifinalene endte 6–1. USA er rangert som nummer tre uten bronsekamp.'
        : year === '1950' ? 'Sverige sikret tredjeplassen med 3–1 mot Spania i sluttgruppen.'
        : bronze + ' vant bronsekampen ' + playoff + '.',
    ],
    trivia: [story],
  };
});


