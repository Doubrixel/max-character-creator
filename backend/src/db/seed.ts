import { randomUUID } from 'crypto';
import { eq } from 'drizzle-orm';
import { db } from './index';
import {
  resources,
  items,
  derivedValues,
  races,
  cultures,
  spells,
  masteries,
  statblocks,
  skills,
  strengths,
  rules,
} from './schema';
import { NICHT_KAMPF_TALENT_ATTRIBUTE, DEFAULT_ITEM_KATEGORIE } from '@mcc/shared';

async function isEmpty(table: any): Promise<boolean> {
  const rows = await db.select().from(table).limit(1);
  return rows.length === 0;
}

function skillId(name: string): string {
  return name.toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/**
 * INT-000088 (SF-000027): Die verbindliche Attributzuordnung aller 46 Nicht-
 * Kampftalente bewohnt zentral @mcc/shared (`talentAttribute.ts`) –
 * Rework-Finding 1: auch Frontend-Anzeigen lösen dieselbe Tabelle auf.
 * Kürzel-Mapping laut Nutzerentscheidung vom 23.12.2026 (Bew=GEW,
 * Stä/KK=KRA, FF=FIN); die Reihenfolge (erster/zweiter Wert) ist ebenfalls
 * verbindlich. Kampffertigkeiten sind ausgenommen; ihre waffenspezifische
 * Zuordnung kommt laut Anfragenden später und bleibt unverändert.
 *
 * Diskrepanzregel (Kriterium 4): Die Bibliothek enthält „Feinmotorik" nicht —
 * dort existiert „Motorik" (aktuell FIN/GEW). Diese Zuordnung wird hier NICHT
 * stillschweigend gemappt; „Motorik" und der überzählige Eintrag „Kampfmagie"
 * (MUT/MYS) bleiben unverändert und die Diskrepanz ist im Ticket dokumentiert.
 */

// Fertigkeiten (27) + Kampffertigkeiten (7) + Magieschulen (20) = 54
// INT-000088: Attributpaare der Nicht-Kampftalente = verbindliche Tabelle
// (NICHT_KAMPF_TALENT_ATTRIBUTE); „Motorik" und „Kampfmagie" behalten ihre
// bisherige Zuordnung (Diskrepanzregel, siehe Kommentar oben).
const SKILL_SEED: Array<{ name: string; kategorie: string; a1: string; a2: string; beschreibung: string }> = [
  { name: 'Akrobatik', kategorie: 'fertigkeit', a1: 'GEW', a2: 'KRA', beschreibung: 'Akrobatische Kunststücke, Balance, Sprünge' },
  { name: 'Alchemie', kategorie: 'fertigkeit', a1: 'FIN', a2: 'KLU', beschreibung: 'Alchemistische Substanzen, Tränke, Gifte herstellen' },
  { name: 'Anführen', kategorie: 'fertigkeit', a1: 'MUT', a2: 'CHA', beschreibung: 'Befehlen, Anleiten, Kampfkommandos' },
  { name: 'Arkane Kunde', kategorie: 'fertigkeit', a1: 'MYS', a2: 'KLU', beschreibung: 'Magisches Wissen, Theorie, Artefakte' },
  { name: 'Athletik', kategorie: 'fertigkeit', a1: 'GEW', a2: 'KRA', beschreibung: 'Laufen, Klettern, Sportliche Leistungen' },
  { name: 'Diplomatie', kategorie: 'fertigkeit', a1: 'CHA', a2: 'KLU', beschreibung: 'Verhandeln, Überzeugen, Intrigen' },
  { name: 'Darbietung', kategorie: 'fertigkeit', a1: 'MUT', a2: 'CHA', beschreibung: 'Musik, Schauspiel, Geschichten erzählen' },
  { name: 'Edelhandwerk', kategorie: 'fertigkeit', a1: 'KLU', a2: 'FIN', beschreibung: 'Kunstvolle Handwerkskunst, Schmuck, Feinarbeit' },
  { name: 'Empathie', kategorie: 'fertigkeit', a1: 'INT', a2: 'CHA', beschreibung: 'Gefühle und Stimmungen anderer erkennen' },
  { name: 'Entschlossenheit', kategorie: 'fertigkeit', a1: 'CHA', a2: 'KON', beschreibung: 'Willenskraft, Ausdauer gegen psychischen Druck' },
  { name: 'Geschichten und Mythen', kategorie: 'fertigkeit', a1: 'MYS', a2: 'KLU', beschreibung: 'Historisches Wissen, Sagen, Legenden' },
  { name: 'Götter und Okkultismus', kategorie: 'fertigkeit', a1: 'HIN', a2: 'KLU', beschreibung: 'Götter, Kulte, okkultes Wissen' },
  { name: 'Handwerk', kategorie: 'fertigkeit', a1: 'KON', a2: 'KRA', beschreibung: 'Handwerkliche Fertigkeiten, Werkzeuge, Materialien' },
  { name: 'Heilkunde', kategorie: 'fertigkeit', a1: 'INT', a2: 'KLU', beschreibung: 'Verwundungen behandeln, Krankheiten heilen' },
  { name: 'Heimlichkeit', kategorie: 'fertigkeit', a1: 'GEW', a2: 'INT', beschreibung: 'Schleichen, Verstecken, Lärmlos bewegen' },
  { name: 'Länderkunde', kategorie: 'fertigkeit', a1: 'INT', a2: 'KLU', beschreibung: 'Geografie, Kulturen, Handelswege' },
  { name: 'Mechanik', kategorie: 'fertigkeit', a1: 'KLU', a2: 'FIN', beschreibung: 'Mechanismen verstehen, Konstrukte, Fallen' },
  // „Motorik" ist nicht Teil der verbindlichen Tabelle (Diskrepanz zu
  // „Feinmotorik") und behält seine bisherige Zuordnung.
  { name: 'Motorik', kategorie: 'fertigkeit', a1: 'FIN', a2: 'GEW', beschreibung: 'Feinmotorik, Geschicklichkeit der Hände' },
  { name: 'Naturkunde', kategorie: 'fertigkeit', a1: 'INT', a2: 'KLU', beschreibung: 'Pflanzen, Tiere, Ökosysteme verstehen' },
  { name: 'Redegewandtheit', kategorie: 'fertigkeit', a1: 'CHA', a2: 'INT', beschreibung: 'Überzeugen, Lügen, Reden halten' },
  { name: 'Schwimmen', kategorie: 'fertigkeit', a1: 'KON', a2: 'KRA', beschreibung: 'Schwimmen, Tauchen, Wasserverhalten' },
  { name: 'Seefahrt', kategorie: 'fertigkeit', a1: 'GEW', a2: 'KON', beschreibung: 'Schiffe führen, Segel, Navigation auf dem Wasser' },
  { name: 'Straßenkunde', kategorie: 'fertigkeit', a1: 'CHA', a2: 'INT', beschreibung: 'Ortsunkundig zurechtfinden, Kontakte finden' },
  { name: 'Tierführung', kategorie: 'fertigkeit', a1: 'CHA', a2: 'GEW', beschreibung: 'Tiere verstehen, abrichten, führen' },
  { name: 'Überleben', kategorie: 'fertigkeit', a1: 'INT', a2: 'KON', beschreibung: 'In der Wildnis überleben, Lager, Feuer' },
  { name: 'Wahrnehmung', kategorie: 'fertigkeit', a1: 'INT', a2: 'KLU', beschreibung: 'Umgebung wahrnehmen, Details bemerken' },
  { name: 'Zähigkeit', kategorie: 'fertigkeit', a1: 'KON', a2: 'KRA', beschreibung: 'Schmerz ertragen, Ausdauer, Belastbarkeit' },
  { name: 'Handgemenge', kategorie: 'kampf', a1: 'GEW', a2: 'KRA', beschreibung: 'Kampf ohne Waffen (Faustkampf, Würgegriffe)' },
  { name: 'Hiebwaffen', kategorie: 'kampf', a1: 'GEW', a2: 'KRA', beschreibung: 'Kampf mit Hiebwaffen (Streitkolben, Äxte)' },
  { name: 'Kettenwaffen', kategorie: 'kampf', a1: 'GEW', a2: 'KRA', beschreibung: 'Kampf mit Kettenwaffen (Kettenstäbe, Flegel)' },
  { name: 'Klingenwaffen', kategorie: 'kampf', a1: 'GEW', a2: 'KRA', beschreibung: 'Kampf mit Klingenwaffen (Schwerter, Dolche)' },
  { name: 'Schusswaffen', kategorie: 'kampf', a1: 'FIN', a2: 'GEW', beschreibung: 'Kampf mit Schusswaffen (Bögen, Armbrüste)' },
  { name: 'Stangenwaffen', kategorie: 'kampf', a1: 'GEW', a2: 'KRA', beschreibung: 'Kampf mit Stangenwaffen (Speere, Hellebarden)' },
  { name: 'Wurfwaffen', kategorie: 'kampf', a1: 'FIN', a2: 'GEW', beschreibung: 'Kampf mit Wurfwaffen (Wurfmesser, Speere)' },
  // „Kampfmagie" ist nicht Teil der verbindlichen Tabelle und behält ihre
  // bisherige Zuordnung (Diskrepanzregel, siehe Kommentar oben).
  { name: 'Bannmagie', kategorie: 'magie', a1: 'MYS', a2: 'KLU', beschreibung: 'Magie des Verbannens und Bindens' },
  { name: 'Beherrschungsmagie', kategorie: 'magie', a1: 'MYS', a2: 'KLU', beschreibung: 'Magie der Beeinflussung und Kontrolle' },
  { name: 'Bewegungsmagie', kategorie: 'magie', a1: 'MYS', a2: 'GEW', beschreibung: 'Magie der Bewegung und Telekinese' },
  { name: 'Erkenntnismagie', kategorie: 'magie', a1: 'MYS', a2: 'KLU', beschreibung: 'Magie der Wahrnehmung und des Wissens' },
  { name: 'Felsmagie', kategorie: 'magie', a1: 'MYS', a2: 'KON', beschreibung: 'Magie des Steins und der Erde' },
  { name: 'Feuermagie', kategorie: 'magie', a1: 'MYS', a2: 'CHA', beschreibung: 'Magie des Feuers und der Hitze' },
  { name: 'Heilungsmagie', kategorie: 'magie', a1: 'MYS', a2: 'KLU', beschreibung: 'Magie des Heilens und der Lebenskraft' },
  { name: 'Illusionsmagie', kategorie: 'magie', a1: 'MYS', a2: 'CHA', beschreibung: 'Magie der Täuschung und Scheinwelten' },
  { name: 'Kampfmagie', kategorie: 'magie', a1: 'MUT', a2: 'MYS', beschreibung: 'Magie der Kampfunterstützung und Schutz' },
  { name: 'Lichtmagie', kategorie: 'magie', a1: 'MYS', a2: 'CHA', beschreibung: 'Magie des Lichts und der Reinigung' },
  { name: 'Naturmagie', kategorie: 'magie', a1: 'MYS', a2: 'CHA', beschreibung: 'Magie der Natur und der Elemente' },
  { name: 'Raummagie', kategorie: 'magie', a1: 'MYS', a2: 'KLU', beschreibung: 'Magie des Raums und der Teleportation' },
  { name: 'Schattenmagie', kategorie: 'magie', a1: 'MYS', a2: 'INT', beschreibung: 'Magie der Schatten und Verbergung' },
  { name: 'Schicksalsmagie', kategorie: 'magie', a1: 'MYS', a2: 'CHA', beschreibung: 'Magie des Schicksals und der Vorhersage' },
  { name: 'Schutzmagie', kategorie: 'magie', a1: 'MYS', a2: 'CHA', beschreibung: 'Magie des Schutzes und der Abwehr' },
  { name: 'Stärkungsmagie', kategorie: 'magie', a1: 'MYS', a2: 'KRA', beschreibung: 'Magie der Verstärkung und Kraft' },
  { name: 'Todesmagie', kategorie: 'magie', a1: 'MYS', a2: 'KLU', beschreibung: 'Magie des Todes und der Geisterwelt' },
  { name: 'Verwandlungsmagie', kategorie: 'magie', a1: 'MYS', a2: 'KON', beschreibung: 'Magie der Verwandlung und Formveränderung' },
  { name: 'Wassermagie', kategorie: 'magie', a1: 'MYS', a2: 'INT', beschreibung: 'Magie des Wassers und der Strömungen' },
  { name: 'Windmagie', kategorie: 'magie', a1: 'MYS', a2: 'KLU', beschreibung: 'Magie des Windes und der Luft' },
];

const STRENGTH_SEED = [
  { name: 'Zäh', description: '+1 Widerstand gegen physische Angriffe', config: '{}' },
  { name: 'Schnell', description: '+1 Initiative in der ersten Kampfrunde', config: '{}' },
  { name: 'Scharfsinn', description: '+1 auf alle Wahrnehmungsproben', config: '{}' },
  { name: 'Charisma', description: '+1 auf soziale Proben', config: '{}' },
];

// INT-000104: Der Reiter „Regeln" ist ein reines Nachschlagewerk (Titel +
// Regeltext). Der Regeltext liegt als JSON-Konfiguration in `config`; keine
// dieser Beispielregeln nimmt an einer Charakterberechnung teil.
const RULE_SEED = [
  {
    name: 'Initiative im Kampf',
    description: null,
    config: JSON.stringify({ regeltext: 'Zu Beginn einer Kampfrunde würfelt jeder Beteiligte 1d10. Die Initiativereihenfolge ergibt sich aus 20 − INT − GE − Würfelwurf; wer den niedrigsten Wert hat, handelt zuerst.' }),
  },
  {
    name: 'Zauberkreis',
    description: null,
    config: JSON.stringify({ regeltext: 'Der Zauberkreis bleibt bestehen, bis er vollständig gezeichnet und abgeschlossen wurde. Unterbricht der Anwender den Kreis, verfällt die Zauberwirkung und die Kosten werden dennoch gezahlt.' }),
  },
];

const RACE_STRENGTH_SEED = [
  { name: 'Anpassungsfähig', description: 'Passt sich neuen Umgebungen und ungewohnten Situationen rasch an.', config: JSON.stringify({ kosten: '0', nur_bei_erstellung: 'false', kategorie: 'rasse', unterkategorie: 'vorteil' }) },
  { name: 'Nachtsicht', description: 'Sieht in Dunkelheit und Dämmerung weit besser als Menschen.', config: JSON.stringify({ kosten: '0', nur_bei_erstellung: 'false', kategorie: 'rasse', unterkategorie: 'vorteil' }) },
  { name: 'Empfindlich gegen Eisen', description: 'Berührung mit Eisen verursacht Unbehagen und Erschwernisse.', config: JSON.stringify({ kosten: '0', nur_bei_erstellung: 'false', kategorie: 'rasse', unterkategorie: 'nachteil' }) },
];

/**
 * INT-000117 (SF-000034): Bibliothekseinträge im Tab „Ressourcen" für die
 * acht Ressourcen der Punkte-Verteilung. Die Beschreibungen sind 1:1 aus dem
 * externen Ticket übernommen — wortgetreu, inklusive Zeilenumbrüchen und
 * Trennstrichen der Vorlage sowie der Stufenlisten. Regeltext-Wörter wie
 * „Organisation" oder „Lehrmeister" INNERHALB der Texte sind normale
 * Regeltext-Begriffe und bleiben bewusst unangetastet. Die bestehenden drei
 * Bestandseinträge (Lebensenergie, Ausdauer, Astralkraft) bleiben unverändert.
 *
 * Jede Zeile steht einzeln in einem Array-Zeineneintrag; `join('\n')` stellt
 * die Vorlage zeichengetreu wieder her (auch Leerzeilen).
 */
function text(...zeilen: string[]): string {
  return zeilen.join('\n');
}

export const RESOURCE_LIBRARY_SEED: Array<{ name: string; description: string }> = [
  {
    name: 'Vermögen',
    description: 'Das Startkapital des Helden wird um 25 Lunare pro Stufe der Ressource erhöht',
  },
  {
    name: 'Ansehen',
    description: text(
      'Das Ansehen eines Abenteurers entscheidet darüber, inwiefern er',
      'im positiven Sinne bekannt ist und wie die Gesellschaft auf ihn',
      '',
      'reagiert. Dies ist natürlich vor allem in dicht besiedelten Land-',
      'strichen und Städten relevant, wenn es darum geht, zu einem',
      '',
      'gesellschaftlichen Großereignis eingeladen zu werden, einem le-',
      'gendären Schwertkämpfer wird aber vielleicht auch nachts die',
      '',
      'Herbergstür in menschenfeindlicher Einöde geöffnet, wo sie für',
      'einen unbekannten Taugenichts verschlossen bleibt.',
      'Es ist zu beachten, dass ein hohes Ansehen nicht immer mit dem',
      'formellen gesellschaftlichen',
      'Status korrespondiert, sondern sehr unterschiedliche Ursprünge',
      'haben kann: Der Abenteurer kann einer einflussreichen Familie',
      '',
      'entstammen, ein angesehener Gelehrter sein oder als Kind gro-',
      'ßer Helden etwas von ihrem Ruhm abbekommen haben. So ist',
      '',
      'es auch denkbar, dass ein armer Eremit, der als sehr göttergefällig',
      '',
      'bekannt ist, ein höheres Ansehen genießt, als dies bei einem rei-',
      'chen und skrupellosen Kaufmann der Fall ist.',
      '',
      'Pauschal gesehen gilt das Ansehen für ganz Lorakis. Je nach Situa-',
      'tion, Aufenthaltsort, Herkunft und Grund für das Ansehen kann',
      '',
      'es aber regional stark schwanken. Die Entscheidung darüber, ob',
      'das Ansehen eines Abenteurers ihm in einer konkreten Situation',
      'nutzt, liegt letzten Endes beim Spielleiter.',
      '',
      'Stufe 0: Unbeschriebenes Blatt',
      'Stufe I: Wohlwollend Betrachtet',
      'Stufe II: Respektiert',
      'Stufe III: Angesehen',
      'Stufe IV: Hoch Angesehen',
      'Stufe V: Bewundert',
      'Stufe VI: Verehrt',
    ),
  },
  {
    name: 'Stand',
    description: text(
      'Der Stand eines Abenteurers spiegelt seinen formellen Status in-',
      'nerhalb der Gesellschaft wider. In vielen Gegenden von Lorakis',
      '',
      'gibt es hierbei eine stark ausgeprägte Hierarchie mit gravierenden',
      '',
      'Unterschieden zwischen den einzelnen Schichten, die sich fast im-',
      'mer in einem unterschiedlichen Rechtsstatus und anderen Privile-',
      'gien äußern. Beispiele hierfür sind etwa die Adelssysteme Drago-',
      'reas oder die strikten Hierarchien in Teilen Takasadus.Auch wenn',
      '',
      'diese Strukturen zwischen den verschiedenen lorakischen Regio-',
      'nnen stark differieren, hat der Stand über Landesgrenzen hinaus oft',
      '',
      'große Bedeutung: Ein Würdenträger eines fremden Reiches wird',
      'anders empfangen als ein dahergelaufener Handwerksgeselle.',
      'Es ist zu beachten, dass der Stand zwar häufig, aber nicht immer',
      'mit dem Ansehen eines Abenteurers korrespondiert. Natürlich ist',
      '',
      'auch ein Adliger bekannt und genießt gewisse Privilegien, aber',
      '',
      'eher wegen seines Titels und seiner Familie. Die Ressource An-',
      'sehen bezieht sich auf persönlich erworbenen Ruf. Wer hohen',
      '',
      'Stand und niedriges Ansehen besitzt, könnte etwa ein tyranni-',
      'scher König oder ein verräterischer Baron sein.',
      '',
      'Stufe 0: Bürger mit Bürgerrechten oder vergleichbar',
      'Stufe I: städtische Amtsträger, niedriger Würdenträger',
      'Stufe II: Großbürger, Landadel, Hofbeamter',
      'Stufe III: Baronsfamilie vergleichbarer Hochadel',
      'Stufe IV: Grafenfamilie vergleichbarer Hochadel',
      'Stufe V: Herzogsfamilie vergleichbare Herrscher',
      'Stufe VI: Herzog, Mitglied der Königsfamilie',
    ),
  },
  {
    name: 'Kontakt',
    description: text(
      'Du bist, wen du kennst – dieser Satz gilt in vielen Gegenden',
      'von Lorakis. Kontakte können einem Abenteurer auf viele Weise',
      'nützlich sein: Sie dienen als Informationsquellen, können einem',
      'die richtigen Leute vorstellen oder Waren beschaffen, die sonst',
      'schwierig zu bekommen sind. Kontakte würden allerdings nicht',
      'direkt für den Abenteurer Partei ergreifen, können also eher',
      'nicht als rettende Kavallerie verwendet werden. Vielmehr sind',
      'sie bereit, ihr Wissen mit dem Abenteurer zu teilen und ihm auf',
      'andere, nicht direkt gefährliche Weise zu helfen.',
      'Ein hoher Wert in Kontakte kann bedeuten, dass der Abenteurer',
      'beinahe überall einige wenige Personen kennt oder aber, dass er',
      'in einer kleinen Region so gut wie jeden kennt. Die genauen',
      'Umstände sollte jeder Spieler in Absprache mit dem Spielleiter',
      '',
      'festlegen. Auch die Entscheidung, ob Kontakte in einer konkre-',
      'ten Situation hilfreich sind, liegt beim Spielleiter.',
      '',
      'Der Wert der Ressource Kontakte kann in passenden Situationen',
      'als Bonus auf Straßenkunde-Proben verwendet werden.',
    ),
  },
  {
    name: 'Begleiter',
    description: 'Können so wohl anderer Personen als Auch Kreaturen oder Golems sein',
  },
  {
    name: 'Mentor',
    description: text(
      'Viele Abenteurer verfügen über einen Mentor, der sie in ihrem frü-',
      'heren Leben gefördert hat und weiterhin bereit ist, ihnen in kriti-',
      'schen Situationen mit Rat und Tat zur Seite zu stehen. Mentoren',
      '',
      'können ehemalige Lehrer, Ausbilder oder Vorgesetzte innerhalb',
      'einer Organisation sein, in vielen Fällen sind es die eigenen Eltern',
      'oder andere enge Verwandte. Sie können eine ähnliche Funktion',
      '',
      'erfüllen wie Kontakte, als Lehrmeister für seltene Kenntnisse die-',
      'nnen oder als Leumund für den Abenteurer bürgen.',
      'Der Mentor-Wert bestimmt über Mächtigkeit und Kompetenz des',
      'Mentors und über seine Bereitschaft, dem Abenteurer zu helfen.',
      '',
      'Ein Mentor sollte vom Spieler zumindest rudimentär ausgearbei-',
      'tet werden und dient dem Spielleiter häufig als wichtige Spiel-',
      'leiterfigur.',
    ),
  },
  {
    name: 'Zuflucht',
    description: text(
      'Üblicherweise werden die Wohnverhältnisse eines Abenteurers',
      '',
      'durch seinen Lebensstil festgelegt, hängen also entweder von sei-',
      'nem Vermögen oder von seinem Stand ab. Es gibt aber Fälle, in',
      '',
      'denen ein Abenteurer eine deutlich davon abweichende Zuflucht',
      'besitzt. Dies kann die ererbte Burg eines verarmten Adligen sein,',
      'der ansonsten in betrüblichen Zuständen haust. Oder aber ein',
      'vorsichtiger Dieb unterhält neben seiner üblichen Wohnung',
      'einen geheimen Unterschlupf, wo er sich versteckt, wenn es',
      'brenzlig wird. In all diesen Fällen ist es so, dass der Abenteurer',
      '',
      'diese Zuflucht tatsächlich besitzt und nicht nur auf Miete unter-',
      'kommt oder bei seiner Familie Unterschlupf findet.',
      'Je höher der Wert der Ressource ist, desto komfortabler, größer und',
      'prächtiger ist die Zuflucht üblicherweise. In anderen Fällen kann ein',
      'hoher Wert für ein perfekt getarntes Versteck stehen, das eher karg',
      'ausgestattet ist, aber über gute Sicherheitsvorkehrungen verfügt.',
      '',
      'Besonders wohlhabende oder paranoide Abenteurer können die-',
      'se Ressource mehrfach erwerben. Darüber hinaus ist es möglich,',
      '',
      'dass mehrere Abenteurer ihre Ressourcen kombinieren und ge-',
      'meinsam eine höherwertige Zuflucht erwerben.',
      '',
      'Stufe I: Unterschlupf',
      'Stufe II: Versteck',
      'Stufe III: Rückzugsort',
      'Stufe IV: Anwesen',
      'Stufe V: Burg',
      'Stufe VI: Festung',
    ),
  },
  {
    name: 'Artefakt',
    description: text(
      'Relikte sind besondere Ausrüstungsgegenstände eines Abenteu-',
      'rers, die es nicht im Krämerladen an der Ecke oder beim nächs-',
      'ten Waffenschmied zu kaufen gibt. Dies können uralte Familie-',
      'nerbstücke sein oder mystische Artefakte, die dem Abenteurer',
      '',
      'innerhalb seiner Ausbildung zugefallen sind. In jedem Fall haben',
      'Relikte für ihn stets einen ideellen Wert.',
      '',
      'Jeder Punkt in dieser Ressource erhöht entweder die Gegen-',
      'standsqualität (siehe S. 142) des Relikts um 1 oder macht es zu',
      '',
      'einem Strukturgeber mit einer Artefaktqualität im Wert von 1',
      '',
      'Punkt (siehe S. 254). Die beiden Optionen lassen sich kombinie-',
      'ren, um etwa ein verbessertes Relikt mit zusätzlichem magischem',
      '',
      'Effekt zu erhalten.',
      'Besonders große oder mächtige Objekte können ohne weitere',
      'Verbesserung oder Verzauberung nach Spielleiterentscheid mehr',
      'Punkte kosten.',
      '',
      'Die Ressource kann mehrfach erworben werden, um unter-',
      'schiedliche Relikte zu besitzen.',
    ),
  },
];

/**
 * INT-000117: Bestandsdatenbanken erhalten die acht neuen Ressourcen-Einträge
 * beim nächsten Start. Es werden ausschließlich fehlende Einträge (exakter
 * Namensvergleich) ergänzt; vorhandene Einträge — auch vom Nutzer geänderte —
 * bleiben unverändert.
 */
async function syncResourceLibrary(): Promise<void> {
  const existing = await db.select().from(resources);
  const existingNames = new Set(existing.map((entry) => entry.name));
  const missing = RESOURCE_LIBRARY_SEED.filter((entry) => !existingNames.has(entry.name));
  if (missing.length === 0) return;

  const now = Date.now();
  for (const entry of missing) {
    await db.insert(resources).values({
      id: randomUUID(),
      name: entry.name,
      description: entry.description,
      createdAt: now,
      updatedAt: now,
    });
  }
  console.log(`Seed: added missing resource library entries (${missing.length})`);
}

const DERIVED_VALUE_SEED = [
  { name: 'Lebenspunkte', description: 'Maximale Lebensenergie eines Charakters', formel: '( GK + KON ) * 5' },
  { name: 'Focus', description: 'Magische Fokuskraft eines Charakters', formel: '( MYS + MYS ) * 3' },
  { name: 'Spirit', description: 'Geistige Kraftquelle für Magie und Wunder', formel: '( HIN + HIN ) * 3' },
  { name: 'Verteidigung', description: 'Basiswert zum Abwehren von Angriffen', formel: '12 + GE + INT + ( 5 - GK ) * 2' },
  { name: 'Körperlicher Widerstand', description: 'Widerstand gegen körperliche Effekte und Schaden', formel: '12 + KRA + KON' },
  { name: 'Geistiger Widerstand', description: 'Widerstand gegen geistige Effekte und Kontrolle', formel: '12 + MUT + KON' },
  { name: 'Schadensschwelle', description: 'Ab diesem Schaden wird der Charakter beeinträchtigt', formel: 'GK - 3 + KON' },
  { name: 'Initiative', description: 'Reihenfolge im Kampf; 1d10 wird gewürfelt', formel: '20 - INT - GE - 1d10' },
  { name: 'GK', description: 'Größenklasse der Rasse', formel: 'GK' },
  // INT-000019 (SF-000011): GES = GK + GE. Die Formel wird in der Erstellung
  // (Kachel „Abgeleitete Werte") und in der Bibliothek angezeigt; bestehende
  // Datenbanken ergänzen den Eintrag beim nächsten Start über syncDerivedValues.
  { name: 'Geschwindigkeit', description: 'Bewegungsrate eines Charakters im Kampf', formel: 'GK + GE' },
];

async function syncDerivedValues() {
  const existing = await db.select().from(derivedValues);
  const existingNames = new Set(existing.map((entry) => entry.name));
  const missing = DERIVED_VALUE_SEED.filter((entry) => !existingNames.has(entry.name));
  if (missing.length === 0) return;

  const now = Date.now();
  for (const entry of missing) {
    await db.insert(derivedValues).values({
      id: randomUUID(),
      name: entry.name,
      description: entry.description,
      config: JSON.stringify({ formel: entry.formel }),
      createdAt: now,
      updatedAt: now,
    });
  }
  console.log(`Seed: added missing derived values (${missing.length})`);
}

/**
 * INT-000088 (SF-000027): Bestandsdatenbanken erhalten die korrigierte
 * Attributzuordnung aller Nicht-Kampftalente beim nächsten Start. Es werden
 * ausschließlich Einträge angepasst, deren Name exakt in der verbindlichen
 * Tabelle steht; fehlende, überzählige oder anders geschriebene Einträge
 * (z. B. „Motorik" statt „Feinmotorik", „Kampfmagie") und alle Kampffertig-
 * keiten bleiben unverändert (Diskrepanzregel, Kriterium 4).
 */
async function syncSkillAttributes(): Promise<void> {
  const rows = await db.select().from(skills);
  const now = Date.now();
  let updated = 0;

  for (const row of rows) {
    const pair = NICHT_KAMPF_TALENT_ATTRIBUTE[row.name];
    if (!pair) continue;

    // Rework-Finding 3 (INT-000088): Fehlt die Config oder ist sie nicht
    // lesbar, enthält sie u. U. kategorie/maxWert/beschreibung auf anderem
    // Weg. Der Sync überschreibt hier nichts – ein Talent mit kaputter
    // Config darf nicht stillschweigend auf { attribut1, attribut2 }
    // reduziert und so aus den Erstellungstabellen verdrängt werden.
    if (!row.config) continue;
    let cfg: Record<string, unknown>;
    try {
      cfg = JSON.parse(row.config);
    } catch {
      continue;
    }
    if (!cfg || typeof cfg !== 'object') continue;
    // Kriterium 2: Kampffertigkeiten bleiben unverändert – auch dann, wenn
    // ein Tabellenname vom Nutzer in die Kampfkategorie verschoben wurde.
    if (cfg.kategorie === 'kampf') continue;
    if (cfg.attribut1 === pair[0] && cfg.attribut2 === pair[1]) continue;

    const next = { ...cfg, attribut1: pair[0], attribut2: pair[1] };
    await db.update(skills)
      .set({ config: JSON.stringify(next), updatedAt: now })
      .where(eq(skills.id, row.id));
    updated++;
    // Rework-Finding 4 (INT-000088): Jede Rücksetzung ist beobachtbar –
    // Angaben, die der Nutzer über die Bibliotheksmaske geändert hatte,
    // werden beim Start sichtbar (Protokoll) auf die Tabelle zurückgesetzt.
    console.log(`Seed: talent attribute pair reset to binding table for "${row.name}" (${pair[0]}/${pair[1]})`);
  }

  if (updated > 0) {
    console.log(`Seed: synced talent attribute pairs (${updated} updated)`);
  }
}

async function syncRaceStrengths() {
  const existing = await db.select().from(strengths);
  const existingNames = new Set(existing.map((e) => e.name));
  const now = Date.now();
  let inserted = 0;

  for (const entry of RACE_STRENGTH_SEED) {
    if (!existingNames.has(entry.name)) {
      await db.insert(strengths).values({
        id: randomUUID(),
        name: entry.name,
        description: entry.description,
        config: entry.config,
        createdAt: now,
        updatedAt: now,
      });
      inserted++;
    }
  }

  if (inserted > 0) {
    console.log(`Seed: synced race strengths (${inserted} inserted)`);
  }
}

export async function seedIfNeeded(): Promise<void> {
  const now = Date.now();

  if (await isEmpty(resources)) {
    for (const name of ['Lebensenergie', 'Ausdauer', 'Astralkraft']) {
      await db.insert(resources).values({ id: randomUUID(), name, createdAt: now, updatedAt: now });
    }
  }

  // INT-000117 (SF-000034): Auch Bestandsdatenbanken erhalten die acht neuen
  // Ressourcen-Einträge mit ihren wortgetreuen Beschreibungen; die drei
  // Bestandseinträge und etwaige Nutzereinträge bleiben unverändert.
  await syncResourceLibrary();

  if (await isEmpty(items)) {
    // INT-000105: Die Bestandseinträge werden als Kategorie „Gegenstand"
    // übernommen (Auftraggeber: „2x ja").
    for (const name of ['Heiltrank', 'Ration', 'Seil']) {
      await db.insert(items).values({
        id: randomUUID(),
        name,
        config: JSON.stringify({ kategorie: DEFAULT_ITEM_KATEGORIE }),
        createdAt: now,
        updatedAt: now,
      });
    }
  }

  await syncDerivedValues();

  if (await isEmpty(races)) {
    const raceData = [
      { name: 'Mensch', config: JSON.stringify({ beschreibung: 'Vielseitig und anpassungsfähig – die dominante Rasse des Mittelreichs.', vorteile: ['Anpassungsfähig'], nachteile: [], groessenklasse: 3 }) },
      { name: 'Elf', config: JSON.stringify({ beschreibung: 'Anmutig, langlebig und magieverbunden – doch Eisen widern die Elfen an.', vorteile: ['Nachtsicht'], nachteile: ['Empfindlich gegen Eisen'], groessenklasse: 2 }) },
    ];
    for (const entry of raceData) {
      await db.insert(races).values({ id: randomUUID(), ...entry, createdAt: now, updatedAt: now });
    }
  }

  if (await isEmpty(cultures)) {
    const cultureData = [
      { name: 'Mittelreich', description: 'Das bevölkerungsreiche Kernland der Menschen, geprägt von Adel, Handel und Rittertum.' },
      { name: 'Waldelfen', description: 'Elfische Kultur der großen Wälder, im Einklang mit Natur und Magie.' },
    ];
    for (const entry of cultureData) {
      await db.insert(cultures).values({ id: randomUUID(), ...entry, createdAt: now, updatedAt: now });
    }
  }

  if (await isEmpty(spells)) {
    const spellData = [
      { name: 'Flimmer', config: JSON.stringify({ level: 0 }) },
      { name: 'Blitz', config: JSON.stringify({ level: 1 }) },
      { name: 'Heilung', config: JSON.stringify({ level: 2 }) },
    ];
    for (const entry of spellData) {
      await db.insert(spells).values({ id: randomUUID(), ...entry, createdAt: now, updatedAt: now });
    }
  }

  if (await isEmpty(masteries)) {
    for (const name of ['Meisterschlag', 'Zauberfokus']) {
      await db.insert(masteries).values({ id: randomUUID(), name, createdAt: now, updatedAt: now });
    }
  }

  if (await isEmpty(statblocks)) {
    const statblockData = [
      { name: 'Krieger', config: JSON.stringify({ KO: 14, KK: 14, GE: 12, IN: 10, CH: 10, MU: 10 }) },
      { name: 'Magier', config: JSON.stringify({ KO: 10, KK: 10, GE: 12, IN: 14, CH: 12, MU: 14 }) },
    ];
    for (const entry of statblockData) {
      await db.insert(statblocks).values({ id: randomUUID(), ...entry, createdAt: now, updatedAt: now });
    }
  }

  if (await isEmpty(skills)) {
    for (const s of SKILL_SEED) {
      const id = skillId(s.name);
      const cfg = JSON.stringify({ kategorie: s.kategorie, maxWert: '18', attribut1: s.a1, attribut2: s.a2, beschreibung: s.beschreibung });
      await db.insert(skills).values({
        id,
        name: s.name,
        type: s.kategorie,
        description: s.beschreibung,
        config: cfg,
        createdAt: now,
        updatedAt: now,
      });
    }
  }

  if (await isEmpty(strengths)) {
    for (const s of STRENGTH_SEED) {
      await db.insert(strengths).values({ id: randomUUID(), ...s, createdAt: now, updatedAt: now });
    }
  }

  if (await isEmpty(rules)) {
    for (const s of RULE_SEED) {
      await db.insert(rules).values({ id: randomUUID(), ...s, createdAt: now, updatedAt: now });
    }
  }

  await syncRaceStrengths();

  // INT-000088: Auch bestehende Datenbanken erhalten die korrigierten
  // Attributpaare der Nicht-Kampftalente (nach dem optionalen Neu-Seed).
  await syncSkillAttributes();

  console.log('Seed completed.');
}
