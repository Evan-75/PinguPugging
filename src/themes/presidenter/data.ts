import type { ThemeCard } from '../../types';

function visÅr(datoer: string): string {
  return datoer.split(', ').map(periode => {
    const [fra, til] = periode.replace(/\d+\.\d+\./g, '').split('–');
    return fra === til ? fra : fra + '–' + til;
  }).join(', ');
}

const presidenter: ThemeCard[] = [
  {
    id: '01-washington',
    values: {
      navn: 'George Washington', nummer: '1', parti: 'Partiløs',
      periode: '30.4.1789–4.3.1797', epoke: 'Den unge republikken (1789–1828)',
      hint: 'Ledet kolonienes hær under den amerikanske uavhengighetskrigen',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Washington arbeidet som landmåler i Virginia.',
      'Han deltok på grunnlovskonventet i Philadelphia i 1787.',
      'John Adams var visepresident i begge periodene hans.',
    ],
    trivia: [
      'Da George var elleve år, døde faren. Dermed forsvant også utsiktene til høyere utdanning. Storebroren Lawrence ble en viktig læremester i årene som fulgte.',
    ],
  },
  {
    id: '02-adams',
    values: {
      navn: 'John Adams', nummer: '2', parti: 'Føderalistpartiet',
      periode: '4.3.1797–4.3.1801', epoke: 'Den unge republikken (1789–1828)',
      hint: 'USAs første visepresident',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Adams arbeidet som diplomat i Europa fra 1778 til 1788.',
      'Han undertegnet de omstridte lovene kjent som Alien and Sedition Acts.',
      'Sønnen John Quincy Adams ble senere president.',
    ],
    trivia: [
      'Ved valget i 1796 var Thomas Jefferson en av Adams’ rivaler. Likevel ble Jefferson visepresident da Adams vant. Fire år senere møttes de igjen i presidentvalget, og da var det Jefferson som vant.',
    ],
  },
  {
    id: '03-jefferson',
    values: {
      navn: 'Thomas Jefferson', nummer: '3', parti: 'Det demokratisk-republikanske partiet',
      periode: '4.3.1801–4.3.1809', epoke: 'Den unge republikken (1789–1828)',
      hint: 'Hovedforfatteren av uavhengighetserklæringen',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Jefferson var guvernør i Virginia under uavhengighetskrigen.',
      'Han var USAs diplomatiske utsending i Frankrike.',
      'Han ga klarsignal til Lewis og Clarks ekspedisjon vestover.',
    ],
    trivia: [
      'I 1803 betalte USA Frankrike 15 millioner dollar for Louisiana. Området var langt større enn delstaten som bærer navnet i dag. Med ett kjøp ble USA omtrent dobbelt så stort.',
    ],
  },
  {
    id: '04-madison',
    values: {
      navn: 'James Madison', nummer: '4', parti: 'Det demokratisk-republikanske partiet',
      periode: '4.3.1809–4.3.1817', epoke: 'Den unge republikken (1789–1828)',
      hint: 'President da USA gikk til krig mot Storbritannia i 1812',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Madison samarbeidet tett med Thomas Jefferson om å organisere politisk motstand mot føderalistene.',
      'Han var med på grunnlovskonventet i 1787.',
      'Han fikk tilnavnet «grunnlovens far».',
    ],
    trivia: [
      'Madison foreslo en rekke tillegg til USAs nye grunnlov. Ti av dem ble vedtatt og fikk fellesnavnet Bill of Rights. Mannen som hadde vært med på å utforme grunnloven, ble dermed også sentral i den første endringen av den.',
    ],
  },
  {
    id: '05-monroe',
    values: {
      navn: 'James Monroe', nummer: '5', parti: 'Det demokratisk-republikanske partiet',
      periode: '4.3.1817–4.3.1825', epoke: 'Den unge republikken (1789–1828)',
      hint: 'Advarte i 1823 europeiske makter mot ny kolonisering i Amerika',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Monroe studerte jus under Thomas Jefferson.',
      'Han var spesialutsending til Spania i 1805.',
      'Som ung kjempet han mot britene under uavhengighetskrigen.',
    ],
    trivia: [
      'Florida var spansk da Andrew Jackson i 1818 rykket inn med amerikanske soldater. Felttoget viste hvor vanskelig det var for Spania å kontrollere området. Monroes regjering brukte situasjonen til å presse fram en avtale om å overta Florida.',
    ],
  },
  {
    id: '06-jqadams',
    values: {
      navn: 'John Quincy Adams', nummer: '6', parti: 'Det demokratisk-republikanske partiet',
      periode: '4.3.1825–4.3.1829', epoke: 'Den unge republikken (1789–1828)',
      hint: 'Første presidentsønn som selv ble president',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Som tenåring arbeidet Adams som oversetter for en amerikansk diplomat i St. Petersburg.',
      'Han representerte senere USA i Preussen.',
      'Han var utenriksminister under James Monroe.',
    ],
    trivia: [
      'Ingen fikk flertall blant valgmennene i 1824. Representantenes hus måtte derfor velge president, og lederen Henry Clay støttet Adams. Da Adams deretter gjorde Clay til utenriksminister, vakte det mistanke om en avtale mellom dem.',
    ],
  },
  {
    id: '07-jackson',
    values: {
      navn: 'Andrew Jackson', nummer: '7', parti: 'Demokratene',
      periode: '4.3.1829–4.3.1837', epoke: 'Ekspansjon og splittelse (1829–1860)',
      hint: 'Generalen som slo britene ved New Orleans i 1815',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Jackson ledet et felttog inn i spansk Florida i 1818.',
      'Han gikk til politisk kamp mot USAs andre nasjonalbank.',
      'I 1830 forsvarte han tvangsflyttingen av urfolk i en melding til Kongressen.',
    ],
    trivia: [
      'Jackson fikk flere valgmannsstemmer enn noen annen i 1824. Likevel hadde han ikke flertall, og Representantenes hus valgte John Quincy Adams. Fire år senere beseiret Jackson den sittende presidenten.',
    ],
  },
  {
    id: '08-vanburen',
    values: {
      navn: 'Martin Van Buren', nummer: '8', parti: 'Demokratene',
      periode: '4.3.1837–4.3.1841', epoke: 'Ekspansjon og splittelse (1829–1860)',
      hint: 'Visepresidenten som overtok etter Andrew Jackson ved valget i 1836',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Van Buren bygget opp sin politiske karriere i delstaten New York.',
      'Han spilte en sentral rolle i organiseringen av Det demokratiske partiet.',
      'En økonomisk krise preget store deler av presidenttiden hans.',
    ],
    trivia: [
      'Van Buren fikk prøve flere roller i Jacksons regjering. Først ble han utenriksminister. Ved gjenvalget i 1832 fikk han plass på valglisten som visepresidentkandidat og endte som Jacksons nestkommanderende.',
    ],
  },
  {
    id: '09-harrison',
    values: {
      navn: 'William Henry Harrison', nummer: '9', parti: 'Whigpartiet',
      periode: '4.3.1841–4.4.1841', epoke: 'Ekspansjon og splittelse (1829–1860)',
      hint: 'Seierherren ved Tippecanoe med bare én måned i embetet',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Harrison vant presidentvalget i 1840 mot Martin Van Buren.',
      'Han var den første amerikanske presidenten som døde i embetet.',
      'Barnebarnet Benjamin ble også president.',
    ],
    trivia: [
      'Et slag i 1811 ble valgkampstoff nesten tretti år senere. Harrisons tilhengere brukte navnet Tippecanoe for å minne velgerne om generalens seier. Sanger, slagord og store folkemøter bidro til å gjøre valgkampen i 1840 til et massearrangement.',
    ],
  },
  {
    id: '10-tyler',
    values: {
      navn: 'John Tyler', nummer: '10', parti: 'Whigpartiet',
      periode: '4.4.1841–4.3.1845', epoke: 'Ekspansjon og splittelse (1829–1860)',
      hint: 'Første visepresident som ble president etter et dødsfall',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Tyler arbeidet for at USA skulle innlemme Texas.',
      'Tyler var jurist fra Virginia.',
      'Han ble valgt til visepresident på Whigpartiets liste.',
    ],
    trivia: [
      'Tyler la ned veto mot et lovforslag om å gjenopprette nasjonalbanken. Det fikk hans egne partifeller til å reagere. Whigpartiet ekskluderte ham, og han fortsatte som president uten parti.',
    ],
  },
  {
    id: '11-polk',
    values: {
      navn: 'James K. Polk', nummer: '11', parti: 'Demokratene',
      periode: '4.3.1845–4.3.1849', epoke: 'Ekspansjon og splittelse (1829–1860)',
      hint: 'President under krigen mot Mexico i 1846–1848',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Polk var guvernør i Tennessee før han ble president.',
      'USA og Storbritannia avklarte grensen i Oregon-området i hans presidenttid.',
      'California kom under amerikansk kontroll i hans periode.',
    ],
    trivia: [
      'Polk hadde lovet å nøye seg med én periode. Etter fire år med stor territoriell ekspansjon kunne han ha forsøkt å bli gjenvalgt. Han holdt løftet og overlot embetet til Zachary Taylor.',
    ],
  },
  {
    id: '12-taylor',
    values: {
      navn: 'Zachary Taylor', nummer: '12', parti: 'Whigpartiet',
      periode: '4.3.1849–9.7.1850', epoke: 'Ekspansjon og splittelse (1829–1860)',
      hint: 'Generalen som vant slaget ved Buena Vista',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Taylor hadde en lang karriere i hæren før han gikk inn i politikken.',
      'Han vant presidentvalget i 1848.',
      'Han døde mens Kongressen diskuterte slaveriets framtid i de nye områdene i vest.',
    ],
    trivia: [
      'Ved Buena Vista møtte Taylor en meksikansk styrke ledet av Santa Anna. Amerikanerne var kraftig i undertall, men holdt stand. Seieren gjorde Taylor til en krigshelt og banet vei for presidentkandidaturet.',
    ],
  },
  {
    id: '13-fillmore',
    values: {
      navn: 'Millard Fillmore', nummer: '13', parti: 'Whigpartiet',
      periode: '9.7.1850–4.3.1853', epoke: 'Ekspansjon og splittelse (1829–1860)',
      hint: 'Etterfulgte Zachary Taylor og støttet kompromisset i 1850',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Fillmore gikk i lære hos en tekstilhåndverker som ung.',
      'Han ble valgt til visepresident i 1848.',
      'Han undertegnet en lov som gjorde det lettere å tvinge rømte slaver tilbake til slaveeierne.',
    ],
    trivia: [
      'Fillmore fikk som ung anledning til å gå et halvt år på skole. Læreren Abigail Powers oppmuntret ham til å lese og studere videre. Flere år senere, i 1826, giftet de seg.',
    ],
  },
  {
    id: '14-pierce',
    values: {
      navn: 'Franklin Pierce', nummer: '14', parti: 'Demokratene',
      periode: '4.3.1853–4.3.1857', epoke: 'Ekspansjon og splittelse (1829–1860)',
      hint: 'Støttet Kansas–Nebraska-loven i 1854',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Pierce tjenestegjorde i krigen mot Mexico.',
      'Han representerte New Hampshire i begge kamrene i Kongressen.',
      'Han var allerede valgt inn i Kongressen før han fylte 30 år.',
    ],
    trivia: [
      'Politikken var en del av oppveksten til Pierce. Faren hadde vært guvernør i New Hampshire i to perioder. Sønnen startet i den samme delstatens lovgivende forsamling før han dro til Washington.',
    ],
  },
  {
    id: '15-buchanan',
    values: {
      navn: 'James Buchanan', nummer: '15', parti: 'Demokratene',
      periode: '4.3.1857–4.3.1861', epoke: 'Ekspansjon og splittelse (1829–1860)',
      hint: 'President da sørstatene begynte å bryte ut av unionen i 1860',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Buchanan giftet seg aldri.',
      'Han hadde tilnavnet «Old Buck».',
      'Han overlot presidentembetet til Abraham Lincoln.',
    ],
    trivia: [
      'Kort tid etter at Buchanan tiltrådte, avsa USAs høyesterett dom i Dred Scott-saken. Flertallet mente at svarte etterkommere av mennesker som var ført til USA som slaver, ikke kunne være amerikanske statsborgere. Dommen skjerpet konflikten om slaveriet.',
    ],
  },
  {
    id: '16-lincoln',
    values: {
      navn: 'Abraham Lincoln', nummer: '16', parti: 'Republikanerne',
      periode: '4.3.1861–15.4.1865', epoke: 'Borgerkrig og gjenoppbygging (1861–1896)',
      hint: 'Ledet nordstatene under borgerkrigen og utstedte frigjøringserklæringen',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Lincoln representerte Whigpartiet i delstatsforsamlingen i Illinois.',
      'Han vant presidentvalget i både 1860 og 1864.',
      'I januar 1865 vedtok Kongressen grunnlovstillegget som avskaffet slaveriet.',
    ],
    trivia: [
      'Lincoln hadde to forskjellige visepresidenter. Hannibal Hamlin satt i den første perioden, mens Andrew Johnson overtok i mars 1865. Bare noen uker senere ble Johnson selv president.',
    ],
  },
  {
    id: '17-johnson',
    values: {
      navn: 'Andrew Johnson', nummer: '17', parti: 'Demokratene',
      periode: '15.4.1865–4.3.1869', epoke: 'Borgerkrig og gjenoppbygging (1861–1896)',
      hint: 'Skredderen som overtok etter attentatet på Lincoln',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Johnson etablerte et skredderverksted i Greeneville i Tennessee.',
      'Han ble valgt til visepresident i 1864 på en fellesliste med Lincoln.',
      'Han kom i konflikt med Kongressen om gjenoppbyggingen etter borgerkrigen.',
    ],
    trivia: [
      'I 1868 stilte Representantenes hus Johnson for riksrett. For å avsette presidenten måtte to tredeler av senatorene stemme for domfellelse. Det manglet én stemme.',
    ],
  },
  {
    id: '18-grant',
    values: {
      navn: 'Ulysses S. Grant', nummer: '18', parti: 'Republikanerne',
      periode: '4.3.1869–4.3.1877', epoke: 'Borgerkrig og gjenoppbygging (1861–1896)',
      hint: 'Unionsgeneralen som tok imot Robert E. Lees kapitulasjon',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Grant fikk militærutdanning ved West Point.',
      'Han tvang fram overgivelsen av Vicksburg under borgerkrigen.',
      'Som president arbeidet han for å beskytte svarte amerikaneres borgerrettigheter.',
    ],
    trivia: [
      'Grant var kjent for sitt gode lag med hester. Den ferdigheten tok han med til militærakademiet på West Point. Der utmerket den framtidige generalen seg særlig i ridning.',
    ],
  },
  {
    id: '19-hayes',
    values: {
      navn: 'Rutherford B. Hayes', nummer: '19', parti: 'Republikanerne',
      periode: '4.3.1877–4.3.1881', epoke: 'Borgerkrig og gjenoppbygging (1861–1896)',
      hint: 'Vant det omstridte valget i 1876 etter avgjørelse i en særkommisjon',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Hayes kom fra Ohio.',
      'Han overtok etter Ulysses S. Grant.',
      'De siste føderale styrkene som beskyttet delstatsregjeringer i sør, ble trukket tilbake under Hayes.',
    ],
    trivia: [
      'Samuel Tilden fikk flere stemmer fra velgerne enn Hayes i 1876. Men det var uenighet om hvem som hadde vunnet flere av valgmannsstemmene. En kommisjon oppnevnt av Kongressen ga Hayes akkurat nok til å vinne.',
    ],
  },
  {
    id: '20-garfield',
    values: {
      navn: 'James A. Garfield', nummer: '20', parti: 'Republikanerne',
      periode: '4.3.1881–19.9.1881', epoke: 'Borgerkrig og gjenoppbygging (1861–1896)',
      hint: 'Utsatt for et dødelig attentat bare måneder etter tiltredelsen i 1881',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Garfield overtok etter Rutherford B. Hayes.',
      'Attentatmannen Charles Guiteau hadde forgjeves forsøkt å få en offentlig stilling.',
      'Visepresident Chester A. Arthur overtok da Garfield døde.',
    ],
    trivia: [
      'Garfield måtte selv skaffe penger til utdanningen. Han underviste på deltid og tok arbeid som snekker. Han arbeidet til og med som vaktmester mens han studerte.',
    ],
  },
  {
    id: '21-arthur',
    values: {
      navn: 'Chester A. Arthur', nummer: '21', parti: 'Republikanerne',
      periode: '19.9.1881–4.3.1885', epoke: 'Borgerkrig og gjenoppbygging (1861–1896)',
      hint: 'Tollsjefen fra New York som støttet Pendleton-reformen',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Arthur var advokat før han ble president.',
      'Han ble utnevnt til tollsjef under Ulysses S. Grant.',
      'Han ble valgt til visepresident sammen med James Garfield.',
    ],
    trivia: [
      'Tollkontoret i New York var et sted der politikere kunne belønne støttespillere med jobber. Arthur hadde selv ledet kontoret. Som president støttet han en lov som gjorde kvalifikasjoner viktigere ved en rekke føderale ansettelser.',
    ],
  },
  {
    id: '22-cleveland',
    values: {
      navn: 'Grover Cleveland', nummer: '22 og 24', parti: 'Demokratene',
      periode: '4.3.1885–4.3.1889, 4.3.1893–4.3.1897', epoke: 'Borgerkrig og gjenoppbygging (1861–1896)',
      hint: 'Første president som kom tilbake etter fire år ute av embetet',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Cleveland var borgermester i Buffalo.',
      'Han ble guvernør i New York før han ble president.',
      'Han brukte vetoretten hyppig.',
    ],
    trivia: [
      'I tre presidentvalg på rad sto navnet Cleveland på stemmesedlene. Han vant i 1884, tapte for Benjamin Harrison i 1888 og slo Harrison i 1892. Derfor har samme mann to forskjellige numre i presidentrekken.',
    ],
  },
  {
    id: '23-bharrison',
    values: {
      navn: 'Benjamin Harrison', nummer: '23', parti: 'Republikanerne',
      periode: '4.3.1889–4.3.1893', epoke: 'Borgerkrig og gjenoppbygging (1861–1896)',
      hint: 'Barnebarnet til presidenten som vant ved Tippecanoe',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Harrison representerte Indiana i Senatet.',
      'Han støttet høye tollsatser for å beskytte amerikansk næringsliv.',
      'Han ønsket å modernisere den amerikanske marinen.',
    ],
    trivia: [
      'Harrison hadde samme motstander i begge sine presidentvalg. I 1888 slo han Grover Cleveland og flyttet inn i Det hvite hus. Fire år senere gikk flyttelasset motsatt vei da Cleveland vant omkampen.',
    ],
  },
  {
    id: '25-mckinley',
    values: {
      navn: 'William McKinley', nummer: '25', parti: 'Republikanerne',
      periode: '4.3.1897–14.9.1901', epoke: 'Industrivekst og verdenskrig (1897–1932)',
      hint: 'President under krigen mot Spania i 1898',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'McKinley ga navn til en tollov i 1890.',
      'Han ble gjenvalgt i 1900 med Theodore Roosevelt som visepresidentkandidat.',
      'Han døde etter et attentat i 1901.',
    ],
    trivia: [
      'Krigen mot Spania startet med en konflikt om Cuba. Da krigen var over, hadde USA også skaffet seg kontroll over områder langt unna Cuba. Blant dem var Filippinene og Guam i Stillehavet.',
    ],
  },
  {
    id: '26-roosevelt',
    values: {
      navn: 'Theodore Roosevelt', nummer: '26', parti: 'Republikanerne',
      periode: '14.9.1901–4.3.1909', epoke: 'Industrivekst og verdenskrig (1897–1932)',
      hint: 'Rough Riders-offiseren som sikret USA retten til å bygge Panamakanalen',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Roosevelt overtok etter attentatet på William McKinley.',
      'Naturvern var en av hans politiske hjertesaker.',
      'Han utfordret sin egen etterfølger ved valget i 1912.',
    ],
    trivia: [
      'Roosevelt støttet William Howard Taft som sin etterfølger i 1908. Fire år senere var forholdet så dårlig at Roosevelt stilte mot ham. Splittelsen blant republikanerne åpnet veien for demokraten Woodrow Wilson.',
    ],
  },
  {
    id: '27-taft',
    values: {
      navn: 'William Howard Taft', nummer: '27', parti: 'Republikanerne',
      periode: '4.3.1909–4.3.1913', epoke: 'Industrivekst og verdenskrig (1897–1932)',
      hint: 'Presidenten som senere ble justitiarius i USAs høyesterett',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Taft var generalguvernør på Filippinene.',
      'Han studerte jus i Cincinnati.',
      'Han tapte valget i 1912 mot Woodrow Wilson.',
    ],
    trivia: [
      'Stillingen Taft helst ville ha, var i høyesterett. I stedet havnet han først i Det hvite hus. I 1921, åtte år etter at han gikk av som president, fikk han endelig lede domstolen.',
    ],
  },
  {
    id: '28-wilson',
    values: {
      navn: 'Woodrow Wilson', nummer: '28', parti: 'Demokratene',
      periode: '4.3.1913–4.3.1921', epoke: 'Industrivekst og verdenskrig (1897–1932)',
      hint: 'La fram fjorten punkter for fred i 1918',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'USA gikk inn i første verdenskrig under Wilson.',
      'Han arbeidet for å opprette Folkeforbundet.',
      'Han tok sin første universitetsgrad ved det som nå er Princeton.',
    ],
    trivia: [
      'Wilson reiste rundt for å vinne støtte til fredsavtalen etter første verdenskrig. Underveis måtte han avbryte reisen på grunn av sykdom. Kort tid etter fikk han et alvorlig hjerneslag som preget resten av presidentperioden.',
    ],
  },
  {
    id: '29-harding',
    values: {
      navn: 'Warren G. Harding', nummer: '29', parti: 'Republikanerne',
      periode: '4.3.1921–2.8.1923', epoke: 'Industrivekst og verdenskrig (1897–1932)',
      hint: 'Avisutgiveren som vant valget i 1920 med løfte om en retur til normalen',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Harding kom fra Ohio.',
      'Teapot Dome-skandalen knyttes til hans regjering.',
      'Han døde i embetet i 1923.',
    ],
    trivia: [
      'Før Harding ble rikspolitiker, satset han på en avis som var nær konkurs. Han fikk Marion Star på fote igjen. Som avisutgiver ble han en kjent skikkelse i lokalsamfunnet i Ohio.',
    ],
  },
  {
    id: '30-coolidge',
    values: {
      navn: 'Calvin Coolidge', nummer: '30', parti: 'Republikanerne',
      periode: '2.8.1923–4.3.1929', epoke: 'Industrivekst og verdenskrig (1897–1932)',
      hint: 'Ble tatt i ed som president av sin egen far',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Coolidge var guvernør i Massachusetts.',
      'Han ble landskjent under politistreiken i Boston.',
      'Han var kjent under kallenavnet «Silent Cal».',
    ],
    trivia: [
      'Beskjeden om at Warren Harding var død, kom midt på natten. Coolidges far var fredsdommer og kunne ta sønnen i ed. Etter seremonien gikk den nye presidenten og la seg igjen.',
    ],
  },
  {
    id: '31-hoover',
    values: {
      navn: 'Herbert Hoover', nummer: '31', parti: 'Republikanerne',
      periode: '4.3.1929–4.3.1933', epoke: 'Industrivekst og verdenskrig (1897–1932)',
      hint: 'Gruveingeniøren som var president under børskrakket i 1929',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Hoover studerte geologi ved Stanford.',
      'Han ledet USAs matvareadministrasjon under første verdenskrig.',
      'Han tapte valget i 1932 mot Franklin D. Roosevelt.',
    ],
    trivia: [
      'Hoovers første yrke tok ham langt bort fra amerikansk politikk. Som gruveingeniør reiste han verden rundt for å vurdere gruver. Senere ble evnen til å organisere store prosjekter nyttig da han skulle styre matforsyningen under krigen.',
    ],
  },
  {
    id: '32-fdroosevelt',
    values: {
      navn: 'Franklin D. Roosevelt', nummer: '32', parti: 'Demokratene',
      periode: '4.3.1933–12.4.1945', epoke: 'New Deal og den kalde krigen (1933–1973)',
      hint: 'Vant fire presidentvalg og innførte New Deal',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Franklin D. Roosevelt var guvernør i New York før han ble president.',
      'Han fikk polio som voksen.',
      'Han ledet USA gjennom mesteparten av landets deltakelse i andre verdenskrig.',
    ],
    trivia: [
      'I november 1944 ble Roosevelt valgt for fjerde gang. Denne gangen var Harry S. Truman med på valglisten som visepresident. Da Roosevelt døde i april 1945, hadde Truman bare hatt jobben i knappe tre måneder.',
    ],
  },
  {
    id: '33-truman',
    values: {
      navn: 'Harry S. Truman', nummer: '33', parti: 'Demokratene',
      periode: '12.4.1945–20.1.1953', epoke: 'New Deal og den kalde krigen (1933–1973)',
      hint: 'Tok beslutningen om å bruke atombomben mot Japan i 1945',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Truman kom fra Missouri.',
      'Han overtok da Franklin D. Roosevelt døde.',
      'I 1950 sendte han amerikanske styrker til støtte for Sør-Korea.',
    ],
    trivia: [
      'Da Truman ble president i april 1945, pågikk krigen både i Europa og i Stillehavet. Tyskland kapitulerte måneden etter. Før sommeren var over, hadde også Japan kunngjort at landet ville overgi seg.',
    ],
  },
  {
    id: '34-eisenhower',
    values: {
      navn: 'Dwight D. Eisenhower', nummer: '34', parti: 'Republikanerne',
      periode: '20.1.1953–20.1.1961', epoke: 'New Deal og den kalde krigen (1933–1973)',
      hint: 'De alliertes øverstkommanderende ved landgangen i Normandie',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Eisenhower var utdannet ved West Point.',
      'Han ble den første øverstkommanderende for NATOs styrker i Europa.',
      'Richard Nixon var visepresident i begge periodene.',
    ],
    trivia: [
      'I 1956 fikk Eisenhower gjennomslag for et omfattende amerikansk motorveinett. Veiene skulle binde delstatene sammen. Bilister møter fortsatt navnet Interstate på skiltene langs disse rutene.',
    ],
  },
  {
    id: '35-kennedy',
    values: {
      navn: 'John F. Kennedy', nummer: '35', parti: 'Demokratene',
      periode: '20.1.1961–22.11.1963', epoke: 'New Deal og den kalde krigen (1933–1973)',
      hint: 'President under Cubakrisen i oktober 1962',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Kennedy var den yngste som ble valgt til president i USA.',
      'Han tjenestegjorde i marinen i Stillehavet under andre verdenskrig.',
      'Han satte som mål å sende et menneske til månen før 1960-årene var omme.',
    ],
    trivia: [
      'Kennedy skrev en bestselger mens han ennå studerte ved Harvard. Etter krigstjenesten prøvde han seg som journalist. I 1947 begynte han en ny karriere som medlem av Representantenes hus.',
    ],
  },
  {
    id: '36-lbjohnson',
    values: {
      navn: 'Lyndon B. Johnson', nummer: '36', parti: 'Demokratene',
      periode: '22.11.1963–20.1.1969', epoke: 'New Deal og den kalde krigen (1933–1973)',
      hint: 'Lanserte reformprogrammet Great Society',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Johnson overtok etter attentatet i Dallas i 1963.',
      'Han fikk gjennomslag for helseordningene Medicare og Medicaid.',
      'Vietnamkrigen kom til å prege hans siste år i embetet.',
    ],
    trivia: [
      'Johnson prøvde seg som lærer i Texas før han gjorde karriere i politikken. Flere tiår senere ble utdanning en sentral del av reformprogrammet hans. Gjennom Great Society gikk det føderale penger til amerikanske skoler.',
    ],
  },
  {
    id: '37-nixon',
    values: {
      navn: 'Richard Nixon', nummer: '37', parti: 'Republikanerne',
      periode: '20.1.1969–9.8.1974', epoke: 'New Deal og den kalde krigen (1933–1973)',
      hint: 'Gikk av som følge av Watergate-skandalen',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Nixon var visepresident under Dwight D. Eisenhower.',
      'Han tapte presidentvalget i 1960 mot John F. Kennedy.',
      'Han besøkte Kina som president i 1972.',
    ],
    trivia: [
      'To år etter nederlaget mot Kennedy stilte Nixon til guvernørvalg i California. Han tapte igjen og holdt det han kalte sin siste pressekonferanse. Seks år senere vant han presidentvalget.',
    ],
  },
  {
    id: '38-ford',
    values: {
      navn: 'Gerald Ford', nummer: '38', parti: 'Republikanerne',
      periode: '9.8.1974–20.1.1977', epoke: 'Fra Watergate til i dag (fra 1974)',
      hint: 'Benådet Richard Nixon etter Watergate',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Ford vokste opp i Grand Rapids i Michigan.',
      'Han spilte amerikansk fotball på universitetsnivå.',
      'Han tapte presidentvalget i 1976 mot Jimmy Carter.',
    ],
    trivia: [
      'Da Spiro Agnew trakk seg, ble Ford utpekt til ny visepresident. Året etter trakk også Richard Nixon seg. Ford nådde dermed begge embetene uten å ha stått på en vinnende presidentvalgliste.',
    ],
  },
  {
    id: '39-carter',
    values: {
      navn: 'Jimmy Carter', nummer: '39', parti: 'Demokratene',
      periode: '20.1.1977–20.1.1981', epoke: 'Fra Watergate til i dag (fra 1974)',
      hint: 'Meklet mellom Egypt og Israel på Camp David i 1978',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Carter vokste opp ved Plains i Georgia.',
      'Han gjorde tjeneste i den amerikanske marinen.',
      'Gisselkrisen i Iran preget slutten av presidentperioden hans.',
    ],
    trivia: [
      'Egypts president Anwar Sadat og Israels statsminister Menachem Begin møtte Carter på presidentens landsted. Der forhandlet de fram en ramme for fred mellom landene. Avtalene fikk navn etter møtestedet Camp David.',
    ],
  },
  {
    id: '40-reagan',
    values: {
      navn: 'Ronald Reagan', nummer: '40', parti: 'Republikanerne',
      periode: '20.1.1981–20.1.1989', epoke: 'Fra Watergate til i dag (fra 1974)',
      hint: 'Hollywood-skuespilleren som ble guvernør i California',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Reagan vant presidentvalget i 1980 mot Jimmy Carter.',
      'Han samarbeidet med den sovjetiske lederen Mikhail Gorbatsjov om å bedre forholdet mellom landene.',
      'George H. W. Bush var visepresident i åtte år under Reagan.',
    ],
    trivia: [
      'Før publikum kjente ansiktet til Reagan, kunne de høre stemmen hans på radio. Han kommenterte sport før han gikk over til film. Senere ble han også programleder på TV.',
    ],
  },
  {
    id: '41-bush',
    values: {
      navn: 'George H. W. Bush', nummer: '41', parti: 'Republikanerne',
      periode: '20.1.1989–20.1.1993', epoke: 'Fra Watergate til i dag (fra 1974)',
      hint: 'Tidligere CIA-sjef som ledet USA under frigjøringen av Kuwait',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'George H. W. Bush var pilot i marinen under andre verdenskrig.',
      'Han var visepresident under Ronald Reagan.',
      'Sønnen George W. Bush ble senere president.',
    ],
    trivia: [
      'I 1980 kjempet Bush mot Ronald Reagan om å bli republikanernes presidentkandidat. Reagan vant nominasjonen, men valgte Bush som sin makker. Åtte år senere overtok Bush presidentembetet etter sin tidligere rival.',
    ],
  },
  {
    id: '42-clinton',
    values: {
      navn: 'Bill Clinton', nummer: '42', parti: 'Demokratene',
      periode: '20.1.1993–20.1.2001', epoke: 'Fra Watergate til i dag (fra 1974)',
      hint: 'Guvernøren fra Arkansas som fikk NAFTA inn i amerikansk lov',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Clinton ble født i Hope i Arkansas.',
      'Han vant presidentvalget i 1992 mot George H. W. Bush.',
      'Senatet frikjente ham i riksrettssaken i 1999.',
    ],
    trivia: [
      'Clinton fikk et Rhodes-stipend som førte ham til Oxford i England. Senere vendte han tilbake til hjemstaten Arkansas og gikk inn i politikken. Da han ble guvernør, var han den yngste sittende guvernøren i USA.',
    ],
  },
  {
    id: '43-gwbush',
    values: {
      navn: 'George W. Bush', nummer: '43', parti: 'Republikanerne',
      periode: '20.1.2001–20.1.2009', epoke: 'Fra Watergate til i dag (fra 1974)',
      hint: 'Tidligere medeier i Texas Rangers som var president 11. september 2001',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Bush tjenestegjorde som pilot i Texas Air National Guard.',
      'Han beseiret Ann Richards i guvernørvalget i Texas.',
      'USA invaderte Irak i 2003 under hans ledelse.',
    ],
    trivia: [
      'Faren George H. W. Bush tapte presidentvalget i 1992 mot Bill Clinton. Clinton satt deretter i åtte år. Da han gikk av i 2001, var det sønnen til forgjengeren som overtok.',
    ],
  },
  {
    id: '44-obama',
    values: {
      navn: 'Barack Obama', nummer: '44', parti: 'Demokratene',
      periode: '20.1.2009–20.1.2017', epoke: 'Fra Watergate til i dag (fra 1974)',
      hint: 'USAs første afroamerikanske president',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Obama vokste delvis opp på Hawaii.',
      'Han studerte jus ved Harvard.',
      'Han fikk gjennomslag for en omfattende helsereform i 2010.',
    ],
    trivia: [
      'Obama arbeidet med å organisere lokalsamfunn i Chicago. I 1996 ble han valgt inn i delstatssenatet i Illinois. Senere representerte han samme delstat i Senatet i Washington.',
    ],
  },
  {
    id: '45-trump',
    values: {
      navn: 'Donald Trump', nummer: '45 og 47', parti: 'Republikanerne',
      periode: '20.1.2017–20.1.2021, 20.1.2025–', epoke: 'Fra Watergate til i dag (fra 1974)',
      hint: 'Programlederen fra The Apprentice som vant valgene i 2016 og 2024',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Trump arbeidet med eiendom før han gikk inn i politikken.',
      'Han ble den første amerikanske presidenten som ble stilt for riksrett to ganger.',
      'Trump ble født i Queens i New York.',
    ],
    trivia: [
      'Fra 1893 til 2025 var Grover Cleveland alene om å ha kommet tilbake som president etter en pause. Da Trump tiltrådte på nytt, var det gått 132 år siden Clevelands retur. Begge har derfor to numre i presidentrekken.',
    ],
  },
  {
    id: '46-biden',
    values: {
      navn: 'Joe Biden', nummer: '46', parti: 'Demokratene',
      periode: '20.1.2021–20.1.2025', epoke: 'Fra Watergate til i dag (fra 1974)',
      hint: 'Senatoren fra Delaware som var visepresident under Barack Obama',
    },
    fasit: ['navn', 'periode', 'nummer', 'parti', 'hint'],
    facts: [
      'Biden satt i Senatet i 36 år.',
      'Han vant presidentvalget i 2020 mot Donald Trump.',
      'Biden ble født i Scranton i Pennsylvania.',
    ],
    trivia: [
      'I 1972 utfordret Biden den sittende senatoren J. Caleb Boggs i Delaware. Motstanderen hadde allerede sittet i to perioder. Biden vant og startet en karriere i Senatet som skulle vare helt til 2009.',
    ],
  },
];

export const cards: ThemeCard[] = presidenter.map(kort => ({
  ...kort,
  values: {
    ...kort.values,
    datoer: kort.values.periode,
    periode: visÅr(kort.values.periode),
  },
}));
