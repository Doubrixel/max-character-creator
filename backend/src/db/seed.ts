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
