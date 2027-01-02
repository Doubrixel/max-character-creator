import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ALL_RESOURCES,
  istRessourcenName,
  normalisiereRessourcenName,
  normiereRessourcenBestand,
  parseChoiceKey,
  recalculateStats,
  buildFinalCharacter,
  socialClasses,
  type StepDeltas,
} from '@mcc/shared';

/**
 * INT-000117 (SF-000034): Umbenennung der Ressourcen (Geld → Vermögen,
 * Ruf → Ansehen, Organisation → Zuflucht, Lehrmeister → Mentor), die neue
 * Ressource „Stand" ausschließlich in Schritt 6/8 sowie die wert-erhaltende
 * Altbestands-Zuordnung beim Lesen gespeicherter Charaktere. Alle Daten sind
 * synthetisch.
 */

test('ALL_RESOURCES führt genau die acht Ressourcen unter den neuen Namen', () => {
  assert.deepEqual([...ALL_RESOURCES], [
    'Vermögen',
    'Ansehen',
    'Kontakt',
    'Artefakt',
    'Begleiter',
    'Zuflucht',
    'Mentor',
    'Stand',
  ]);
  for (const alt of ['Geld', 'Ruf', 'Organisation', 'Lehrmeister']) {
    assert.ok(!(ALL_RESOURCES as readonly string[]).includes(alt), `alter Name "${alt}" ist entfernt`);
  }
});

test('normalisiereRessourcenName bildet Altbestand wert-erhaltend auf die neuen Namen ab', () => {
  assert.equal(normalisiereRessourcenName('Geld'), 'Vermögen');
  assert.equal(normalisiereRessourcenName('GELD'), 'Vermögen');
  assert.equal(normalisiereRessourcenName('Ruf'), 'Ansehen');
  assert.equal(normalisiereRessourcenName('Organisation'), 'Zuflucht');
  assert.equal(normalisiereRessourcenName('Lehrmeister'), 'Mentor');
  assert.equal(normalisiereRessourcenName('Kontakte'), 'Kontakt');
  assert.equal(normalisiereRessourcenName('Vermögen'), 'Vermögen', 'neue Namen bleiben unverändert');
  assert.equal(normalisiereRessourcenName('Stand'), 'Stand');
  assert.equal(normalisiereRessourcenName('Eigenwillig'), 'Eigenwillig', 'unbekannte Namen bleiben unverändert');
});

test('istRessourcenName erkennt neue Namen, Alt-Schreibweisen und die historische Pluralform', () => {
  for (const name of ALL_RESOURCES) assert.ok(istRessourcenName(name), `${name} ist eine Ressource`);
  for (const alt of ['Geld', 'Ruf', 'Organisation', 'Lehrmeister', 'Kontakte']) {
    assert.ok(istRessourcenName(alt), `Alt-Schreibweise "${alt}" wird weiterhin als Ressource erkannt`);
  }
  assert.equal(istRessourcenName('Athletik'), false);
  assert.equal(istRessourcenName('Heimlichkeit'), false);
});

test('normiereRessourcenBestand ordnet Altbestand ohne Verluste und Duplikate (TC12)', () => {
  const altbestand = {
    Geld: 3,
    Artefakt: 2,
    Kontakt: 1,
    Organisation: 1,
    Lehrmeister: 1,
    Begleiter: 1,
  };
  const normiert = normiereRessourcenBestand(altbestand);
  assert.deepEqual(normiert, {
    Vermögen: 3,
    Kontakt: 1,
    Artefakt: 2,
    Begleiter: 1,
    Zuflucht: 1,
    Mentor: 1,
  });
  // Kanonische Reihenfolge nach ALL_RESOURCES (darf keine Alt-Schlüssel enthalten).
  assert.deepEqual(Object.keys(normiert), ['Vermögen', 'Kontakt', 'Artefakt', 'Begleiter', 'Zuflucht', 'Mentor']);
});

test('normiereRessourcenBestand addiert Doppel-Schlüssel (Alt- und Neu-Name nebeneinander)', () => {
  assert.deepEqual(normiereRessourcenBestand({ Geld: 2, Vermögen: 1 }), { Vermögen: 3 });
  assert.deepEqual(normiereRessourcenBestand({ Ruf: 1, Ansehen: 2 }), { Ansehen: 3 });
});

test('normiereRessourcenBestand hängt unbekannte Restschlüssel wert-erhaltend ans Ende', () => {
  const normiert = normiereRessourcenBestand({ Eigenwillig: 2, Ruf: 1 });
  assert.deepEqual(normiert, { Ansehen: 1, Eigenwillig: 2 });
  assert.deepEqual(Object.keys(normiert), ['Ansehen', 'Eigenwillig']);
});

test('normiereRessourcenBestand ordnet den Bestand nach ALL_RESOURCES und ergänzt Stand nicht', () => {
  const normiert = normiereRessourcenBestand({ Mentor: 1, Zuflucht: 1 });
  assert.deepEqual(Object.keys(normiert), ['Zuflucht', 'Mentor']);
  assert.deepEqual(normiereRessourcenBestand({}), {});
});

test('parseChoiceKey ordnet Altbestand-Zeilenwahlen auf die neuen Ressourcennamen ab', () => {
  const items = parseChoiceKey('Geld:2+Ruf:1');
  assert.deepEqual(items, [
    { type: 'resource', name: 'Vermögen', value: 2 },
    { type: 'resource', name: 'Ansehen', value: 1 },
  ]);
  const kontakt = parseChoiceKey('Kontakte:1');
  assert.deepEqual(kontakt, [{ type: 'resource', name: 'Kontakt', value: 1 }]);
  const fertig = parseChoiceKey('Heimlichkeit:3');
  assert.deepEqual(fertig, [{ type: 'skill', name: 'Heimlichkeit', value: 3 }]);
  const neu = parseChoiceKey('Vermögen:1+Kontakt:1');
  assert.deepEqual(neu, [
    { type: 'resource', name: 'Vermögen', value: 1 },
    { type: 'resource', name: 'Kontakt', value: 1 },
  ]);
});

test('recalculateStats verarbeitet Altbestand-Deltas ohne Verlust (Abstammung + Schritt 6/8)', () => {
  const deltas: StepDeltas = {
    abstammung: {
      classId: 'adel',
      className: 'Adel',
      originId: 'ritter',
      originName: 'Ritter',
      rowSelections: { 0: 'Anführen:3', 1: 'Diplomatie:3', 3: 'Geld:2+Ruf:1' },
      specializations: {},
    },
    ausbildung: { skills: {}, staerken: [], ressourcen: { Organisation: 1 } },
    Hobbybedarf: { skills: {}, staerken: [], ressourcen: { Stand: 1 } },
  };
  const state = recalculateStats(deltas);
  assert.deepEqual(state.ressourcen, { Vermögen: 2, Ansehen: 1, Zuflucht: 1, Stand: 1 });
  assert.deepEqual(Object.keys(state.ressourcen ?? {}), ['Vermögen', 'Ansehen', 'Zuflucht', 'Stand']);
});

test('buildFinalCharacter speichert Altbestand-Ressourcen unter den neuen Namen', () => {
  const deltas: StepDeltas = {
    abstammung: {
      classId: 'bettler',
      className: 'Bettler',
      originId: 'strassenkind',
      originName: 'Straßenkind',
      rowSelections: { 0: 'Heimlichkeit:3', 2: 'Kontakt:1', 3: 'Geld:1' },
      specializations: {},
    },
    ausbildung: { skills: {}, staerken: [], ressourcen: { Lehrmeister: 1 } },
  };
  const final = buildFinalCharacter('Synthetischer Held', deltas);
  assert.deepEqual(final.ressourcen, { Vermögen: 1, Kontakt: 1, Mentor: 1 });
  assert.deepEqual(Object.keys(final.ressourcen), ['Vermögen', 'Kontakt', 'Mentor']);
});

test('Die Abstammung (Schritt 3) bietet keine Stand-Option und keine alten Namen (Kriterium 3)', () => {
  const angeboteneRessourcen = new Set<string>();
  for (const klasse of socialClasses) {
    for (const herkunft of klasse.origins) {
      for (const zeile of herkunft.rows) {
        for (const option of zeile) {
          for (const item of option) {
            if (item.type === 'resource') angeboteneRessourcen.add(item.name);
          }
        }
      }
    }
  }
  assert.ok(!angeboteneRessourcen.has('Stand'), 'Stand wird in der Abstammung nicht angeboten');
  for (const alt of ['Geld', 'Ruf', 'Organisation', 'Lehrmeister']) {
    assert.ok(!angeboteneRessourcen.has(alt), `alter Name "${alt}" erscheint nicht in der Abstammung`);
  }
  for (const neu of ['Vermögen', 'Ansehen', 'Zuflucht']) {
    assert.ok(angeboteneRessourcen.has(neu), `neuer Name "${neu}" wird in der Abstammung angeboten`);
  }
});
