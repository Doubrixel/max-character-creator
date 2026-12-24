import assert from 'node:assert/strict';
import test from 'node:test';

import {
  filterVerfuegbareMeisterschaften,
  setzeMeisterschaftAuswahl,
} from '@mcc/shared';

/**
 * INT-000090 (SF-000028): Schritt „9. Meisterschaften" — je qualifizierender
 * Fertigkeit genau eine Meisterschaft.
 *
 * Alle Daten sind synthetisch:
 *  - „Meisterflink" ist mehrfach wählbar mit Obergrenze 2.
 *  - „Meisterhand" und „QA Meisterschaft Bonus" sind NICHT mehrfach wählbar
 *    (je Fertigkeit höchstens eine Auswahl, für andere Fertigkeiten weiterhin
 *    verfügbar).
 */

const MEISTERFLINK = { id: 'mf-1', name: 'Meisterflink', mehrfach: true, max: 2 };
const MEISTERHAND = { id: 'mf-2', name: 'Meisterhand', mehrfach: false, max: null };
const BONUS = { id: 'mf-3', name: 'QA Meisterschaft Bonus', mehrfach: false, max: null };
const POOL = [MEISTERFLINK, MEISTERHAND, BONUS];

const AKROBATIK = 'akrobatik';
const WAHRNEHMUNG = 'wahrnehmung';

type Auswahl = Record<string, { id: string; name: string }[]>;

test('INT-000090: eine Wahl je Fertigkeit — die zweite Wahl ersetzt die erste', () => {
  let auswahl: Auswahl = {};

  auswahl = setzeMeisterschaftAuswahl(auswahl, AKROBATIK, { id: MEISTERFLINK.id, name: MEISTERFLINK.name });
  assert.deepEqual(auswahl[AKROBATIK].map((m) => m.id), ['mf-1']);

  // Erneute Wahl für dieselbe Fertigkeit: Ersetzen statt Aufstocken.
  auswahl = setzeMeisterschaftAuswahl(auswahl, AKROBATIK, { id: BONUS.id, name: BONUS.name });
  assert.deepEqual(auswahl[AKROBATIK].map((m) => m.id), ['mf-3'], 'genau ein Eintrag je Fertigkeit');
  assert.equal(auswahl[AKROBATIK].length, 1);

  // Andere Fertigkeiten bleiben unverändert.
  auswahl = setzeMeisterschaftAuswahl(auswahl, WAHRNEHMUNG, { id: MEISTERFLINK.id, name: MEISTERFLINK.name });
  assert.deepEqual(auswahl[AKROBATIK].map((m) => m.id), ['mf-3']);
  assert.deepEqual(auswahl[WAHRNEHMUNG].map((m) => m.id), ['mf-1']);
});

test('INT-000090: dieselbe Meisterschaft kann nicht doppelt für eine Fertigkeit gewählt werden', () => {
  const auswahl: Auswahl = {
    [AKROBATIK]: [{ id: 'mf-1', name: 'Meisterflink' }],
  };

  // „Meisterflink" (mehrfach, Obergrenze 2) ist characterweit noch einmal
  // frei — die erneute Wahl für dieselbe Fertigkeit ersetzt lediglich.
  const pool = filterVerfuegbareMeisterschaften(POOL, Object.values(auswahl).flat(), auswahl[AKROBATIK]);
  assert.ok(pool.some((m) => m.id === 'mf-1'), 'Meisterflink ist noch im Pool der Fertigkeit');

  const neu = setzeMeisterschaftAuswahl(auswahl, AKROBATIK, { id: 'mf-1', name: 'Meisterflink' });
  assert.equal(neu[AKROBATIK].length, 1, 'kein zweiter Eintrag „Meisterflink"');
  assert.equal(new Set(neu[AKROBATIK].map((m) => m.id)).size, 1);
});

test('INT-000090: mehrfach wählbare Meisterschaft bleibt für andere Fertigkeiten wählbar (bis Obergrenze)', () => {
  const nurAkrobatik: Auswahl = {
    [AKROBATIK]: [{ id: 'mf-1', name: 'Meisterflink' }],
  };

  // Obergrenze 2 characterweit: für Wahrnehmung weiterhin angeboten.
  const poolWahrnehmung = filterVerfuegbareMeisterschaften(
    POOL,
    Object.values(nurAkrobatik).flat(),
    nurAkrobatik[WAHRNEHMUNG] ?? [],
  );
  assert.ok(poolWahrnehmung.some((m) => m.id === 'mf-1'));

  // Zweite Fertigkeit wählt denselben Eintrag → Obergrenze erreicht.
  const beide: Auswahl = {
    [AKROBATIK]: [{ id: 'mf-1', name: 'Meisterflink' }],
    [WAHRNEHMUNG]: [{ id: 'mf-1', name: 'Meisterflink' }],
  };
  for (const skill of [AKROBATIK, WAHRNEHMUNG]) {
    const pool = filterVerfuegbareMeisterschaften(
      POOL,
      Object.values(beide).flat(),
      beide[skill] ?? [],
    );
    assert.equal(
      pool.some((m) => m.id === 'mf-1'),
      false,
      `„Meisterflink" wird für ${skill} nicht mehr angeboten (Obergrenze erreicht)`,
    );
    // Die übrigen Meisterschaften bleiben auswählbar.
    assert.ok(pool.some((m) => m.id === 'mf-2'));
    assert.ok(pool.some((m) => m.id === 'mf-3'));
  }
});

test('INT-000090: nicht mehrfach wählbare Meisterschaft bleibt je Fertigkeit einzeln wählbar', () => {
  const auswahl: Auswahl = {
    [AKROBATIK]: [{ id: 'mf-3', name: 'QA Meisterschaft Bonus' }],
  };

  // Für Akrobatik selbst ist der Eintrag nach der Wahl nicht mehr im Pool.
  const poolAkrobatik = filterVerfuegbareMeisterschaften(
    POOL,
    Object.values(auswahl).flat(),
    auswahl[AKROBATIK],
  );
  assert.equal(poolAkrobatik.some((m) => m.id === 'mf-3'), false);

  // Für andere Fertigkeiten bleibt er weiterhin wählbar.
  const poolWahrnehmung = filterVerfuegbareMeisterschaften(
    POOL,
    Object.values(auswahl).flat(),
    auswahl[WAHRNEHMUNG] ?? [],
  );
  assert.ok(poolWahrnehmung.some((m) => m.id === 'mf-3'));

  // Auch für eine zweite Fertigkeit wählbar — je Fertigkeit ein Eintrag.
  const beide = setzeMeisterschaftAuswahl(auswahl, WAHRNEHMUNG, { id: 'mf-3', name: 'QA Meisterschaft Bonus' });
  assert.equal(beide[AKROBATIK].length, 1);
  assert.equal(beide[WAHRNEHMUNG].length, 1);
});
