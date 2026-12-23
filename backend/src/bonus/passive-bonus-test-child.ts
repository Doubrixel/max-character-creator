import assert from 'node:assert/strict';

/**
 * INT-000020 (SF-000012): Im Kind-Prozess mit isolierter SQLite-DB:
 *  - Nur-Ganzzahl-Validierung und Config-Lesen
 *  - Passive Boni bei der Charaktererstellung (Vorteil, Rassenvorteil, Meisterschaft)
 *  - Passive Boni bei XP-Vergabe in der Chronik
 *  - Bestehenbleiben des GES-Bonus beim Lesen des Charakterzustands
 * Alle Daten sind synthetisch.
 */

const [
  { db },
  { migrate },
  { runMigration },
  { seedIfNeeded },
  { default: app },
  shared,
] = await Promise.all([
  import('../db/index'),
  import('drizzle-orm/libsql/migrator'),
  import('../db/migration'),
  import('../db/seed'),
  import('../index'),
  import('@mcc/shared'),
]);

const { characters } = await import('../db/schema');
const { eq } = await import('drizzle-orm');

const {
  readPassiveBonusConfig,
  sanitizeIntegerInput,
  isIntegerInput,
  buildBonusCatalog,
  collectPassiveBonuses,
  applyPassiveBonuses,
} = shared as typeof import('@mcc/shared');

interface StateResponse {
  state: {
    attribute: Record<string, number>
    derived: Record<string, number>
    staerken: string[]
    rassenVorteile: string[]
    groessenklasse: number
    skills?: Record<string, number>
  };
}

const RASSE_MENSCH = {
  id: 'rasse-mensch',
  name: 'Mensch',
  groessenklasse: 3,
  statblock: { vorteile: [] as string[], nachteile: [] as string[] },
};

const ATTRIBUTE = {
  MUT: 14, KLU: 12, INT: 12, CHA: 12, HIN: 12,
  MYS: 12, FF: 12, GEW: 14, KON: 12, KRA: 12,
};

function attributeDelta() {
  return { attribute: ATTRIBUTE, rolls: Object.values(ATTRIBUTE), slotAssignments: {} };
}

async function postLibrary(path: string, name: string, config: Record<string, unknown>): Promise<string> {
  const res = await app.request(`/api/library/${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, description: 'Synthetischer Testdatensatz', config: JSON.stringify(config) }),
  });
  assert.equal(res.status, 201, await res.clone().text());
  const body = await res.json() as { id: string };
  return body.id;
}

async function createCharacter(name: string, steps: Record<string, unknown>): Promise<{ id: string } & StateResponse> {
  const res = await app.request('/api/characters', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, steps }),
  });
  assert.equal(res.status, 201, await res.clone().text());
  return await res.json() as { id: string } & StateResponse;
}

async function getState(id: string): Promise<StateResponse> {
  const res = await app.request(`/api/characters/${id}/state`);
  assert.equal(res.status, 200);
  return await res.json() as StateResponse;
}

try {
  await migrate(db, { migrationsFolder: 'drizzle' });
  await runMigration();
  await seedIfNeeded();

  // --- Nur ganze Zahlen: Eingabe und Config ---------------------------------
  assert.equal(isIntegerInput('-'), true, 'Minus-Zwischenzustand bleibt zulässig');
  assert.equal(isIntegerInput('1,5'), false, 'Dezimaltrennzeichen ist unzulässig');
  assert.equal(sanitizeIntegerInput('1,5'), '', 'Dezimaleingabe wird verworfen');
  assert.equal(sanitizeIntegerInput('2,5'), '', 'Dezimaleingabe wird verworfen');
  assert.equal(sanitizeIntegerInput('-2'), '-2', 'negative ganze Zahl bleibt erhalten');
  assert.equal(sanitizeIntegerInput('3'), '3');

  assert.equal(readPassiveBonusConfig(null).aktiv, false);
  assert.equal(readPassiveBonusConfig(JSON.stringify({ passive_bonus: { MUT: 4 } })).aktiv, false, 'ohne Aktivierung wirkt nichts');
  assert.deepEqual(
    readPassiveBonusConfig({ passive_bonus_aktiv: 'true', passive_bonus: { MUT: '1,5', KON: -2, LP: 3 } }).werte,
    { KON: -2, LP: 3 },
    'Dezimalwerte werden verworfen, ganze Zahlen (auch negative) übernommen',
  );

  const catalog = buildBonusCatalog([
    { id: 'v1', name: 'QA Vorteil', config: { passive_bonus_aktiv: 'true', passive_bonus: { KON: 2 } } },
  ]);
  const once = collectPassiveBonuses(catalog, { ids: ['v1'], names: ['QA Vorteil'] });
  assert.deepEqual(once, { KON: 2 }, 'Id- und Namensverweis zählen denselben Eintrag nur einmal');
  const inputAttribute = { KON: 12 };
  const state: Record<string, unknown> = { attribute: inputAttribute, derived: { LP: 20 }, groessenklasse: 3 };
  applyPassiveBonuses(state, [{ KON: 2, LP: 5 }]);
  assert.deepEqual(state.attribute, { KON: 14 });
  assert.deepEqual(state.derived, { LP: 25 });
  // Regression (Review INT-000020): die Eingabestruktur darf nicht mutiert
  // werden — sie ist dieselbe Referenz wie der Schritt-Delta des Requests.
  assert.deepEqual(inputAttribute, { KON: 12 }, 'Eingabe-Attributobjekt bleibt unverändert');

  // --- Bibliothekseinträge mit passiven Boni anlegen -------------------------
  const vorteilId = await postLibrary('strengths', 'QA Vorteil Bonus', {
    kosten: '1', kategorie: 'staerke',
    passive_bonus_aktiv: 'true', passive_bonus: { KON: 2, INI: 1 },
  });
  await postLibrary('strengths', 'QA Rassenvorteil Bonus', {
    kosten: '0', kategorie: 'rasse', unterkategorie: 'vorteil',
    passive_bonus_aktiv: 'true', passive_bonus: { KRA: 2, GES: 1 },
  });
  const chronikId = await postLibrary('strengths', 'QA Chronik Bonus', {
    kosten: '1', kategorie: 'staerke',
    passive_bonus_aktiv: 'true', passive_bonus: { KON: 3, LP: 5 },
  });
  const meisterschaftId = await postLibrary('masteries', 'QA Meisterschaft Bonus', {
    effekt: 'QA Effekt', kosten: '1', kategorie: 'pflicht', schwelle: '1', kategorie_name: 'Akrobatik',
    passive_bonus_aktiv: 'true', passive_bonus: { MUT: 2 },
  });
  await postLibrary('strengths', 'QA Vorteil Neutral', {
    kosten: '1', kategorie: 'staerke', passive_bonus_aktiv: 'false', passive_bonus: { MUT: 9 },
  });

  // --- Charaktererstellung: Vorteil + Rassenvorteil + Meisterschaft ----------
  const rasse = {
    ...RASSE_MENSCH,
    statblock: { vorteile: ['QA Rassenvorteil Bonus'], nachteile: [] },
  };
  const created = await createCharacter('QA Bonuscharakter', {
    rasse,
    attribute: attributeDelta(),
    kindheit: { skills: {}, staerke: 'QA Vorteil Bonus' },
    Zauber: {
      pflicht: [{ skillId: 'akrobatik', meisterschaft: { id: meisterschaftId, name: 'QA Meisterschaft Bonus' } }],
      spells: [],
    },
  });
  assert.equal(created.state.attribute.KON, 14, 'Vorteil addiert +2 auf KON');
  assert.equal(created.state.attribute.MUT, 16, 'Meisterschaft addiert +2 auf MUT');
  assert.equal(created.state.attribute.KRA, 14, 'Rassenvorteil addiert +2 auf KRA');
  // Review INT-000087: Das FF-Delta der Eingabe wird auf FIN normalisiert
  // gespeichert — im Zustand taucht das Altkürzel FF nicht mehr auf.
  assert.equal(created.state.attribute.FIN, 12, 'FF-Delta wird als FIN gespeichert');
  assert.equal(created.state.attribute.FF, undefined, 'Altkürzel FF kommt im Zustand nicht vor');
  assert.equal(created.state.derived.INI, 18, 'abgeleiteter Wert INI (17) erhält +1 obenauf');
  assert.equal(created.state.derived.GES, 6, 'GES = GK 3 + GE 2 plus Bonus +1');
  assert.equal(created.state.derived.LP, 20, 'LP bleibt ohne Bonus unverändert berechnet');
  assert.ok(vorteilId && created.state.staerken.includes('QA Vorteil Bonus'), 'Vorteil ist im Charakter gespeichert');
  assert.ok(created.state.rassenVorteile.includes('QA Rassenvorteil Bonus'));

  // Regression (Review INT-000020): die persistierten Erstellungsschritte
  // müssen die Roheingaben enthalten. Würde applyPassiveBonuses das von
  // `steps.attribute.attribute` geteilte Objekt mutieren, landeten die
  // verbonusten Werte in characterSteps und eine Neuberechnung zählte doppelt.
  const rawStepRes = await app.request(`/api/characters/${created.id}/steps/attribute`);
  assert.equal(rawStepRes.status, 200);
  const rawStep = await rawStepRes.json() as { delta: { attribute: Record<string, number> } };
  assert.equal(rawStep.delta.attribute.KON, 12, 'gespeicherter KON-Rohwert bleibt 12');
  assert.equal(rawStep.delta.attribute.MUT, 14, 'gespeicherter MUT-Rohwert bleibt 14');

  const read = await getState(created.id);
  assert.equal(read.state.attribute.KON, 14, 'Chronik liest den KON-Bonus');
  assert.equal(read.state.derived.INI, 18, 'Chronik liest den INI-Bonus');
  assert.equal(read.state.derived.GES, 6, 'GES-Bonus bleibt beim Neuberechnen erhalten');
  // Review INT-000087: Auch beim Lesen des Zustands steht FIN statt FF.
  assert.equal(read.state.attribute.FIN, 12, 'Chronik liest FIN statt FF');
  assert.equal(read.state.attribute.FF, undefined, 'Altkürzel FF verschwindet beim Lesen');

  // --- Chronik: XP-Vergabe für eine neue Stärke ------------------------------
  const chronikCharacter = await createCharacter('QA Chronikcharakter', {
    rasse: RASSE_MENSCH,
    attribute: attributeDelta(),
  });
  assert.equal(chronikCharacter.state.attribute.KON, 12);
  assert.equal(chronikCharacter.state.derived.LP, 20);

  const spend = await app.request(`/api/characters/${chronikCharacter.id}/xp/spend`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      kind: 'learn_strength', targetId: chronikId, targetName: 'QA Chronik Bonus',
      reason: 'Neu erlernen: Stärke', cost: 15,
    }),
  });
  assert.equal(spend.status, 200, await spend.clone().text());
  const afterReload = await getState(chronikCharacter.id);
  assert.equal(afterReload.state.attribute.KON, 15, 'Chronik-Vergabe addiert +3 auf KON');
  assert.equal(afterReload.state.derived.LP, 25, 'Chronik-Vergabe addiert +5 auf LP');
  assert.equal(afterReload.state.attribute.KON, 15, 'Chronik-Bonus übersteht das Neuladen');
  assert.equal(afterReload.state.derived.LP, 25);
  assert.ok(afterReload.state.staerken.includes(chronikId));

  // --- Re-Review (INT-000020): GEW-Attributbonus darf GES beim Lesen nicht
  // verändern. Erstellung berechnet GES aus dem rohen GEW (14 → Mod +2 → GES 5),
  // der Bonus erhöht nur den Attributwert auf 16. Würde die Chronik GES beim
  // Lesen aus dem verbonusten GEW neu berechnen, ergäbe sich 6 — Erstellung und
  // Chronik wichen für denselben Wert auseinander.
  const gewId = await postLibrary('strengths', 'QA GEW Bonus', {
    kosten: '1', kategorie: 'staerke',
    passive_bonus_aktiv: 'true', passive_bonus: { GEW: 2 },
  });
  const gewCreated = await createCharacter('QA GEW Bonuscharakter', {
    rasse: RASSE_MENSCH,
    attribute: attributeDelta(),
    kindheit: { skills: {}, staerke: 'QA GEW Bonus' },
  });
  assert.equal(gewCreated.state.attribute.GEW, 16, 'GEW erhält +2 Bonus');
  assert.equal(gewCreated.state.derived.GES, 5, 'GES bei Erstellung aus rohem GEW = GK 3 + GE 2');
  const gewRead = await getState(gewCreated.id);
  assert.equal(gewRead.state.attribute.GEW, 16, 'Chronik liest GEW mit Bonus');
  assert.equal(gewRead.state.derived.GES, 5, 'GES beim Lesen bleibt 5 (GEW-Bonus wirkt nicht erneut)');

  // Dasselbe Verhalten bei nachträglicher XP-Vergabe in der Chronik.
  const gewChronik = await createCharacter('QA GEW Chronikcharakter', {
    rasse: RASSE_MENSCH,
    attribute: attributeDelta(),
  });
  const gewSpend = await app.request(`/api/characters/${gewChronik.id}/xp/spend`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      kind: 'learn_strength', targetId: gewId, targetName: 'QA GEW Bonus',
      reason: 'Neu erlernen: Stärke', cost: 15,
    }),
  });
  assert.equal(gewSpend.status, 200, await gewSpend.clone().text());
  const gewChronikRead = await getState(gewChronik.id);
  assert.equal(gewChronikRead.state.attribute.GEW, 16, 'Chronik-Vergabe erhöht GEW auf 16');
  assert.equal(gewChronikRead.state.derived.GES, 5, 'GES bleibt 5 nach Chronik-Vergabe und Neuladen');

  // --- Review INT-000087: XP-Spend darf Altbestand-Attribute nicht verlieren.
  // Ein Altbestand kann Attribute noch unter dem Altkürzel FF speichern —
  // auch als String („14") oder unter unbekannten Schlüsseln. POST /xp/spend
  // normalisiert den Zustand und schreibt ihn zurück; dabei darf nichts
  // stillschweigend verworfen werden.
  const spendLegacy = async (attribute: Record<string, unknown>) => {
    const character = await createCharacter('QA Altbestandcharakter', {
      rasse: RASSE_MENSCH,
      attribute: attributeDelta(),
    });
    await db.update(characters)
      .set({
        state: JSON.stringify({
          version: 1,
          name: 'QA Altbestandcharakter',
          attribute,
          derived: { LP: 20 },
          groessenklasse: 3,
          skills: {},
          staerken: [],
        }),
      })
      .where(eq(characters.id, character.id));
    const res = await app.request(`/api/characters/${character.id}/xp/spend`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        kind: 'learn_skill',
        targetId: 'qa-altbestand-skill',
        targetName: 'QA Altbestand Skill',
        reason: 'Neu lernen: Fertigkeit',
        cost: 1,
      }),
    });
    assert.equal(res.status, 200, await res.clone().text());
    const reloaded = await getState(character.id);
    const row = (await db.select().from(characters).where(eq(characters.id, character.id)))[0];
    const persisted = JSON.parse(row.state as string) as { attribute: Record<string, unknown> };
    return { reloaded, persisted };
  };

  // Altbestand mit String-Wert unter FF und unbekanntem Schlüssel:
  // Wert und Schlüssel müssen den XP-Spend unverändert überstehen.
  const legacyString = await spendLegacy({ FF: '14', MUT: 12, XYZ: 7 });
  assert.equal(legacyString.reloaded.state.attribute.FF, '14', 'String-Altwert unter FF übersteht den XP-Spend');
  assert.equal(legacyString.reloaded.state.attribute.MUT, 12, 'kanonischer Wert bleibt erhalten');
  assert.equal(legacyString.reloaded.state.attribute.XYZ, 7, 'unbekannter Attribut-Schlüssel bleibt erhalten');
  assert.equal(legacyString.reloaded.state.skills?.['qa-altbestand-skill'], 1, 'XP-Spend wurde gespeichert');
  assert.equal(legacyString.persisted.attribute.FF, '14', 'auch in der DB bleibt der FF-Stringwert erhalten');
  assert.equal(legacyString.persisted.attribute.XYZ, 7, 'auch in der DB bleibt der unbekannte Schlüssel erhalten');

  // Altbestand mit numerischem FF-Wert: Schlüssel wird auf FIN normiert,
  // der Wert selbst bleibt unverändert.
  const legacyNumeric = await spendLegacy({ FF: 14, MUT: 12 });
  assert.equal(legacyNumeric.reloaded.state.attribute.FIN, 14, 'numerischer FF-Wert wird beim Lesen als FIN geliefert');
  assert.equal(legacyNumeric.reloaded.state.attribute.FF, undefined, 'Altkürzel FF verschwindet aus der Anzeige');
  assert.equal(legacyNumeric.persisted.attribute.FIN, 14, 'in der DB bleibt der Wert 14 erhalten');
  assert.equal(legacyNumeric.persisted.attribute.FF, undefined);

  // --- Ohne aktiven Bonus bleibt alles unverändert ---------------------------
  const neutralCharacter = await createCharacter('QA Neutralcharakter', {
    rasse: RASSE_MENSCH,
    attribute: attributeDelta(),
    kindheit: { skills: {}, staerke: 'QA Vorteil Neutral' },
  });
  assert.equal(neutralCharacter.state.attribute.MUT, 14, 'inaktiver Bonus wirkt nicht');
  assert.equal(neutralCharacter.state.staerken.includes('QA Vorteil Neutral'), true);
} finally {
  db.$client.close();
}
