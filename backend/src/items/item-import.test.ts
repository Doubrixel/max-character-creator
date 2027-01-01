import assert from 'node:assert/strict';
import test from 'node:test';

import {
  ITEM_IMPORT_SPEICHERN_FEHLGESCHLAGEN,
  ITEM_IMPORT_UEBERSPRUNGEN_GRUND,
  fuehreItemImportAus,
  itemImportFettmarkerEntfernen,
  itemImportNameBereinigen,
  itemImportNameSchluessel,
  parseItemImport,
  planItemImport,
  readItemAttributeKeysInSpeicherReihenfolge,
  readItemKomplexitaetsStufe,
  readItemMerkmalAuswahl,
  readItemMerkmalStufenAngezeigt,
  readItemMindestattribute,
} from '@mcc/shared';

/**
 * INT-000112 (SF-000033): Import von Gegenständen aus einer Textdatei in die
 * Bibliothek → Items.
 *
 * Abgedeckt ist die datenlogische Seite des Imports (Parser + Feldzuordnung
 * + Duplikaterkennung):
 * 1. Block-Erkennung (Kopfzeile je Kategorie) und Feldzuordnung je Kategorie.
 * 2. Attribute (inkl. „BEW“/„STÄ“), Mindestattribute (max. 2) und Merkmale
 *    (mit römischer Stufe).
 * 3. Komplexität (Kurzform und ausgeschrieben), Waffenart, Kategorie-Pflicht.
 * 4. Unbekannte/ungültige Angaben: Feld bleibt leer, Eintrag wird trotzdem
 *    angelegt, Meldung nennt den Grund.
 * 5. Duplikaterkennung (Bestand und innerhalb des Laufs), leere Namen und
 *    Blöcke ohne Namen.
 * 6. Leere Datei / Datei ohne Kopfzeile: keine Ausnahme, keine Einträge.
 *
 * INT-000115 (SF-000033): Markdown-Fettformatierung wird toleriert —
 * `**`-Paare werden aus Kopfzeilen, Label-Präfixen und Wertanteilen entfernt,
 * einzelne `*` bleiben erhalten; ein allein stehendes „–“/„-“ in
 * wörtlichen Textfeldern bedeutet „keine Angabe“ (Annahme A2).
 */

/** Die drei Beispielblöcke aus SF-000033. */
const BEISPIEL = [
  'Nahkampfwaffe',
  'Waffenkategorie: Klingenwaffen',
  '',
  'Name: Khopesh⁵',
  'Preis: 6 L',
  'Last: 2',
  'Härte: 6',
  'Komplexität: G',
  'Schaden: 1W10+1',
  'Waffengeschwindigkeit: 7',
  'Attribute: BEW+STÄ',
  'Mindestattribute: BEW 2, STÄ 3',
  'Merkmale: Scharf 2',
  '',
  'Nahkampfwaffe',
  'Waffenkategorie: Klingenwaffen',
  '',
  'Name: Krummdolch',
  'Preis: 3 L',
  'Last: 1',
  'Härte: 7',
  'Komplexität: G',
  'Schaden: 1W6+2',
  'Waffengeschwindigkeit: 7',
  'Attribute: INT+STÄ',
  'Mindestattribute: STÄ 2',
  'Merkmale: –',
  '',
  'Nahkampfwaffe',
  'Waffenkategorie: Klingenwaffen',
  '',
  'Name: Kurzschwert',
  'Preis: 8 L',
  'Last: 2',
  'Härte: 7',
  'Komplexität: G',
  'Schaden: 1W6+2',
  'Waffengeschwindigkeit: 7',
  'Attribute: BEW+INT',
  'Mindestattribute: BEW 2',
  'Merkmale: –',
].join('\n');

test('INT-000112: die drei Beispielblöcke aus SF-000033 werden angelegt', () => {
  const ergebnis = parseItemImport(BEISPIEL);
  assert.equal(ergebnis.bloecke.length, 3);
  assert.equal(ergebnis.meldungen.length, 0);

  const [khopesh, krummdolch, kurzschwert] = ergebnis.bloecke;

  // Kategorie und Name (hochgestellte Ziffer entfernt).
  assert.equal(khopesh.kategorie, 'nahkampfwaffe');
  assert.equal(khopesh.name, 'Khopesh');
  assert.equal(krummdolch.name, 'Krummdolch');
  assert.equal(kurzschwert.name, 'Kurzschwert');

  // Waffenart, Parameter (wörtlich übernommen) und Komplexität.
  for (const block of [khopesh, krummdolch, kurzschwert]) {
    assert.equal(block.config.kategorie, 'nahkampfwaffe');
    assert.equal(block.config.waffenart, 'klingenwaffen');
    assert.equal(readItemKomplexitaetsStufe(block.config.komplexitaet), 'geselle');
  }
  assert.equal(khopesh.config.preis, '6 L');
  assert.equal(khopesh.config.last, '2');
  assert.equal(khopesh.config.haerte, '6');
  assert.equal(khopesh.config.schaden, '1W10+1');
  assert.equal(khopesh.config.waffengeschwindigkeit, '7');
  assert.equal(krummdolch.config.preis, '3 L');
  assert.equal(kurzschwert.config.preis, '8 L');

  // Attribute: „BEW“ → GEW, „STÄ“ → KRA; die Reihenfolge folgt der Datei.
  assert.deepEqual(khopesh.config.attribute, ['GEW', 'KRA']);
  assert.deepEqual(krummdolch.config.attribute, ['INT', 'KRA']);
  assert.deepEqual(kurzschwert.config.attribute, ['GEW', 'INT']);
  // Die Anzeige folgt der Speicherreihenfolge.
  assert.deepEqual(readItemAttributeKeysInSpeicherReihenfolge(kurzschwert.config.attribute), ['GEW', 'INT']);

  // Mindestattribute: Kürzel + Wert, ebenfalls max. 2 aktiv.
  const mindestKhopesh = readItemMindestattribute(khopesh.config.mindestattribute);
  assert.deepEqual(mindestKhopesh.aktiv, ['GEW', 'KRA']);
  assert.deepEqual(mindestKhopesh.werte, { GEW: '2', KRA: '3' });
  const mindestKurzschwert = readItemMindestattribute(kurzschwert.config.mindestattribute);
  assert.deepEqual(mindestKurzschwert.aktiv, ['GEW']);
  assert.deepEqual(mindestKurzschwert.werte, { GEW: '2' });

  // Merkmale: „Scharf 2“ → „Scharf“ mit Stufe II; „–“ bedeutet keine Merkmale.
  assert.deepEqual(readItemMerkmalAuswahl(khopesh.config.merkmale), ['Scharf']);
  assert.deepEqual(readItemMerkmalStufenAngezeigt(khopesh.config.merkmalStufen), { Scharf: 'II' });
  assert.equal(krummdolch.config.merkmale, undefined);
  assert.equal(kurzschwert.config.merkmale, undefined);

  // Verfügbarkeit und Beschreibung bleiben leer (kommen im Format nicht vor).
  assert.equal(khopesh.config.verfuegbarkeit, undefined);
});

test('INT-000112: unbekannte Attribut-Kürzel werden gemeldet und nicht übernommen', () => {
  const ergebnis = parseItemImport([
    'Nahkampfwaffe',
    'Waffenkategorie: Klingenwaffen',
    'Name: Testfalsches Attribut',
    'Preis: 5 L',
    'Attribute: GEW+QQQ',
  ].join('\n'));
  const block = ergebnis.bloecke[0];
  assert.equal(block.name, 'Testfalsches Attribut');
  assert.deepEqual(block.config.attribute, ['GEW']);
  assert.equal(block.meldungen.length, 1);
  assert.match(block.meldungen[0].grund, /QQQ/);
});

test('INT-000112: mehr als zwei Attribute — die ersten zwei bleiben, der Rest wird gemeldet', () => {
  const ergebnis = parseItemImport([
    'Nahkampfwaffe',
    'Waffenkategorie: Klingenwaffen',
    'Name: Testdrei Attribute',
    'Attribute: GEW+KRA+INT',
    'Mindestattribute: GEW 2, KRA 3, INT 4',
  ].join('\n'));
  const block = ergebnis.bloecke[0];
  assert.deepEqual(block.config.attribute, ['GEW', 'KRA']);
  const mindest = readItemMindestattribute(block.config.mindestattribute);
  assert.deepEqual(mindest.aktiv, ['GEW', 'KRA']);
  const meldungen = block.meldungen.map(m => m.grund).join(' | ');
  assert.match(meldungen, /INT/);
});

test('INT-000112: Komplexität — Kurzform und ausgeschrieben, sonst leer + Meldung', () => {
  const ergebnis = parseItemImport([
    'Nahkampfwaffe',
    'Waffenkategorie: Klingenwaffen',
    'Name: Testkomplexitaet Unbekannt',
    'Komplexität: X',
    '',
    'Nahkampfwaffe',
    'Waffenkategorie: Klingenwaffen',
    'Name: Testkomplexitaet Ausgeschrieben',
    'Komplexität: Fachmann',
    '',
    'Nahkampfwaffe',
    'Waffenkategorie: Klingenwaffen',
    'Name: Testkomplexitaet Ungelernt',
    'Komplexität: U',
  ].join('\n'));
  assert.equal(ergebnis.bloecke.length, 3);
  assert.equal(ergebnis.bloecke[0].config.komplexitaet, undefined);
  assert.match(ergebnis.bloecke[0].meldungen.map(m => m.grund).join(' '), /X/);
  assert.equal(readItemKomplexitaetsStufe(ergebnis.bloecke[1].config.komplexitaet), 'fachmann');
  assert.equal(readItemKomplexitaetsStufe(ergebnis.bloecke[2].config.komplexitaet), 'ungelernt');
});

test('INT-000112: Merkmal mit Leerzeichen im Namen („Lange Waffe“)', () => {
  const ergebnis = parseItemImport([
    'Nahkampfwaffe',
    'Waffenkategorie: Klingenwaffen',
    'Name: Testmerkmal Lange Waffe',
    'Merkmale: Lange Waffe',
    '',
    'Nahkampfwaffe',
    'Waffenkategorie: Klingenwaffen',
    'Name: Testmerkmal Lange Waffe Stufe',
    'Merkmale: Lange Waffe 2',
  ].join('\n'));
  const [ohneStufe, mitStufe] = ergebnis.bloecke;
  // Der vollständige Eintrag wird gegen die Merkmalsnamen geprüft — „Lange
  // Waffe“ ist ein gültiges Merkmal der Nahkampfwaffe und wird angelegt.
  assert.deepEqual(readItemMerkmalAuswahl(ohneStufe.config.merkmale), ['Lange Waffe']);
  assert.equal(ohneStufe.config.merkmalStufen, undefined);
  assert.equal(ohneStufe.meldungen.length, 0);
  // „Lange Waffe“ ist kein *-Merkmal: die Stufe wird verworfen und
  // gemeldet, das Merkmal selbst wird trotzdem angelegt.
  assert.deepEqual(readItemMerkmalAuswahl(mitStufe.config.merkmale), ['Lange Waffe']);
  assert.equal(mitStufe.config.merkmalStufen, undefined);
  assert.match(mitStufe.meldungen.map(m => m.grund).join(' '), /2/);
});

test('INT-000112: unbekanntes Merkmal und ungültige Stufe', () => {
  const ergebnis = parseItemImport([
    'Nahkampfwaffe',
    'Waffenkategorie: Klingenwaffen',
    'Name: Testmerkmal Unbekannt',
    'Merkmale: Funkenflug',
    '',
    'Nahkampfwaffe',
    'Waffenkategorie: Klingenwaffen',
    'Name: Testmerkmal Stufe',
    'Merkmale: Scharf 9',
  ].join('\n'));
  const [unbekannt, stufe] = ergebnis.bloecke;
  assert.equal(unbekannt.config.merkmale, undefined);
  assert.match(unbekannt.meldungen.map(m => m.grund).join(' '), /Funkenflug/);
  // Gültiges Merkmal mit ungültiger Stufe → Merkmal ohne Stufe + Meldung.
  assert.deepEqual(readItemMerkmalAuswahl(stufe.config.merkmale), ['Scharf']);
  assert.equal(stufe.config.merkmalStufen, undefined);
  assert.match(stufe.meldungen.map(m => m.grund).join(' '), /9/);
});

test('INT-000112: ein Block ohne „Name:“ wird trotzdem angelegt (leerer Name)', () => {
  const ergebnis = parseItemImport([
    'Nahkampfwaffe',
    'Waffenkategorie: Klingenwaffen',
    '',
    'Preis: 4 L',
    'Härte: 3',
  ].join('\n'));
  assert.equal(ergebnis.bloecke.length, 1);
  const block = ergebnis.bloecke[0];
  assert.equal(block.name, '');
  assert.equal(block.config.preis, '4 L');
  assert.equal(block.config.haerte, '3');
  assert.match(block.meldungen.map(m => m.grund).join(' '), /Name/);
});

test('INT-000112: Waffenblock ohne „Waffenkategorie:“ — Waffenart bleibt leer + Meldung', () => {
  const ergebnis = parseItemImport([
    'Nahkampfwaffe',
    '',
    'Name: Testohne Waffenart',
    'Preis: 4 L',
  ].join('\n'));
  const block = ergebnis.bloecke[0];
  assert.equal(block.config.waffenart, undefined);
  assert.match(block.meldungen.map(m => m.grund).join(' '), /Waffenkategorie/);
});

test('INT-000112: eine ungültige Waffenart bleibt leer + Meldung', () => {
  const ergebnis = parseItemImport([
    'Nahkampfwaffe',
    'Waffenkategorie: Wurfwaffen',
    'Name: Testfalsche Waffenart',
  ].join('\n'));
  const block = ergebnis.bloecke[0];
  assert.equal(block.config.waffenart, undefined);
  assert.match(block.meldungen.map(m => m.grund).join(' '), /Wurfwaffen/);
});

test('INT-000112: die übrigen Kategorien nutzen ihre eigenen Felder', () => {
  const ergebnis = parseItemImport([
    'Fernkampfwaffe',
    'Waffenkategorie: Wurfwaffen',
    '',
    'Name: Testwurf',
    'Preis: 2 L',
    'Reichweite: 50/100/200',
    'Attribute: GEW',
    '',
    'Schild',
    '',
    'Name: Testschild',
    'Preis: 9 L',
    'Verteidigung: 3',
    'Behinderung: 1',
    'Tick-Zuschlag: 2',
    '',
    'Rüstung',
    '',
    'Name: Testruestung',
    'Preis: 20 L',
    'Verteidigung: 4',
    'Schadensreduktion: 2',
    'Behinderung: 1',
    '',
    'Gegenstand',
    '',
    'Name: Testgegenstand',
    'Preis: 1 L',
    'Last: 1',
    'Härte: 2',
    'Komplexität: U',
  ].join('\n'));
  assert.equal(ergebnis.bloecke.length, 4);
  const [wurf, schild, ruestung, gegenstand] = ergebnis.bloecke;

  assert.equal(wurf.kategorie, 'fernkampfwaffe');
  assert.equal(wurf.config.waffenart, 'wurffwaffen');
  assert.equal(wurf.config.reichweite, '50/100/200');
  assert.deepEqual(wurf.config.attribute, ['GEW']);

  assert.equal(schild.kategorie, 'schild');
  assert.equal(schild.config.verteidigung, '3');
  assert.equal(schild.config.behinderung, '1');
  assert.equal(schild.config.tickZuschlag, '2');

  assert.equal(ruestung.kategorie, 'ruestung');
  assert.equal(ruestung.config.schadensreduktion, '2');
  assert.equal(ruestung.config.verteidigung, '4');

  assert.equal(gegenstand.kategorie, 'gegenstand');
  assert.equal(gegenstand.config.preis, '1 L');
  assert.equal(gegenstand.config.last, '1');
  assert.equal(gegenstand.config.haerte, '2');
  assert.equal(readItemKomplexitaetsStufe(gegenstand.config.komplexitaet), 'ungelernt');
  // Kein Attribut-, Mindestattribute- oder Merkmal-Panel beim Gegenstand.
  assert.equal(gegenstand.config.attribute, undefined);
  assert.equal(gegenstand.config.mindestattribute, undefined);
  assert.equal(gegenstand.config.merkmale, undefined);
});

test('INT-000112: ein Label einer fremden Kategorie wird gemeldet und nicht gespeichert', () => {
  const ergebnis = parseItemImport([
    'Nahkampfwaffe',
    'Waffenkategorie: Klingenwaffen',
    '',
    'Name: Testfremdes Label',
    'Preis: 3 L',
    'Reichweite: 50',
  ].join('\n'));
  const block = ergebnis.bloecke[0];
  assert.equal(block.config.reichweite, undefined);
  assert.equal(block.config.preis, '3 L');
  assert.equal(block.config.waffenart, 'klingenwaffen');
  const meldungen = block.meldungen.map(m => m.grund).join(' ');
  assert.match(meldungen, /Reichweite/);
  assert.match(meldungen, /Nahkampfwaffe/);
});

test('INT-000112: Duplikate — Bestand und innerhalb desselben Laufs', () => {
  const datei = [
    'Nahkampfwaffe',
    'Waffenkategorie: Klingenwaffen',
    '',
    'Name: Testdublette',
    'Preis: 4 L',
    '',
    'Nahkampfwaffe',
    'Waffenkategorie: Klingenwaffen',
    '',
    'Name: testdublette',
    'Preis: 5 L',
  ].join('\n');

  // Erster Lauf: der Name existiert noch nicht → ein Import; der zweite
  // Block mit demselben Namen (nur anders geschrieben) wird weder angelegt
  // noch gezählt (keine Dublette in der Bibliothek).
  const ersterPlan = planItemImport(parseItemImport(datei), []);
  assert.equal(ersterPlan.importieren.length, 1);
  assert.equal(ersterPlan.ueberspringen.length, 0);
  assert.equal(ersterPlan.doppelt.length, 1);
  assert.match(ersterPlan.doppelt[0].grund, /mehrfach/);

  // Zweiter Lauf: der Name existiert bereits → Skip mit Meldung; der zweite
  // Block wird als Dublette im Lauf behandelt und nicht erneut gezählt.
  const zweiterPlan = planItemImport(parseItemImport(datei), ['Testdublette']);
  assert.equal(zweiterPlan.importieren.length, 0);
  assert.equal(zweiterPlan.ueberspringen.length, 1);
  assert.equal(zweiterPlan.doppelt.length, 1);
  assert.equal(zweiterPlan.ueberspringen[0].grund, ITEM_IMPORT_UEBERSPRUNGEN_GRUND);
  assert.equal(zweiterPlan.ueberspringen[0].grund, 'übersprungen: Name existiert bereits');
});

test('INT-000112: leere Namen nehmen nicht an der Duplikaterkennung teil', () => {
  const datei = [
    'Nahkampfwaffe',
    'Preis: 1 L',
    '',
    'Nahkampfwaffe',
    'Preis: 2 L',
  ].join('\n');
  const plan = planItemImport(parseItemImport(datei), ['']);
  assert.equal(plan.importieren.length, 2);
  assert.equal(plan.ueberspringen.length, 0);
});

test('INT-000112: leere Datei und Datei ohne Kopfzeile brechen nicht ab', () => {
  const leer = parseItemImport('');
  assert.equal(leer.bloecke.length, 0);
  assert.equal(leer.meldungen.length, 1);

  const ohneKopfzeile = parseItemImport('Preis: 5 L\nName: Testohne Kopfzeile');
  assert.equal(ohneKopfzeile.bloecke.length, 0);
  assert.equal(ohneKopfzeile.meldungen.length, 1);
  assert.match(ohneKopfzeile.meldungen[0].grund, /Testohne Kopfzeile/);
});

test('INT-000112: hochgestellte Ziffern werden aus dem Namen entfernt', () => {
  assert.equal(itemImportNameBereinigen('Khopesh⁵'), 'Khopesh');
  assert.equal(itemImportNameBereinigen('  Schwert¹  '), 'Schwert');
  assert.equal(itemImportNameSchluessel(' TestDublette '), 'testdublette');
});

test('INT-000112: geerbte Object.prototype-Eigenschaften sind keine Kategorie-Kopfzeile', () => {
  // „constructor“ ist kein Kategorie-Label: Der Text vor der ersten echten
  // Kopfzeile ist kein Block und wird als nicht erkannt gemeldet.
  const ergebnis = parseItemImport([
    'constructor',
    '__proto__',
    '',
    'Nahkampfwaffe',
    'Waffenkategorie: Klingenwaffen',
    '',
    'Name: TestKonstruktor',
  ].join('\n'));
  assert.equal(ergebnis.bloecke.length, 1);
  assert.equal(ergebnis.bloecke[0].kategorie, 'nahkampfwaffe');
  assert.equal(ergebnis.bloecke[0].name, 'TestKonstruktor');
  assert.equal(ergebnis.meldungen.length, 1);
  assert.match(ergebnis.meldungen[0].grund, /nicht importiert/i);
});

test('INT-000112: ein Label „constructor“ ist ein unbekanntes Feld', () => {
  const ergebnis = parseItemImport([
    'Nahkampfwaffe',
    'Waffenkategorie: Klingenwaffen',
    '',
    'Name: TestFremdesLabel',
    'constructor: 5',
    'Preis: 2 L',
  ].join('\n'));
  const block = ergebnis.bloecke[0];
  assert.equal(block.config.preis, '2 L');
  assert.equal(Object.prototype.hasOwnProperty.call(block.config, 'constructor'), false);
  const meldungen = block.meldungen.map(m => m.grund).join(' ');
  assert.match(meldungen, /Unbekanntes Feld/);
  assert.match(meldungen, /constructor/);
});

test('INT-000112: ein fehlgeschlagener POST bricht den Importlauf nicht ab', async () => {
  const datei = [
    'Nahkampfwaffe',
    'Waffenkategorie: Klingenwaffen',
    '',
    'Name: TestFehler Eins',
    '',
    'Nahkampfwaffe',
    'Waffenkategorie: Klingenwaffen',
    '',
    'Name: TestFehler Zwei',
    '',
    'Nahkampfwaffe',
    'Waffenkategorie: Klingenwaffen',
    '',
    'Name: TestFehler Drei',
  ].join('\n');
  const plan = planItemImport(parseItemImport(datei), []);
  assert.equal(plan.importieren.length, 3);

  // Der zweite POST lehnt ab (Transportfehler) — der Lauf läuft weiter.
  const lauf = await fuehreItemImportAus(plan, async block => {
    if (block.name === 'TestFehler Zwei') throw new Error('Netzwerkfehler');
  });

  assert.equal(lauf.imported, 2);
  assert.equal(lauf.skipped, 0);
  assert.deepEqual(lauf.angelegtNamen, ['TestFehler Eins', 'TestFehler Drei']);

  const fehlgeschlagen = lauf.meldungen.filter(m => m.grund === ITEM_IMPORT_SPEICHERN_FEHLGESCHLAGEN);
  assert.equal(fehlgeschlagen.length, 1);
  assert.equal(fehlgeschlagen[0].name, 'TestFehler Zwei');
});

test('INT-000112: ein HTTP-Fehlerstatus wird wie ein Transportfehler behandelt', async () => {
  const plan = planItemImport(parseItemImport([
    'Nahkampfwaffe',
    'Waffenkategorie: Klingenwaffen',
    '',
    'Name: TestFehlerstatus',
  ].join('\n')), []);
  const lauf = await fuehreItemImportAus(plan, async () => {
    throw new Error('HTTP 500');
  });
  assert.equal(lauf.imported, 0);
  assert.equal(lauf.meldungen.length, 1);
  assert.equal(lauf.meldungen[0].grund, ITEM_IMPORT_SPEICHERN_FEHLGESCHLAGEN);
});

/* ------------------------------------------------------------------ */
/* INT-000115: Markdown-Fettformatierung und „keine Angabe“ (A2)        */
/* ------------------------------------------------------------------ */

test('INT-000115: itemImportFettmarkerEntfernen entfernt nur `**`-Paare', () => {
  assert.equal(itemImportFettmarkerEntfernen('**Nahkampfwaffe**'), 'Nahkampfwaffe');
  assert.equal(itemImportFettmarkerEntfernen('**Name:** Khopesh'), 'Name: Khopesh');
  assert.equal(
    itemImportFettmarkerEntfernen('**Waffenkategorie:** Handgemenge'),
    'Waffenkategorie: Handgemenge',
  );
  assert.equal(itemImportFettmarkerEntfernen('Merkmale: **Scharf** 2'), 'Merkmale: Scharf 2');
  // Ein einzeln stehendes `*` bleibt erhalten; keine weitere Markdown-Syntax.
  assert.equal(itemImportFettmarkerEntfernen('Merkmale: Teilbar(*)'), 'Merkmale: Teilbar(*)');
  assert.equal(itemImportFettmarkerEntfernen('*kursiv*'), '*kursiv*');
  assert.equal(itemImportFettmarkerEntfernen('# Überschrift'), '# Überschrift');
});

test('INT-000115: eine Markdown-Datei im Format des Auftraggebers wird vollständig importiert', () => {
  // Nachbau der QA-Datei „qa-items-markdown-fett.md“ (TC-SF33-115-01):
  // `**`-Fettmarkierung, zwei nachgestellte Leerzeichen je Kopf-/Feldzeile,
  // Vorzeile „Name: Waffenliste“.
  const datei = [
    'Name: Waffenliste',
    '',
    '**Nahkampfwaffe**  ',
    '**Waffenkategorie:** Klingenwaffen  ',
    '',
    '**Name:** QA-Khopesh⁵  ',
    '**Preis:** 6 L  ',
    '**Last:** 2  ',
    '**Härte:** 6  ',
    '**Komplexität:** G  ',
    '**Schaden:** 1W10+1  ',
    '**Waffengeschwindigkeit:** 7  ',
    '**Attribute:** BEW+STÄ  ',
    '**Mindestattribute:** BEW 2, STÄ 3  ',
    '**Merkmale:** Scharf 2  ',
    '',
    '**Nahkampfwaffe**  ',
    '**Waffenkategorie:** Klingenwaffen  ',
    '',
    '**Name:** QA-Parierdolch  ',
    '**Preis:** 4 L  ',
    '**Last:** 1  ',
    '**Härte:** 5  ',
    '**Komplexität:** U  ',
    '**Schaden:** 1W6  ',
    '**Waffengeschwindigkeit:** 6  ',
    '**Attribute:** BEW+INT  ',
    '**Mindestattribute:** BEW 2  ',
    '**Merkmale:** Parierwaffe 0  ',
    '',
    '**Nahkampfwaffe**  ',
    '**Waffenkategorie:** Klingenwaffen  ',
    '',
    '**Name:** QA-Fulnisch  ',
    '**Preis:** 3 L  ',
    '**Last:** 1  ',
    '**Härte:** 5  ',
    '**Komplexität:** A  ',
    '**Schaden:** 1W6  ',
    '**Waffengeschwindigkeit:** 6  ',
    '**Attribute:** INT  ',
    '**Mindestattribute:** INT 1  ',
    '**Merkmale:** –  ',
    '',
    '**Nahkampfwaffe**  ',
    '**Waffenkategorie:** Handgemenge  ',
    '',
    '**Name:** QA-Dornring  ',
    '**Preis:** 8 L  ',
    '**Last:** 1  ',
    '**Härte:** 6  ',
    '**Komplexität:** G  ',
    '**Schaden:** 1W4  ',
    '**Waffengeschwindigkeit:** 7  ',
    '**Attribute:** STÄ  ',
    '**Mindestattribute:** STÄ 2  ',
    '**Merkmale:** –  ',
    '',
    '**Nahkampfwaffe**  ',
    '**Waffenkategorie:** Klingenwaffen  ',
    '',
    '**Name:** QA-Sternwert  ',
    '**Preis:** 2 L  ',
    '**Last:** 1  ',
    '**Härte:** 4  ',
    '**Komplexität:** F  ',
    '**Schaden:** 1W4  ',
    '**Waffengeschwindigkeit:** 5  ',
    '**Attribute:** STÄ  ',
    '**Mindestattribute:** STÄ 1  ',
    '**Merkmale:** Teilbar(*)  ',
    '',
    '**Nahkampfwaffe**  ',
    '**Waffenkategorie:** Klingenwaffen  ',
    '',
    '**Name:** QA-Ohneangabe  ',
    '**Preis:** –  ',
    '**Last:** 1  ',
    '**Härte:** –  ',
    '**Schaden:** 1W8  ',
    '**Waffengeschwindigkeit:** 5  ',
    '**Attribute:** STÄ  ',
    '**Merkmale:** –',
  ].join('\n');

  const ergebnis = parseItemImport(datei);
  assert.equal(ergebnis.bloecke.length, 6);
  // Die Vorzeile bleibt gemäß INT-000112 A1 kein Block und wird gemeldet.
  assert.equal(ergebnis.meldungen.length, 1);
  assert.match(ergebnis.meldungen[0].grund, /Nicht als Gegenstand erkannt/);
  assert.match(ergebnis.meldungen[0].grund, /Waffenliste/);

  const [khopesh, parierdolch, fulnisch, dornring, sternwert, ohneangabe] = ergebnis.bloecke;

  // QA-Khopesh: alle Angaben werden übernommen („BEW“→GEW, „STÄ“→KRA).
  assert.equal(khopesh.name, 'QA-Khopesh');
  assert.equal(khopesh.config.waffenart, 'klingenwaffen');
  assert.equal(khopesh.config.preis, '6 L');
  assert.equal(readItemKomplexitaetsStufe(khopesh.config.komplexitaet), 'geselle');
  assert.deepEqual(khopesh.config.attribute, ['GEW', 'KRA']);
  const mindestKhopesh = readItemMindestattribute(khopesh.config.mindestattribute);
  assert.deepEqual(mindestKhopesh.aktiv, ['GEW', 'KRA']);
  assert.deepEqual(mindestKhopesh.werte, { GEW: '2', KRA: '3' });
  assert.deepEqual(readItemMerkmalAuswahl(khopesh.config.merkmale), ['Scharf']);
  assert.deepEqual(readItemMerkmalStufenAngezeigt(khopesh.config.merkmalStufen), { Scharf: 'II' });
  assert.equal(khopesh.meldungen.length, 0);

  // QA-Parierdolch: „Parierwaffe 0“ → Merkmal ohne Stufe + Meldung.
  assert.equal(parierdolch.name, 'QA-Parierdolch');
  assert.deepEqual(readItemMerkmalAuswahl(parierdolch.config.merkmale), ['Parierwaffe']);
  assert.equal(parierdolch.config.merkmalStufen, undefined);
  const meldungenParierdolch = parierdolch.meldungen.map(m => m.grund).join(' ');
  assert.match(meldungenParierdolch, /Parierwaffe/);
  assert.match(meldungenParierdolch, /0/);

  // QA-Fulnisch: „Komplexität: A“ → leer + Meldung.
  assert.equal(fulnisch.config.komplexitaet, undefined);
  assert.match(fulnisch.meldungen.map(m => m.grund).join(' '), /„A"/);

  // QA-Dornring: „Handgemenge“ ist keine gültige Nahkampf-Waffenart — die
  // Waffenart bleibt leer, der Eintrag wird trotzdem angelegt.
  assert.equal(dornring.config.waffenart, undefined);
  assert.match(dornring.meldungen.map(m => m.grund).join(' '), /Handgemenge/);

  // QA-Sternwert: das einzelne `*` in „Teilbar(*)“ bleibt unverändert.
  assert.match(sternwert.meldungen.map(m => m.grund).join(' '), /Teilbar\(\*\)/);

  // QA-Ohneangabe: „–“ in Preis und Härte ist „keine Angabe“ (Annahme A2),
  // es gibt keine Meldung zu diesem Eintrag.
  assert.equal(ohneangabe.name, 'QA-Ohneangabe');
  assert.equal(ohneangabe.config.preis, undefined);
  assert.equal(ohneangabe.config.haerte, undefined);
  assert.equal(ohneangabe.config.last, '1');
  assert.equal(ohneangabe.config.schaden, '1W8');
  assert.deepEqual(readItemMerkmalAuswahl(ohneangabe.config.merkmale), []);
  assert.equal(ohneangabe.meldungen.length, 0);

  // Der Importplan legt alle sechs Blöcke an (0 übersprungen, 0 doppelt).
  const plan = planItemImport(ergebnis, []);
  assert.equal(plan.importieren.length, 6);
  assert.equal(plan.ueberspringen.length, 0);
  assert.equal(plan.doppelt.length, 0);
});

test('INT-000115: Fettmarker im Wertanteil werden entfernt, ein einzelner Stern bleibt', () => {
  const ergebnis = parseItemImport([
    '**Nahkampfwaffe**',
    '**Waffenkategorie:** Klingenwaffen',
    '',
    '**Name:** QA-Sternschild',
    '**Merkmale:** **Scharf** 2',
    '',
    '**Nahkampfwaffe**',
    '**Waffenkategorie:** Klingenwaffen',
    '',
    '**Name:** QA-Sternwert',
    '**Merkmale:** Teilbar(*)',
  ].join('\n'));
  assert.equal(ergebnis.bloecke.length, 2);

  const [sternschild, sternwert] = ergebnis.bloecke;
  // „**Scharf** 2“ wurde zu „Scharf 2“ ausgewertet und als gültiges Merkmal
  // mit Stufe angelegt.
  assert.deepEqual(readItemMerkmalAuswahl(sternschild.config.merkmale), ['Scharf']);
  assert.deepEqual(readItemMerkmalStufenAngezeigt(sternschild.config.merkmalStufen), { Scharf: 'II' });
  assert.equal(sternschild.meldungen.length, 0);

  // „Teilbar(*)“ wird durch das Stripping nicht verfälscht (es wurde nur das
  // `**`-Paar entfernt, nicht das einzelne Sternzeichen).
  assert.equal(sternwert.meldungen.length, 1);
  assert.match(sternwert.meldungen[0].grund, /Teilbar\(\*\)/);
});

test('INT-000115: ein allein stehendes „–“ oder „-“ in Textfeldern bedeutet „keine Angabe“ (Annahme A2)', () => {
  const ergebnis = parseItemImport([
    'Nahkampfwaffe',
    'Waffenkategorie: Klingenwaffen',
    'Name: Testkeine Angabe',
    'Preis: –',
    'Last: 1',
    'Härte: -',
    'Schaden: 1W8',
    '',
    'Schild',
    'Name: Testkeine Angabe Schild',
    'Preis: -',
    'Verteidigung: –',
    'Behinderung: -',
    'Tick-Zuschlag: –',
  ].join('\n'));
  assert.equal(ergebnis.bloecke.length, 2);

  const [waffe, schild] = ergebnis.bloecke;
  assert.equal(waffe.config.preis, undefined);
  assert.equal(waffe.config.haerte, undefined);
  assert.equal(waffe.config.last, '1');
  assert.equal(waffe.config.schaden, '1W8');
  assert.equal(waffe.meldungen.length, 0);

  assert.equal(schild.config.preis, undefined);
  assert.equal(schild.config.verteidigung, undefined);
  assert.equal(schild.config.behinderung, undefined);
  assert.equal(schild.config.tickZuschlag, undefined);
  assert.equal(schild.meldungen.length, 0);
});

test('INT-000115: Minuszeichen innerhalb von Werten bleiben unverändert', () => {
  const ergebnis = parseItemImport([
    'Nahkampfwaffe',
    'Waffenkategorie: Klingenwaffen',
    'Name: Testminus im Wert',
    'Schaden: 1W6-1',
    'Preis: 2 L',
  ].join('\n'));
  const block = ergebnis.bloecke[0];
  assert.equal(block.config.schaden, '1W6-1');
  assert.equal(block.config.preis, '2 L');
  assert.equal(block.meldungen.length, 0);
});

test('INT-000115: „Komplexität: –“ bleibt bei der bestehenden Unbekannt-Meldung (kein Textfeld)', () => {
  // „Komplexität“ ist ein Stufen-Panel und gehört nicht zu den wörtlichen
  // Textfeldern der Annahme A2 — der allein stehende Strich wird gemeldet.
  const ergebnis = parseItemImport([
    'Nahkampfwaffe',
    'Waffenkategorie: Klingenwaffen',
    'Name: Testkomplexitaet Strich',
    'Komplexität: –',
  ].join('\n'));
  const block = ergebnis.bloecke[0];
  assert.equal(block.config.komplexitaet, undefined);
  assert.equal(block.meldungen.length, 1);
  assert.match(block.meldungen[0].grund, /Komplexität/);
  assert.match(block.meldungen[0].grund, /–/);
});
