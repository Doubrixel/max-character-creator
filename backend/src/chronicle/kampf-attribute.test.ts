import assert from 'node:assert/strict';
import test from 'node:test';
import {
  baueSkillConfig,
  baueTalentPaarNachName,
  baueTalentZeilen,
  formatTalentAttributpaar,
  istKampffertigkeit,
  type TalentBibliothekEintrag,
} from '@mcc/shared';

/**
 * INT-000097 (SF-000027): Kampffertigkeiten zeigen in keiner Ansicht ein
 * Attributpaar (Nutzerentscheidung „b"). Die gespeicherten Attributwerte
 * bleiben unangetastet, damit die waffenspezifische Zuordnung später ohne
 * Datenverlust eingespielt werden kann.
 *
 * Alle Daten sind synthetisch.
 */

function eintrag(overrides: Partial<TalentBibliothekEintrag>): TalentBibliothekEintrag {
  return {
    name: 'Synthetisch',
    beschreibung: 'Synthetischer Regeltext',
    kategorie: 'fertigkeit',
    attribut1: 'MUT',
    attribut2: 'CHA',
    ...overrides,
  };
}

test('INT-000097: Kampffertigkeiten liefern kein Attributpaar (auch keinen Platzhalter)', () => {
  assert.equal(istKampffertigkeit('kampf'), true);
  // Rework, Review-Finding 2: Die Prüfung ist bewusst strikt an die
  // Klassierung gebunden (`kategorie === 'kampf'`), nicht normiert.
  assert.equal(istKampffertigkeit('KAMPF'), false);
  assert.equal(istKampffertigkeit(' fertigkeit '), false);
  assert.equal(istKampffertigkeit(''), false);
  assert.equal(istKampffertigkeit(null), false);
  assert.equal(istKampffertigkeit(undefined), false);

  // Kampffertigkeit: kein Paar, kein Platzhalter.
  assert.equal(formatTalentAttributpaar('kampf', 'GEW', 'KRA'), '');
  assert.equal(formatTalentAttributpaar('kampf', 'GEW', ''), '');
  assert.equal(formatTalentAttributpaar('kampf', '', ''), '');

  // Alle übrigen Talente zeigen unverändert ihr Kürzelpaar.
  assert.equal(formatTalentAttributpaar('fertigkeit', 'GEW', 'KRA'), 'GEW · KRA');
  assert.equal(formatTalentAttributpaar('magie', 'MYS', 'KLU'), 'MYS · KLU');
  assert.equal(formatTalentAttributpaar('', 'MUT', 'CHA'), 'MUT · CHA');
  assert.equal(formatTalentAttributpaar('fertigkeit', '', ''), '');
});

test('INT-000097: Chronik-Bogen zeigt für Kampffertigkeiten keine Attribute', () => {
  const bibliothek: Record<string, TalentBibliothekEintrag> = {
    'k-1': eintrag({ name: 'Handgemenge', kategorie: 'kampf', attribut1: 'GEW', attribut2: 'KRA' }),
    'k-2': eintrag({ name: 'Wurfwaffen', kategorie: 'kampf', attribut1: 'FIN', attribut2: 'GEW' }),
    'f-1': eintrag({ name: 'Akrobatik', kategorie: 'fertigkeit', attribut1: 'GEW', attribut2: 'KRA' }),
    'm-1': eintrag({ name: 'Bannmagie', kategorie: 'magie', attribut1: 'MYS', attribut2: 'KLU' }),
  };

  const zeilen = baueTalentZeilen(bibliothek, { 'k-1': 2 });

  // Die 7 Kampffertigkeiten bleiben vollständig vorhanden (Name, Wert, Typ).
  assert.deepEqual(zeilen.kampffertigkeiten.map((z) => z.name), ['Handgemenge', 'Wurfwaffen']);
  assert.deepEqual(zeilen.kampffertigkeiten.map((z) => z.wert), [2, 0]);
  assert.equal(zeilen.kampffertigkeiten[0].typ, 'Kampffertigkeit');

  // Kein Kürzelpaar und kein Platzhalter in den Kampffertigkeitszeilen.
  for (const z of zeilen.kampffertigkeiten) {
    assert.equal(z.paar, '');
  }

  // Nicht-Kampftalente zeigen ihr Paar unverändert.
  assert.equal(zeilen.fertigkeiten[0].paar, 'GEW · KRA');
  assert.equal(zeilen.magieschulen[0].paar, 'MYS · KLU');
});

test('INT-000097: Paar-Auflösung je Talentname überspringt Kampffertigkeiten', () => {
  const map = baueTalentPaarNachName([
    { name: 'Handgemenge', kategorie: 'kampf', attribut1: 'GEW', attribut2: 'KRA' },
    { name: 'Akrobatik', kategorie: 'fertigkeit', attribut1: 'GEW', attribut2: 'KRA' },
    { name: 'Bannmagie', kategorie: 'magie', attribut1: 'MYS', attribut2: 'KLU' },
    // Tabellennamen, die die Bibliothek nicht führt, erhalten das Tabellenpaar.
    { name: 'Feinmotorik', kategorie: 'fertigkeit', attribut1: '', attribut2: '' },
  ]);

  assert.equal(map.has('Handgemenge'), false, 'Kampffertigkeiten ohne Paar');
  assert.equal(map.get('Akrobatik'), 'GEW · KRA');
  assert.equal(map.get('Bannmagie'), 'MYS · KLU');
  assert.equal(map.get('Feinmotorik'), 'FIN · GEW', 'Fallback aus der verbindlichen Tabelle');
});

test('INT-000097: Tabellen-Fallback fügt Kampffertigkeiten mit Tabellennamen kein Paar wieder ein', () => {
  // Rework, Review-Finding 1: Trägt eine Kampffertigkeit einen Namen der
  // verbindlichen Tabelle (z. B. „Akrobatik"), darf der Fallback das Paar
  // nicht wieder einsetzen – auch nicht in Schritt 3 (Herkunft) und
  // Schritt 4 (Kultur), die diese Auflösung nutzen.
  const map = baueTalentPaarNachName([
    { name: 'Akrobatik', kategorie: 'kampf', attribut1: 'GEW', attribut2: 'KRA' },
    { name: 'Wurfwaffen', kategorie: 'kampf', attribut1: 'FIN', attribut2: 'GEW' },
  ]);

  assert.equal(map.has('Akrobatik'), false, 'Tabellenname als Kampffertigkeit ohne Paar');
  assert.equal(map.has('Wurfwaffen'), false);
});

test('INT-000097: Speichern einer Kampffertigkeit behält die Attributwerte bei', () => {
  const original = {
    kategorie: 'kampf',
    maxWert: '18',
    attribut1: 'GEW',
    attribut2: 'KRA',
    beschreibung: 'Kampf ohne Waffen',
  };

  // Das Formular bietet für Kampffertigkeiten keine Attributfelder an –
  // gespeicherte Werte bleiben deshalb unverändert erhalten.
  const cfg = baueSkillConfig(original, {
    kategorie: 'kampf',
    beschreibung: 'Kampf ohne Waffen',
    attribut1: '',
    attribut2: '',
  });

  assert.equal(cfg.attribut1, 'GEW');
  assert.equal(cfg.attribut2, 'KRA');
  assert.equal(cfg.kategorie, 'kampf');
  assert.equal(cfg.beschreibung, 'Kampf ohne Waffen');
  assert.equal(cfg.maxWert, '18');
});

test('INT-000097: Speichern eines Nicht-Kampftalents steuert die Attributwerte', () => {
  const original = {
    kategorie: 'fertigkeit',
    maxWert: '18',
    attribut1: 'GEW',
    attribut2: 'KRA',
    beschreibung: 'Alter Regeltext',
  };

  const cfg = baueSkillConfig(original, {
    kategorie: 'fertigkeit',
    beschreibung: 'Neuer Regeltext',
    attribut1: 'MUT',
    attribut2: 'CHA',
  });

  assert.equal(cfg.attribut1, 'MUT');
  assert.equal(cfg.attribut2, 'CHA');
  assert.equal(cfg.beschreibung, 'Neuer Regeltext');
  assert.equal(cfg.maxWert, '18');

  // Ein leeres Feld entfernt das Attribut (unverändertes Verhalten).
  const ohne = baueSkillConfig(original, {
    kategorie: 'fertigkeit',
    beschreibung: '',
    attribut1: 'MUT',
    attribut2: '',
  });
  assert.equal(ohne.attribut1, 'MUT');
  assert.equal('attribut2' in ohne, false);
  assert.equal('beschreibung' in ohne, false);
});
