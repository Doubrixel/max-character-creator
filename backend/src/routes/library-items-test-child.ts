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
} finally {
  db.$client.close();
}
