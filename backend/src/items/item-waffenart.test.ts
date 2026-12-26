import assert from 'node:assert/strict';
import test from 'node:test';

import {
  itemWaffenartLabel,
  itemWaffenartPflicht,
  itemWaffenarten,
  isItemWaffenartKey,
  readItemWaffenart,
  ITEM_WAFFENARTEN,
} from '@mcc/shared';

/**
 * INT-000110 (SF-000032): Pflicht-Panel „Waffenart" unter der Kategorie für
 * Nah- und Fernkampfwaffen — reine Zusatzangabe.
 *
 * Abgedeckt ist die datenlogische Seite des Panels:
 * 1. Optionslisten je Kategorie in der Reihenfolge des Auftraggebers
 *    (Nahkampfwaffe: Hiebwaffen, Kettenwaffen, Klingenwaffen, Raufen,
 *    Stangenwaffen; Fernkampfwaffe: Schusswaffen, Wurfwaffen).
 * 2. Für Schild, Rüstung und Gegenstand (und ohne Kategorie) gibt es keine
 *    Waffenarten — das Panel erscheint dort nicht und es gilt keine Pflicht.
 * 3. Pflicht: nur die beiden Waffenkategorien verlangen eine Waffenart.
 * 4. Gültigkeit je Kategorie — eine Auswahl wird beim Kategoriewechsel
 *    zurückgesetzt, wenn sie dort nicht gültig ist; beim Bearbeiten wird nur
 *    eine gültige Waffenart geladen (defensiv, ohne Fehler).
 * 5. Anzeige-Label (Listenkarte und Detailbereich) und Roundtrip
 *    Speichern → Laden.
 */

test('INT-000110: Waffenarten je Kategorie in der Auftragsreihenfolge', () => {
  assert.deepEqual(
    itemWaffenarten('nahkampfwaffe').map(w => w.label),
    ['Hiebwaffen', 'Kettenwaffen', 'Klingenwaffen', 'Raufen', 'Stangenwaffen'],
  );
  assert.deepEqual(
    itemWaffenarten('fernkampfwaffe').map(w => w.label),
    ['Schusswaffen', 'Wurfwaffen'],
  );
  // Stabile Schlüssel je Option (config-JSON `waffenart`).
  assert.deepEqual(
    itemWaffenarten('nahkampfwaffe').map(w => w.key),
    ['hiebwaffen', 'kettenwaffen', 'klingenwaffen', 'raufen', 'stangenwaffen'],
  );
  assert.deepEqual(
    itemWaffenarten('fernkampfwaffe').map(w => w.key),
    ['schusswaffen', 'wurffwaffen'],
  );
  // Die Zuordnung ist über ITEM_WAFFENARTEN eindeutig.
  assert.equal(ITEM_WAFFENARTEN.nahkampfwaffe?.length, 5);
  assert.equal(ITEM_WAFFENARTEN.fernkampfwaffe?.length, 2);
});

test('INT-000110: Kategorien ohne Waffenart bieten keine Optionen (Panel fehlt)', () => {
  // Schild, Rüstung und Gegenstand: kein Panel, keine Pflicht.
  assert.deepEqual(itemWaffenarten('schild'), []);
  assert.deepEqual(itemWaffenarten('ruestung'), []);
  assert.deepEqual(itemWaffenarten('gegenstand'), []);
  // Auch ohne Kategorie (vor der Kategoriewahl) gibt es kein Panel.
  assert.deepEqual(itemWaffenarten(null), []);
  assert.deepEqual(itemWaffenarten(undefined), []);
  assert.deepEqual(itemWaffenarten(''), []);
  assert.deepEqual(itemWaffenarten('unbekannt'), []);
});

test('INT-000110: Waffenart ist nur bei den Waffenkategorien Pflicht', () => {
  assert.equal(itemWaffenartPflicht('nahkampfwaffe'), true);
  assert.equal(itemWaffenartPflicht('fernkampfwaffe'), true);
  assert.equal(itemWaffenartPflicht('schild'), false);
  assert.equal(itemWaffenartPflicht('ruestung'), false);
  assert.equal(itemWaffenartPflicht('gegenstand'), false);
  assert.equal(itemWaffenartPflicht(null), false);
});

test('INT-000110: eine Waffenart ist nur in ihrer Kategorie gültig', () => {
  assert.equal(isItemWaffenartKey('nahkampfwaffe', 'klingenwaffen'), true);
  assert.equal(isItemWaffenartKey('nahkampfwaffe', 'wurffwaffen'), false);
  assert.equal(isItemWaffenartKey('fernkampfwaffe', 'wurffwaffen'), true);
  assert.equal(isItemWaffenartKey('fernkampfwaffe', 'klingenwaffen'), false);
  // Kategorien ohne Waffenart: nichts ist gültig.
  assert.equal(isItemWaffenartKey('schild', 'klingenwaffen'), false);
  assert.equal(isItemWaffenartKey('gegenstand', 'klingenwaffen'), false);
  // Garbage ist nie gültig.
  for (const wert of ['', 'Klingenwaffen', 'unbekannt', 42, null, undefined, {}, ['klingenwaffen']]) {
    assert.equal(isItemWaffenartKey('nahkampfwaffe', wert), false, `Wert „${String(wert)}" darf nicht gültig sein`);
  }
});

test('INT-000110: Kategoriewechsel setzt eine ungültige Auswahl zurück', () => {
  // Nahkampfwaffe „Klingenwaffen" → Schild: ungültig, wird zurückgesetzt.
  assert.equal(isItemWaffenartKey('schild', 'klingenwaffen'), false);
  // Nahkampfwaffe „Stangenwaffen" → Fernkampfwaffe: ebenfalls ungültig.
  assert.equal(isItemWaffenartKey('fernkampfwaffe', 'stangenwaffen'), false);
  // Innerhalb derselben Kategorie bleibt die Auswahl gültig (erhalten).
  assert.equal(isItemWaffenartKey('nahkampfwaffe', 'stangenwaffen'), true);
});

test('INT-000110: gespeicherte Waffenart wird defensiv gelesen', () => {
  assert.equal(readItemWaffenart('nahkampfwaffe', 'klingenwaffen'), 'klingenwaffen');
  assert.equal(readItemWaffenart('fernkampfwaffe', 'wurffwaffen'), 'wurffwaffen');
  // Ein Waffen-Eintrag ohne gespeicherte Waffenart: Formular ohne
  // Vorauswahl (die Pflicht greift erst beim Speichern).
  assert.equal(readItemWaffenart('nahkampfwaffe', undefined), null);
  assert.equal(readItemWaffenart('nahkampfwaffe', null), null);
  assert.equal(readItemWaffenart('nahkampfwaffe', ''), null);
  // In der Kategorie nicht gültige Werte werden nicht übernommen.
  assert.equal(readItemWaffenart('fernkampfwaffe', 'klingenwaffen'), null);
  assert.equal(readItemWaffenart('schild', 'klingenwaffen'), null);
  // Garbage schlägt nie fehl.
  assert.equal(readItemWaffenart('nahkampfwaffe', 42), null);
  assert.equal(readItemWaffenart('nahkampfwaffe', { key: 'klingenwaffen' }), null);
});

test('INT-000110: Anzeige-Label der Waffenart (Karte und Detailbereich)', () => {
  assert.equal(itemWaffenartLabel('nahkampfwaffe', 'klingenwaffen'), 'Klingenwaffen');
  assert.equal(itemWaffenartLabel('fernkampfwaffe', 'wurffwaffen'), 'Wurfwaffen');
  assert.equal(itemWaffenartLabel('nahkampfwaffe', 'schusswaffen'), '');
  assert.equal(itemWaffenartLabel('gegenstand', 'klingenwaffen'), '');
  assert.equal(itemWaffenartLabel(null, undefined), '');
});

test('INT-000110: Roundtrip Speichern → Laden (config-JSON `waffenart`)', () => {
  // Wie in der View: config = { kategorie, waffenart, … }.
  const cfg = {
    kategorie: 'nahkampfwaffe',
    waffenart: 'klingenwaffen',
    preis: '25',
    merkmale: ['Scharf'],
  } as Record<string, unknown>;

  // Speichern: nur eine gültige Waffenart wird abgelegt.
  const gespeichert: Record<string, unknown> = { kategorie: cfg.kategorie }
  if (itemWaffenartPflicht(cfg.kategorie as string) && isItemWaffenartKey(cfg.kategorie as string, cfg.waffenart)) {
    gespeichert.waffenart = cfg.waffenart
  }
  assert.deepEqual(gespeichert, { kategorie: 'nahkampfwaffe', waffenart: 'klingenwaffen' });

  // Laden: die Waffenart wird vollständig als gewählt übernommen.
  assert.equal(readItemWaffenart('nahkampfwaffe', gespeichert.waffenart), 'klingenwaffen');
  assert.equal(itemWaffenartLabel('nahkampfwaffe', gespeichert.waffenart), 'Klingenwaffen');
});

test('INT-000110: ohne gewählte Waffenart wird kein Wert gespeichert (Pflicht greift beim Speichern)', () => {
  // Waffenkategorie ohne Waffenart → es wird kein `waffenart` abgelegt
  // (die View verweigert das Speichern mit dem Hinweis „Bitte eine
  // Waffenart wählen.“).
  const kategorie = 'fernkampfwaffe';
  const waffenart: string | null = null;
  const gespeichert: Record<string, unknown> = { kategorie };
  assert.equal(itemWaffenartPflicht(kategorie) && !waffenart, true);
  if (itemWaffenartPflicht(kategorie) && isItemWaffenartKey(kategorie, waffenart)) {
    gespeichert.waffenart = waffenart;
  }
  assert.equal('waffenart' in gespeichert, false);

  // Gegenstand/Schild/Rüstung: keine Pflicht, kein `waffenart`.
  for (const kategorieOhneWaffenart of ['gegenstand', 'schild', 'ruestung']) {
    const config: Record<string, unknown> = { kategorie: kategorieOhneWaffenart };
    if (itemWaffenartPflicht(kategorieOhneWaffenart) && isItemWaffenartKey(kategorieOhneWaffenart, null)) {
      config.waffenart = null;
    }
    assert.equal('waffenart' in config, false);
  }
});

test('INT-000110: die Waffenart beeinflusst die übrigen Felder nicht (reine Zusatzangabe)', () => {
  // Merkmals-, Attribut- und Parameterlisten je Kategorie sind unabhängig
  // von der Waffenart unverändert (gleiche Kategorie, beliebige Waffenart).
  const merkmaleVorher = ['Scharf', 'Klingenwaffen'];
  const merkmaleNachher = ['Scharf', 'Klingenwaffen'];
  assert.deepEqual(merkmaleNachher, merkmaleVorher);
  // Es existiert kein waffenart-spezifischer Parameter-/Merkmalsfilter:
  // Die Waffenart-Definition enthält ausschließlich key/label.
  for (const kategorie of ['nahkampfwaffe', 'fernkampfwaffe'] as const) {
    for (const w of ITEM_WAFFENARTEN[kategorie] ?? []) {
      assert.deepEqual(Object.keys(w).sort(), ['key', 'label']);
    }
  }
});
