import type { ThemeCard } from '../../types';

// Navn, tegn, vanlig nygresk lyd, milesisk tallverdi, fakta og fortelling.
const rows = [
  ['Alfa','Αα','a',1,'Alfa og beta har gitt navn til alfabetet.','α kan markere den første vinkelen i en trekant.','Tegn en trekant og kall sidene a, b og c. Sett α ved hjørnet rett overfor a. Nå har du koblet den første greske bokstaven til den første latinske.'],
  ['Beta','Ββ','v',2,'Stor beta ser ut som en latinsk B.','β kan stå for en betapartikkel.','En fysiker kan skrive β⁻ eller β⁺. Minustegnet peker på et elektron, plusstegnet på et positron. Den lille forskjellen i skrift forteller hvilken ladning partikkelen har.'],
  ['Gamma','Γγ','[ɣ] eller j-lignende [ʝ]',3,'Stor gamma har form som et rett hjørne.','γ kan markere den tredje vinkelen i en trekant.','La α og β være 60° og 80° i en trekant på papir. Alle tre vinklene skal til sammen bli 180°. Dermed er det bare 40° igjen til γ.'],
  ['Delta','Δδ','stemt th som i engelsk this',4,'Δ brukes om endring i en størrelse.','Liten delta har en lukket løkke.','En morgen er det tre grader ute. Ved lunsj viser termometeret åtte. Skriver du ΔT = 5 °C, beskriver du oppvarmingen uten å oppgi noen av temperaturene.'],
  ['Epsilon','Εε','e',5,'ε kan stå for permittivitet i elektrisitetslæren.','Stor epsilon ligner en latinsk E.','Skriv εʹ og ζʹ ved siden av hverandre. Du har skrevet fem og sju med greske talltegn. Mellom dem lå det en plass til et eldre tegn for seks.'],
  ['Zeta','Ζζ','stemt s som i engelsk zoo',7,'Riemanns zetafunksjon skrives ζ.','Zeta er nummer seks, men har tallverdien sju.','Hvor ble det av sekstallet? Det greske tallsystemet beholdt en plass til den gamle bokstaven digamma. Derfor ligger zeta ett tall foran plassen sin i alfabetet.'],
  ['Eta','Ηη','i',8,'η brukes for virkningsgrad.','Stor eta ser ut som H, men er en vokal.','En maskin får tilført 100 joule og leverer 80 joule nyttig arbeid. Del det nyttige arbeidet på energien som gikk inn. Resultatet kan skrives η = 80 %.'],
  ['Theta','Θθ','ustemt th som i engelsk think',9,'θ er et vanlig symbol for en vinkel.','Tverrstreken skiller Θ fra Ο.','Tenk deg en viser som peker rett opp. Drei den en kvart runde med klokken. Vinkelen den har sveipet over, kan du merke med θ = 90°.'],
  ['Iota','Ιι','i',10,'Iota er den første tieren i det greske tallsystemet.','Liten ι mangler prikken i en latinsk i.','Med to bokstaver kan du skrive tolv. Iota gir ti og beta gir to. Sammen blir de ιβʹ, der streken på slutten markerer et tall.'],
  ['Kappa','Κκ','k, mykere foran e og i',20,'κ brukes om krumning i geometri.','Stor kappa ligner K.','Følg kanten av en liten mynt med fingeren. Gjør så det samme rundt en stor tallerken. Fingeren skifter retning raskere per centimeter på mynten, der krumningen κ er større.'],
  ['Lambda','Λλ','l',30,'λ brukes for bølgelengde.','Stor lambda ligner en A uten tverrstrek.','Se for deg en jevn rekke bølger på vannet. Mål fra én bølgetopp til den neste. Du finner samme bølgelengde λ om du måler fra bunn til bunn.'],
  ['My','Μμ','m',40,'μ brukes som symbol for friksjonskoeffisienten.','My avslutter første halvdel av alfabetet.','En kasse glir over gulvet. Friksjonskraften er 20 newton mens gulvet presser opp med 100 newton. I den enkle modellen for glidefriksjon blir μ da 20 delt på 100, altså 0,2.'],
  ['Ny','Νν','n',50,'ν kan stå for frekvens målt i hertz.','Liten ny ligner en latinsk v.','Hvordan skriver man Drammen med greske bokstaver? På nygresk kan en d-lyd først i et ord skrives med ny og tau. Derfor begynner Ντράμεν med to konsonanter for én lyd.'],
  ['Ksi','Ξξ','ks',60,'Stor ksi består av tre vannrette streker.','Ksi samler to konsonantlyder i ett tegn.','Sammenlign Ξ og Χ. Den som ser ut som en latinsk X, heter khi. Skal du skrive lydene k og s med én gresk bokstav, er det tegnet med de tre strekene du trenger.'],
  ['Omikron','Οο','o som i norsk å',70,'Omikron og omega har samme lyd på nygresk.','Ο og ο skiller seg først og fremst i størrelse.','På klassisk gresk markerte omikron en kort vokal. Omega markerte en lang vokal. I dag må en som hører en gresk o-lyd, bruke ordkunnskap for å velge rett bokstav.'],
  ['Pi','Ππ','p',80,'π er forholdet mellom omkrets og diameter i en sirkel.','Verdien av π er omtrent 3,14159.','Legg en tråd rundt et syltetøylokk og strekk den ut. Sammenlign den med bredden over midten av lokket. Tråden rekker litt mer enn tre ganger over, uansett hvor stort lokket er.'],
  ['Rho','Ρρ','r',100,'ρ brukes om massetetthet.','Stor rho ligner P, mens den greske p-lyden skrives Π.','Fyll to like store bokser, én med sand og én med fjær. Sanden veier mest selv om volumet er det samme. Deler du massen på volumet, finner du tettheten ρ.'],
  ['Sigma','Σσς','s, noen ganger stemt z',200,'Liten sigma skrives ς sist i ord og ellers σ.','Summetegnet ∑ bygger på stor sigma.','Se på det greske ordet σεισμός. Det har sigma både først, midt i og sist. Bare den siste får en hale under linjen.'],
  ['Tau','Ττ','t',300,'τ kan betegne gjennomsnittlig levetid for partikler.','Stor tau ligner T.','Del omkretsen av en sirkel på radius i stedet for diameteren. Siden radius er halvparten så lang, blir svaret dobbelt så stort som π. Noen matematikere kaller dette tallet τ.'],
  ['Ypsilon','Υυ','i',400,'Stor ypsilon ligner Y, mens liten ypsilon ligner u.','Ypsilon, eta og iota kan alle gi i-lyd.','Legg Η, Ι og Υ ved siden av hverandre. De ser ut som tre svært ulike latinske bokstaver. Lest som enkeltvokaler på nygresk gir alle tre samme lyd.'],
  ['Phi','Φφ','f',500,'φ brukes om det gylne snitt.','Liten phi finnes også i formen ϕ.','Del en strek i en lang og en kort del. Hele streken skal stå i samme forhold til den lange delen som den lange til den korte. Da får du det gylne snitt, omtrent 1,618.'],
  ['Khi','Χχ','kj eller ch som i tysk Bach',600,'χ² brukes i statistikk.','Khi skrives ofte kh med latinske bokstaver.','I symbolet ☧ ligger en X og en P over hverandre. Les dem på gresk, så får du khi og rho. Det er de to første bokstavene i Χριστός, Kristus.'],
  ['Psi','Ψψ','ps',700,'ψ kan betegne en bølgefunksjon i kvantemekanikk.','Stor psi har tre spisser som en trefork.','Prøv å skrive lydene i starten av ordet psykologi. På norsk trenger du både p og s. På gresk dekker ψ begge lydene i ψυχολογία.'],
  ['Omega','Ωω','o som i norsk å',800,'Ω er symbolet for ohm, enheten for elektrisk motstand.','ω kan stå for vinkelhastighet.','Omega avslutter alfabetet, men det greske tallsystemet hadde enda en plass å fylle. Etter ω for 800 trengtes et tegn for 900. Den oppgaven fikk sampi, ϡ.']
] as const;

export const cards: ThemeCard[] = rows.map(([name, signs, sound, number, first, second, story], i) => {
  const upper = signs[0];
  const lower = signs.slice(1).split('').join(' / ');
  const pair = upper + ' ' + lower;
  const position = String(i + 1);
  const kind = 'ΑΕΗΙΟΥΩ'.includes(upper) ? 'Vokal' : 'Konsonant';
  const half = i < 12 ? 'Første halvdel' : 'Siste halvdel';
  return {
    id: 'gresk-' + name.toLowerCase(),
    values: { name, upper, lower, pair, position, sound, kind, half },
    fasit: ['name', 'pair', 'position', 'sound'],
    facts: [first, second, 'I det greske bokstavtallsystemet står ' + signs[1] + 'ʹ for ' + number + '.'],
    trivia: [story]
  };
});

