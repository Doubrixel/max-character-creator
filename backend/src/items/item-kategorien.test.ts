import assert from 'node:assert/strict';
import test from 'node:test';

import {
  itemMerkmale,
  readItemAttributeKeys,
  readItemMerkmalAuswahl,
  readItemMerkmalStufen,
  readItemMindestattribute,
  ITEM_MAX_ATTRIBUTE_AKTIV,
} from '@mcc/shared';

/**
 * INT-000107 (SF-000032): *-Merkmale als normale Checkbox mit Stufenfeld
 * statt Instanz-Chips — Unit-Tests für die geteilten Lese-Helfer.
 *
 * Abgedeckt werden alle drei Änderungen, soweit sie Datenlogik betreffen:
 * 1. Attribut-Panel-Layout: reine Ansichtssache der View (identisches Raster
 *    attributeGrid/attributeRow) — regressionssicher geprüft bleiben die
 *    unveränderten Attribut-/Mindestattribute-Lese-Helfer (Max 2, kanonische
 *    Reihenfolge) und die unveränderten Merkmalslisten je Kategorie.
 * 2. *-Merkmale als Checkbox: Auswahl je Name höchstens einmal — auch der
 *    Altbestand im Instanz-Format kollabiert zu einer Auswahl (kein
 *    Doppel-Eintrag, kein Lesefehler).
 * 3. Stufenfeld: `merkmalStufen` (neu) bzw. der erste nicht-leere Instanz-
 *    Text (`merkmalTexte`, Altbestand) — freier, optionaler Text.
 */

test('INT-000107: readItemMerkmalAuswahl liest das neue Array-Format (Namen, dedupliziert, defensiv)', () => {
  assert.deepEqual(
    readItemMerkmalAuswahl(['Defensiv', 'Zweihändig', 'Defensiv']),
    ['Defensiv', 'Zweihändig'],
  );
  // Leere Namen, Nicht-Strings und sonstige Fremdkörper entfallen.
  assert.deepEqual(
    readItemMerkmalAuswahl(['Kritisch', '', 42, null, { Defensiv: 1 }, true]),
    ['Kritisch'],
  );
  assert.deepEqual(readItemMerkmalAuswahl([]), []);
});

test('INT-000107: readItemMerkmalAuswahl liest den Altbestand im Instanz-Format defensiv', () => {
  // INT-000105/INT-000106-Format: Record Name → Instanz-Zahl bzw. true.
  assert.deepEqual(
    readItemMerkmalAuswahl({ Defensiv: 2, Zweihändig: 1, Aus: 0, Wahr: true, Kaputt: 'x' }),
    ['Defensiv', 'Zweihändig', 'Wahr'],
  );
  // Mehrere Instanzen eines *-Merkmals kollabieren zu einer Auswahl
  // (Negativfall: „Defensiv" taucht nicht zweimal auf).
  const auswahl = readItemMerkmalAuswahl({ Defensiv: 3, Kritisch: 2 });
  assert.equal(auswahl.filter(n => n === 'Defensiv').length, 1);
  assert.equal(auswahl.filter(n => n === 'Kritisch').length, 1);
  assert.deepEqual(auswahl, ['Defensiv', 'Kritisch']);
});

test('INT-000107: readItemMerkmalAuswahl schlägt bei garbage nie fehl', () => {
  assert.deepEqual(readItemMerkmalAuswahl(null), []);
  assert.deepEqual(readItemMerkmalAuswahl(undefined), []);
  assert.deepEqual(readItemMerkmalAuswahl('Defensiv'), []);
  assert.deepEqual(readItemMerkmalAuswahl(42), []);
  assert.deepEqual(readItemMerkmalAuswahl([['Defensiv']]), []);
});

test('INT-000107: readItemMerkmalStufen liest das neue merkmalStufen-Format', () => {
  assert.deepEqual(
    readItemMerkmalStufen({ Defensiv: '2', Kritisch: '3', Ohne: '' }),
    { Defensiv: '2', Kritisch: '3' },
  );
  // Freier Text bleibt unverändert erhalten (keine Validierung/Berechnung).
  assert.deepEqual(
    readItemMerkmalStufen({ Defensiv: 'gegen Magie +2' }),
    { Defensiv: 'gegen Magie +2' },
  );
  assert.deepEqual(readItemMerkmalStufen(null), {});
});

test('INT-000107: readItemMerkmalStufen übernimmt aus dem Altbestand den ersten nicht-leeren Instanz-Text', () => {
  assert.deepEqual(
    readItemMerkmalStufen(undefined, { Defensiv: ['alt A', 'alt B'], Leer: ['', ''] }),
    { Defensiv: 'alt A' },
  );
  // Neues Format hat Vorrang; der Altbestand füllt nur Lücken.
  assert.deepEqual(
    readItemMerkmalStufen({ Defensiv: 'neu' }, { Defensiv: ['alt'], Kritisch: ['drei'] }),
    { Defensiv: 'neu', Kritisch: 'drei' },
  );
});

test('INT-000107: Altbestand-Item lädt als eine Auswahl mit Stufe (Roundtrip ohne Fehler)', () => {
  const cfg = {
    merkmale: { Defensiv: 2, Zweihändig: 1 },
    merkmalTexte: { Defensiv: ['Wert A', 'Wert B'] },
  } as Record<string, unknown>;
  const auswahl = readItemMerkmalAuswahl(cfg.merkmale);
  const stufen = readItemMerkmalStufen(cfg.merkmalStufen, cfg.merkmalTexte);
  assert.deepEqual(auswahl, ['Defensiv', 'Zweihändig']);
  assert.deepEqual(stufen, { Defensiv: 'Wert A' });
  // Anwenden wie in ItemsView.startEdit: nur Kategorien-Merkmale, je Name
  // höchstens einmal angekreuzt.
  const defs = itemMerkmale('nahkampfwaffe').map(d => d.name);
  const aktiv = defs.filter(n => auswahl.includes(n));
  assert.equal(aktiv.filter(n => n === 'Defensiv').length, 1);
  assert.deepEqual(aktiv, ['Defensiv', 'Zweihändig']);
});

test('INT-000107: Speicherformat der View (Array + merkmalStufen) liest unverändert zurück', () => {
  const cfg = {
    kategorie: 'nahkampfwaffe',
    merkmale: ['Defensiv', 'Zweihändig'],
    merkmalStufen: { Defensiv: '2' },
  } as Record<string, unknown>;
  const auswahl = readItemMerkmalAuswahl(cfg.merkmale);
  const stufen = readItemMerkmalStufen(cfg.merkmalStufen, cfg.merkmalTexte);
  assert.deepEqual(auswahl, ['Defensiv', 'Zweihändig']);
  assert.deepEqual(stufen, { Defensiv: '2' });
});

test('INT-000107 (Regression): Merkmalslisten je Kategorie sind unverändert', () => {
  const nahkampf = itemMerkmale('nahkampfwaffe');
  assert.equal(nahkampf.length, 27);
  assert.equal(nahkampf.filter(d => d.mehrfach).length, 9);
  const fernkampf = itemMerkmale('fernkampfwaffe');
  assert.equal(fernkampf.length, 18);
  assert.equal(fernkampf.filter(d => d.mehrfach).length, 5);
  const schild = itemMerkmale('schild');
  assert.equal(schild.length, 5);
  assert.deepEqual(
    schild.filter(d => d.mehrfach).map(d => d.name),
    ['Defensiv'],
  );
  const ruestung = itemMerkmale('ruestung');
  assert.equal(ruestung.length, 5);
  assert.equal(ruestung.filter(d => d.mehrfach).length, 0);
  // „Gegenstand" bietet weiterhin keine Merkmale an.
  assert.deepEqual(itemMerkmale('gegenstand'), []);
});

test('INT-000107 (Regression): Attribut-/Mindestattribute-Lese-Helfer bleiben unverändert (Max 2)', () => {
  assert.equal(ITEM_MAX_ATTRIBUTE_AKTIV, 2);
  // Max-2-Grenze und kanonische Reihenfolge auch beim Lesen.
  assert.deepEqual(
    readItemAttributeKeys(['KRA', 'MUT', 'KLU']),
    ['MUT', 'KLU'],
  );
  const mindest = readItemMindestattribute({ KRA: '1', MUT: '2', KLU: '3' });
  assert.deepEqual(mindest.aktiv, ['MUT', 'KLU']);
  assert.deepEqual(mindest.werte, { MUT: '2', KLU: '3' });
});
