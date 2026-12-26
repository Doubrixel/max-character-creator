import assert from 'node:assert/strict';

// INT-000105: Bibliothek → Items nach 5 Kategorien. Dieser Child-Prozess
// belegt gegen eine eigene, synthetische Temp-Datenbank:
// 1. die Bestandsmigration (Items ohne kategorie werden „Gegenstand",
//    übrige config-Schlüssel bleiben erhalten),
// 2. das CRUD über die generischen Bibliotheksrouten für die Kategorien
//    Nahkampfwaffe, Rüstung und Gegenstand inkl. Merkmalen (einfach und
//    mehrfach), Verfügbarkeit und Attribut-/Mindestattribut-Werten,
// 3. die geteilten Kategorien-Definitionen (Parameter-Reihenfolge, Merkmale
//    je Kategorie; Attribut-Panel nur für Waffen, Mindestattribute-Panel für
//    alle Kategorien außer „Gegenstand" — Rework-Entscheidung des Reviewers).

const [{ db }, { migrate }, { runMigration }, { seedIfNeeded }, { items }, { default: app }, shared] = await Promise.all([
  import('../db/index'),
  import('drizzle-orm/libsql/migrator'),
  import('../db/migration'),
  import('../db/seed'),
  import('../db/schema'),
  import('../index'),
  import('@mcc/shared'),
]);

interface LibraryEntry {
  id: string;
  name: string;
  description: string | null;
  config: string | null;
  createdAt: number | null;
  updatedAt: number | null;
}

async function postItem(body: Record<string, unknown>): Promise<Response> {
  return app.request('/api/library/items', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

function configOf(entry: LibraryEntry): Record<string, unknown> {
  return JSON.parse(entry.config ?? '{}') as Record<string, unknown>;
}

try {
  await migrate(db, { migrationsFolder: 'drizzle' });

  // Bestand vor INT-000105 simulieren: ein Eintrag ohne config (Seed-Muster
  // von Heiltrank/Ration/Seil) und einer mit Alt-Typ-Schema.
  await db.insert(items).values([
    { id: 'legacy-ohne-config', name: 'QA-Alt-Ohne-Config', config: null, createdAt: 1, updatedAt: 1 },
    {
      id: 'legacy-alt-typ',
      name: 'QA-Alt-Waffe',
      config: JSON.stringify({ typ: 'Waffe', gewicht: '2', kosten: '10' }),
      createdAt: 1,
      updatedAt: 1,
    },
  ]);

  await runMigration();
  await seedIfNeeded();

  // Migration: beide Altbestände sind jetzt „Gegenstand"; die Alt-Schlüssel
  // des zweiten Eintrags bleiben unverändert erhalten.
  const migrated = await db.select().from(items);
  const ohneConfig = migrated.find(e => e.id === 'legacy-ohne-config');
  const altTyp = migrated.find(e => e.id === 'legacy-alt-typ');
  assert.ok(ohneConfig && altTyp);
  assert.equal(shared.readItemKategorie(ohneConfig.config), 'gegenstand');
  assert.equal(shared.readItemKategorie(altTyp.config), 'gegenstand');
  assert.deepEqual(configOf(altTyp as unknown as LibraryEntry), {
    kategorie: 'gegenstand',
    typ: 'Waffe',
    gewicht: '2',
    kosten: '10',
  });

  // Geteilte Definitionen: genau 5 Kategorien in Auftragsreihenfolge.
  assert.deepEqual(
    shared.ITEM_KATEGORIEN.map(k => k.label),
    ['Nahkampfwaffe', 'Fernkampfwaffe', 'Schild', 'Rüstung', 'Gegenstand'],
  );
  assert.deepEqual(
    shared.itemParameterFelder('nahkampfwaffe').map(f => f.key),
    ['preis', 'last', 'haerte', 'komplexitaet', 'schaden', 'waffengeschwindigkeit'],
  );
  const fernkampfFelder = shared.itemParameterFelder('fernkampfwaffe').map(f => f.key);
  assert.equal(fernkampfFelder.indexOf('reichweite'), fernkampfFelder.indexOf('waffengeschwindigkeit') + 1);
  assert.deepEqual(
    shared.itemParameterFelder('schild').map(f => f.key),
    ['preis', 'last', 'haerte', 'komplexitaet', 'verteidigung', 'behinderung', 'tickZuschlag'],
  );
  assert.deepEqual(
    shared.itemParameterFelder('ruestung').map(f => f.key),
    ['preis', 'last', 'haerte', 'komplexitaet', 'verteidigung', 'schadensreduktion', 'behinderung', 'tickZuschlag'],
  );
  assert.deepEqual(
    shared.itemParameterFelder('gegenstand').map(f => f.key),
    ['preis', 'last', 'haerte', 'komplexitaet'],
  );
  assert.equal(shared.itemMerkmale('nahkampfwaffe').length, 27);
  assert.equal(shared.itemMerkmale('nahkampfwaffe').filter(m => m.mehrfach).length, 9);
  assert.equal(shared.itemMerkmale('fernkampfwaffe').length, 18);
  assert.equal(shared.itemMerkmale('fernkampfwaffe').filter(m => m.mehrfach).length, 5);
  assert.deepEqual(
    shared.itemMerkmale('schild').map(m => m.name),
    ['Deckung', 'Defensiv', 'Dornen', 'Gehärtet', 'Schildwall'],
  );
  assert.deepEqual(shared.itemMerkmale('schild').filter(m => m.mehrfach).map(m => m.name), ['Defensiv']);
  assert.deepEqual(
    shared.itemMerkmale('ruestung').map(m => m.name),
    ['Gehärtet', 'Primitiv', 'Stabil', 'Standfestigkeit', 'Wattiert'],
  );
  assert.equal(shared.itemMerkmale('ruestung').some(m => m.mehrfach), false);
  assert.equal(shared.itemMerkmale('gegenstand').length, 0);
  assert.equal(shared.itemHatAttributePanel('nahkampfwaffe'), true);
  assert.equal(shared.itemHatAttributePanel('fernkampfwaffe'), true);
  assert.equal(shared.itemHatAttributePanel('schild'), false);
  assert.equal(shared.itemHatAttributePanel('ruestung'), false);
  assert.equal(shared.itemHatAttributePanel('gegenstand'), false);
  assert.equal(shared.itemHatMindestattributePanel('nahkampfwaffe'), true);
  assert.equal(shared.itemHatMindestattributePanel('fernkampfwaffe'), true);
  assert.equal(shared.itemHatMindestattributePanel('schild'), true);
  assert.equal(shared.itemHatMindestattributePanel('ruestung'), true);
  assert.equal(shared.itemHatMindestattributePanel('gegenstand'), false);
  assert.equal(shared.itemHatMindestattributePanel(null), false);
  assert.equal(shared.itemHatMindestattributePanel('unbekannt'), false);
  assert.deepEqual(
    shared.ITEM_VERFUEGBARKEITSSTUFEN.map(s => s.label),
    ['Dorf', 'Kleinstadt', 'Großstadt', 'Metropole'],
  );

  // Nahkampfwaffe: alle Parameter inkl. mehrfach gewähltem *-Merkmal.
  const nkAntwort = await postItem({
    name: 'QA-NK-Waffe-01',
    config: JSON.stringify({
      kategorie: 'nahkampfwaffe',
      verfuegbarkeit: 'metropole',
      preis: '25',
      last: '2',
      haerte: '6',
      komplexitaet: '3',
      schaden: '1W6+2',
      waffengeschwindigkeit: '5',
      attribute: { KRA: '+1' },
      mindestattribute: { KRA: '1' },
      merkmale: { Defensiv: 2, Zweihändig: 1 },
    }),
  });
  assert.equal(nkAntwort.status, 201, await nkAntwort.clone().text());
  const nk = await nkAntwort.json() as LibraryEntry;
  const nkConfig = configOf(nk);
  assert.equal(nkConfig.kategorie, 'nahkampfwaffe');
  assert.equal(nkConfig.verfuegbarkeit, 'metropole');
  assert.equal(nkConfig.schaden, '1W6+2');
  assert.deepEqual(nkConfig.attribute, { KRA: '+1' });
  assert.deepEqual(nkConfig.mindestattribute, { KRA: '1' });
  assert.deepEqual(nkConfig.merkmale, { Defensiv: 2, Zweihändig: 1 });

  // Rüstung: Schadensreduktion zwischen Verteidigung und Behinderung, nur
  // einfache Merkmale; Mindestattribute-Panel wird laut Auftrag erwartet und
  // muss mit den kategoriespezifischen Parametern gespeichert werden (Rework).
  const ruestungAntwort = await postItem({
    name: 'QA-Ruestung-01',
    config: JSON.stringify({
      kategorie: 'ruestung',
      verfuegbarkeit: 'kleinstadt',
      preis: '40',
      last: '5',
      haerte: '5',
      komplexitaet: '4',
      verteidigung: '3',
      schadensreduktion: '2',
      behinderung: '1',
      tickZuschlag: '2',
      mindestattribute: { KON: '2' },
      merkmale: { Gehärtet: 1, Wattiert: 1 },
    }),
  });
  assert.equal(ruestungAntwort.status, 201, await ruestungAntwort.clone().text());
  const ruestung = await ruestungAntwort.json() as LibraryEntry;
  const ruestungConfig = configOf(ruestung);
  assert.equal(ruestungConfig.schadensreduktion, '2');
  assert.deepEqual(ruestungConfig.mindestattribute, { KON: '2' });
  assert.deepEqual(ruestungConfig.merkmale, { Gehärtet: 1, Wattiert: 1 });

  // Gegenstand: nur die Basis-Parameter, keine Merkmale/Attribute.
  const gegenstandAntwort = await postItem({
    name: 'QA-Gegenstand-01',
    config: JSON.stringify({
      kategorie: 'gegenstand',
      verfuegbarkeit: 'dorf',
      preis: '3',
      last: '1',
      haerte: '2',
      komplexitaet: '1',
    }),
  });
  assert.equal(gegenstandAntwort.status, 201, await gegenstandAntwort.clone().text());
  const gegenstand = await gegenstandAntwort.json() as LibraryEntry;
  assert.deepEqual(configOf(gegenstand), {
    kategorie: 'gegenstand',
    verfuegbarkeit: 'dorf',
    preis: '3',
    last: '1',
    haerte: '2',
    komplexitaet: '1',
  });

  // Lesen: Einzelladen und Liste.
  const nkEinzel = await (await app.request(`/api/library/items/${nk.id}`)).json() as LibraryEntry;
  assert.equal(nkEinzel.name, 'QA-NK-Waffe-01');
  assert.equal(configOf(nkEinzel).waffengeschwindigkeit, '5');

  const liste = await (await app.request('/api/library/items')).json() as LibraryEntry[];
  assert.equal(liste.length, 5); // 2 Altbestände + 3 neue QA-Einträge
  assert.ok(liste.some(e => e.name === 'Heiltrank') === false);

  // Bearbeiten: Parameter und Merkmale vollständig aktualisierbar.
  const patch = await app.request(`/api/library/items/${nk.id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'QA-NK-Waffe-01 Bearbeitet',
      config: JSON.stringify({
        kategorie: 'nahkampfwaffe',
        verfuegbarkeit: 'grossstadt',
        preis: '30',
        last: '2',
        haerte: '6',
        komplexitaet: '3',
        schaden: '1W6+3',
        waffengeschwindigkeit: '4',
        attribute: { KRA: '+1', KON: '+2' },
        merkmale: { Defensiv: 1, Scharf: 2 },
      }),
    }),
  });
  assert.equal(patch.status, 200, await patch.clone().text());
  const gepatcht = await patch.json() as LibraryEntry;
  const gepatchtConfig = configOf(gepatcht);
  assert.equal(gepatchtConfig.verfuegbarkeit, 'grossstadt');
  assert.deepEqual(gepatchtConfig.attribute, { KRA: '+1', KON: '+2' });
  assert.deepEqual(gepatchtConfig.merkmale, { Defensiv: 1, Scharf: 2 });

  // Löschen: ohne Charakterreferenz wird der Eintrag entfernt.
  const del = await app.request(`/api/library/items/${gegenstand.id}`, { method: 'DELETE' });
  assert.equal(del.status, 200, await del.clone().text());
  const listeNachDel = await (await app.request('/api/library/items')).json() as LibraryEntry[];
  assert.equal(listeNachDel.length, 4);
  assert.equal((await app.request(`/api/library/items/${gegenstand.id}`)).status, 404);

  // Unbekannte IDs antworten mit 404 statt still zu scheitern.
  assert.equal((await app.request('/api/library/items/unbekannt-id')).status, 404);

  // ---------------------------------------------------------------------
  // INT-000106 (Auftraggeber-Rückmeldung zu SF-000032): drei Verfeinerungen —
  // 1. „Attribute" als reine Ankreuzauswahl (Kürzel-Array statt Record),
  // 2. „Komplexität" als Stufen-Panel (Stufe + unabhängiger Anleitung-Schalter,
  //    kein freies Textfeld mehr),
  // 3. Merkmale-Raster mit Instanz-Textfeldern (merkmalTexte, index-glatt).
  // ---------------------------------------------------------------------

  // Geteilte Definitionen: Stufen-Panel mit genau den fünf Optionen.
  assert.deepEqual(
    shared.ITEM_KOMPLEXITAETSSTUFEN.map(s => s.label),
    ['Ungelernt', 'Geselle', 'Fachmann', 'Meister'],
  );
  assert.equal(shared.ITEM_KOMPLEXITAET_ANLEITUNG_KEY, 'anleitung');
  assert.equal(shared.itemKomplexitaetsStufeLabel('geselle'), 'Geselle');
  assert.equal(shared.itemKomplexitaetsStufeLabel('unbekannt'), '');
  assert.equal(shared.itemKomplexitaetsStufeLabel(null), '');
  // Stufe: nur die vier Keys gelten; Alt-Freitext („3" aus INT-000105) ergibt
  // null = keine Vorauswahl.
  assert.equal(shared.readItemKomplexitaetsStufe('meister'), 'meister');
  assert.equal(shared.readItemKomplexitaetsStufe('ungelernt'), 'ungelernt');
  assert.equal(shared.readItemKomplexitaetsStufe('3'), null);
  assert.equal(shared.readItemKomplexitaetsStufe(null), null);
  assert.equal(shared.readItemKomplexitaetsStufe(42), null);
  // Der Komplexitäts-Eintrag ist in jeder Kategorieliste als stufenPanel-
  // Positionsmarke (nach „Härte") markiert; die übrigen Felder bleiben
  // Textfelder in unveränderter Auftragsreihenfolge.
  for (const kategorieKey of ['nahkampfwaffe', 'fernkampfwaffe', 'schild', 'ruestung', 'gegenstand'] as const) {
    const felder = shared.itemParameterFelder(kategorieKey);
    const index = felder.findIndex(f => f.key === 'komplexitaet');
    assert.equal(felder[index]?.stufenPanel, true, kategorieKey);
    assert.equal(felder[index - 1]?.key, 'haerte', kategorieKey);
    assert.equal(felder.filter(f => f.stufenPanel).length, 1, kategorieKey);
  }
  assert.deepEqual(
    shared.itemParameterFelder('nahkampfwaffe').filter(f => !f.stufenPanel).map(f => f.key),
    ['preis', 'last', 'haerte', 'schaden', 'waffengeschwindigkeit'],
  );

  // Reader „Attribute": Array-Format (INT-000106), Altbestand (Record mit
  // Modifikator-Texten), kanonische Ordnung, Max-2-Grenze beim Lesen
  // (NEGATIVE-Prüfung: das dritte Attribut wird verworfen).
  assert.equal(shared.ITEM_MAX_ATTRIBUTE_AKTIV, 2);
  assert.deepEqual(shared.readItemAttributeKeys(['MUT', 'KRA']), ['MUT', 'KRA']);
  assert.deepEqual(shared.readItemAttributeKeys(['KRA', 'MUT']), ['MUT', 'KRA']);
  assert.deepEqual(shared.readItemAttributeKeys(['MUT', 'KRA', 'KON']), ['MUT', 'KON']);
  assert.deepEqual(shared.readItemAttributeKeys(['MUT', 'XYZ']), ['MUT']);
  assert.deepEqual(shared.readItemAttributeKeys({ KRA: '+1' }), ['KRA']);
  assert.deepEqual(shared.readItemAttributeKeys({ KRA: '+1', MUT: '' }), ['KRA']);
  assert.deepEqual(shared.readItemAttributeKeys({ MUT: '1', KON: '2', KRA: '3' }), ['MUT', 'KON']);
  assert.deepEqual(shared.readItemAttributeKeys(null), []);
  assert.deepEqual(shared.readItemAttributeKeys(undefined), []);
  assert.deepEqual(shared.readItemAttributeKeys('MUT'), []);
  assert.deepEqual(shared.readItemAttributeKeys([42, true]), []);

  // Reader „Mindestattribute" (unverändert): nur nicht-leere Texte gelten,
  // Max-2-Grenze, kanonische Ordnung, Werte vollständig.
  const mindest = shared.readItemMindestattribute({ KRA: '1', MUT: '' });
  assert.deepEqual(mindest.aktiv, ['KRA']);
  assert.deepEqual(mindest.werte, { KRA: '1' });
  const mindestLimit = shared.readItemMindestattribute({ KON: '2', KRA: '1', MUT: '3' });
  assert.deepEqual(mindestLimit.aktiv, ['MUT', 'KON']);
  assert.deepEqual(mindestLimit.werte, { MUT: '3', KON: '2' });
  assert.deepEqual(shared.readItemMindestattribute(null), { aktiv: [], werte: {} });

  // Reader merkmalTexte: index-glatte Instanz-Texte, Stutzen/Auffüllen,
  // Namen ohne nicht-leeren Text entfallen.
  assert.deepEqual(
    shared.readItemMerkmalTexte({ Defensiv: ['Wert A', 'Wert B'] }, { Defensiv: 2, Zweihändig: 1 }),
    { Defensiv: ['Wert A', 'Wert B'] },
  );
  assert.deepEqual(
    shared.readItemMerkmalTexte({ Defensiv: ['A', 'B', 'C'] }, { Defensiv: 2 }),
    { Defensiv: ['A', 'B'] },
  );
  assert.deepEqual(
    shared.readItemMerkmalTexte({ Defensiv: ['A'] }, { Defensiv: 2 }),
    { Defensiv: ['A', ''] },
  );
  assert.deepEqual(shared.readItemMerkmalTexte({ Defensiv: ['', ''] }, { Defensiv: 2 }), {});
  assert.deepEqual(shared.readItemMerkmalTexte({ Defensiv: 'Text' }, { Defensiv: 1 }), {});
  assert.deepEqual(shared.readItemMerkmalTexte('quatsch', { Defensiv: 1 }), {});
  assert.deepEqual(shared.readItemMerkmalTexte(null, {}), {});

  // CRUD: Nahkampfwaffe im INT-000106-Format — Stufe + Anleitung, Attribute
  // als Kürzel-Array, zwei Defensiv-Instanzen mit verschiedenen Texten und
  // einem einfachen Merkmal.
  const nk106Antwort = await postItem({
    name: 'QA-NK-Waffe-106',
    config: JSON.stringify({
      kategorie: 'nahkampfwaffe',
      verfuegbarkeit: 'metropole',
      preis: '25',
      last: '2',
      haerte: '6',
      komplexitaet: 'geselle',
      komplexitaetAnleitung: true,
      schaden: '1W6+2',
      waffengeschwindigkeit: '5',
      attribute: ['MUT', 'KRA'],
      mindestattribute: { KRA: '1' },
      merkmale: { Defensiv: 2, Zweihändig: 1 },
      merkmalTexte: { Defensiv: ['Wert A', 'Wert B'] },
    }),
  });
  assert.equal(nk106Antwort.status, 201, await nk106Antwort.clone().text());
  const nk106 = await nk106Antwort.json() as LibraryEntry;
  const nk106Config = configOf(nk106);
  assert.equal(nk106Config.komplexitaet, 'geselle');
  assert.equal(nk106Config.komplexitaetAnleitung, true);
  assert.deepEqual(nk106Config.attribute, ['MUT', 'KRA']);
  assert.deepEqual(nk106Config.merkmalTexte, { Defensiv: ['Wert A', 'Wert B'] });
  const nk106Einzel = await (await app.request(`/api/library/items/${nk106.id}`)).json() as LibraryEntry;
  assert.deepEqual(
    shared.readItemAttributeKeys(configOf(nk106Einzel).attribute),
    ['MUT', 'KRA'],
  );
  assert.deepEqual(
    shared.readItemMerkmalTexte(configOf(nk106Einzel).merkmalTexte as unknown, { Defensiv: 2 }),
    { Defensiv: ['Wert A', 'Wert B'] },
  );

  // Bearbeiten: Stufenwechsel ersetzt die Stufe (Anleitung bleibt), eine
  // Instanz weniger mit index-glatten Texten.
  const patch106 = await app.request(`/api/library/items/${nk106.id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'QA-NK-Waffe-106 Bearbeitet',
      config: JSON.stringify({
        kategorie: 'nahkampfwaffe',
        verfuegbarkeit: 'metropole',
        komplexitaet: 'meister',
        komplexitaetAnleitung: true,
        attribute: ['KON'],
        merkmale: { Defensiv: 1 },
        merkmalTexte: { Defensiv: ['Nur B'] },
      }),
    }),
  });
  assert.equal(patch106.status, 200, await patch106.clone().text());
  const gepatcht106 = await patch106.json() as LibraryEntry;
  const gepatcht106Config = configOf(gepatcht106);
  assert.equal(gepatcht106Config.komplexitaet, 'meister');
  assert.equal(gepatcht106Config.komplexitaetAnleitung, true);
  assert.deepEqual(gepatcht106Config.attribute, ['KON']);
  assert.deepEqual(gepatcht106Config.merkmalTexte, { Defensiv: ['Nur B'] });
  // Lesen ohne „Anleitung"-Schalter: Flag entfällt, Stufe bleibt.
  const patch106OhneAnleitung = await app.request(`/api/library/items/${nk106.id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'QA-NK-Waffe-106 Bearbeitet',
      config: JSON.stringify({
        kategorie: 'nahkampfwaffe',
        komplexitaet: 'fachmann',
        merkmale: {},
      }),
    }),
  });
  assert.equal(patch106OhneAnleitung.status, 200, await patch106OhneAnleitung.clone().text());
  const ohneAnleitungConfig = configOf(await patch106OhneAnleitung.json() as LibraryEntry);
  assert.equal(ohneAnleitungConfig.komplexitaet, 'fachmann');
  assert.equal(ohneAnleitungConfig.komplexitaetAnleitung, undefined);
  assert.equal(shared.readItemKomplexitaetsStufe(ohneAnleitungConfig.komplexitaet), 'fachmann');

  // -----------------------------------------------------------------
  // INT-000107: *-Merkmale als Checkbox mit Stufenfeld statt Instanz-
  // Chips. Speicherformat: `merkmale` als Array der Namen (je Name
  // höchstens einmal), `merkmalStufen` als Record mit nur nicht-leeren
  // Einträgen; Altbestand im Instanz-Format wird defensiv gelesen.
  // -----------------------------------------------------------------

  // 1. Neu-Formular-Muster: Nahkampfwaffe mit zwei Attributen (reine
  //    Ankreuzauswahl), Mindestattribut mit Modifikator, „Defensiv"
  //    angekreuzt mit Stufe „2", „Zweihändig" ohne Stufe (Speichern ohne
  //    ausgefüllte Stufe ist möglich).
  const nk107Antwort = await postItem({
    name: 'QA-NK-Waffe-107',
    config: JSON.stringify({
      kategorie: 'nahkampfwaffe',
      verfuegbarkeit: 'dorf',
      preis: '25',
      attribute: ['MUT', 'KRA'],
      mindestattribute: { KRA: '1' },
      merkmale: ['Defensiv', 'Zweihändig'],
      merkmalStufen: { Defensiv: '2' },
    }),
  });
  assert.equal(nk107Antwort.status, 201, await nk107Antwort.clone().text());
  const nk107 = await nk107Antwort.json() as LibraryEntry;
  const nk107Config = configOf(nk107);
  // Gespeichert wird exakt das neue Format (kein merkmalTexte mehr).
  assert.deepEqual(nk107Config.merkmale, ['Defensiv', 'Zweihändig']);
  assert.deepEqual(nk107Config.merkmalStufen, { Defensiv: '2' });
  assert.equal(nk107Config.merkmalTexte, undefined);
  // Rücklesen über die neuen Helfer.
  const nk107Einzel = await (await app.request(`/api/library/items/${nk107.id}`)).json() as LibraryEntry;
  const nk107EinzelConfig = configOf(nk107Einzel);
  assert.deepEqual(
    shared.readItemMerkmalAuswahl(nk107EinzelConfig.merkmale),
    ['Defensiv', 'Zweihändig'],
  );
  assert.deepEqual(
    shared.readItemMerkmalStufen(nk107EinzelConfig.merkmalStufen, nk107EinzelConfig.merkmalTexte),
    { Defensiv: '2' },
  );

  // 2. Bearbeiten: Stufe ändern und ein *-Merkmal abwählen — das
  //    Stufenfeld-Inhalt-Verhalten (Abwählen leert) schlägt sich im
  //    gespeicherten Format nieder.
  const patch107 = await app.request(`/api/library/items/${nk107.id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'QA-NK-Waffe-107 Bearbeitet',
      config: JSON.stringify({
        kategorie: 'nahkampfwaffe',
        attribute: ['MUT', 'KRA'],
        merkmale: ['Kritisch'],
        merkmalStufen: { Kritisch: '3' },
      }),
    }),
  });
  assert.equal(patch107.status, 200, await patch107.clone().text());
  const gepatcht107Config = configOf(await patch107.json() as LibraryEntry);
  assert.deepEqual(gepatcht107Config.merkmale, ['Kritisch']);
  assert.deepEqual(gepatcht107Config.merkmalStufen, { Kritisch: '3' });

  // 3. Altbestand im INT-000106-Instanz-Format (mehrere Instanzen eines
  //    *-Merkmals inkl. Texte) bleibt fehlerfrei lesbar: erstes Vorkommen
  //    als angekreuzt mit dessen Stufe — kein Datenverlust, keine Migration.
  const legacyAntwort = await postItem({
    name: 'QA-Alt-Instanz-Format',
    config: JSON.stringify({
      kategorie: 'nahkampfwaffe',
      merkmale: { Defensiv: 2, Zweihändig: 1 },
      merkmalTexte: { Defensiv: ['Wert A', 'Wert B'] },
    }),
  });
  assert.equal(legacyAntwort.status, 201, await legacyAntwort.clone().text());
  const legacy = await legacyAntwort.json() as LibraryEntry;
  const legacyEinzel = await (await app.request(`/api/library/items/${legacy.id}`)).json() as LibraryEntry;
  const legacyConfig = configOf(legacyEinzel);
  const legacyAuswahl = shared.readItemMerkmalAuswahl(legacyConfig.merkmale);
  const legacyStufen = shared.readItemMerkmalStufen(legacyConfig.merkmalStufen, legacyConfig.merkmalTexte);
  assert.deepEqual(legacyAuswahl, ['Defensiv', 'Zweihändig']);
  assert.equal(legacyAuswahl.filter(n => n === 'Defensiv').length, 1);
  assert.deepEqual(legacyStufen, { Defensiv: 'Wert A' });

  // -----------------------------------------------------------------
  // INT-000111: Optionales Beschreibungsfeld für Items. Die generische
  // Bibliotheksroute muss die Beschreibung bei POST übernehmen und bei
  // PATCH aktualisieren bzw. leeren können (keine Migration, keine neue
  // Route — die Spalte description existiert bereits).
  // -----------------------------------------------------------------

  // 1. Anlegen mit Beschreibung (mehrzeilig, inkl. Zeilenumbruch).
  const mitBeschreibungAntwort = await postItem({
    name: 'QA-Item-mit-Beschreibung',
    description: 'Erste Zeile.\nZweite Zeile mit Details.',
    config: JSON.stringify({ kategorie: 'gegenstand' }),
  });
  assert.equal(mitBeschreibungAntwort.status, 201, await mitBeschreibungAntwort.clone().text());
  const mitBeschreibung = await mitBeschreibungAntwort.json() as LibraryEntry;
  assert.equal(mitBeschreibung.description, 'Erste Zeile.\nZweite Zeile mit Details.');
  const mitBeschreibungEinzel = await (
    await app.request(`/api/library/items/${mitBeschreibung.id}`)
  ).json() as LibraryEntry;
  assert.equal(mitBeschreibungEinzel.description, 'Erste Zeile.\nZweite Zeile mit Details.');

  // 2. Anlegen ohne Beschreibung: das Feld ist optional — es wird null
  //    gespeichert und es entsteht kein Fehler.
  const ohneBeschreibungAntwort = await postItem({
    name: 'QA-Item-ohne-Beschreibung',
    config: JSON.stringify({ kategorie: 'gegenstand' }),
  });
  assert.equal(ohneBeschreibungAntwort.status, 201, await ohneBeschreibungAntwort.clone().text());
  const ohneBeschreibung = await ohneBeschreibungAntwort.json() as LibraryEntry;
  assert.equal(ohneBeschreibung.description, null);

  // 3. Bearbeiten: Beschreibung aktualisieren — die übrigen Felder
  //    (config) bleiben unverändert erhalten.
  const patchBeschreibung = await app.request(`/api/library/items/${mitBeschreibung.id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'QA-Item-mit-Beschreibung',
      description: 'Aktualisierte Fassung.',
    }),
  });
  assert.equal(patchBeschreibung.status, 200, await patchBeschreibung.clone().text());
  const gepatchteBeschreibung = await patchBeschreibung.json() as LibraryEntry;
  assert.equal(gepatchteBeschreibung.description, 'Aktualisierte Fassung.');
  assert.equal(configOf(gepatchteBeschreibung).kategorie, 'gegenstand');

  // 4. Bewusst geleerte Beschreibung: null gespeichert (Platzhalter im
  //    Detailbereich), config bleibt erhalten.
  const patchOhneBeschreibung = await app.request(`/api/library/items/${mitBeschreibung.id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'QA-Item-mit-Beschreibung',
      description: null,
    }),
  });
  assert.equal(patchOhneBeschreibung.status, 200, await patchOhneBeschreibung.clone().text());
  const gepatchtOhneBeschreibung = await patchOhneBeschreibung.json() as LibraryEntry;
  assert.equal(gepatchtOhneBeschreibung.description, null);
  assert.equal(configOf(gepatchtOhneBeschreibung).kategorie, 'gegenstand');

  // 5. Aufräumen der synthetischen Testdaten.
  assert.equal((await app.request(`/api/library/items/${nk107.id}`, { method: 'DELETE' })).status, 200);
  assert.equal((await app.request(`/api/library/items/${legacy.id}`, { method: 'DELETE' })).status, 200);
  assert.equal((await app.request(`/api/library/items/${mitBeschreibung.id}`, { method: 'DELETE' })).status, 200);
  assert.equal((await app.request(`/api/library/items/${ohneBeschreibung.id}`, { method: 'DELETE' })).status, 200);
} finally {
  db.$client.close();
}
