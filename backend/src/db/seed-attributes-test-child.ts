import assert from 'node:assert/strict';

/**
 * INT-000088 (SF-000027): Kind-Prozess mit isolierter SQLite-DB.
 *
 * Geprüft wird die verbindliche Zuordnungstabelle der 46 Nicht-Kampftalente:
 *  - Frisch geseedete Datenbanken enthalten die Tabellenwerte
 *    (z. B. Wahrnehmung INT/KLU, Anführen MUT/CHA, Felsmagie MYS/KON).
 *  - Bestandsdatenbanken mit veralteter Zuordnung werden beim nächsten Start
 *    über syncSkillAttributes korrigiert.
 *  - Kampffertigkeiten bleiben unverändert; für „Motorik" und „Kampfmagie"
 *    gilt die Diskrepanzregel (Kriterium 4) – keine Zuordnung aus der Tabelle.
 *  - „Feinmotorik" fehlt in der Bibliothek (dort existiert „Motorik") und wird
 *    nicht stillschweigend erfunden.
 * Alle Daten sind synthetisch.
 */

const [{ db }, { migrate }, { runMigration }, { seedIfNeeded }, { NICHT_KAMPF_TALENT_ATTRIBUTE }, { skills }, { eq }] = await Promise.all([
  import('./index'),
  import('drizzle-orm/libsql/migrator'),
  import('./migration'),
  import('./seed'),
  // INT-000088 (Rework): Die verbindliche Tabelle bewohnt @mcc/shared.
  import('@mcc/shared'),
  import('./schema'),
  import('drizzle-orm'),
]);

await migrate(db, { migrationsFolder: 'drizzle' });
await runMigration();
await seedIfNeeded();

type SkillConfig = { kategorie?: string; attribut1?: string; attribut2?: string; beschreibung?: string; maxWert?: string; [key: string]: unknown };

function parseConfig(raw: string | null): SkillConfig {
  try {
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

async function configOf(name: string): Promise<SkillConfig> {
  const rows = await db.select().from(skills).where(eq(skills.name, name));
  assert.equal(rows.length, 1, `Talent "${name}" genau einmal vorhanden`);
  return parseConfig(rows[0].config);
}

// 1) Frisch geseedete Datenbank: Stichproben der verbindlichen Tabelle.
assert.equal((await configOf('Wahrnehmung')).kategorie, 'fertigkeit');
assert.equal((await configOf('Wahrnehmung')).attribut1, 'INT');
assert.equal((await configOf('Wahrnehmung')).attribut2, 'KLU');
assert.equal((await configOf('Anführen')).attribut1, 'MUT');
assert.equal((await configOf('Anführen')).attribut2, 'CHA');
assert.equal((await configOf('Felsmagie')).attribut1, 'MYS');
assert.equal((await configOf('Felsmagie')).attribut2, 'KON');
assert.equal((await configOf('Alchemie')).attribut1, 'FIN');
assert.equal((await configOf('Alchemie')).attribut2, 'KLU');
assert.equal((await configOf('Heimlichkeit')).attribut1, 'GEW');
assert.equal((await configOf('Heimlichkeit')).attribut2, 'INT');
assert.equal((await configOf('Götter und Okkultismus')).attribut1, 'HIN');
assert.equal((await configOf('Götter und Okkultismus')).attribut2, 'KLU');
assert.equal((await configOf('Stärkungsmagie')).attribut1, 'MYS');
assert.equal((await configOf('Stärkungsmagie')).attribut2, 'KRA');
assert.equal((await configOf('Seefahrt')).attribut1, 'GEW');
assert.equal((await configOf('Seefahrt')).attribut2, 'KON');

// 2) Alle in der Bibliothek vorhandenen Tabellentalente tragen die
//    Tabellenwerte in gelisteter Reihenfolge. Nur „Feinmotorik" fehlt
//    (Diskrepanz zu „Motorik"), sie wird nicht erfunden.
const allSkills = await db.select().from(skills);
const skillByName = new Map(allSkills.map((s) => [s.name, s]));
assert.equal(allSkills.length, 54, 'Bibliothek umfasst 54 Fähigkeiten');

let gemapped = 0;
for (const [name, pair] of Object.entries(NICHT_KAMPF_TALENT_ATTRIBUTE)) {
  const row = skillByName.get(name);
  if (name === 'Feinmotorik') {
    assert.equal(row, undefined, '„Feinmotorik" existiert in der Bibliothek nicht (Diskrepanzregel)');
    continue;
  }
  assert.ok(row, `Tabellentalent "${name}" existiert in der Bibliothek`);
  const cfg = parseConfig(row.config);
  assert.equal(cfg.attribut1, pair[0], `Talent "${name}" Attribut 1`);
  assert.equal(cfg.attribut2, pair[1], `Talent "${name}" Attribut 2`);
  gemapped++;
}
assert.equal(gemapped, 45, '45 der 46 Tabellentalente sind in der Bibliothek vorhanden');

// 3) Diskrepanzeinträge und Kampffertigkeiten bleiben unverändert.
assert.equal((await configOf('Motorik')).attribut1, 'FIN');
assert.equal((await configOf('Motorik')).attribut2, 'GEW');
assert.equal((await configOf('Kampfmagie')).attribut1, 'MUT');
assert.equal((await configOf('Kampfmagie')).attribut2, 'MYS');
assert.equal((await configOf('Klingenwaffen')).attribut1, 'GEW');
assert.equal((await configOf('Klingenwaffen')).attribut2, 'KRA');
assert.equal((await configOf('Schusswaffen')).attribut1, 'FIN');
assert.equal((await configOf('Schusswaffen')).attribut2, 'GEW');

// 4) Bestandsdatenbank mit veralteter Zuordnung: Werte auf den alten Stand
//    setzen (so wie vor INT-000088) und erneut seeden – der Sync korrigiert
//    die Tabellentalente, lässt Kampffertigkeiten und Diskrepanzeinträge aber
//    unangetastet.
async function setAttributes(name: string, a1: string, a2: string): Promise<void> {
  const row = (await db.select().from(skills).where(eq(skills.name, name)))[0];
  const cfg = { ...parseConfig(row.config), attribut1: a1, attribut2: a2 };
  await db.update(skills).set({ config: JSON.stringify(cfg) }).where(eq(skills.id, row.id));
}

await setAttributes('Wahrnehmung', 'HIN', 'MUT');
await setAttributes('Anführen', 'CHA', 'HIN');
await setAttributes('Felsmagie', 'KRA', 'MYS');
await setAttributes('Klingenwaffen', 'ALTER', 'STAND');
await setAttributes('Motorik', 'ALT', 'STAND');
await setAttributes('Kampfmagie', 'ALT', 'STAND');

// 4a) Rework-Finding 3 (INT-000088): Tabellentalente mit fehlender oder
//     nicht parsebarer Config werden vom Sync NICHT überschrieben – die
//     Sync-Routine darf nie ein ganzes Config-Objekt auf nur zwei Felder
//     reduzieren und so kategorie/maxWert/beschreibung verlieren.
const naturkunde = (await db.select().from(skills).where(eq(skills.name, 'Naturkunde')))[0];
await db.update(skills).set({ config: null }).where(eq(skills.id, naturkunde.id));
const laenderkunde = (await db.select().from(skills).where(eq(skills.name, 'Länderkunde')))[0];
await db.update(skills).set({ config: 'kein gültiges json{' }).where(eq(skills.id, laenderkunde.id));

// Nutzerdefinierter Eintrag ohne Tabellenbezug bleibt verschont.
await db.insert(skills).values({
  id: 'hausregel-talent',
  name: 'Hausregel-Talent',
  type: 'fertigkeit',
  description: null,
  config: JSON.stringify({ kategorie: 'fertigkeit', attribut1: 'HIN', attribut2: 'MUT', beschreibung: 'Synthetischer Nutzereintrag' }),
  createdAt: 1,
  updatedAt: 1,
});

await seedIfNeeded();

assert.equal((await configOf('Wahrnehmung')).attribut1, 'INT');
assert.equal((await configOf('Wahrnehmung')).attribut2, 'KLU');
assert.equal((await configOf('Anführen')).attribut1, 'MUT');
assert.equal((await configOf('Anführen')).attribut2, 'CHA');
assert.equal((await configOf('Felsmagie')).attribut1, 'MYS');
assert.equal((await configOf('Felsmagie')).attribut2, 'KON');
assert.equal((await configOf('Klingenwaffen')).attribut1, 'ALTER');
assert.equal((await configOf('Klingenwaffen')).attribut2, 'STAND');
assert.equal((await configOf('Motorik')).attribut1, 'ALT');
assert.equal((await configOf('Motorik')).attribut2, 'STAND');
assert.equal((await configOf('Kampfmagie')).attribut1, 'ALT');
assert.equal((await configOf('Kampfmagie')).attribut2, 'STAND');
assert.equal((await configOf('Hausregel-Talent')).attribut1, 'HIN');
assert.equal((await configOf('Hausregel-Talent')).attribut2, 'MUT');

// 4a) Fehlende und nicht parsebare Configs sind unverändert geblieben:
const naturkundeNachSync = (await db.select().from(skills).where(eq(skills.name, 'Naturkunde')))[0];
assert.equal(naturkundeNachSync.config, null, 'Config NULL wird nicht überschrieben');
const laenderkundeNachSync = (await db.select().from(skills).where(eq(skills.name, 'Länderkunde')))[0];
assert.equal(laenderkundeNachSync.config, 'kein gültiges json{', 'Kaputtes JSON wird nicht überschrieben');

// 5) Beschreibungen und übrige Config-Felder bleiben erhalten.
const wahrnehmung = (await db.select().from(skills).where(eq(skills.name, 'Wahrnehmung')))[0];
const cfg = parseConfig(wahrnehmung.config);
assert.equal(cfg.beschreibung, 'Umgebung wahrnehmen, Details bemerken');
assert.equal(cfg.maxWert, '18');

console.log('seed-attributes-test-child: OK');
db.$client.close();
