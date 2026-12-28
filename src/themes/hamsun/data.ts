import type { ThemeCard } from '../../types';

const mainWorks = new Set(['Sult', 'Mysterier', 'Pan', 'Victoria', 'Markens grøde', 'Landstrykere', 'August', 'På gjengrodde stier']);

const books = [
  {
    title: 'Den gåtefulle', year: '1877', genre: 'Fortelling',
    plot: 'En far motsetter seg et kjærlighetsforhold til han får vite hvem frieren egentlig er.',
    person: 'Rolf med den skjulte formuen',
    facts: ['Debutboken kom ut i Tromsø.', 'Hamsun var bare 18 år.'],
    trivia: ['Rolf har to navn i fortellingen. Bak det korte navnet skjuler det seg en rik mann. Det er nok til å få faren til å skifte mening.']
  },
  {
    title: 'Et gjensyn', year: '1878', genre: 'Dikt',
    plot: 'En drapsmann som har levd alene i tretti år, får redde en kvinne i uvær.',
    person: 'Eneboeren i fjellhytta',
    facts: ['Versfortellingen har ni strofer.', 'Mannen har flyktet fra straff.'],
    trivia: ['En redningsdåd gir en mann mulighet til å gjøre opp for fortiden. Motivet finnes også i Ibsens Terje Vigen. Der er det en gammel fiende som trenger hjelp.']
  },
  {
    title: 'Bjørger', year: '1878', genre: 'Roman',
    plot: 'To brødre mister foreldrene mens den yngste ennå er spedbarn.',
    person: 'Storebroren Thor',
    facts: ['Ungdomsromanen kom ut i Bodø.', 'Den åpner med en skildring av skogen om våren.'],
    trivia: ['På to år fikk tenåringen ut tre bøker. Først kom en kjærlighetsfortelling, så en fortelling på vers. Med denne boken var han tilbake i prosaen.']
  },
  {
    title: 'Lars Oftedal', year: '1889', genre: 'Sakprosa',
    plot: 'En predikant fra Stavanger får skarp kritikk for både politikk og forkynnelse.',
    person: 'Presten som også inspirerte Kiellands Morten Kruse',
    facts: ['Boken samler polemiske artikler.', 'Hamsun angriper også prestens skrivemåte.'],
    trivia: ['Alexander Kielland hadde allerede gått løs på samme mann. I romanen Sankt Hans Fest ga han ham et annet navn. Hamsun satte det virkelige navnet på omslaget.']
  },
  {
    title: 'Fra det moderne Amerikas åndsliv', year: '1889', genre: 'Sakprosa',
    plot: 'Etter to opphold i USA går forfatteren til angrep på landets kultur og politikk.',
    person: 'Foredrag om USA, kvinnesak og språk',
    facts: ['Boken bygger på foredrag.', 'Hamsun skrev uten kildehenvisninger.'],
    trivia: ['Det var kort vei fra talerstolen til den trykte boken. De ferdige foredragene gjorde det mulig å skrive raskt. Senere kalte Hamsun selv boken barnaktig.']
  },
  {
    title: 'Sult', year: '1890', genre: 'Roman',
    plot: 'En pengeløs skribent vandrer gjennom Kristiania og prøver å selge artikler for å få mat.',
    person: 'Den navnløse skribenten og Ylajali',
    facts: ['Romanen ble Hamsuns gjennombrudd.', 'Fortellingen er skrevet i jeg-form.'],
    trivia: ['Leseren får aldri vite hva fortelleren heter. Selv er han oppfinnsom med navn. En kvinne han møter, gir han navnet Ylajali.']
  },
  {
    title: 'Mysterier', year: '1892', genre: 'Roman',
    plot: 'En fremmed i gul dress skaper uro i en kystby der en ung teolog er funnet død.',
    person: 'Johan Nilsen Nagel',
    facts: ['Teologen heter Karlsen.', 'Nagel frir til Marta Gude.'],
    trivia: ['Mange lesere oppfattet Nagel som Hamsuns talerør. De sterke meningene hans skapte debatt. Samtidig lar forfatteren selv spørsmålet om Nagels rolle i Karlsens død stå åpent.']
  },
  {
    title: 'Redaktør Lynge', year: '1893', genre: 'Roman',
    plot: 'En avismann svikter unge Ihlens tillit for å øke opplaget og styrke avisens anseelse.',
    person: 'Høibro og Charlotte Ihlen',
    facts: ['Høibro er forelsket i Ihlens søster.', 'Han gjør seg skyldig i underslag.'],
    trivia: ['Hovedpersonen er svært opptatt av hvor mange som leser avisen hans. Også boken om ham vakte oppsikt. Den ble Hamsuns første roman som kom i nytt opplag.']
  },
  {
    title: 'Ny jord', year: '1893', genre: 'Roman',
    plot: 'Flittige forretningsmenn stilles opp mot selvopptatte kunstnere i Kristiania.',
    person: 'Kjøpmennene Tidemand og Henriksen',
    facts: ['Romanen går inn i en debatt om kunstnernes samfunnsrolle.', 'Handelsmennene får vise både arbeidsvilje og moral.'],
    trivia: ['Hamsun hadde nettopp skrevet om en kynisk avismann. Samme år rettet han satiren mot sitt eget miljø. Denne gangen er det forfatterne som må tåle sammenligningen med andre yrkesgrupper.']
  },
  {
    title: 'Pan', year: '1894', genre: 'Roman',
    plot: 'En jeger bor i en skogshytte i Nordland og forelsker seg i en handelsmanns datter.',
    person: 'Løytnant Thomas Glahn og Edvarda',
    facts: ['Glahns hund heter Æsop.', 'Edvarda er datter av handelsmannen Mack.'],
    trivia: ['Glahn forteller selv om sommeren i Nordland. Mot slutten overtar en jaktkamerat fortellingen. Dermed får leseren se jegeren utenfra, langt fra den nordnorske skogen.']
  },
  {
    title: 'Ved rikets port', year: '1895', genre: 'Skuespill',
    plot: 'En ung filosofistudent holder fast ved upopulære ideer mens han og kona sliter økonomisk.',
    person: 'Ivar Kareno som 29-åring og kona Elina',
    facts: ['Dramaet har fire akter.', 'Kareno er inspirert av Nietzsche.'],
    trivia: ['Her møter vi Kareno ved starten av voksenlivet. I neste stykke har det gått ti år. Hamsun lar publikum følge hva som skjer med prinsippene hans etter hvert som han eldes.']
  },
  {
    title: 'Livets spill', year: '1896', genre: 'Skuespill',
    plot: 'En filosof arbeider som huslærer i Nordland og får et forhold til datteren i huset.',
    person: 'Kareno og Teresita Oterman',
    facts: ['Dette er det andre Kareno-dramaet.', 'Den blinde Ty skyter Teresita.'],
    trivia: ['Ti år er gått siden publikum sist møtte Kareno. Han har fått arbeid hos Oterman. Selv langt fra det akademiske miljøet holder han fast ved studiene sine.']
  },
  {
    title: 'Siesta', year: '1897', genre: 'Noveller',
    plot: 'En samling åpner med en manns uforklarlige dragning mot en kvinne i «Dronningen av Saba».',
    person: 'Skipper Reiersen på Sydstjernen',
    facts: ['De fleste tekstene hadde stått på trykk før.', 'Dette er den første av tre kortprosasamlinger.'],
    trivia: ['En aldrende skipper drar nordover til klippfiskbergene en siste gang. Der møter han en kvinne han svermet for i ungdommen. Reisen blir også et møte med hans egen fortid.']
  },
  {
    title: 'Aftenrøde', year: '1898', genre: 'Skuespill',
    plot: 'En filosof får tilbud om en stortingsplass hvis han offentlig tar avstand fra sine gamle meninger.',
    person: 'Kareno, Bondesen og professor Jerven',
    facts: ['Stykket avslutter Kareno-trilogien.', 'Jerven har lenge motarbeidet Kareno.'],
    trivia: ['Som ung var Kareno nådeløs mot folk som skiftet standpunkt. Så får han muligheten til å hevne seg på en gammel venn. Prisen er å gjøre nettopp det han selv fordømte.']
  },
  {
    title: 'Victoria', year: '1898', genre: 'Roman',
    plot: 'En møllersønn og en godseierdatter elsker hverandre, men stand og økonomi skiller dem.',
    person: 'Johannes, møllersønnen som blir dikter',
    facts: ['Otto er Johannes’ rival.', 'Romanen har undertittelen En kjærlighets historie.'],
    trivia: ['Johannes lever av å finne ord for det han opplever. Likevel er det et brev fra kvinnen han elsker som får avslutte romanen. Først da får hun fortelle sammenhengende om sine egne valg.']
  },
  {
    title: 'Munken Vendt', year: '1902', genre: 'Skuespill',
    plot: 'En mann i et versedrama slites mellom den milde Blis og den lunefulle Iselin.',
    person: 'Blis og Iselin',
    facts: ['Stykket er skrevet som lesedrama.', 'Flere av sangene dukker opp igjen i Det vilde kor.'],
    trivia: ['Hamsun hadde allerede fullført en trilogi om Kareno. Nå planla han en ny serie på tre dramaer. Den krevende versformen fikk ham til å gi opp etter første del.']
  },
  {
    title: 'Krattskog', year: '1903', genre: 'Noveller',
    plot: 'Tretten korte tekster spenner fra politikk og reiser til et makabert møte med en ung enke.',
    person: 'Forfatteren H*** hos enken',
    facts: ['Kunst er et av emnene i samlingen.', 'Boken kom mellom Siesta og Stridende liv.'],
    trivia: ['En forfatter tilbringer natten hos en kvinne han har møtt. Først om morgenen skjønner han hvor nylig hun er blitt enke. Den døde ektemannen ligger fortsatt i leiligheten.']
  },
  {
    title: 'Dronning Tamara', year: '1903', genre: 'Skuespill',
    plot: 'En kristen hersker i Georgia blir betatt av en muslimsk khan hun har tatt til fange.',
    person: 'Den georgiske monarken og den fangne khanen',
    facts: ['Handlingen bygger på georgisk historie.', 'Etter khanens død avviser herskeren bruk av makt mot muslimene.'],
    trivia: ['Hamsun reiste gjennom Kaukasus i 1899. Fire år senere fikk reisen to svært ulike litterære uttrykk. Den ene boken var en reiseskildring, den andre dette historiske dramaet.']
  },
  {
    title: 'I eventyrland', year: '1903', genre: 'Reiseskildring',
    plot: 'Forfatteren blander drøm og opplevelser fra en ferd gjennom Russland og Kaukasus til Tyrkia.',
    person: 'Bergljot og ektemannen på reise i 1899',
    facts: ['Reisen startet i Finland.', 'Bergljot var Hamsuns kone.'],
    trivia: ['Hamsun hadde allerede vært i USA to ganger. Likevel omtalte han senere ferden gjennom Kaukasus som sitt livs eneste reise. Lenge mente han også at reiseboken var hans beste verk.']
  },
  {
    title: 'Det vilde kor', year: '1904', genre: 'Dikt',
    plot: 'En diktsamling rommer både skjærgårdslyrikk og en henvendelse til den avdøde poeten Byron.',
    person: '«Skjærgårdsø» og «Himmelbrev til Byron»',
    facts: ['Samlingen inneholder 61 dikt.', 'Flere av tekstene er kjærlighetsdikt.'],
    trivia: ['Noen av versene hadde allerede en plass i et annet verk. De var skrevet inn i dramaet Munken Vendt. To år senere kunne leserne møte dem løsrevet fra handlingen.']
  },
  {
    title: 'Svermere', year: '1904', genre: 'Roman',
    plot: 'En telegrafist på handelsstedet Rosengård eksperimenterer med å lage fiskelim.',
    person: 'Ove Rolandsen og jomfru van Loos',
    facts: ['Handelsmannen på Rosengård heter Mack.', 'Også ekteskapet i prestegården får stor plass.'],
    trivia: ['Navnet Mack er kjent fra Pan. Her møter vi en annen handelsmann med samme navn. De to som styrer hvert sitt handelssted, er brødre.']
  },
  {
    title: 'Stridende liv', year: '1905', genre: 'Noveller',
    plot: 'To lange fortellinger i samlingen tar leseren til henholdsvis Amerika og Orienten.',
    person: '«Udi søden sommer» og «Vagabonds dager»',
    facts: ['Dette er Hamsuns tredje kortprosasamling.', 'To av fortellingene er delt i kapitler.'],
    trivia: ['Hvor lang må en roman være? I denne samlingen fikk en av tekstene undertittelen «en liten roman». Grensen mellom de korte og lange fortellingene var flytende hos Hamsun.']
  },
  {
    title: 'Under høststjernen', year: '1906', genre: 'Roman',
    plot: 'En omreisende arbeider forelsker seg i kapteinens kone på Øvrebø og flykter fra gården.',
    person: 'Knut Pedersen ved første møte med Lovise Falkenberg',
    facts: ['Boken åpner vandrertrilogien.', 'Først senere får vandreren vite at Lovise gjengjeldte følelsene.'],
    trivia: ['Knut Pedersen høres kanskje ut som et tilfeldig navn. Det var navnet Hamsun selv vokste opp med. Her låner han det til en mann som søker seg bort fra bylivet.']
  },
  {
    title: 'Benoni', year: '1908', genre: 'Roman',
    plot: 'En fisker og postmann gjør et sosialt sprang og blir forretningsmann på Sirilund.',
    person: 'Postbudet Hartvigsen på vei opp',
    facts: ['Mack styrer handelsstedet.', 'Romanen skildrer den nyrike mannens vaner med humor.'],
    trivia: ['Leserne trengte ikke vente lenge på fortsettelsen. Allerede samme år kom Rosa. Der får en huslærer med egne interesser i kjærlighetshistorien føre ordet.']
  },
  {
    title: 'Rosa', year: '1908', genre: 'Roman',
    plot: 'En huslærer forteller om kvinnen han elsker, og ser henne gifte seg med Benoni.',
    person: 'Student Parelius som forteller',
    facts: ['Parelius underviser Macks barn.', 'Nicolai Arentsen har forlatt kvinnen det gjelder.'],
    trivia: ['En rival får fortelle om Benonis ekteskap. Parelius har selv håpet å vinne bruden. Det gir leseren en grunn til å spørre hvordan han tolker parets samliv.']
  },
  {
    title: 'En vandrer spiller med sordin', year: '1909', genre: 'Roman',
    plot: 'En omreisende arbeider vender tilbake til Øvrebø og prøver å få en gård i forfall på fote.',
    person: 'Knut Pedersen tilbake hos ekteparet Falkenberg',
    facts: ['Romanen følger opp Under høststjernen.', 'Begge ektefellene er utro.'],
    trivia: ['På det første besøket dro Knut sin vei da han ble forelsket. Nå forsøker han å gripe inn gjennom praktisk arbeid. Det er lettere å sette i gang nye prosjekter enn å redde et ekteskap.']
  },
  {
    title: 'Livet ivold', year: '1910', genre: 'Skuespill',
    plot: 'En tidligere varietésangerinne bedrar sin eldre ektemann og blir selv bedratt.',
    person: 'Juliane Gihle og Alexander Blumenschøn',
    facts: ['Arbeidet med stykket begynte i 1909.', 'Blumenschøn er yngre enn Julianes ektemann.'],
    trivia: ['Hamsun fikk sin største teatersuksess med dette stykket. Det nådde raskt scener i Tyskland og Russland. Versedramaet Munken Vendt hadde på sin side vært skrevet med leseren i tankene.']
  },
  {
    title: 'Den siste glede', year: '1912', genre: 'Roman',
    plot: 'En mann søker ensomhet i skogen, men blir opptatt av en yrkeskvinne og livet blant turistene.',
    person: 'Ingeborg Torsen',
    facts: ['Romanen avslutter vandrertrilogien.', 'Fortelleren retter kritikk mot sin egen samtid.'],
    trivia: ['I starten av trilogien var vandreren på leting etter arbeid. Her gjør han et poeng av at han denne gangen har reist ut på andre vilkår. Han vil ha mørke og stillhet rundt seg.']
  },
  {
    title: 'Barn av tiden', year: '1913', genre: 'Roman',
    plot: 'En godseierslekt mister grepet om lokalsamfunnet når en fremmed utfordrer familiens makt.',
    person: 'Holmsen og Tobias Holmengrå i maktkamp',
    facts: ['Handlingen foregår på Segelfoss.', 'Godseierens økonomi kommer i ubalanse.'],
    trivia: ['På storgården lever både tjenere og husmenn av den gamle ordningen. Når familien mister makt, merkes det langt utenfor huset. I neste roman flyttes oppmerksomheten til byen som vokser fram.']
  },
  {
    title: 'Segelfoss by', year: '1915', genre: 'Roman',
    plot: 'Handel og nye næringer endrer et samfunn som tidligere var dominert av en storgård.',
    person: 'Kjøpmannen Theodor med flaggstangen',
    facts: ['Boken er en selvstendig fortsettelse av Barn av tiden.', 'Kjøpmenn får større innflytelse.'],
    trivia: ['Theodor skaffer seg flaggstang og finner stadig nye grunner til å flagge. Noen ganger holder det at det er søndag. Slik blir en liten hverdagsvane et uttrykk for kjøpmannens nye status.']
  },
  {
    title: 'Markens grøde', year: '1917', genre: 'Roman',
    plot: 'Isak og Inger bygger opp gården Sellanrå i utmarka.',
    person: 'Nybyggeren Isak',
    facts: ['Hamsun fikk Nobelprisen i litteratur i 1920 for romanen.', 'Inger dreper en nyfødt datter som har leppespalte slik hun selv har.'],
    trivia: ['Mens Hamsun skrev om å slå rot, var han selv på jakt etter et sted for familien. Isak får forene gårdsarbeid og familieliv på Sellanrå. Hamsunsenteret peker på gården som et mulig bilde på forfatterens egen drøm.']
  },
  {
    title: 'Sproget i fare', year: '1918', genre: 'Sakprosa',
    plot: 'Forfatteren går inn i striden om den norske rettskrivningsreformen fra 1917.',
    person: 'Tre innlegg om rettskrivning i Aftenposten',
    facts: ['Reformen berørte både riksmål og landsmål.', 'Innleggene sto på trykk i juni.'],
    trivia: ['Avisleserne fikk teksten i tre omganger. Første del sto på trykk 8. juni, de neste 10. og 11. juni. Samme år kom innleggene samlet i bokform.']
  },
  {
    title: 'Konene ved vannposten', year: '1920', genre: 'Roman',
    plot: 'En sjømann kommer hjem etter en alvorlig ulykke, og småbyen følger med når familien vokser.',
    person: 'Sjømannen Oliver',
    facts: ['Oliver er blitt lam fra livet og ned.', 'Romanen skildrer presset fra fattigdom og sosial konkurranse.'],
    trivia: ['Kvinnene i tittelen har et fast møtested i byen. Mens de henter vann, holder de rede på naboene. Slik får leseren følge både Olivers private bekymringer og det byen mener å vite om dem.']
  },
  {
    title: 'Siste kapittel', year: '1923', genre: 'Roman',
    plot: 'På sanatoriet Torahus møtes pasienter med svært ulike grunner til å trekke seg tilbake.',
    person: 'Den falske grev Flemming',
    facts: ['En av personene omtales som «Selvmorderen».', 'Døden er et gjennomgående tema.'],
    trivia: ['En av gjestene har flyktet fra en utro ektefelle. På sanatoriet snakker han stadig om å ta sitt eget liv. Til slutt er denne trusselen blitt selve navnet leseren kjenner ham under.']
  },
  {
    title: 'Landstrykere', year: '1927', genre: 'Roman',
    plot: 'Unge Edevart fra Polden møter en bereist sjømann som lokker ham ut i verden.',
    person: 'Edevart Andreassen ved første møte med August',
    facts: ['Romanen åpner August-trilogien.', 'Polden er et fattig sted i Nordland.'],
    trivia: ['På 1860-tallet reiste mange nordmenn ut for å finne et bedre levebrød. Hamsun lar også en annen drivkraft komme til syne. For de to reisekameratene er det vanskelig å slå seg til ro selv når de har muligheten.']
  },
  {
    title: 'August', year: '1930', genre: 'Roman',
    plot: 'En hjemvendt sjømann setter fart i Polden med planer om bank og postkontor.',
    person: 'Pauline i krambua og broren Edevart i gode sildeår',
    facts: ['Dette er midtbindet i trilogien om Polden og Segelfoss.', 'Pauline driver også kafé.'],
    trivia: ['Gode sildeår trekker folk til Polden. I krambua vet Pauline å skaffe kundene det de trenger. Ved siden av de store planene til romanens tittelperson vokser det fram en handel som virker i praksis.']
  },
  {
    title: 'Men livet lever', year: '1933', genre: 'Roman',
    plot: 'En aldrende eventyrer vinner i lotteriet og satser på sauehold på Segelfoss.',
    person: 'August som saueholder',
    facts: ['Romanen avslutter August-trilogien.', 'August har forlatt Polden.'],
    trivia: ['Segelfoss hadde allerede gitt stoff til to romaner. Da August kom dit, var det atten år siden Segelfoss by ble utgitt. Dermed knytter Hamsun sammen to forskjellige romanserier.']
  },
  {
    title: 'Ringen sluttet', year: '1936', genre: 'Roman',
    plot: 'Etter skipskapteinens død vender sønnen hjem til småbyen uten lyst til å skape seg en karriere.',
    person: 'Abel, Lili og Olga',
    facts: ['Dette ble Hamsuns siste roman.', 'Abel står utenfor småbyens fellesskap.'],
    trivia: ['I romanen før denne får en aldrende mann ny energi av en lotterigevinst. Abel har knapt lyst til å begynne. Heller ikke forholdene til Lili og Olga gir ham livslysten tilbake.']
  },
  {
    title: 'På gjengrodde stier', year: '1949', genre: 'Selvbiografisk prosa',
    plot: 'Den aldrende forfatteren skildrer arrestasjonen og undersøkelsene av ham etter krigen.',
    person: 'Martin fra Kløttran og den gamle forfatteren',
    facts: ['Dette ble Hamsuns siste bok.', 'Hamsun ble arrestert i 1945 etter sin støtte til nazismen.'],
    trivia: ['Midt i beretningen om rettsoppgjøret dukker Martin fra Kløttran opp. Hamsunsenteret omtaler ham som en trolig oppdiktet skikkelse. Slik får vandreren fra de tidligere romanene en siste slektning i en selvbiografisk bok.']
  },
];

export const cards: ThemeCard[] = books.map(({ title, year, genre, plot, person, facts, trivia }) => ({
  id: 'hamsun-' + title.toLowerCase().replaceAll('ø', 'o').replaceAll('å', 'a').replaceAll(' ', '-'),
  values: {
    title, year, genre, plot, person,
    period: year < '1900' ? '1877–1899' : year < '1910' ? '1900–1909' : year < '1920' ? '1910–1919' : '1920–1949',
    selection: mainWorks.has(title) ? 'Kjente hovedverk' : 'Øvrige bøker'
  },
  fasit: ['title', 'year', 'genre', 'plot'],
  facts, trivia
}));
