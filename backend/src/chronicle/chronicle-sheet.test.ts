import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ATTRIBUTE_KEYS,
  PASSIVE_DERIVED_STATS,
  baueTalentZeilen,
  detailOhneRegeltext,
  normiereAttribute,
  sortiereAbgeleiteteWerte,
  talentBeschreibung,
  talentTyp,
  KEIN_REGELTEXT_HINWEIS,
  type TalentBibliothekEintrag,
} from '@mcc/shared';

/**
 * INT-000089 (SF-000027, Rework): Automatisierte Prüfung der reinen
 * Chronik-Bogen-Logik aus @mcc/shared — Talentklassierung, 0-Auffüllung,
 * Altbestands-Fallback (P3-TC02/P3-TC08) und Attributreihenfolge (P3-TC01).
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

test('INT-000089: Talente mit Wert 0 werden angezeigt wie Talente mit Wert > 0', () => {
  const bibliothek: Record<string, TalentBibliothekEintrag> = {
    'sk-1': eintrag({ name: 'Schwimmen', attribut1: 'KON', attribut2: 'KRA' }),
    'sk-2': eintrag({ name: 'Überleben', attribut1: 'INT', attribut2: 'KON' }),
    'mg-1': eintrag({ name: 'Bannmagie', kategorie: 'magie', attribut1: 'MYS', attribut2: 'KLU' }),
  };

  const zeilen = baueTalentZeilen(bibliothek, { 'sk-2': 3 });

  // Wert 0 statt Weglassen: jedes Bibliothekstalent erscheint.
  assert.deepEqual(
    zeilen.fertigkeiten.map((z) => [z.name, z.wert]),
    [['Schwimmen', 0], ['Überleben', 3]],
    'Talente ohne gespeicherten Wert erscheinen mit Wert 0',
  );
  assert.deepEqual(zeilen.magieschulen.map((z) => [z.name, z.wert]), [['Bannmagie', 0]]);
  assert.equal(zeilen.weitereTalente.length, 0);

  // Dieselbe Zeilenstruktur: Name, Attributpaar, Typ und Beschreibung vorhanden.
  for (const z of zeilen.fertigkeiten) {
    assert.equal(typeof z.paar, 'string');
    assert.equal(typeof z.typ, 'string');
    assert.ok(z.beschreibung.length > 0);
  }
});

test('INT-000089: Klassierung nach Kategorie mit korrektem Fenstertyp', () => {
  const bibliothek: Record<string, TalentBibliothekEintrag> = {
    'f-1': eintrag({ name: 'Akrobatik', kategorie: 'fertigkeit' }),
    'k-1': eintrag({ name: 'Nahkampf', kategorie: 'kampf', attribut1: 'GEW', attribut2: 'KRA' }),
    'm-1': eintrag({ name: 'Feuermagie', kategorie: 'magie', attribut1: 'MYS', attribut2: 'CHA' }),
    'x-1': eintrag({ name: 'Exotisch', kategorie: 'unbekannt' }),
  };

  const zeilen = baueTalentZeilen(bibliothek, {});

  assert.deepEqual(zeilen.fertigkeiten.map((z) => z.name), ['Akrobatik', 'Exotisch']);
  assert.deepEqual(zeilen.kampffertigkeiten.map((z) => z.name), ['Nahkampf']);
  assert.deepEqual(zeilen.magieschulen.map((z) => z.name), ['Feuermagie']);

  // Review-Finding 6: der Fenstertyp folgt der Kategorie, nicht einem
  // hart kodierten „Fertigkeit".
  assert.equal(zeilen.fertigkeiten[0].typ, 'Fertigkeit');
  assert.equal(zeilen.kampffertigkeiten[0].typ, 'Kampffertigkeit');
  assert.equal(zeilen.magieschulen[0].typ, 'Magieschule');
  assert.equal(talentTyp('kampf'), 'Kampffertigkeit');
  assert.equal(talentTyp('magie'), 'Magieschule');
  assert.equal(talentTyp('unbekannt'), 'Fertigkeit');
  assert.equal(talentTyp(''), 'Fertigkeit');
});

test('INT-000089: Altbestand bleibt als „weitere Talente" erhalten', () => {
  const bibliothek: Record<string, TalentBibliothekEintrag> = {
    'sk-1': eintrag({ name: 'Überleben' }),
  };

  const zeilen = baueTalentZeilen(bibliothek, {
    'sk-1': 3,
    'alt-talent': 2,
  }, { 'alt-talent': 'Anzeigename aus dem Fallback' });

  // Bibliothekstalent behält seinen Wert; Altbestand wird nicht verworfen
  // und erhält über den Fallback einen lesbaren Anzeigenamen.
  assert.deepEqual(zeilen.fertigkeiten.map((z) => [z.name, z.wert]), [['Überleben', 3]]);
  assert.equal(zeilen.weitereTalente.length, 1);
  assert.equal(zeilen.weitereTalente[0].id, 'alt-talent');
  assert.equal(zeilen.weitereTalente[0].name, 'Anzeigename aus dem Fallback');
  assert.equal(zeilen.weitereTalente[0].wert, 2);
  assert.equal(zeilen.weitereTalente[0].typ, 'Talent');
  assert.equal(zeilen.weitereTalente[0].paar, '');

  // Ohne Fallback bleibt der gespeicherte Schlüssel als Name sichtbar,
  // statt stillschweigend verworfen zu werden.
  const ohneFallback = baueTalentZeilen(bibliothek, { 'alt-talent': 2 });
  assert.equal(ohneFallback.weitereTalente[0].name, 'alt-talent');
});

test('INT-000089: Attributbereich in fester Reihenfolge, Altkürzel normiert', () => {
  // Speicherreihenfolge absichtlich verdreht + Altkürzel FF.
  const attribute = { KON: 12, FF: 11, MUT: 14, KLU: 9 };

  const liste = normiereAttribute(attribute);

  // Reihenfolge folgt ATTRIBUTE_KEYS, nicht der Speicherreihenfolge.
  const erwartet = ATTRIBUTE_KEYS.filter((k) =>
    ['MUT', 'KLU', 'FIN', 'KON'].includes(k),
  );
  assert.deepEqual(liste.map((e) => e.key), erwartet);
  assert.deepEqual(
    liste.map((e) => e.value),
    [14, 9, 11, 12],
    'FF erscheint an der Position von FIN, Werte bleiben erhalten',
  );
});

test('INT-000089: unbekannte Attributschlüssel werden wert-erhaltend angehängt', () => {
  const liste = normiereAttribute({ MUT: 10, ALT_X: 5 });

  // Kanonische zuerst, danach der Restschlüssel mit unverändertem Wert.
  assert.deepEqual(liste, [
    { key: 'MUT', value: 10 },
    { key: 'ALT_X', value: 5 },
  ]);
  assert.equal(normiereAttribute({}).length, 0);
});

test('INT-000089: Talent-Regeltext kommt aus config.beschreibung, Spalte ist Fallback', () => {
  // Review-Finding 3: die Bibliotheksmaske schreibt Texte in
  // config.beschreibung und lässt die Spalte description leer.
  assert.equal(
    talentBeschreibung({ beschreibung: 'Regeltext aus der Maske' }, null),
    'Regeltext aus der Maske',
  );
  assert.equal(
    talentBeschreibung({ beschreibung: 'Regeltext aus der Maske' }, 'Spaltentext'),
    'Regeltext aus der Maske',
  );
  // Altbestände ohne config-Feld fallen auf die Spalte zurück.
  assert.equal(talentBeschreibung({}, 'Spaltentext'), 'Spaltentext');
  assert.equal(talentBeschreibung({}, null), '');
  // Leere oder nicht-textliche Konfigurationswerte zählen nicht als Text.
  assert.equal(talentBeschreibung({ beschreibung: '' }, 'Spaltentext'), 'Spaltentext');
  assert.equal(talentBeschreibung({ beschreibung: 42 }, null), '');
});

test('INT-000095: Balken „Abgeleitete Werte" in kanonischer Reihenfolge, Rest wert-erhaltend', () => {
  // Speicherreihenfolge absichtlich verdreht; kanonische Reihenfolge gemäß
  // PASSIVE_DERIVED_STATS (LP, FK, SP, VTD, KW, GW, SS, INI, GK, GES).
  const kanonisch = PASSIVE_DERIVED_STATS.map((s) => s.key);

  const liste = sortiereAbgeleiteteWerte(
    { GES: 7, LP: 25, INI: 18, KW: 12, VTD: 18, FK: -6, SS: 2, GW: 16, SP: 0 },
    kanonisch,
  );

  assert.deepEqual(
    liste.map(([key]) => key),
    ['LP', 'FK', 'SP', 'VTD', 'KW', 'GW', 'SS', 'INI', 'GES'],
    'Balkenreihenfolge folgt PASSIVE_DERIVED_STATS, nicht der Speicherreihenfolge',
  );
  assert.deepEqual(
    liste.map(([, wert]) => wert),
    [25, -6, 0, 18, 12, 16, 2, 18, 7],
    'Werte bleiben wert-erhaltend, 0 bleibt sichtbar',
  );

  // Unbekannte Restschlüssel (Altbestände) hängen hinten an, statt
  // stillschweigend verworfen zu werden.
  const mitRest = sortiereAbgeleiteteWerte({ LP: 20, ALT_WERT: 5 }, kanonisch);
  assert.deepEqual(mitRest, [['LP', 20], ['ALT_WERT', 5]]);

  assert.deepEqual(sortiereAbgeleiteteWerte({}, kanonisch), []);
});

test('INT-000096: Element ohne Regeltext öffnet ein Fenster mit Daten und Hinweis', () => {
  // Kulturzeile ohne hinterlegten Regeltext: Das Infofenster darf weder
  // leer sein noch gar nicht aufgehen.
  const detail = detailOhneRegeltext('Kultur', 'QA-Kultur-Talentwahl', ['Kultur: QA-Kultur-Talentwahl']);

  assert.equal(detail.type, 'Kultur');
  assert.equal(detail.name, 'QA-Kultur-Talentwahl');
  assert.equal(detail.description, '', 'ohne Regeltext bleibt die Beschreibung leer');
  assert.equal(detail.note, KEIN_REGELTEXT_HINWEIS);
  assert.deepEqual(detail.daten, ['Kultur: QA-Kultur-Talentwahl']);

  // Leere Datenangaben werden nicht als leerer Abschnitt angezeigt.
  const ohneDaten = detailOhneRegeltext('Zauber', 'Synthetischer Zauber');
  assert.deepEqual(ohneDaten.daten, []);
  assert.equal(ohneDaten.note, KEIN_REGELTEXT_HINWEIS);

  // Der Hinweis ist ein neutraler Text ohne Regelaussage.
  assert.ok(KEIN_REGELTEXT_HINWEIS.includes('kein Regeltext'));
});

test('INT-000096: Talentzeilen bleiben auch ohne Regeltext vollständig befüllt', () => {
  // Talent ohne Beschreibung (z. B. frisch angelegter Bibliothekseintrag):
  // Die Zeile behält Name, Attributpaar und Wert — das Fenster dazu wird
  // über detailOhneRegeltext befüllt.
  const bibliothek: Record<string, TalentBibliothekEintrag> = {
    'sk-1': eintrag({ name: 'Alchemie', beschreibung: '', attribut1: 'FIN', attribut2: 'KLU' }),
  };

  const zeilen = baueTalentZeilen(bibliothek, {});
  assert.equal(zeilen.fertigkeiten.length, 1);
  assert.equal(zeilen.fertigkeiten[0].beschreibung, '');
  assert.equal(zeilen.fertigkeiten[0].wert, 0);
  assert.equal(zeilen.fertigkeiten[0].paar, 'FIN · KLU');
  assert.equal(zeilen.fertigkeiten[0].typ, 'Fertigkeit');

  const detail = detailOhneRegeltext(
    zeilen.fertigkeiten[0].typ,
    zeilen.fertigkeiten[0].name,
    [`Wert: ${zeilen.fertigkeiten[0].wert}`, `Attribute: ${zeilen.fertigkeiten[0].paar}`],
  );
  assert.deepEqual(detail.daten, ['Wert: 0', 'Attribute: FIN · KLU']);
  assert.equal(detail.note, KEIN_REGELTEXT_HINWEIS);
});
