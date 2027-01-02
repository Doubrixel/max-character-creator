import assert from 'node:assert/strict';

/**
 * INT-000117 (SF-000034): Integration über die Backend-API (synthetische Daten).
 * Prüfungen:
 *  - Bibliothek: Der Tab „Ressourcen" enthält die 3 Bestandseinträge und die
 *    8 neuen Einträge mit den wortgetreuen Beschreibungen (Kriterium 4).
 *  - Seed-Sync: idempotent; Nutzereinträge bleiben, gelöschte Defaults werden
 *    ergänzt.
 *  - Chronik: gespeicherte Altbestand-Charaktere zeigen dieselben Werte unter
 *    den neuen Namen (Kriterium 2/TC12); der gespeicherte Zustand selbst
 *    bleibt unverändert.
 *  - Erstellung: Altbestand-Zwischenstände und neue Character mit „Stand"
 *    werden wert-erhaltend verarbeitet (Kriterium 3/TC13).
 */

const [{ db }, { migrate }, { runMigration }, { seedIfNeeded }, { characters, characterSteps, resources }, { default: app }] = await Promise.all([
  import('../db/index'),
  import('drizzle-orm/libsql/migrator'),
  import('../db/migration'),
  import('../db/seed'),
  import('../db/schema'),
  import('../index'),
]);
const { randomUUID } = await import('node:crypto');
const { eq } = await import('drizzle-orm');

interface LibraryEintrag {
  id: string;
  name: string;
  description: string | null;
  config: string | null;
}

const BESTAND = ['Lebensenergie', 'Ausdauer', 'Astralkraft'];
const NEU = ['Vermögen', 'Ansehen', 'Stand', 'Kontakt', 'Begleiter', 'Mentor', 'Zuflucht', 'Artefakt'];
const ALTE_NAMEN = ['Geld', 'Ruf', 'Organisation', 'Lehrmeister'];

async function ladeBibliothek(): Promise<LibraryEintrag[]> {
  const antwort = await app.request('/api/library/resources');
  assert.equal(antwort.status, 200);
  return (await antwort.json()) as LibraryEintrag[];
}

try {
  await migrate(db, { migrationsFolder: 'drizzle' });
  await runMigration();
  await seedIfNeeded();

  // --- Bibliothek „Ressourcen" (Kriterium 4, TC07): 3 Bestand + 8 neue Einträge ---
  let eintraege = await ladeBibliothek();
  const namen = eintraege.map((e) => e.name);
  assert.equal(eintraege.length, 11, `Tab „Ressourcen" enthält 11 Einträge (${namen.join(', ')})`);
  for (const name of [...BESTAND, ...NEU]) {
    assert.ok(namen.includes(name), `Eintrag "${name}" ist vorhanden`);
  }
  for (const alt of ALTE_NAMEN) {
    assert.ok(!namen.includes(alt), `Eintrag mit altem Namen "${alt}" existiert nicht`);
  }

  const nachName = new Map(eintraege.map((e) => [e.name, e]));
  assert.equal(
    nachName.get('Vermögen')?.description,
    'Das Startkapital des Helden wird um 25 Lunare pro Stufe der Ressource erhöht',
    'Beschreibung „Vermögen" ist wortgetreu',
  );
  assert.equal(
    nachName.get('Begleiter')?.description,
    'Können so wohl anderer Personen als Auch Kreaturen oder Golems sein',
    'Beschreibung „Begleiter" ist wortgetreu (inkl. „so wohl"/„Auch")',
  );
  const ansehen = nachName.get('Ansehen')?.description ?? '';
  assert.ok(ansehen.startsWith('Das Ansehen eines Abenteurers entscheidet darüber, inwiefern er\n'), 'Beschreibung „Ansehen" beginnt wortgetreu');
  assert.ok(ansehen.includes('liegt letzten Endes beim Spielleiter.'), 'Beschreibung „Ansehen" enthält den Schluss');
  assert.ok(ansehen.includes('Stufe 0: Unbeschriebenes Blatt\nStufe I: Wohlwollend Betrachtet\nStufe II: Respektiert\nStufe III: Angesehen\nStufe IV: Hoch Angesehen\nStufe V: Bewundert\nStufe VI: Verehrt'), 'Beschreibung „Ansehen" enthält die vollständige Stufenliste');
  const stand = nachName.get('Stand')?.description ?? '';
  assert.ok(stand.startsWith('Der Stand eines Abenteurers spiegelt seinen formellen Status in-\n'), 'Beschreibung „Stand" beginnt wortgetreu');
  assert.ok(stand.includes('in Teilen Takasadus.Auch wenn'), 'Beschreibung „Stand" ist 1:1 übernommen (inkl. „Takasadus.Auch")');
  assert.ok(stand.includes('Stufe 0: Bürger mit Bürgerrechten oder vergleichbar\nStufe I: städtische Amtsträger, niedriger Würdenträger\nStufe II: Großbürger, Landadel, Hofbeamter\nStufe III: Baronsfamilie vergleichbarer Hochadel\nStufe IV: Grafenfamilie vergleichbarer Hochadel\nStufe V: Herzogsfamilie vergleichbare Herrscher\nStufe VI: Herzog, Mitglied der Königsfamilie'), 'Beschreibung „Stand" enthält die vollständige Stufenliste');
  const kontakt = nachName.get('Kontakt')?.description ?? '';
  assert.ok(kontakt.startsWith('Du bist, wen du kennst – dieser Satz gilt in vielen Gegenden'), 'Beschreibung „Kontakt" beginnt wortgetreu');
  assert.ok(kontakt.endsWith('als Bonus auf Straßenkunde-Proben verwendet werden.'), 'Beschreibung „Kontakt" endet wortgetreu');
  const mentor = nachName.get('Mentor')?.description ?? '';
  assert.ok(mentor.includes('einer Organisation sein'), 'Regeltext-Wort „Organisation" im Beschreibungstext bleibt unverändert');
  assert.ok(mentor.includes('als Lehrmeister für seltene Kenntnisse'), 'Regeltext-Wort „Lehrmeister" im Beschreibungstext bleibt unverändert');
  const zuflucht = nachName.get('Zuflucht')?.description ?? '';
  assert.ok(zuflucht.startsWith('Üblicherweise werden die Wohnverhältnisse eines Abenteurers'), 'Beschreibung „Zuflucht" beginnt wortgetreu');
  assert.ok(zuflucht.includes('Stufe I: Unterschlupf\nStufe II: Versteck\nStufe III: Rückzugsort\nStufe IV: Anwesen\nStufe V: Burg\nStufe VI: Festung'), 'Beschreibung „Zuflucht" enthält die vollständige Stufenliste');
  const artefakt = nachName.get('Artefakt')?.description ?? '';
  assert.ok(artefakt.startsWith('Relikte sind besondere Ausrüstungsgegenstände eines Abenteu-'), 'Beschreibung „Artefakt" beginnt wortgetreu');
  assert.ok(artefakt.endsWith(', um unter-\nschiedliche Relikte zu besitzen.'), 'Beschreibung „Artefakt" endet wortgetreu (inkl. Trennstrich-Umbruch)');

  // --- Seed-Sync: idempotent, Nutzerdaten bleiben, Defaults werden ergänzt ---
  await seedIfNeeded();
  eintraege = await ladeBibliothek();
  assert.equal(eintraege.length, 11, 'erneuter Seed dupliziert nicht');

  const kontaktId = nachName.get('Kontakt')!.id;
  await db.update(resources)
    .set({ description: 'Vom Nutzer gepflegter Kontakttext', updatedAt: 5 })
    .where(eq(resources.id, kontaktId));
  const vermoegenId = nachName.get('Vermögen')!.id;
  await db.delete(resources).where(eq(resources.id, vermoegenId));
  await seedIfNeeded();

  eintraege = await ladeBibliothek();
  assert.equal(eintraege.length, 11, 'fehlende Default-Einträge werden beim nächsten Start ergänzt');
  const kontaktNachSync = eintraege.find((e) => e.id === kontaktId);
  assert.equal(kontaktNachSync?.description, 'Vom Nutzer gepflegter Kontakttext', 'vom Nutzer geänderte Einträge bleiben unverändert');
  const vermoegenNachSync = eintraege.find((e) => e.name === 'Vermögen');
  assert.equal(vermoegenNachSync?.description, 'Das Startkapital des Helden wird um 25 Lunare pro Stufe der Ressource erhöht', 'ergänzter Default trägt den wortgetreuen Text');

  // --- Chronik (Kriterium 2, TC12): Altbestand-Charakter mit gespeichertem Zustand ---
  const altbestandId = randomUUID();
  const altbestandState = {
    version: 1,
    name: 'QA-Ressourcen-Ref',
    schicksal: null,
    rasse: null,
    groessenklasse: 3,
    kultur: null,
    attribute: { FF: 14 },
    derived: {},
    skills: {},
    rassenVorteile: [],
    rassenNachteile: [],
    staerken: [],
    ressourcen: {
      Geld: 3,
      Artefakt: 2,
      Kontakt: 1,
      Organisation: 1,
      Lehrmeister: 1,
      Begleiter: 1,
    },
    meisterschaften: [],
    spells: [],
    xp: 15,
  };
  await db.insert(characters).values({
    id: altbestandId,
    name: altbestandState.name,
    createdAt: 1,
    updatedAt: 2,
    status: 'completed',
    state: JSON.stringify(altbestandState),
    xp: 15,
    totalXp: 15,
  });

  const altbestandAntwort = await app.request(`/api/characters/${altbestandId}/state`);
  assert.equal(altbestandAntwort.status, 200);
  const altbestandGelesen = (await altbestandAntwort.json()) as { state: Record<string, unknown> };
  assert.deepEqual(
    altbestandGelesen.state.ressourcen,
    { Vermögen: 3, Kontakt: 1, Artefakt: 2, Begleiter: 1, Zuflucht: 1, Mentor: 1 },
    'Altbestand-Ressourcen erscheinen wert-erhaltend unter den neuen Namen',
  );
  assert.deepEqual(
    Object.keys(altbestandGelesen.state.ressourcen as Record<string, number>),
    ['Vermögen', 'Kontakt', 'Artefakt', 'Begleiter', 'Zuflucht', 'Mentor'],
    'kanonische Reihenfolge, keine Alt-Schlüssel und keine Doppelzeilen',
  );
  // Regression (Kriterium 6): Attribut-Normierung (FF → FIN) bleibt wirksam.
  assert.equal((altbestandGelesen.state.attribute as Record<string, number>).FIN, 14);
  const gespeicherteZeile = await db.select().from(characters).where(eq(characters.id, altbestandId));
  const gespeicherterStand = JSON.parse(gespeicherteZeile[0].state ?? '{}') as { ressourcen?: Record<string, number> };
  assert.ok('Geld' in (gespeicherterStand.ressourcen ?? {}), 'der gespeicherte Zustand selbst wird nicht umgeschrieben');

  // --- Erstellung (TC12-Fortsetzung): Altbestand-Zwischenstand über Schritte ---
  const zwischencodeId = randomUUID();
  await db.insert(characters).values({
    id: zwischencodeId,
    name: 'QA-Ressourcen-Zwischenstand',
    createdAt: 3,
    updatedAt: 4,
    status: 'draft',
    state: null,
    xp: 15,
    totalXp: 15,
  });
  await db.insert(characterSteps).values({
    id: randomUUID(),
    characterId: zwischencodeId,
    stepKey: 'abstammung',
    delta: JSON.stringify({
      classId: 'adel', className: 'Adel', originId: 'ritter', originName: 'Ritter',
      rowSelections: { 0: 'Anführen:3', 1: 'Diplomatie:3', 3: 'Geld:2+Ruf:1' },
      specializations: {},
    }),
    updatedAt: 5,
  });
  await db.insert(characterSteps).values({
    id: randomUUID(),
    characterId: zwischencodeId,
    stepKey: 'ausbildung',
    delta: JSON.stringify({ skills: {}, staerken: [], ressourcen: { Geld: 1, Organisation: 1 } }),
    updatedAt: 6,
  });

  const zwischenstandAntwort = await app.request(`/api/characters/${zwischencodeId}/state`);
  assert.equal(zwischenstandAntwort.status, 200);
  const zwischenstand = (await zwischenstandAntwort.json()) as {
    state: { ressourcen: Record<string, number> };
    deltas: Record<string, { ressourcen?: Record<string, number> }>;
  };
  assert.deepEqual(
    zwischenstand.state.ressourcen,
    { Vermögen: 3, Ansehen: 1, Zuflucht: 1 },
    'Altbestand-Schrittdeltas wirken unter den neuen Namen',
  );
  assert.ok('Geld' in (zwischenstand.deltas.ausbildung?.ressourcen ?? {}), 'die gespeicherten Schrittdeltas selbst bleiben unverändert');

  // --- Erstellung (Kriterium 3, TC13): neuer Charakter mit „Stand" ---
  const neuAntwort = await app.request('/api/characters', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'QA-Ressourcen-Reg',
      steps: {
        abstammung: {
          classId: 'adel', className: 'Adel', originId: 'ritter', originName: 'Ritter',
          rowSelections: { 0: 'Anführen:3', 1: 'Diplomatie:3', 2: 'Begleiter:1+Ansehen:1', 3: 'Artefakt:2', 4: 'Vermögen:1+Kontakt:1' },
          specializations: {},
        },
        ausbildung: { skills: {}, staerken: [], ressourcen: { Zuflucht: 1, Mentor: 1 } },
        Hobbybedarf: { skills: {}, staerken: [], ressourcen: { Stand: 1 } },
      },
    }),
  });
  assert.equal(neuAntwort.status, 201, await neuAntwort.clone().text());
  const neuErstellt = (await neuAntwort.json()) as { id: string; state: { ressourcen: Record<string, number> } };
  assert.deepEqual(
    neuErstellt.state.ressourcen,
    { Vermögen: 1, Ansehen: 1, Kontakt: 1, Artefakt: 2, Begleiter: 1, Zuflucht: 1, Mentor: 1, Stand: 1 },
    'neuer Charakter speichert die acht Ressourcen unter den neuen Namen inkl. Stand',
  );

  const neuGelesenAntwort = await app.request(`/api/characters/${neuErstellt.id}/state`);
  assert.equal(neuGelesenAntwort.status, 200);
  const neuGelesen = (await neuGelesenAntwort.json()) as { state: { ressourcen: Record<string, number> } };
  assert.equal(neuGelesen.state.ressourcen.Stand, 1, 'Chronik liest „Stand" mit dem gespeicherten Wert');
} finally {
  db.$client.close();
}
