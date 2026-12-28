import type { ThemeCard } from '../../types';

const rows = [
  ['Monarki', 'En konge, dronning eller keiser er statsoverhode.', 'I 1905 valgte Stortinget en dansk prins til norsk konge. Hvilken statsform beholdt Norge?', 'Grunnleggende', 'Politisk styre',
    'Gresk monos betyr «alene».', 'Tittelen kan også være tsar.', 'En konge kan velges. Det skjedde i Norge i 1905. Etter en folkeavstemning valgte Stortinget prins Carl, som tok navnet Haakon VII.'],
  ['Oligarki', 'En liten krets har den reelle makten. Antallet er ikke fastsatt.', 'Ved kuppet i Athen i 411 fvt. overtok en liten gruppe makten fra folkestyret. Hva kalles fåmannsvelde?', 'Grunnleggende', 'Politisk styre',
    'Gresk oligos betyr «få».', 'Ordet kan også beskrive hvem som styrer en organisasjon.', 'Athen forbindes ofte med demokrati. I 411 fvt. ble folkestyret utfordret av et kupp. Blant dem som forsvarte demokratiet, var feltherren Thrasybulos.'],
  ['Anarki', 'Det finnes ingen overordnet statsmakt.', 'Stater kan inngå avtaler, men har ingen felles verdensregjering over seg. Hva kalles denne tilstanden i internasjonal politikk?', 'Grunnleggende', 'Politisk styre',
    'Gresk anarkhos betyr «uten hersker».', 'Frivillige sammenslutninger kan organisere oppgaver uten en sentral regjering.', 'I dagligtalen kan ordet bety kaos. I internasjonal politikk handler det om hvem som står over statene. Selv når to land samarbeider fredelig, kan forholdet mellom dem beskrives med dette ordet.'],
  ['Diarki', 'To personer deler den øverste lederrollen.', 'I Sparta regjerte to arvekonger samtidig. Hvilket begrep angir antallet konger?', 'Viderekomne', 'Politisk styre',
    'Forstavelsen di- betyr «to».', 'Tomannsstyre er et norsk ord for samme ordning.', 'I Sparta kunne to personer med rette kalle seg konge samtidig. Begge hadde arvet stillingen. Dobbeltkongedømmet skilte Sparta fra andre greske bystater.'],
  ['Tetrarki', 'Fire herskere deler styret, gjerne med ulik rang.', 'Diokletian lot to seniorkeisere og to juniorkeisere styre Romerriket. Hva het ordningen?', 'Viderekomne', 'Politisk styre',
    'Gresk tetra- betyr «fire».', 'De to øverste hadde tittelen Augustus.', 'Diokletians ordning skulle også avklare hvem som skulle overta. Hver av de to yngre herskerne hadde tittelen Caesar. De var utpekt som etterfølgere til de to seniorkeiserne.'],
  ['Heptarki', 'Tradisjonell betegnelse på en gruppe på sju kongeriker.', 'Eldre historikere delte det angelsaksiske England inn i sju små kongeriker. Hva kalte de denne inndelingen?', 'Viderekomne', 'Politisk styre',
    'Gresk hepta betyr «sju».', 'Ordet kan også bety sjumannsstyre.', 'Et kart med sju riker gir et ryddig bilde av England. Problemet er at antallet riker endret seg. Derfor har historikere gått bort fra den gamle inndelingen.'],
  ['Hierarki', 'Et system der posisjoner er rangert over og under hverandre.', 'I kirken ble geistlige ordnet etter rang. Hva kalles en slik rangordning også utenfor kirken?', 'Grunnleggende', 'Samfunnsstruktur',
    'Gresk hieros betyr «hellig».', 'Militære grader er et eksempel på en slik rangordning.', 'Ordet har røtter i religiøst språk. Det ble brukt om den kirkelige rangordningen. I dag kan du tegne et slikt system ved å plassere sjefen øverst og avdelingslederne på nivået under.'],
  ['Patriarkat', 'Samfunnsordning der menn som gruppe har den dominerende makten.', 'I den romerske familien rådde husfaren over familiens formue. Hvilket begrep beskriver et slikt mannsdominert maktmønster?', 'Grunnleggende', 'Samfunnsstruktur',
    'Forstavelsen patri- viser til far.', 'I antropologi kan ordet vise til en familie styrt av den eldste mannen.', 'Pater familias kan oversettes med «familiefar». I romersk rett innebar rollen mer enn slektskap. Husfaren hadde også råderett over familiens samlede formue.'],
  ['Matriarkat', 'Samfunnsordning der kvinner som gruppe har den dominerende makten.', 'Bachofen mente at kvinner en gang hadde styrt samfunnet før menn overtok. Hva kalte han det antatte kvinnestyret?', 'Viderekomne', 'Samfunnsstruktur',
    'Matri- kommer av latin mater, «mor».', 'At slektskap regnes gjennom moren, sier i seg selv ikke hvem som styrer.', 'Den sveitsiske juristen Johann Jakob Bachofen forsøkte å forklare hvordan familien hadde utviklet seg. Han plasserte kvinnestyre før mannsstyre i sin modell. Dette var en teori om fortiden, ingen påvist utviklingslov.']
];

export const cards: ThemeCard[] = rows.map(([name, meaning, example, level, kind, root, fact, story]) => ({
  id: name.toLowerCase(), values: { name, meaning, example, level, kind, root },
  fasit: ['name', 'meaning'], facts: [root, fact], trivia: [story]
}));

