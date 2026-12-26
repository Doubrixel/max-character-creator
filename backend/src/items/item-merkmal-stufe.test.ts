import assert from 'node:assert/strict';
import test from 'node:test';

import {
  isItemMerkmalStufeZiffer,
  itemMerkmalStufeEingabeWert,
  itemMerkmalStufeRoemisch,
  readItemMerkmalStufeAnzeige,
  readItemMerkmalStufenAngezeigt,
  ITEM_MERKMAL_STUFEN_ROEMISCH,
  ITEM_MERKMAL_STUFEN_ZIFFERN,
} from '@mcc/shared';

/**
 * INT-000109 (SF-000032): Stufenfeld der *-Merkmale — Position rechts
 * neben dem Merkmal (View), Eingabe auf die Ziffern 1–5 beschränkt und
 * Umwandlung in eine römische Ziffer (I, II, III, IV, V).
 *
 * Abgedeckt ist die datenlogische Seite der Verfeinerung:
 * 1. Eingabebeschränkung: nur eine einzelne Ziffer 1–5 wird übernommen —
 *    Buchstaben, „0“, „6“–„9“ und mehrstellige Zahlen werden abgewiesen
 *    (Eingabeverhinderung, keine Fehlermeldung).
 * 2. Umwandlung: 1→I, 2→II, 3→III, 4→IV, 5→V.
 * 3. Altbestand: eine gespeicherte Ziffern-Stufe („2“) wird beim Öffnen in
 *    die römische Darstellung („II“) überführt; Werte außerhalb von 1–5
 *    (z. B. „abc“, „12“) bleiben unverändert erhalten — es geht kein
 *    Bestandswert verloren.
 */

test('INT-000109: erlaubt sind ausschließlich die Ziffern 1–5', () => {
  assert.deepEqual([...ITEM_MERKMAL_STUFEN_ZIFFERN], ['1', '2', '3', '4', '5']);
  for (const ziffer of ['1', '2', '3', '4', '5']) {
    assert.equal(isItemMerkmalStufeZiffer(ziffer), true, `Ziffer ${ziffer} muss erlaubt sein`);
  }
  // Negativfälle: Buchstaben, „0“, „6“–„9“, mehrstellige Zahlen, Leerraum.
  for (const wert of ['a', 'A', '0', '6', '7', '8', '9', '12', '1a', '', ' ', '-1', '1.5']) {
    assert.equal(isItemMerkmalStufeZiffer(wert), false, `Wert „${wert}" darf nicht erlaubt sein`);
  }
  // Nicht-Strings sind ebenfalls unzulässig.
  assert.equal(isItemMerkmalStufeZiffer(1), false);
  assert.equal(isItemMerkmalStufeZiffer(null), false);
  assert.equal(isItemMerkmalStufeZiffer(undefined), false);
});

test('INT-000109: unzulässige Eingaben werden nicht übernommen (Eingabeverhinderung)', () => {
  // Nur eine einzelne Ziffer 1–5 kommt an.
  for (const ziffer of ['1', '2', '3', '4', '5']) {
    assert.equal(itemMerkmalStufeEingabeWert(ziffer), ziffer);
  }
  // Negativfälle: der Feldinhalt bleibt unverändert (null = abgewiesen).
  for (const wert of ['a', '0', '6', '9', 'a9', '3 ', ' ']) {
    assert.equal(itemMerkmalStufeEingabeWert(wert), null, `Eingabe „${wert}" muss abgewiesen werden`);
  }
  // Mehrstellige Zahlen: das Feld wird geleert — im Feld steht nie eine
  // mehrstellige Zahl (nach dem Tippen von „12" steht nichts im Feld).
  assert.equal(itemMerkmalStufeEingabeWert('12'), '');
  assert.equal(itemMerkmalStufeEingabeWert('12345'), '');
  // Löschen des Feldinhalts ist zulässig (leeres Feld).
  assert.equal(itemMerkmalStufeEingabeWert(''), '');
});

test('INT-000109: die Ziffer 1–5 wird in die römische Ziffer umgewandelt', () => {
  assert.deepEqual(
    ['1', '2', '3', '4', '5'].map(ziffer => itemMerkmalStufeRoemisch(ziffer)),
    ['I', 'II', 'III', 'IV', 'V'],
  );
  assert.deepEqual([...ITEM_MERKMAL_STUFEN_ROEMISCH], ['', 'I', 'II', 'III', 'IV', 'V']);
  // Unzulässige Werte werden nicht umgewandelt (leer — es wird nichts
  // angehängt und nichts gespeichert).
  assert.equal(itemMerkmalStufeRoemisch('0'), '');
  assert.equal(itemMerkmalStufeRoemisch('6'), '');
  assert.equal(itemMerkmalStufeRoemisch('12'), '');
  assert.equal(itemMerkmalStufeRoemisch('a'), '');
});

test('INT-000109: Altbestand mit Ziffern-Stufe wird beim Öffnen in die römische Ziffer überführt', () => {
  assert.equal(readItemMerkmalStufeAnzeige('2'), 'II');
  assert.equal(readItemMerkmalStufeAnzeige('1'), 'I');
  assert.equal(readItemMerkmalStufeAnzeige('3'), 'III');
  assert.equal(readItemMerkmalStufeAnzeige('4'), 'IV');
  assert.equal(readItemMerkmalStufeAnzeige('5'), 'V');
  // Bereits römische Werte bleiben unverändert.
  assert.equal(readItemMerkmalStufeAnzeige('II'), 'II');
  // Werte außerhalb von 1–5 bleiben unverändert erhalten (kein Datenverlust).
  assert.equal(readItemMerkmalStufeAnzeige('abc'), 'abc');
  assert.equal(readItemMerkmalStufeAnzeige('12'), '12');
  assert.equal(readItemMerkmalStufeAnzeige('0'), '0');
});

test('INT-000109: Stufen-Record wird in der Anzeige umgewandelt, Altbestand mitgelesen', () => {
  assert.deepEqual(
    readItemMerkmalStufenAngezeigt({ Defensiv: '2', Kritisch: '3', Ohne: '' }),
    { Defensiv: 'II', Kritisch: 'III' },
  );
  // Altbestand im Instanz-Format (merkmalTexte) wird weiterhin gelesen.
  assert.deepEqual(
    readItemMerkmalStufenAngezeigt(undefined, { Defensiv: ['alt A', 'alt B'] }),
    { Defensiv: 'alt A' },
  );
  // Neues Format hat Vorrang; der Altbestand füllt nur Lücken.
  assert.deepEqual(
    readItemMerkmalStufenAngezeigt({ Defensiv: '2' }, { Defensiv: ['alt'], Kritisch: ['4'] }),
    { Defensiv: 'II', Kritisch: 'IV' },
  );
  // Garbage schlägt nie fehl.
  assert.deepEqual(readItemMerkmalStufenAngezeigt(null), {});
  assert.deepEqual(readItemMerkmalStufenAngezeigt('Defensiv'), {});
  assert.deepEqual(readItemMerkmalStufenAngezeigt(42), {});
});

test('INT-000109: gespeicherte römische Ziffer bleibt beim erneuten Laden erhalten', () => {
  // Roundtrip wie in der View: speichern → laden → anzeigen.
  const gespeichert = { Defensiv: 'II', Zweihändig: '' };
  const geladen = readItemMerkmalStufenAngezeigt(gespeichert);
  assert.equal(geladen.Defensiv, 'II');
  // Nur nicht-leere Stufen werden gespeichert (Merkmal ohne Stufe).
  const merkmalStufen: Record<string, string> = {};
  for (const [name, wert] of Object.entries(geladen)) {
    if (wert.trim()) merkmalStufen[name] = wert;
  }
  assert.deepEqual(merkmalStufen, { Defensiv: 'II' });
  assert.deepEqual(readItemMerkmalStufenAngezeigt(merkmalStufen), { Defensiv: 'II' });
});
