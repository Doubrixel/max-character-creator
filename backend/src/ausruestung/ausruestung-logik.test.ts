import assert from 'node:assert/strict';
import test from 'node:test';
import {
  STARTGELD_LUNARE,
  TELARE_PRO_LUNARE,
  TELARE_PRO_SOLARE,
  bucheKaufAb,
  bucheVerkaufGut,
  buildFinalCharacter,
  fuegeInventarHinzu,
  formatLunarenBetrag,
  geldbeutelInTelaren,
  istAusruestbareKategorie,
  normalisiereGeldbeutel,
  normalisiereInventar,
  parseItemPreisInLunaren,
  preisInTelaren,
  startGeldbeutel,
  vergibStartgeld,
  verkaufeAusInventar,
  type InventarEintrag,
  type StepDeltas,
} from '@mcc/shared';

/**
 * INT-000125 (SF-000035): Automatisierte Prüfung der reinen Ausrüstungs-
 * Logik aus @mcc/shared — Preis-Parsing der Bibliotheks-Items (Antwort „4a“),
 * Geldrechnung des Geldbeutels (Abbuchung zuerst aus den Lunaren, Antwort
 * „2c“), Startgeld (Antwort „3a“) und die Inventar-Operationen von Kauf und
 * Verkauf (Antworten „5a“, „6a“, „7a“, „2a“). Alle Daten sind synthetisch.
 */

const BEUTEL_LEER = { solare: 0, lunare: 0, telare: 0 };

function eintrag(overrides: Partial<InventarEintrag>): InventarEintrag {
  return {
    itemId: 'item-1',
    name: 'Synthetischer Dolch',
    kategorie: 'nahkampfwaffe',
    waffenart: 'klingenwaffen',
    preis: 3,
    beschreibung: 'Synthetische Beschreibung',
    config: { kategorie: 'nahkampfwaffe', preis: '3 L' },
    menge: 1,
    angelegt: false,
    ...overrides,
  };
}

test('INT-000125: Preise werden als eindeutig numerischer Lunare-Betrag gelesen', () => {
  // Bibliothekspreise wie in der QA-Bibliothek: „8 L“ → 8, „15“ → 15.
  assert.equal(parseItemPreisInLunaren('8 L'), 8);
  assert.equal(parseItemPreisInLunaren('15'), 15);
  assert.equal(parseItemPreisInLunaren('8L'), 8);
  assert.equal(parseItemPreisInLunaren(' 8 '), 8);
  assert.equal(parseItemPreisInLunaren('8 Lunaren'), 8);
  assert.equal(parseItemPreisInLunaren('8,5'), 8.5);
  assert.equal(parseItemPreisInLunaren('0'), 0);
  assert.equal(parseItemPreisInLunaren(0), 0);

  // Nicht eindeutig numerische Angaben sind nicht kaufbar.
  assert.equal(parseItemPreisInLunaren(''), null);
  assert.equal(parseItemPreisInLunaren('   '), null);
  assert.equal(parseItemPreisInLunaren('abc'), null);
  assert.equal(parseItemPreisInLunaren('L 8'), null);
  assert.equal(parseItemPreisInLunaren('8-12'), null);
  assert.equal(parseItemPreisInLunaren('-5'), null);
  assert.equal(parseItemPreisInLunaren(undefined), null);
  assert.equal(parseItemPreisInLunaren(null), null);
  assert.equal(parseItemPreisInLunaren({}), null);
  assert.equal(parseItemPreisInLunaren(-3), null);
});

test('INT-000125: Geldbeutel wird defensiv gelesen und bleibt ganzzahlig/nicht-negativ', () => {
  assert.deepEqual(normalisiereGeldbeutel(null), BEUTEL_LEER);
  assert.deepEqual(normalisiereGeldbeutel(undefined), BEUTEL_LEER);
  assert.deepEqual(normalisiereGeldbeutel('Kein Beutel'), BEUTEL_LEER);
  assert.deepEqual(normalisiereGeldbeutel({ solare: 2, lunare: 12, telare: 5 }), { solare: 2, lunare: 12, telare: 5 });
  assert.deepEqual(normalisiereGeldbeutel({ solare: -3, lunare: 'abc', telare: '4' }), { solare: 0, lunare: 0, telare: 4 });
  assert.deepEqual(normalisiereGeldbeutel({ solare: 2.7 }), { solare: 2, lunare: 0, telare: 0 });
});

test('INT-000125: Telare-Rechnung und Betragsformat', () => {
  assert.equal(TELARE_PRO_LUNARE, 10);
  assert.equal(TELARE_PRO_SOLARE, 100);
  assert.equal(geldbeutelInTelaren({ solare: 1, lunare: 2, telare: 3 }), 123);
  assert.equal(preisInTelaren(8), 80);
  assert.equal(preisInTelaren(8.5), 85);
  assert.equal(formatLunarenBetrag(90), '9 L');
  assert.equal(formatLunarenBetrag(85), '8 L 5 Telare');
});

test('INT-000125: Abbuchung zuerst aus den Lunaren — Abnahmebeispiel TC-AUSR-09', () => {
  // Solare 1, Lunare 3 (insgesamt 13 Lunare), Kauf für 8 Lunare:
  // erwartete Anzeige Solare 0, Lunare 5, Telare 0.
  const ergebnis = bucheKaufAb({ solare: 1, lunare: 3, telare: 0 }, preisInTelaren(8));
  assert.deepEqual(ergebnis, { solare: 0, lunare: 5, telare: 0 });
  assert.equal(geldbeutelInTelaren(ergebnis!), 50, 'Gesamtsumme sinkt exakt um 8 Lunare');
});

test('INT-000125: Abbuchung nutzt Lunare zuerst und wechselt größere Münzen ganzzahlig', () => {
  // Lunare allein decken den Preis: Solare und Telare bleiben unangetastet.
  assert.deepEqual(bucheKaufAb({ solare: 2, lunare: 10, telare: 4 }, preisInTelaren(8)), { solare: 2, lunare: 2, telare: 4 });
  // Zwei Solare decken 15 Lunare: beide werden gebrochen, 5 Lunare bleiben
  // als Wechselgeld (Gesamtsumme sinkt exakt um den Preis).
  assert.deepEqual(bucheKaufAb({ solare: 2, lunare: 0, telare: 0 }, preisInTelaren(15)), { solare: 0, lunare: 5, telare: 0 });
  assert.equal(geldbeutelInTelaren(bucheKaufAb({ solare: 2, lunare: 0, telare: 0 }, preisInTelaren(15))!), 50);
  // Exakter Kauf leert den Beutel vollständig.
  assert.deepEqual(bucheKaufAb({ solare: 0, lunare: 3, telare: 0 }, preisInTelaren(3)), BEUTEL_LEER);
  // Telare decken den Rest, wenn Lunare und Solare nicht reichen.
  assert.deepEqual(bucheKaufAb({ solare: 0, lunare: 0, telare: 50 }, preisInTelaren(3)), { solare: 0, lunare: 0, telare: 20 });
  // Ein Lunare wird gebrochen, wenn der Preis kleiner als ein Lunare ist.
  assert.deepEqual(bucheKaufAb({ solare: 0, lunare: 1, telare: 0 }, preisInTelaren(0.5)), { solare: 0, lunare: 0, telare: 5 });
  // Nicht genug Geld: keine Abbuchung möglich (Rückgabe null).
  assert.equal(bucheKaufAb({ solare: 0, lunare: 2, telare: 0 }, preisInTelaren(3)), null);
  assert.deepEqual(bucheKaufAb(BEUTEL_LEER, 0), BEUTEL_LEER);
  assert.equal(bucheKaufAb(BEUTEL_LEER, -1), null);
  assert.equal(bucheKaufAb(BEUTEL_LEER, 1.5), null);
});

test('INT-000125: Verkaufserlös landet bei den Lunaren (Antwort „2a“)', () => {
  assert.deepEqual(bucheVerkaufGut({ solare: 1, lunare: 5, telare: 0 }, preisInTelaren(6)), { solare: 1, lunare: 11, telare: 0 });
  // Gebrochener Erlös geht als Rest auf die Telare (Felder bleiben ganzzahlig).
  assert.deepEqual(bucheVerkaufGut(BEUTEL_LEER, preisInTelaren(0.5)), { solare: 0, lunare: 0, telare: 5 });
  assert.deepEqual(bucheVerkaufGut(BEUTEL_LEER, -5), BEUTEL_LEER);
});

test('INT-000125: Startgeld — genau einmalig 10 Lunare (Antwort „3a“)', () => {
  assert.equal(STARTGELD_LUNARE, 10);
  assert.deepEqual(startGeldbeutel(), { solare: 0, lunare: 10, telare: 0 });
  // Neu erstellte Charaktere tragen Startgeld und Flag ab Erstellung.
  const leereSchritte = {} as StepDeltas;
  const final = buildFinalCharacter('Synthetischer Startgeld-Held', leereSchritte);
  assert.deepEqual(final.geldbeutel, { solare: 0, lunare: 10, telare: 0 });
  assert.equal(final.startgeldVergeben, true);
  assert.deepEqual(final.inventar, []);
});

// Review-Rework INT-000125 (Startgeld-Race): Route und Frontend bauen den
// gewährten Beutel über denselben Helfer auf — die optimistische Übernahme im
// Frontend rechnet dieselben 10 Lunare auf denselben Stand wie die Route,
// damit ein während der startgeld-Anfrage eingetippter Betrag die 10 Lunare
// nicht mehr überschreiben kann.
test('INT-000125 (Review-Rework): vergibStartgeld rechnet das Startgeld auf den bestehenden Beutel', () => {
  // Leerer Beutel (Bestandscharakter ohne Geld): genau 10 Lunare.
  assert.deepEqual(vergibStartgeld(BEUTEL_LEER), { solare: 0, lunare: 10, telare: 0 });
  // Bereits eingetragene Münzen bleiben unangetastet; nur die Lunare wachsen.
  assert.deepEqual(vergibStartgeld({ solare: 2, lunare: 12, telare: 5 }), { solare: 2, lunare: 22, telare: 5 });
  // Startgeld-Beutel eines neu erstellten Charakters wird nicht doppelt erhöht,
  // wenn die Route ihn erneut liest (Flag schützt; der Helfer ist rein additiv).
  assert.deepEqual(vergibStartgeld(startGeldbeutel()), { solare: 0, lunare: 20, telare: 0 });
  // Defensiv gegen kaputte Einträge: Normalisierung vor der Addition
  // (gebrochene Werte werden auf die Ganzzahl abgerundet).
  assert.deepEqual(vergibStartgeld({ solare: -4, lunare: 1.5, telare: 3 }), { solare: 0, lunare: 11, telare: 3 });
});

test('INT-000125: Inventar listet jedes Item einmal und führt Nachkäufe zusammen', () => {
  const leer: InventarEintrag[] = [];
  const eins = fuegeInventarHinzu(leer, eintrag({ itemId: 'dolch' }), 2);
  assert.deepEqual(eins.map(e => [e.itemId, e.menge]), [['dolch', 2]]);

  // Nachkauf desselben Items: ein Eintrag, Menge addiert; die bestehende
  // Angelegt-Markierung bleibt erhalten (der Regler gilt für das Item gesamt).
  const zwei = fuegeInventarHinzu(eins, eintrag({ itemId: 'dolch', angelegt: true }), 1);
  assert.equal(zwei.length, 1, 'das Item erscheint genau einmal (Antwort „7a“)');
  assert.equal(zwei[0].menge, 3);
  assert.equal(zwei[0].angelegt, false, 'die bestehende Markierung bleibt beim Nachkauf erhalten');

  // Anderes Item ergibt eine neue Zeile.
  const drei = fuegeInventarHinzu(zwei, eintrag({ itemId: 'katar', name: 'Katar' }), 1);
  assert.deepEqual(drei.map(e => [e.itemId, e.menge]), [['dolch', 3], ['katar', 1]]);

  // Menge 0 ändert nichts.
  assert.deepEqual(fuegeInventarHinzu(drei, eintrag({ itemId: 'neu' }), 0), drei);
});

test('INT-000125: Verkauf senkt die Stückzahl und entfernt erschöpfte Einträge', () => {
  const inventar = [
    eintrag({ itemId: 'dolch', menge: 3 }),
    eintrag({ itemId: 'katar', name: 'Katar', menge: 1, kategorie: 'gegenstand', waffenart: null }),
  ];
  const verkauft = verkaufeAusInventar(inventar, 'dolch', 2);
  assert.deepEqual(verkauft!.find(e => e.itemId === 'dolch')!.menge, 1, '3 Stück minus Verkauf von 2 ergibt 1');
  assert.equal(verkauft!.length, 2);

  // Letztes Stück entfernt den Eintrag vollständig.
  const leer = verkaufeAusInventar(inventar, 'katar', 1);
  assert.deepEqual(leer!.map(e => e.itemId), ['dolch']);

  // Ungültige Verkäufe werden abgewiesen (Rückgabe null).
  assert.equal(verkaufeAusInventar(inventar, 'dolch', 4), null, 'mehr als der Besitzstand ist nicht verkaufbar');
  assert.equal(verkaufeAusInventar(inventar, 'unbekannt', 1), null);
  assert.equal(verkaufeAusInventar(inventar, 'dolch', 0), null);
});

test('INT-000125: Inventar-Bestand wird defensiv gelesen (keine stillschweigende Verwerfung gültiger Einträge)', () => {
  const bestand = normalisiereInventar([
    eintrag({ itemId: 'dolch', menge: 3, angelegt: true, preis: 3 }),
    { itemId: 'kaputt', menge: 0 }, // menge ≤ 0 entfällt
    null, // beschädigt entfällt
    { itemId: 'ohneName', menge: 2, config: 'kein objekt' }, // Namen-/config-Fallback
  ]);
  assert.deepEqual(bestand.map(e => [e.itemId, e.menge, e.angelegt]), [['dolch', 3, true], ['ohneName', 2, false]]);
  assert.equal(bestand[1].name, 'ohneName');
  assert.deepEqual(bestand[1].config, {});
  assert.deepEqual(normalisiereInventar('kein array'), []);
  assert.deepEqual(normalisiereInventar(null), []);
});

test('INT-000125: Ausrüstbar sind Waffen, Rüstungen und Schilde (Antwort „6a“)', () => {
  for (const kategorie of ['nahkampfwaffe', 'fernkampfwaffe', 'schild', 'ruestung']) {
    assert.equal(istAusruestbareKategorie(kategorie), true, `${kategorie} ist ausrüstbar`);
  }
  for (const kategorie of ['gegenstand', '', 'unbekannt']) {
    assert.equal(istAusruestbareKategorie(kategorie), false, `${kategorie || '(leer)'} ist nicht ausrüstbar`);
  }
});
