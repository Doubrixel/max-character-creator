import assert from 'node:assert/strict';
import test from 'node:test';

import {
  ITEM_NACHBEARBEITET_KEY,
  erstelleSchreibkette,
  itemNachbearbeitetFlag,
  readItemNachbearbeitet,
  setzeNachbearbeitetHaken,
  type ItemServerZugriff,
} from '@mcc/shared';

/**
 * INT-000113 (SF-000033): Reihenfolge der Schreibvorgänge auf Items —
 * Haken „Nachbearbeitet“ und Speichern im Formular.
 *
 * Der belegte Review-Fund: Wird während eines laufenden Haken-Vorgangs
 * gespeichert, konnte das Flag „Nachbearbeitet“ verloren gehen (der config
 * des Speicherns wird neu aufgebaut und überschreibt den Serverstand) — die
 * Markierung kehrte dauerhaft wieder.
 *
 * Abgedeckt ist:
 * 1. Die Schreibkette führt die Vorgänge in der Reihenfolge aus, in der sie
 *    angestoßen wurden (der zweite Vorgang startet erst nach dem ersten).
 * 2. Ein Speichern während eines laufenden Haken-Vorgangs übernimmt das
 *    Flag — es geht nicht verloren.
 * 3. Ein Haken nach einem Speichern überschreibt die gespeicherten
 *    Formularänderungen nicht (der Haken liest den aktuellen Serverstand).
 * 4. Die Kette läuft nach einem fehlgeschlagenen Vorgang weiter.
 */

/** Ein Eintrag mit einem Feld, das noch leer ist (also markiert). */
function markierterEintrag(): string {
  return JSON.stringify({ kategorie: 'gegenstand', preis: '1' });
}

/**
 * Ein Server-Ersatz: Der Stand der Einträge liegt im Speicher, ein
 * Schreibvorgang kann für die Dauer des Tests blockiert werden (so lässt
 * sich der Zustand „Haken-Request läuft noch“ herstellen).
 */
class FakeServer implements ItemServerZugriff {
  stand: Record<string, string | null>;
  aufrufe: string[] = [];
  private blockiert: Promise<void> | null = null;
  private loesen: (() => void) | null = null;

  constructor(stand: Record<string, string | null>) {
    this.stand = stand;
  }

  /** Blockiert den nächsten Schreibvorgang (bis `freigeben()`). */
  sperren(): void {
    this.blockiert = new Promise<void>(resolve => {
      this.loesen = resolve;
    });
  }

  /** Gibt den blockierten Schreibvorgang frei. */
  freigeben(): void {
    this.loesen?.();
    this.blockiert = null;
    this.loesen = null;
  }

  async ladeEintrag(id: string): Promise<{ config: string | null } | null> {
    this.aufrufe.push(`laden:${id}`);
    return { config: this.stand[id] ?? null };
  }

  async speichereConfig(id: string, config: string): Promise<boolean> {
    this.aufrufe.push(`speichern:${id}`);
    if (this.blockiert) await this.blockiert;
    this.stand[id] = config;
    return true;
  }
}

/** Wartet, bis eine Bedingung erfüllt ist (höchstens ~1 s). */
async function warteBis(bedingung: () => boolean): Promise<void> {
  for (let i = 0; i < 200; i++) {
    if (bedingung()) return;
    await new Promise(resolve => setTimeout(resolve, 5));
  }
  throw new Error('Bedingung wurde nicht erfüllt');
}

/** Gibt dem Ablauf Zeit, damit ein wartender Vorgang starten könnte. */
async function tick(): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 10));
}

test('INT-000113: Die Schreibkette führt die Vorgänge in der Reihenfolge aus', async () => {
  const kette = erstelleSchreibkette();
  const reihenfolge: string[] = [];

  const erster = kette.ausfuehren(async () => {
    reihenfolge.push('erster-start')
    await new Promise(resolve => setTimeout(resolve, 20))
    reihenfolge.push('erster-ende')
    return 1
  });
  const zweiter = kette.ausfuehren(async () => {
    reihenfolge.push('zweiter-start')
    return 2
  });

  await Promise.all([erster, zweiter]);
  assert.deepEqual(reihenfolge, ['erster-start', 'erster-ende', 'zweiter-start']);
});

test('INT-000113: Die Schreibkette läuft nach einem fehlgeschlagenen Vorgang weiter', async () => {
  const kette = erstelleSchreibkette();
  const fehlgeschlagen = kette.ausfuehren(async () => {
    throw new Error('Serverfehler')
  });
  const danach = kette.ausfuehren(async () => 'ok');

  await assert.rejects(fehlgeschlagen)
  assert.equal(await danach, 'ok');
});

test('INT-000113: Ein Speichern während eines laufenden Haken-Vorgangs übernimmt das Flag', async () => {
  // Ablauf: Eintrag markiert → Formular offen → Haken anklicken (der
  // Request läuft noch) → „Speichern“ anklicken. Das Flag darf nicht
  // verloren gehen: Die Markierung kehrt nicht wieder.
  const server = new FakeServer({ e1: markierterEintrag() });
  server.sperren()
  const kette = erstelleSchreibkette()

  // Das gemerkte Flag (wie im Frontend): es wird erst nach dem erfolgreichen
  // Speichern des Hakens gesetzt.
  const flagRef: Record<string, boolean> = {}

  const haken = kette.ausfuehren(async () => {
    const ergebnis = await setzeNachbearbeitetHaken(server, 'e1', server.stand.e1)
    if (ergebnis.ok) flagRef.e1 = true
    return ergebnis
  })

  // Der Haken-Request läuft (er blockiert im Server).
  await warteBis(() => server.aufrufe.includes('speichern:e1'))

  // Während des laufenden Requests wird gespeichert — der Vorgang startet
  // aber erst, wenn der Haken durch ist.
  let saveGestartet = false
  const speichern = kette.ausfuehren(async () => {
    saveGestartet = true
    // Der Serverstand wird gelesen (wie im Frontend beim Speichern).
    const stand = await server.ladeEintrag('e1')
    const flag = itemNachbearbeitetFlag(stand?.config ?? null, false, flagRef.e1 === true)
    const config = JSON.parse(stand?.config ?? '{}') as Record<string, unknown>
    config.preis = '2'
    if (flag) config[ITEM_NACHBEARBEITET_KEY] = true
    await server.speichereConfig('e1', JSON.stringify(config))
  })

  await tick()
  assert.equal(saveGestartet, false, 'Das Speichern muss auf den Haken-Vorgang warten')

  server.freigeben()
  const [hakenErgebnis] = await Promise.all([haken, speichern])

  assert.equal(hakenErgebnis.ok, true)
  assert.equal(saveGestartet, true)

  // Der Serverstand enthält das Flag (die Markierung kehrt nicht wieder) und
  // die Formularänderung.
  const serverStand = JSON.parse(server.stand.e1 ?? '{}') as Record<string, unknown>
  assert.equal(serverStand[ITEM_NACHBEARBEITET_KEY], true)
  assert.equal(readItemNachbearbeitet(server.stand.e1), true)
  assert.equal(serverStand.preis, '2')
});

test('INT-000113: Ein Haken nach dem Speichern überschreibt die Formularänderung nicht', async () => {
  // Ablauf: Formular speichern (Preis wird geändert) → danach den Haken
  // setzen. Der Haken liest den aktuellen Serverstand — die gespeicherte
  // Formularänderung geht nicht verloren.
  const server = new FakeServer({ e1: markierterEintrag() });
  const kette = erstelleSchreibkette();

  const speichern = kette.ausfuehren(async () => {
    const config = JSON.parse(server.stand.e1 ?? '{}') as Record<string, unknown>
    config.preis = '2'
    await server.speichereConfig('e1', JSON.stringify(config))
  });
  const haken = kette.ausfuehren(() => setzeNachbearbeitetHaken(server, 'e1', server.stand.e1));

  await Promise.all([speichern, haken]);

  const serverStand = JSON.parse(server.stand.e1 ?? '{}') as Record<string, unknown>
  assert.equal(serverStand.preis, '2', 'Die gespeicherte Formularänderung bleibt erhalten');
  assert.equal(serverStand[ITEM_NACHBEARBEITET_KEY], true);
});

test('INT-000113: Das Flag beim Speichern berücksichtigt alle drei Quellen', () => {
  // 1. Das Flag im Formularzustand (Formular neu geöffnet).
  assert.equal(itemNachbearbeitetFlag(null, true), true);
  // 2. Das Flag im Server-/Listenstand.
  assert.equal(itemNachbearbeitetFlag(JSON.stringify({ nachbearbeitet: true }), false), true);
  // 3. Das zuletzt gespeicherte Flag (Haken-Vorgang, Serverstand noch alt).
  assert.equal(itemNachbearbeitetFlag(null, false, true), true);
  // Ohne jede Quelle kein Flag.
  assert.equal(itemNachbearbeitetFlag(JSON.stringify({ kategorie: 'gegenstand' }), false, false), false);
});

test('INT-000113: Ein fehlgeschlagener Haken-Vorgang meldet den Zustand und überschreibt nichts', async () => {
  const server = new FakeServer({ e1: markierterEintrag() });
  const vorher = server.stand.e1;
  const kette = erstelleSchreibkette();
  // Der Serverstand ist nicht lesbar (Fehler) — der übergebene Stand wird
  // verwendet, der Vorgang scheitert aber am Server.
  const ergebnis = await kette.ausfuehren(async () =>
    setzeNachbearbeitetHaken(
      {
        ladeEintrag: async () => null,
        speichereConfig: async () => false,
      },
      'e1',
      vorher,
    ),
  );
  assert.equal(ergebnis.ok, false);
  assert.ok(ergebnis.meldung && ergebnis.meldung.length > 0);
  assert.equal(server.stand.e1, vorher, 'Der Bestand bleibt unverändert');
});
