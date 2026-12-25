import assert from 'node:assert/strict';

// INT-000104: Die Routen für den Reiter „Regeln" laufen über das generische
// Bibliotheks-Schema (eigener Typ, Titel in `name`, Regeltext im config-JSON).
// Dieser Child-Prozess belegt Anlegen, Lesen, Bearbeiten und Löschen gegen
// eine eigene, synthetische Temp-Datenbank.

const [{ db }, { migrate }, { runMigration }, { seedIfNeeded }, { default: app }] = await Promise.all([
  import('../db/index'),
  import('drizzle-orm/libsql/migrator'),
  import('../db/migration'),
  import('../db/seed'),
  import('../index'),
]);

interface LibraryEntry {
  id: string;
  name: string;
  description: string | null;
  config: string | null;
  createdAt: number | null;
  updatedAt: number | null;
}

async function postRule(body: Record<string, unknown>): Promise<Response> {
  return app.request('/api/library/rules', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

try {
  await migrate(db, { migrationsFolder: 'drizzle' });
  await runMigration();
  await seedIfNeeded();

  // Seed-Muster: eine frische Datenbank enthält die beiden Beispielregeln.
  const seeded = await (await app.request('/api/library/rules')).json() as LibraryEntry[];
  assert.equal(seeded.length, 2);
  const seedNames = seeded.map(e => e.name);
  assert.ok(seedNames.includes('Initiative im Kampf'));
  assert.ok(seedNames.includes('Zauberkreis'));

  // Anlegen: genau Titel + Regeltext (Regeltext im config-JSON, Beschreibung leer).
  const erstellt = await postRule({
    name: 'QA-Regel Backend',
    description: null,
    config: JSON.stringify({ regeltext: 'Synthetischer QA-Regeltext.\nZweite Zeile.' }),
  });
  assert.equal(erstellt.status, 201, await erstellt.clone().text());
  const angelegt = await erstellt.json() as LibraryEntry;
  assert.ok(angelegt.id);
  assert.equal(angelegt.name, 'QA-Regel Backend');
  assert.equal(JSON.parse(angelegt.config ?? '{}').regeltext, 'Synthetischer QA-Regeltext.\nZweite Zeile.');

  // Lesen: Einzelladen und Liste.
  const einzeln = await app.request(`/api/library/rules/${angelegt.id}`);
  assert.equal(einzeln.status, 200);
  const einzelnBody = await einzeln.json() as LibraryEntry;
  assert.equal(einzelnBody.name, 'QA-Regel Backend');

  const liste = await (await app.request('/api/library/rules')).json() as LibraryEntry[];
  assert.equal(liste.length, 3);

  // Bearbeiten: Titel und Regeltext vollständig aktualisierbar.
  const patch = await app.request(`/api/library/rules/${angelegt.id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'QA-Regel Backend Bearbeitet',
      config: JSON.stringify({ regeltext: 'Neuer synthetischer QA-Regeltext.' }),
    }),
  });
  assert.equal(patch.status, 200, await patch.clone().text());
  const gepatcht = await patch.json() as LibraryEntry;
  assert.equal(gepatcht.name, 'QA-Regel Backend Bearbeitet');
  assert.equal(JSON.parse(gepatcht.config ?? '{}').regeltext, 'Neuer synthetischer QA-Regeltext.');
  assert.ok(typeof gepatcht.updatedAt === 'number');

  const nachPatch = await (await app.request(`/api/library/rules/${angelegt.id}`)).json() as LibraryEntry;
  assert.equal(nachPatch.name, 'QA-Regel Backend Bearbeitet');
  assert.equal(JSON.parse(nachPatch.config ?? '{}').regeltext, 'Neuer synthetischer QA-Regeltext.');

  // Unbekannte IDs antworten mit 404 statt still zu scheitern.
  assert.equal((await app.request('/api/library/rules/unbekannt-id')).status, 404);
  assert.equal((await app.request('/api/library/rules/unbekannt-id', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({}),
  })).status, 404);
  assert.equal((await app.request('/api/library/rules/unbekannt-id', { method: 'DELETE' })).status, 404);

  // Löschen: ohne Charakterreferenz wird der Eintrag entfernt.
  const del = await app.request(`/api/library/rules/${angelegt.id}`, { method: 'DELETE' });
  assert.equal(del.status, 200, await del.clone().text());
  const listeNachDel = await (await app.request('/api/library/rules')).json() as LibraryEntry[];
  assert.equal(listeNachDel.length, 2);
  assert.ok(!listeNachDel.some(e => e.id === angelegt.id));
  assert.equal((await app.request(`/api/library/rules/${angelegt.id}`)).status, 404);
} finally {
  db.$client.close();
}
