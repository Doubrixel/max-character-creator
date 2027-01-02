import assert from 'node:assert/strict';

/**
 * INT-000125 (SF-000035): Ausrüstungs-Reiter der Chronik — Prüfungen gegen
 * die echte Route (POST /api/characters/:id/ausruestung):
 *  - Startgeld: neu erstellte Charaktere tragen 10 Lunare ab Erstellung;
 *    Bestandscharaktere ohne Flag erhalten es genau einmalig beim ersten
 *    Öffnen (kein zweiter Bonus, TC-AUSR-04).
 *  - Race-Fix (Review INT-000125): die Abfolge startgeld → geld erhält den
 *    gewährten Bonus — der Client baut manuelle Einträge auf dem gewährten
 *    Beutel auf, kein Aufruf vergibt den Bonus erneut.
 *  - Geldbeutel: manuelle Einträge werden gespeichert; negative und nicht
 *    ganzzahlige Werte werden abgewiesen (TC-AUSR-02/03).
 *  - Kauf: nur mit ausreichender Gesamtsumme der Münzen; Abbuchung zuerst aus
 *    den Lunaren (TC-AUSR-08/09); Warenkorb-Positionen landen zusammengeführt
 *    im Inventar; preislose Items sind nicht kaufbar (TC-AUSR-05).
 *  - Anlegen/Ablegen als reine Markierung (TC-AUSR-11); angelegte Items
 *    sind nicht verkaufbar; Verkauf senkt die Stückzahl und bucht den vollen
 *    Kaufpreis bei den Lunaren gut (TC-AUSR-12).
 *  - Persistenz: Geld, Inventar, Stückzahlen und Angelegt-Markierungen
 *    bleiben im gespeicherten Charakterzustand erhalten (TC-AUSR-15).
 * Alle Daten sind synthetisch.
 */

const [{ db }, { migrate }, { runMigration }, { seedIfNeeded }, { characters, items }, { default: app }, shared] =
  await Promise.all([
    import('../db/index'),
    import('drizzle-orm/libsql/migrator'),
    import('../db/migration'),
    import('../db/seed'),
    import('../db/schema'),
    import('../index'),
    import('@mcc/shared'),
  ]);

const { normalisiereGeldbeutel, normalisiereInventar } = shared as typeof import('@mcc/shared');
const { randomUUID } = await import('node:crypto');

interface AusruestungAntwort {
  geldbeutel: { solare: number; lunare: number; telare: number };
  inventar: Array<{ itemId: string; name: string; kategorie: string; menge: number; angelegt: boolean; preis: number | null }>;
  startgeldVergeben: boolean;
  error?: string;
}

interface StateAntwort {
  state: { geldbeutel?: unknown; inventar?: unknown; startgeldVergeben?: unknown; ressourcen?: Record<string, number> };
}

const RASSE_MENSCH = { id: 'rasse-mensch', name: 'Mensch', groessenklasse: 3, statblock: { vorteile: [], nachteile: [] } };

async function ausruestung(characterId: string, body: Record<string, unknown>): Promise<{ status: number; data: AusruestungAntwort }> {
  const res = await app.request(`/api/characters/${characterId}/ausruestung`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return { status: res.status, data: (await res.json()) as AusruestungAntwort };
}

async function ladeState(characterId: string): Promise<StateAntwort['state']> {
  const res = await app.request(`/api/characters/${characterId}/state`);
  assert.equal(res.status, 200);
  const data = (await res.json()) as StateAntwort;
  return data.state;
}

try {
  await migrate(db, { migrationsFolder: 'drizzle' });
  await runMigration();
  await seedIfNeeded();

  // --- Synthetische Shop-Items (Preis als Freitext wie in der Bibliothek) ---
  const kurzschwertId = randomUUID();
  const dolchId = randomUUID();
  const katchingiId = randomUUID();
  const heiltrankId = randomUUID();
  const now = Date.now();
  await db.insert(items).values([
    {
      id: kurzschwertId,
      name: 'Test-Kurzschwert',
      config: JSON.stringify({ kategorie: 'nahkampfwaffe', preis: '8 L', waffenart: 'klingenwaffen', schaden: '1W6' }),
      description: 'Synthetisches Kurzschwert für den Testlauf.',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: dolchId,
      name: 'Test-Dolch',
      config: JSON.stringify({ kategorie: 'nahkampfwaffe', preis: '3 L', waffenart: 'klingenwaffen' }),
      description: 'Synthetischer Dolch für den Testlauf.',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: katchingiId,
      name: 'Test-Katchingi',
      config: JSON.stringify({ kategorie: 'fernkampfwaffe', preis: '15', waffenart: 'wurffwaffen' }),
      description: null,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: heiltrankId,
      name: 'Test-Heiltrank',
      config: JSON.stringify({ kategorie: 'gegenstand' }), // preislos → nicht kaufbar
      description: 'Synthetischer, preisloser Gegenstand.',
      createdAt: now,
      updatedAt: now,
    },
  ]);

  // --- Neuer Charakter: Startgeld ab Erstellung (Antwort „3a“) ---
  const createResponse = await app.request('/api/characters', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Ausruestung-Neu', steps: { rasse: RASSE_MENSCH } }),
  });
  assert.equal(createResponse.status, 201, await createResponse.clone().text());
  const created = (await createResponse.json()) as { id: string };
  const neuId = created.id;

  const neuState = await ladeState(neuId);
  assert.deepEqual(normalisiereGeldbeutel(neuState.geldbeutel), { solare: 0, lunare: 10, telare: 0 },
    'neu erstellte Charaktere erhalten ab Erstellung 10 Lunare');
  assert.deepEqual(normalisiereInventar(neuState.inventar), []);
  assert.equal(neuState.startgeldVergeben, true);

  // Erneuter Startgeld-Aufruf vergibt keinen zweiten Bonus.
  const zweiterBonus = await ausruestung(neuId, { aktion: 'startgeld' });
  assert.equal(zweiterBonus.status, 200);
  assert.deepEqual(zweiterBonus.data.geldbeutel, { solare: 0, lunare: 10, telare: 0 }, 'kein zweiter Startgeld-Bonus');

  // --- Geldbeutel: manuelle Einträge werden gespeichert (TC-AUSR-02/03) ---
  const geldSetzen = await ausruestung(neuId, { aktion: 'geld', solare: 2, lunare: 12, telare: 5 });
  assert.equal(geldSetzen.status, 200);
  assert.deepEqual(geldSetzen.data.geldbeutel, { solare: 2, lunare: 12, telare: 5 });
  const geldNachReload = await ladeState(neuId);
  assert.deepEqual(normalisiereGeldbeutel(geldNachReload.geldbeutel), { solare: 2, lunare: 12, telare: 5 },
    'manuelle Einträge bleiben gespeichert');

  for (const ungültig of [
    { aktion: 'geld', solare: -3, lunare: 12, telare: 5 },
    { aktion: 'geld', solare: 'abc', lunare: 12, telare: 5 },
    { aktion: 'geld', solare: 1.5, lunare: 12, telare: 5 },
  ]) {
    const abgewiesen = await ausruestung(neuId, ungültig);
    assert.equal(abgewiesen.status, 400, `ungültiger Geldbeutel wird abgewiesen: ${JSON.stringify(ungültig)}`);
  }
  const geldUnverändert = await ladeState(neuId);
  assert.deepEqual(normalisiereGeldbeutel(geldUnverändert.geldbeutel), { solare: 2, lunare: 12, telare: 5 },
    'abgewiesene Eingaben ändern den gespeicherten Zustand nicht');

  // --- Kauf: unzureichendes Geld wird ohne Abbuchung abgelehnt (TC-AUSR-08) ---
  await ausruestung(neuId, { aktion: 'geld', solare: 0, lunare: 2, telare: 0 });
  const nichtGenug = await ausruestung(neuId, {
    aktion: 'kaufen',
    positionen: [{ itemId: kurzschwertId, menge: 1 }], // 8 L, verfügbar 2 L
  });
  assert.equal(nichtGenug.status, 400);
  assert.match(nichtGenug.data.error ?? '', /Nicht genug Geld/, 'klare Fehlermeldung, dass das Geld nicht reicht');
  const nachFehlkauf = await ladeState(neuId);
  assert.deepEqual(normalisiereGeldbeutel(nachFehlkauf.geldbeutel), { solare: 0, lunare: 2, telare: 0 },
    'fehlgeschlagener Kauf bucht nichts ab');
  assert.deepEqual(normalisiereInventar(nachFehlkauf.inventar), [], 'fehlgeschlagener Kauf ändert das Inventar nicht');

  // Preislose Items sind nicht kaufbar (Antwort „4a“).
  const preislos = await ausruestung(neuId, { aktion: 'kaufen', positionen: [{ itemId: heiltrankId, menge: 1 }] });
  assert.equal(preislos.status, 400);
  assert.match(preislos.data.error ?? '', /Preis/);

  // Unbekannte Items und leere Warenkörbe werden abgewiesen.
  assert.equal((await ausruestung(neuId, { aktion: 'kaufen', positionen: [{ itemId: 'unbekannt', menge: 1 }] })).status, 400);
  assert.equal((await ausruestung(neuId, { aktion: 'kaufen', positionen: [] })).status, 400);
  assert.equal((await ausruestung(neuId, { aktion: 'kaufen', positionen: [{ itemId: dolchId, menge: 0 }] })).status, 400);

  // --- Kauf: Abnahmebeispiel TC-AUSR-09 (Abbuchung zuerst aus den Lunaren) ---
  await ausruestung(neuId, { aktion: 'geld', solare: 1, lunare: 3, telare: 0 }); // 13 Lunare
  const kauf = await ausruestung(neuId, { aktion: 'kaufen', positionen: [{ itemId: kurzschwertId, menge: 1 }] }); // 8 L
  assert.equal(kauf.status, 200);
  assert.deepEqual(kauf.data.geldbeutel, { solare: 0, lunare: 5, telare: 0 },
    'abgebucht wird zuerst aus den Lunaren: Solare 0, Lunare 5, Telare 0');
  assert.equal(kauf.data.inventar.length, 1);
  assert.equal(kauf.data.inventar[0].itemId, kurzschwertId);
  assert.equal(kauf.data.inventar[0].menge, 1);
  assert.equal(kauf.data.inventar[0].angelegt, false);
  assert.equal(kauf.data.inventar[0].preis, 8, 'der Kaufpreis wird als Lunare-Betrag mitgeführt');

  // --- Nachkauf führt Inventar-Einträge zusammen (Antwort „7a“) ---
  // 5 Lunare verfügbar, 2× Dolch kosten 6 L → abgelehnt.
  const nachkauf1 = await ausruestung(neuId, { aktion: 'kaufen', positionen: [{ itemId: dolchId, menge: 2 }] });
  assert.equal(nachkauf1.status, 400, '6 L sind mit 5 Lunaren nicht bezahlbar');
  await ausruestung(neuId, { aktion: 'geld', solare: 2, lunare: 4, telare: 0 }); // 24 Lunare
  const nachkauf2 = await ausruestung(neuId, { aktion: 'kaufen', positionen: [{ itemId: dolchId, menge: 2 }] });
  assert.equal(nachkauf2.status, 200);
  assert.deepEqual(nachkauf2.data.geldbeutel, { solare: 1, lunare: 8, telare: 0 }, '18 L abgebucht: ein Solare gebrochen, 8 Lunare Wechselgeld');
  const nachkauf3 = await ausruestung(neuId, { aktion: 'kaufen', positionen: [{ itemId: dolchId, menge: 1 }] });
  assert.equal(nachkauf3.status, 200);
  const dolchEintraege = nachkauf3.data.inventar.filter(e => e.itemId === dolchId);
  assert.equal(dolchEintraege.length, 1, 'das Item erscheint genau einmal im Inventar');
  assert.equal(dolchEintraege[0].menge, 3, 'Nachkäufe addieren die Stückzahl');
  assert.equal(nachkauf3.data.inventar.filter(e => e.itemId === kurzschwertId).length, 1);

  // --- Anlegen/Ablegen: reine Markierung (Antwort „6a“, TC-AUSR-11) ---
  const anlegen = await ausruestung(neuId, { aktion: 'anlegen', itemId: kurzschwertId, angelegt: true });
  assert.equal(anlegen.status, 200);
  assert.equal(anlegen.data.inventar.find(e => e.itemId === kurzschwertId)!.angelegt, true);
  const ablegen = await ausruestung(neuId, { aktion: 'anlegen', itemId: kurzschwertId, angelegt: false });
  assert.equal(ablegen.data.inventar.find(e => e.itemId === kurzschwertId)!.angelegt, false);
  assert.equal((await ausruestung(neuId, { aktion: 'anlegen', itemId: 'unbekannt', angelegt: true })).status, 400);

  // --- Verkauf: angelegte Items sind nicht verkaufbar (Annahme der Klärung) ---
  await ausruestung(neuId, { aktion: 'anlegen', itemId: dolchId, angelegt: true });
  const verkaufAngelegt = await ausruestung(neuId, { aktion: 'verkaufen', itemId: dolchId, menge: 1 });
  assert.equal(verkaufAngelegt.status, 400);
  assert.match(verkaufAngelegt.data.error ?? '', /abgelegt/);
  await ausruestung(neuId, { aktion: 'anlegen', itemId: dolchId, angelegt: false });

  // --- Verkauf: Stückzahl senkt sich, Erlös landet bei den Lunaren (TC-AUSR-12) ---
  const vorVerkauf = await ladeState(neuId);
  const lunareVorher = normalisiereGeldbeutel(vorVerkauf.geldbeutel).lunare;
  const verkauf = await ausruestung(neuId, { aktion: 'verkaufen', itemId: dolchId, menge: 2 }); // 2 × 3 L = 6 L
  assert.equal(verkauf.status, 200);
  assert.equal(verkauf.data.inventar.find(e => e.itemId === dolchId)!.menge, 1, 'Stückzahl sinkt auf 1');
  assert.equal(verkauf.data.geldbeutel.lunare, lunareVorher + 6, 'Erlös in Höhe des vollen Kaufpreises bei den Lunaren');
  assert.equal((await ausruestung(neuId, { aktion: 'verkaufen', itemId: dolchId, menge: 5 })).status, 400,
    'mehr als der Besitzstand ist nicht verkaufbar');
  assert.equal((await ausruestung(neuId, { aktion: 'verkaufen', itemId: 'unbekannt', menge: 1 })).status, 400);
  assert.equal((await ausruestung(neuId, { aktion: 'verkaufen', itemId: dolchId, menge: 0 })).status, 400);

  // --- Persistenz (TC-AUSR-15): gespeicherter Zustand enthält alles ---
  const endState = await ladeState(neuId);
  const endBeutel = normalisiereGeldbeutel(endState.geldbeutel);
  const endInventar = normalisiereInventar(endState.inventar);
  assert.equal(endInventar.find(e => e.itemId === dolchId)!.menge, 1);
  assert.equal(endInventar.find(e => e.itemId === dolchId)!.angelegt, false);
  assert.equal(endInventar.find(e => e.itemId === kurzschwertId)!.menge, 1);
  assert.equal(endBeutel.lunare, lunareVorher + 6);

  // Unbekannte Aktion wird abgewiesen.
  assert.equal((await ausruestung(neuId, { aktion: 'unbekannt' })).status, 400);

  // --- Bestandscharakter ohne Geldbeutel: Startgeld beim ersten Öffnen ---
  const legacyId = randomUUID();
  const legacyState = {
    version: 1,
    name: 'Ausruestung-Altbestand',
    schicksal: null,
    rasse: RASSE_MENSCH,
    groessenklasse: 3,
    kultur: null,
    attribute: {},
    derived: {},
    skills: {},
    rassenVorteile: [],
    rassenNachteile: [],
    staerken: [],
    ressourcen: { Vermögen: 2, Artefakt: 1 },
    meisterschaften: [],
    spells: [],
    xp: 15,
  };
  await db.insert(characters).values({
    id: legacyId,
    name: legacyState.name,
    createdAt: 1,
    updatedAt: 2,
    status: 'completed',
    state: JSON.stringify(legacyState),
    xp: 15,
    totalXp: 15,
  });

  const legacyVorher = await ladeState(legacyId);
  assert.equal(legacyVorher.startgeldVergeben, undefined, 'Bestandscharaktere haben noch kein Startgeld-Flag');

  const erstesOeffnen = await ausruestung(legacyId, { aktion: 'startgeld' });
  assert.equal(erstesOeffnen.status, 200);
  assert.deepEqual(erstesOeffnen.data.geldbeutel, { solare: 0, lunare: 10, telare: 0 },
    'beim ersten Öffnen des Ausrüstungs-Reiters gibt es genau einmalig 10 Lunare');
  assert.equal(erstesOeffnen.data.startgeldVergeben, true);

  const zweitesOeffnen = await ausruestung(legacyId, { aktion: 'startgeld' });
  assert.deepEqual(zweitesOeffnen.data.geldbeutel, { solare: 0, lunare: 10, telare: 0 }, 'kein zweiter Bonus nach Reload');
  const legacyPersistiert = await ladeState(legacyId);
  assert.equal(legacyPersistiert.startgeldVergeben, true);
  assert.deepEqual(normalisiereGeldbeutel(legacyPersistiert.geldbeutel), { solare: 0, lunare: 10, telare: 0 });
  // Die Ressourcen des Bestandscharakters bleiben unangetastet.
  assert.deepEqual(legacyPersistiert.ressourcen, { Vermögen: 2, Artefakt: 1 });

  // --- Race-Fix (Review INT-000125): Abfolge startgeld → geld ---
  // Der Review-Befund: tippt der Nutzer, während die startgeld-Anfrage läuft,
  // schreibt der Client den ganzen Beutel aus dem alten Stand zurück und die
  // 10 Lunare gehen verloren. Der Fix übernimmt den gewährten Beutel beim
  // Auslösen optimistisch (vergibStartgeld) und sperrt den Beutel bis zur
  // Antwort — dieser Test pinnt die Abfolge, auf die der Client aufbaut:
  // startgeld gewährt genau einmal, das nachgelagerte geld-Schreiben enthält
  // die 10 Lunare, und kein späterer Aufruf vergibt den Bonus erneut.
  const raceId = randomUUID();
  const raceState = {
    version: 1,
    name: 'Ausruestung-Startgeld-Race',
    schicksal: null,
    rasse: RASSE_MENSCH,
    groessenklasse: 3,
    kultur: null,
    attribute: {},
    derived: {},
    skills: {},
    rassenVorteile: [],
    rassenNachteile: [],
    staerken: [],
    ressourcen: {},
    meisterschaften: [],
    spells: [],
    xp: 15,
    // Bestandsbeutel ohne Startgeld-Flag (der alte Fehlerfall ging von genau
    // diesem Stand aus, während die startgeld-Anfrage unterwegs war).
    geldbeutel: { solare: 0, lunare: 3, telare: 0 },
  };
  await db.insert(characters).values({
    id: raceId,
    name: raceState.name,
    createdAt: 1,
    updatedAt: 2,
    status: 'completed',
    state: JSON.stringify(raceState),
    xp: 15,
    totalXp: 15,
  });

  const raceStartgeld = await ausruestung(raceId, { aktion: 'startgeld' });
  assert.equal(raceStartgeld.status, 200);
  assert.deepEqual(raceStartgeld.data.geldbeutel, { solare: 0, lunare: 13, telare: 0 },
    'startgeld rechnet die 10 Lunare auf den Bestandsbeutel (3 + 10)');
  assert.equal(raceStartgeld.data.startgeldVergeben, true);

  // Der Client baut den manuellen Eintrag auf dem gewährten Beutel auf
  // (optimistische Übernahme): Lunare 18 = 13 gewährter Stand + 5 manuell.
  const raceGeld = await ausruestung(raceId, { aktion: 'geld', solare: 0, lunare: 18, telare: 0 });
  assert.equal(raceGeld.status, 200);
  assert.deepEqual(raceGeld.data.geldbeutel, { solare: 0, lunare: 18, telare: 0 },
    'das nachgelagerte geld-Schreiben enthält die gewährten 10 Lunare');

  // Kein zweiter Bonus — auch nicht nach einem späteren geld-Schreiben und
  // nicht beim erneuten Öffnen des Reiters (Reload).
  const raceNochmal = await ausruestung(raceId, { aktion: 'startgeld' });
  assert.deepEqual(raceNochmal.data.geldbeutel, { solare: 0, lunare: 18, telare: 0 }, 'kein zweiter Startgeld-Bonus');
  const racePersistiert = await ladeState(raceId);
  assert.equal(racePersistiert.startgeldVergeben, true);
  assert.deepEqual(normalisiereGeldbeutel(racePersistiert.geldbeutel), { solare: 0, lunare: 18, telare: 0 },
    'der gewährte Bonus bleibt nach der Abfolge startgeld → geld persistiert');

  // Fehlende Charakter-ID wird abgewiesen.
  const fehlend = await app.request(`/api/characters/${randomUUID()}/ausruestung`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ aktion: 'startgeld' }),
  });
  assert.equal(fehlend.status, 404);
} finally {
  db.$client.close();
}
