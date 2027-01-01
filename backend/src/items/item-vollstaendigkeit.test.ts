import assert from 'node:assert/strict';
import test from 'node:test';

import {
  ITEM_NACHBEARBEITET_KEY,
  ITEM_UNVOLLSTAENDIG_HINWEIS,
  bautItemConfig,
  itemIstUnvollstaendig,
  itemNachbearbeitetSetzen,
  itemNachbearbeitetSetzbar,
  itemNachbearbeitetFlag,
  itemUnvollstaendigeFelder,
  itemZeigeUnvollstaendigHinweis,
  readItemNachbearbeitet,
  type ItemFormularZustand,
} from '@mcc/shared';

/**
 * INT-000113 (SF-000033): Markierung unvollständiger Items in der Bibliothek
 * → Items und Haken „Nachbearbeitet“.
 *
 * Abgedeckt ist die datenlogische Seite:
 * 1. Die Unvollständigkeitsregel je Kategorie (alle fünf Kategorien) — ein
 *    Eintrag ist unvollständig, wenn mindestens ein Feld seiner Kategorie
 *    leer ist (Name, Waffenart, Verfügbarkeit, Parameterfelder, Attribute,
 *    Mindestattribute, Merkmale, Beschreibung).
 * 2. Die beiden ausgenommenen Angaben: der Zusatzschalter „Anleitung“ und das
 *    optionale Stufenfeld eines *-Merkmals zählen nicht als Leerzustand.
 * 3. Das Flag „Nachbearbeitet“ — gesetzt im config-JSON, dauerhaft, und es
 *    übersteht jedes Speichern im Formular (der config wird dort neu
 *    aufgebaut).
 */

/** Formularzustand mit vollständiger Auswahl (alle Pflichtfelder gesetzt). */
function vollstaendigeZustandsbasis(): ItemFormularZustand {
  return {
    kategorie: 'gegenstand',
    waffenart: null,
    verfuegbarkeit: 'dorf',
    felder: { preis: '1', last: '1', haerte: '1' },
    attributAktiv: [],
    mindestAttributAktiv: [],
    mindestAttributWerte: {},
    komplexitaetsStufe: 'ungelernt',
    komplexitaetAnleitung: false,
    merkmalAktiv: [],
    merkmalStufen: {},
    nachbearbeitet: false,
  };
}

/** Ein vollständiger Eintrag je Kategorie (Name, Beschreibung, alle Felder). */
function vollstaendigerEintrag(kategorie: 'nahkampfwaffe' | 'fernkampfwaffe' | 'schild' | 'ruestung' | 'gegenstand') {
  const zustand = vollstaendigeZustandsbasis();
  zustand.kategorie = kategorie;
  if (kategorie === 'nahkampfwaffe') {
    zustand.waffenart = 'klingenwaffen';
    zustand.felder = { preis: '6', last: '2', haerte: '6', schaden: '1W10+1', waffengeschwindigkeit: '7' };
    zustand.attributAktiv = ['GEW', 'KRA'];
    zustand.mindestAttributAktiv = ['GEW'];
    zustand.mindestAttributWerte = { GEW: '2' };
    zustand.merkmalAktiv = ['Scharf'];
    zustand.merkmalStufen = { Scharf: 'II' };
  } else if (kategorie === 'fernkampfwaffe') {
    zustand.waffenart = 'wurffwaffen';
    zustand.felder = { preis: '1', last: '1', haerte: '1', schaden: '1W6+1', waffengeschwindigkeit: '5', reichweite: '50/100/200' };
    zustand.attributAktiv = ['INT', 'GEW'];
    zustand.mindestAttributAktiv = ['GEW'];
    zustand.mindestAttributWerte = { GEW: '2' };
    zustand.merkmalAktiv = ['Ferndistanz'];
  } else if (kategorie === 'schild') {
    zustand.felder = { preis: '1', last: '1', haerte: '1', verteidigung: '3', behinderung: '1', tickZuschlag: '2' };
    zustand.mindestAttributAktiv = ['MUT'];
    zustand.mindestAttributWerte = { MUT: '2' };
    zustand.merkmalAktiv = ['Deckung'];
  } else if (kategorie === 'ruestung') {
    zustand.felder = { preis: '1', last: '1', haerte: '1', verteidigung: '3', schadensreduktion: '2', behinderung: '1', tickZuschlag: '2' };
    zustand.mindestAttributAktiv = ['MUT'];
    zustand.mindestAttributWerte = { MUT: '2' };
    zustand.merkmalAktiv = ['Gehärtet'];
  }
  return {
    name: `QA Test ${kategorie}`,
    description: 'Synthetischer Testeintrag',
    config: JSON.stringify(bautItemConfig(zustand)),
  };
}

test('INT-000113: Vollständige Einträge aller fünf Kategorien sind nicht unvollständig', () => {
  for (const kategorie of ['nahkampfwaffe', 'fernkampfwaffe', 'schild', 'ruestung', 'gegenstand'] as const) {
    const eintrag = vollstaendigerEintrag(kategorie);
    assert.deepEqual(itemUnvollstaendigeFelder(eintrag), [], `Kategorie ${kategorie}`);
    assert.equal(itemIstUnvollstaendig(eintrag), false, `Kategorie ${kategorie}`);
    assert.equal(itemZeigeUnvollstaendigHinweis(eintrag), false, `Kategorie ${kategorie}`);
  }
});

test('INT-000113: Der leere Name macht den Eintrag unvollständig', () => {
  const eintrag = { ...vollstaendigerEintrag('gegenstand'), name: '   ' };
  assert.ok(itemUnvollstaendigeFelder(eintrag).includes('Name'));
  assert.equal(itemIstUnvollstaendig(eintrag), true);
});

test('INT-000113: Ohne Name (Import ohne „Name:“) ist der Eintrag unvollständig', () => {
  const eintrag = { ...vollstaendigerEintrag('gegenstand'), name: '' };
  assert.ok(itemUnvollstaendigeFelder(eintrag).includes('Name'));
  assert.equal(itemZeigeUnvollstaendigHinweis(eintrag), true);
});

test('INT-000113: Fehlende Verfügbarkeit macht den Eintrag unvollständig', () => {
  const eintrag = { ...vollstaendigerEintrag('gegenstand') };
  const config = JSON.parse(eintrag.config) as Record<string, unknown>;
  delete config.verfuegbarkeit;
  assert.ok(itemUnvollstaendigeFelder({ ...eintrag, config: JSON.stringify(config) }).includes('Verfügbarkeit'));
  // Eine ungültige Stufe zählt ebenfalls als leer.
  const config2 = { ...config, verfuegbarkeit: 'irgendwo' };
  assert.ok(itemUnvollstaendigeFelder({ ...eintrag, config: JSON.stringify(config2) }).includes('Verfügbarkeit'));
});

test('INT-000113: Jedes Parameterfeld der Kategorie zählt als Leerzustand', () => {
  // Gegenstand: Preis, Last, Härte, Komplexität.
  for (const key of ['preis', 'last', 'haerte']) {
    const eintrag = vollstaendigerEintrag('gegenstand');
    const config = JSON.parse(eintrag.config) as Record<string, unknown>;
    delete config[key];
    assert.ok(
      itemUnvollstaendigeFelder({ ...eintrag, config: JSON.stringify(config) }).length > 0,
      `Feld ${key} muss als leer gelten`,
    );
  }
  // Komplexität ohne Stufenwahl.
  const eintrag = vollstaendigerEintrag('gegenstand');
  const config = JSON.parse(eintrag.config) as Record<string, unknown>;
  delete config.komplexitaet;
  assert.ok(itemUnvollstaendigeFelder({ ...eintrag, config: JSON.stringify(config) }).includes('Komplexität'));

  // Nur die Felder der jeweiligen Kategorie zählen (Reichweite bei einer
  // Nahkampfwaffe ist kein Feld ihrer Kategorie).
  const nah = vollstaendigerEintrag('nahkampfwaffe');
  const nahConfig = JSON.parse(nah.config) as Record<string, unknown>;
  delete nahConfig.reichweite;
  assert.deepEqual(itemUnvollstaendigeFelder({ ...nah, config: JSON.stringify(nahConfig) }), []);
});

test('INT-000113: Die Waffenart zählt nur bei den Waffenkategorien', () => {
  const nah = vollstaendigerEintrag('nahkampfwaffe');
  const config = JSON.parse(nah.config) as Record<string, unknown>;
  delete config.waffenart;
  assert.ok(itemUnvollstaendigeFelder({ ...nah, config: JSON.stringify(config) }).includes('Waffenart'));

  // Ungültige Waffenart der Kategorie zählt ebenfalls als leer.
  const config2 = { ...config, waffenart: 'wurffwaffen' };
  assert.ok(itemUnvollstaendigeFelder({ ...nah, config: JSON.stringify(config2) }).includes('Waffenart'));

  // Beim Gegenstand gibt es keine Waffenart — sie ist dort kein Feld.
  const gegenstand = vollstaendigerEintrag('gegenstand');
  assert.deepEqual(itemUnvollstaendigeFelder(gegenstand), []);
});

test('INT-000113: Attribute, Mindestattribute und Merkmale zählen je Kategorie', () => {
  const nah = vollstaendigerEintrag('nahkampfwaffe');
  const ohneAttribute = JSON.parse(nah.config) as Record<string, unknown>;
  delete ohneAttribute.attribute;
  assert.ok(itemUnvollstaendigeFelder({ ...nah, config: JSON.stringify(ohneAttribute) }).includes('Attribute'));

  const ohneMindestattribute = JSON.parse(nah.config) as Record<string, unknown>;
  delete ohneMindestattribute.mindestattribute;
  assert.ok(
    itemUnvollstaendigeFelder({ ...nah, config: JSON.stringify(ohneMindestattribute) }).includes('Mindestattribute'),
  );

  const ohneMerkmale = JSON.parse(nah.config) as Record<string, unknown>;
  delete ohneMerkmale.merkmale;
  assert.ok(itemUnvollstaendigeFelder({ ...nah, config: JSON.stringify(ohneMerkmale) }).includes('Merkmale'));

  // Beim Gegenstand gibt es keines der drei Panels.
  const gegenstand = vollstaendigerEintrag('gegenstand');
  const leer = itemUnvollstaendigeFelder(gegenstand);
  assert.equal(leer.includes('Attribute'), false);
  assert.equal(leer.includes('Mindestattribute'), false);
  assert.equal(leer.includes('Merkmale'), false);
});

test('INT-000113: Eine leere Beschreibung macht den Eintrag unvollständig', () => {
  const eintrag = { ...vollstaendigerEintrag('gegenstand'), description: '  ' };
  assert.ok(itemUnvollstaendigeFelder(eintrag).includes('Beschreibung'));
  assert.equal(itemIstUnvollstaendig(eintrag), true);
});

test('INT-000113: „Anleitung“ und das optionale Stufenfeld zählen nicht als Leerzustand', () => {
  // Der Zusatzschalter „Anleitung“ ist ungesetzt — der Eintrag bleibt vollständig.
  const eintrag = vollstaendigerEintrag('gegenstand');
  assert.equal(itemIstUnvollstaendig(eintrag), false);
  const mitAnleitung = { ...eintrag, config: JSON.stringify({ ...JSON.parse(eintrag.config), komplexitaetAnleitung: true }) };
  assert.equal(itemIstUnvollstaendig(mitAnleitung), false);

  // Ein *-Merkmal ohne Stufe (das Stufenfeld ist optional) bleibt vollständig.
  const nah = vollstaendigerEintrag('nahkampfwaffe');
  const ohneStufe = JSON.parse(nah.config) as Record<string, unknown>;
  delete ohneStufe.merkmalStufen;
  assert.equal(itemIstUnvollstaendig({ ...nah, config: JSON.stringify(ohneStufe) }), false);
});

test('INT-000113: Das Flag „Nachbearbeitet“ wird gesetzt, gelesen und entfernt', () => {
  const config = JSON.stringify({ kategorie: 'gegenstand', preis: '1' });
  assert.equal(readItemNachbearbeitet(config), false);

  const gesetzt = itemNachbearbeitetSetzen(config, true);
  assert.equal(readItemNachbearbeitet(gesetzt), true);
  // Alle übrigen Angaben bleiben unverändert.
  const objekt = JSON.parse(gesetzt) as Record<string, unknown>;
  assert.equal(objekt.kategorie, 'gegenstand');
  assert.equal(objekt.preis, '1');
  assert.equal(objekt[ITEM_NACHBEARBEITET_KEY], true);

  // Entfernen (die UI bietet das nicht an, die Funktion ist defensiv).
  const entfernt = itemNachbearbeitetSetzen(gesetzt, false);
  assert.equal(readItemNachbearbeitet(entfernt), false);
});

test('INT-000113: Ein nicht verwertbarer config-Bestand wird beim Haken nicht überschrieben', () => {
  // Altbestand mit ungültigem JSON bzw. mit einem JSON-Array/-String: das
  // Flag kann nicht gespeichert werden, ohne den Bestand zu verlieren —
  // der Roh-Text bleibt deshalb unverändert (kein Datenverlust).
  const kaputt = ['kein gültiges json', '[1,2,3]', '"nur ein String"'];
  for (const roh of kaputt) {
    assert.equal(itemNachbearbeitetSetzbar(roh), false, roh);
    const unveraendert = itemNachbearbeitetSetzen(roh, true);
    assert.equal(unveraendert, roh, `Bestand ${roh} darf nicht überschrieben werden`);
    assert.equal(readItemNachbearbeitet(unveraendert), false, roh);
  }

  // Ein leerer Bestand (null/leer) ist unkritisch — dort wird das Flag
  // gefahrlos gesetzt.
  assert.equal(itemNachbearbeitetSetzbar(null), true);
  assert.equal(itemNachbearbeitetSetzbar(''), true);
  assert.equal(readItemNachbearbeitet(itemNachbearbeitetSetzen(null, true)), true);
  assert.equal(readItemNachbearbeitet(itemNachbearbeitetSetzen('', true)), true);

  // Ein gültiges JSON-Objekt ist setzbar — die übrigen Angaben bleiben.
  const gueltig = JSON.stringify({ kategorie: 'gegenstand', preis: '1' });
  assert.equal(itemNachbearbeitetSetzbar(gueltig), true);
  const mitFlag = itemNachbearbeitetSetzen(gueltig, true);
  assert.equal(readItemNachbearbeitet(mitFlag), true);
  assert.equal((JSON.parse(mitFlag) as Record<string, unknown>).preis, '1');
});

test('INT-000113: Das Flag „Nachbearbeitet“ geht beim Speichern auch dann nicht verloren, wenn es während des offenen Formulars gesetzt wurde', () => {
  // Ablauf: Eintrag markiert → „Bearbeiten“ (der Formularzustand kennt das
  // Flag noch nicht) → Haken auf der Karte setzen → „Speichern“. Beim
  // Speichern wird das Flag aus dem aktuellen Listenstand gelesen und
  // übernommen — die Markierung kehrt nicht wieder.
  const listenstand = itemNachbearbeitetSetzen(JSON.stringify({ kategorie: 'gegenstand' }), true);
  // Der Formularzustand ist an diesem Punkt noch „false“.
  assert.equal(itemNachbearbeitetFlag(listenstand, false), true);
  // Der Formularzustand kennt das Flag (Formular neu geöffnet) — ebenfalls.
  assert.equal(itemNachbearbeitetFlag(listenstand, true), true);
  // Ohne Flag im Stand und ohne Flag im Formular bleibt es „false“.
  assert.equal(itemNachbearbeitetFlag(JSON.stringify({ kategorie: 'gegenstand' }), false), false);
  // Ein nicht verwertbarer Bestand enthält kein Flag.
  assert.equal(itemNachbearbeitetFlag('kein json', false), false);

  // Der config-Aufbau übernimmt das so ermittelte Flag.
  const config = bautItemConfig({ ...vollstaendigeZustandsbasis(), nachbearbeitet: itemNachbearbeitetFlag(listenstand, false) });
  assert.equal(config[ITEM_NACHBEARBEITET_KEY], true);
  assert.equal(
    itemZeigeUnvollstaendigHinweis({
      name: 'QA Test Unvollstaendig',
      description: '',
      config: JSON.stringify(config),
    }),
    false,
  );
});

test('INT-000113: Ein gesetztes Flag „Nachbearbeitet“ nimmt die Markierung dauerhaft', () => {
  const eintrag = vollstaendigerEintrag('gegenstand');
  // Der Eintrag ist vollständig — ohne Flag keine Markierung.
  assert.equal(itemZeigeUnvollstaendigHinweis(eintrag), false);

  // Jetzt unvollständig machen (Beschreibung leer) — ohne Flag markiert.
  const unvollstaendig = { ...eintrag, description: '' };
  assert.equal(itemZeigeUnvollstaendigHinweis(unvollstaendig), true);

  // Mit gesetztem Flag: keine Markierung — auch nicht, wenn später ein Feld
  // geleert wird.
  const mitFlag = { ...unvollstaendig, config: itemNachbearbeitetSetzen(unvollstaendig.config, true) };
  assert.equal(itemZeigeUnvollstaendigHinweis(mitFlag), false);
  // Das Flag wird nicht durch das erneute Speichern entfernt (siehe unten).
  assert.equal(readItemNachbearbeitet(mitFlag.config), true);
});

test('INT-000113: Das Flag „Nachbearbeitet“ übersteht das Speichern im Formular', () => {
  // Der Eintrag wird im Formular bearbeitet: der config wird neu aufgebaut.
  const zustand = vollstaendigeZustandsbasis();
  zustand.nachbearbeitet = true;
  // Der neu aufgebaute config enthält das Flag.
  const neu = bautItemConfig(zustand);
  assert.equal(neu[ITEM_NACHBEARBEITET_KEY], true);
  assert.equal(readItemNachbearbeitet(JSON.stringify(neu)), true);

  // Und die Markierung kehrt nicht wieder, wenn danach ein Feld geleert und
  // gespeichert wird.
  const leererZustand = { ...zustand, felder: { preis: '', last: '', haerte: '' } };
  const leererConfig = bautItemConfig(leererZustand);
  assert.equal(readItemNachbearbeitet(JSON.stringify(leererConfig)), true);
  assert.equal(
    itemZeigeUnvollstaendigHinweis({
      name: 'QA Test Unvollstaendig',
      description: '',
      config: JSON.stringify(leererConfig),
    }),
    false,
  );
});

test('INT-000113: Der config-Aufbau bleibt unverändert (nur gesetzte Werte)', () => {
  const zustand = vollstaendigeZustandsbasis();
  const config = bautItemConfig(zustand);
  assert.deepEqual(config, {
    kategorie: 'gegenstand',
    verfuegbarkeit: 'dorf',
    preis: '1',
    last: '1',
    haerte: '1',
    komplexitaet: 'ungelernt',
  });

  // Leere Werte werden nicht gespeichert.
  const leer = bautItemConfig({
    ...zustand,
    verfuegbarkeit: '',
    felder: {},
    komplexitaetsStufe: null,
    komplexitaetAnleitung: false,
  });
  assert.deepEqual(leer, { kategorie: 'gegenstand' });
});

test('INT-000113: Der Hinweistext auf der Karte ist „unvollständig“', () => {
  assert.equal(ITEM_UNVOLLSTAENDIG_HINWEIS, 'unvollständig');
});
