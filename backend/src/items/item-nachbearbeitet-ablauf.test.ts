import assert from 'node:assert/strict';
import test from 'node:test';

import {
  ITEM_NACHBEARBEITET_KEY,
  MELDUNG_ITEM_SPEICHERN,
  MELDUNG_NACHBEARBEITET_UNVOLLSTAENDIG,
  erstelleSchreibkette,
  itemIstUnvollstaendig,
  itemNachbearbeitetFlag,
  itemNachbearbeitetListeAnwenden,
  itemSpeichernAusfuehren,
  itemZeigeUnvollstaendigHinweis,
  pruefeUndSetzeNachbearbeitetHaken,
  readItemNachbearbeitet,
  setzeNachbearbeitetHaken,
  type ItemServerZugriff,
  type ItemSpeichernAntwort,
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
 *
 * PO-Entscheidung zum Wiedereinstieg (Rework-Zyklus 3, Befunde B1/B2):
 * 5. Das Nachladen der Liste (load()) läuft am Ende des Speicher-Kettenvorgangs
 *    — kein Listen-Schnappschuss entsteht parallel zu einem Haken-Vorgang; und
 *    ein älterer Schnappschuss ohne Flag stellt eine bereits entfernte
 *    Markierung nicht wieder her (das Flag wird monoton behandelt) —
 *    Reihenfolgen „Speichern → Haken → Nachladen" und „Haken → Nachladen".
 * 6. Ein fehlgeschlagenes Speichern (abgelehnter Request UND HTTP-Fehlerstatus)
 *    lässt das Formular offen und meldet den Fehler; nur ein erfolgreiches
 *    Speichern schließt das Formular.
 *
 * INT-000116 (SF-000033): Der Haken „Nachbearbeitet" prüft beim Setzen erneut
 * die Vollständigkeit des Eintrags (`pruefeUndSetzeNachbearbeitetHaken` —
 * exakt die INT-000113-Regel, auf Basis des aktuellen Serverstands mit Name,
 * Beschreibung und config):
 * 7. Unvollständig → kein Flag, kein PATCH: der Eintrag bleibt markiert
 *    (auch nach dem Neuladen — Abnahmekriterium 1 und 4).
 * 8. Vollständig → Flag gesetzt und dauerhaft (Abnahmekriterium 2 und 3:
 *    auch ein späteres Leeren eines Feldes holt die Markierung nicht zurück).
 * 9. Die Prüfung nutzt den aktuellen Serverstand, nicht den übergebenen
 *    Listenstand; fehlen Name/Beschreibung im Serverstand, werden die
 *    Listenstand-Werte als Ersatz verwendet.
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

/**
 * PO-Entscheidung B1 (Review-Zyklus 3): Das Nachladen der Liste muss das Flag
 * „Nachbearbeitet" monoton behandeln — ein älterer Server-Schnappschuss ohne
 * Flag darf ein bereits erfolgreich gespeichertes Flag weder im Flags-Stand
 * noch im config zurücksetzen. Reihenfolge „Haken → Nachladen".
 */
test('INT-000113 (B1): Haken → Nachladen — ein älterer Schnappschuss ohne Flag stellt die Markierung nicht wieder her', async () => {
  const server = new FakeServer({ e1: markierterEintrag() });
  const flagRef: Record<string, boolean> = {};

  // Älterer Schnappschuss: vor dem Haken-PATCH geladen — ohne Flag, mit dem
  // alten Preis.
  const alterSchnappschuss = [
    { id: 'e1', config: JSON.stringify({ kategorie: 'gegenstand', preis: '3' }) },
  ];

  // Der Haken wird gesetzt und erfolgreich gespeichert.
  const ergebnis = await setzeNachbearbeitetHaken(server, 'e1', server.stand.e1);
  assert.equal(ergebnis.ok, true);
  flagRef.e1 = true;

  // Das Nachladen wendet den älteren Schnappschuss an (load()).
  const angewendet = itemNachbearbeitetListeAnwenden(alterSchnappschuss, flagRef);

  assert.equal(
    angewendet.flags.e1,
    true,
    'Das gemerkte Flag darf durch den älteren Schnappschuss nicht zurückgesetzt werden',
  );
  const config = JSON.parse(angewendet.eintraege[0].config ?? '{}') as Record<string, unknown>;
  assert.equal(config[ITEM_NACHBEARBEITET_KEY], true, 'Der config wird um das Flag ergänzt');
  assert.equal(config.preis, '3', 'Der übrige Inhalt des Schnappschusses bleibt erhalten');
  assert.equal(
    readItemNachbearbeitet(angewendet.eintraege[0].config),
    true,
    'Die Markierung kehrt nicht wieder',
  );
});

/**
 * PO-Entscheidung B1 (Review-Zyklus 3): Das Nachladen der Liste läuft am Ende
 * des Speicher-Kettenvorgangs — ein Listen-Schnappschuss kann so nicht mehr
 * parallel zu einem Haken-Vorgang entstehen. Reihenfolge
 * „Speichern → Haken → Nachladen".
 */
test('INT-000113 (B1): Speichern → Haken → Nachladen — das Nachladen läuft vor dem Haken-Vorgang, die Markierung bleibt weg', async () => {
  const server = new FakeServer({ e1: markierterEintrag() });
  const kette = erstelleSchreibkette();
  const flagRef: Record<string, boolean> = {};
  // Der lokale Listenstand des Frontends.
  const lokaleEintraege: { id: string; config: string | null }[] = [
    { id: 'e1', config: markierterEintrag() },
  ];

  // Kettenglied 1: Speichern im Formular, danach das Nachladen der Liste
  // (load() läuft im Frontend am Ende desselben Kettenvorgangs).
  let nachladenAbgeschlossen = false;
  const speichern = kette.ausfuehren(async () => {
    const config = JSON.parse(server.stand.e1 ?? '{}') as Record<string, unknown>;
    config.preis = '2';
    await server.speichereConfig('e1', JSON.stringify(config));
    // load(): Der Schnappschuss wird gelesen und angewendet.
    const schnappschuss = [{ id: 'e1', config: server.stand.e1 }];
    const angewendet = itemNachbearbeitetListeAnwenden(schnappschuss, flagRef);
    lokaleEintraege[0] = { id: 'e1', config: angewendet.eintraege[0].config ?? null };
    nachladenAbgeschlossen = true;
  });

  // Kettenglied 2: Der Haken wird geklickt — er startet erst, wenn Speichern
  // inklusive Nachladen abgeschlossen ist.
  const haken = kette.ausfuehren(async () => {
    assert.equal(
      nachladenAbgeschlossen,
      true,
      'Das Nachladen muss vor dem Haken-Vorgang abgeschlossen sein (kein Schnappschuss parallel zum Haken)',
    );
    const ergebnis = await setzeNachbearbeitetHaken(server, 'e1', lokaleEintraege[0].config);
    if (ergebnis.ok) {
      flagRef.e1 = true;
      lokaleEintraege[0] = { id: 'e1', config: ergebnis.config ?? lokaleEintraege[0].config };
    }
    return ergebnis;
  });

  const [, hakenErgebnis] = await Promise.all([speichern, haken]);
  assert.equal(hakenErgebnis.ok, true);

  // Server- und lokaler Stand enthalten das Flag — die Markierung ist
  // dauerhaft weg, ohne dass die Seite neu geladen werden muss.
  assert.equal(readItemNachbearbeitet(server.stand.e1), true);
  assert.equal(readItemNachbearbeitet(lokaleEintraege[0].config), true);

  // Zusätzliche Absicherung: Selbst ein NACHträglich angewendeter älterer
  // Schnappschuss (vor dem Haken-PATCH gelesen) stellt die Markierung nicht
  // wieder her — der lokale Stand des Haken-Vorgangs wird nicht durch einen
  // Stand ohne Flag ersetzt.
  const alterSchnappschuss = [
    { id: 'e1', config: JSON.stringify({ kategorie: 'gegenstand', preis: '2' }) },
  ];
  const angewendet = itemNachbearbeitetListeAnwenden(alterSchnappschuss, flagRef);
  assert.equal(angewendet.flags.e1, true);
  assert.equal(readItemNachbearbeitet(angewendet.eintraege[0].config), true);
  assert.equal(
    readItemNachbearbeitet(lokaleEintraege[0].config),
    true,
    'Der lokal gespeicherte config des Eintrags wird durch einen Stand ohne Flag nicht ersetzt',
  );
});

/**
 * PO-Entscheidung B1 (Review-Zyklus 3): Die Flags-Liste bleibt monoton;
 * Einträge ohne gemerktes Flag werden unverändert übernommen.
 */
test('INT-000113 (B1): Die Flags bleiben monoton, Einträge ohne gemerktes Flag bleiben unverändert', () => {
  const flagRef: Record<string, boolean> = { e1: true };
  const schnappschuss = [
    // Das lokal gespeicherte Flag fehlt im Schnappschuss.
    { id: 'e1', config: JSON.stringify({ kategorie: 'gegenstand' }) },
    // Der Serverstand enthält das Flag bereits.
    { id: 'e2', config: JSON.stringify({ kategorie: 'gegenstand', nachbearbeitet: true }) },
    // Ohne Bestand und ohne gemerktes Flag.
    { id: 'e3', config: null },
  ];

  const angewendet = itemNachbearbeitetListeAnwenden(schnappschuss, flagRef);

  assert.equal(angewendet.flags.e1, true);
  assert.equal(angewendet.flags.e2, true);
  assert.equal(angewendet.flags.e3, false);
  assert.equal(readItemNachbearbeitet(angewendet.eintraege[0].config), true);
  // e2: Der Serverstand wird unverändert übernommen (kein Umschreiben).
  assert.equal(angewendet.eintraege[1].config, schnappschuss[1].config);
  // e3: Ohne gemerktes Flag bleibt der (leere) Bestand unverändert.
  assert.equal(angewendet.eintraege[2].config, null);
});

/**
 * PO-Entscheidung B2 (Review-Zyklus 3): Das Speichern im Formular prüft
 * `res.ok` und behandelt einen abgelehnten Request und einen HTTP-Fehlerstatus
 * gleich — das Formular bleibt mit der Eingabe offen (kein Datenverlust), der
 * Fehler wird gemeldet. Nur ein erfolgreiches Speichern schließt das Formular.
 */
/** Der Vertrag des Frontends (handleSubmit), am shared-Baustein modelliert. */
async function speichereImFormular(
  speichern: () => Promise<ItemSpeichernAntwort>,
  zustand: { formularOffen: boolean; meldungen: string[] },
): Promise<void> {
  let gespeichert = false;
  try {
    const ergebnis = await itemSpeichernAusfuehren(speichern);
    if (!ergebnis.ok) {
      zustand.meldungen.push(ergebnis.meldung ?? MELDUNG_ITEM_SPEICHERN);
      return;
    }
    gespeichert = true;
  } catch {
    zustand.meldungen.push(MELDUNG_ITEM_SPEICHERN);
  }
  // Nur bei erfolgreichem Speichern wird das Formular geschlossen — im
  // Fehlerfall bleibt die Eingabe erhalten.
  if (!gespeichert) return;
  zustand.formularOffen = false;
}

test('INT-000113 (B2): Fehlgeschlagenes Speichern lässt das Formular offen und meldet den Fehler', async () => {
  const zustand = { formularOffen: true, meldungen: [] as string[] };

  // 1. Abgelehnter Request (Netzwerkabbruch).
  await speichereImFormular(async () => {
    throw new Error('Netzwerkabbruch');
  }, zustand);
  assert.equal(zustand.formularOffen, true, 'Das Formular bleibt offen — die Eingabe geht nicht verloren');
  assert.deepEqual(zustand.meldungen, [MELDUNG_ITEM_SPEICHERN]);

  // 2. HTTP-Fehlerstatus.
  const ergebnis = await itemSpeichernAusfuehren(async () => ({ ok: false, status: 500 }));
  assert.equal(ergebnis.ok, false);
  assert.equal(ergebnis.status, 500);
  assert.ok(
    (ergebnis.meldung ?? '').includes('HTTP 500'),
    'Der HTTP-Fehlerstatus wird in der Meldung ausgewiesen',
  );
  const zustand2 = { formularOffen: true, meldungen: [] as string[] };
  await speichereImFormular(async () => ({ ok: false, status: 500 }), zustand2);
  assert.equal(zustand2.formularOffen, true, 'Das Formular bleibt offen — die Eingabe geht nicht verloren');
  assert.equal(zustand2.meldungen.length, 1, 'Der Fehler wird gemeldet');
});

test('INT-000113 (B2): Ein erfolgreiches Speichern schließt das Formular ohne Meldung', async () => {
  const zustand = { formularOffen: true, meldungen: [] as string[] };
  await speichereImFormular(async () => ({ ok: true }), zustand);
  assert.equal(zustand.formularOffen, false, 'Nur ein erfolgreiches Speichern schließt das Formular');
  assert.deepEqual(zustand.meldungen, [], 'Bei Erfolg gibt es keine Fehlermeldung');
});

// ---------------------------------------------------------------------------
// INT-000116 (SF-000033): Der Haken „Nachbearbeitet“ prüft beim Setzen erneut
// die Vollständigkeit — beide Zweige sind automatisiert abgedeckt
// (Abnahmekriterium 8): unvollständig → kein Flag, der Eintrag bleibt
// markiert (inkl. Persistenz über Neuladen); vollständig → Flag gesetzt und
// dauerhaft (inkl. Persistenz über Formular-Speichern).
// ---------------------------------------------------------------------------

/** Ein vollständiger Gegenstand — alle Felder der Kategorie sind gesetzt. */
function vollstaendigerGegenstandConfig(): string {
  return JSON.stringify({
    kategorie: 'gegenstand',
    verfuegbarkeit: 'dorf',
    preis: '2 K',
    last: '1',
    haerte: '2',
    komplexitaet: 'ungelernt',
  });
}

/**
 * Ein Server-Ersatz mit vollem Eintragsstand (Name, Beschreibung, config) —
 * so liefert ihn das Frontend für die Vollständigkeitsprüfung (INT-000116).
 */
class EintragServer implements ItemServerZugriff {
  eintraege: Record<string, { name: string | null; description: string | null; config: string | null }>;

  constructor(eintraege: EintragServer['eintraege']) {
    this.eintraege = { ...eintraege };
  }

  async ladeEintrag(id: string): Promise<{
    config: string | null;
    name?: string | null;
    description?: string | null;
  } | null> {
    const eintrag = this.eintraege[id];
    if (!eintrag) return null;
    return { ...eintrag };
  }

  async speichereConfig(id: string, config: string): Promise<boolean> {
    const eintrag = this.eintraege[id];
    if (!eintrag) return false;
    this.eintraege[id] = { ...eintrag, config };
    return true;
  }
}

test('INT-000116: Unvollständiger Eintrag — der Haken wird nicht gespeichert, der Eintrag bleibt markiert', async () => {
  const server = new EintragServer({
    e1: {
      name: 'QA-T116-01 Messingwaage',
      description: null,
      config: JSON.stringify({ kategorie: 'gegenstand' }),
    },
  });
  const stand = server.eintraege.e1;

  const ergebnis = await pruefeUndSetzeNachbearbeitetHaken(server, 'e1', {
    name: stand.name,
    description: stand.description,
    config: stand.config,
  });

  assert.equal(ergebnis.unvollstaendig, true, 'Der Eintrag ist weiterhin unvollständig');
  assert.equal(ergebnis.ok, false, 'Es wird kein Nachbearbeitet-Flag gespeichert');
  assert.equal(ergebnis.meldung, MELDUNG_NACHBEARBEITET_UNVOLLSTAENDIG);
  assert.equal(ergebnis.config, null, 'Es wird kein config geschrieben');
  // Der Serverstand ist unverändert — kein Flag, auch nicht nach dem Neuladen
  // (Abnahmekriterium 1).
  assert.equal(readItemNachbearbeitet(server.eintraege.e1.config), false);
  const nachladen = itemNachbearbeitetListeAnwenden(
    [{ id: 'e1', config: server.eintraege.e1.config }],
    {},
  );
  assert.equal(
    itemZeigeUnvollstaendigHinweis({
      name: stand.name,
      description: stand.description,
      config: nachladen.eintraege[0].config ?? null,
    }),
    true,
    'Nach dem Neuladen ist der Eintrag weiterhin als unvollständig markiert',
  );
});

test('INT-000116: Ein nur wegen eines einzigen leeren Feldes unvollständiger Eintrag bleibt markiert', async () => {
  // Nur die Beschreibung ist leer — auch dann wird der Haken abgewiesen
  // (Abnahmekriterium 4: jedes leere Feld der Kategorie zählt).
  const server = new EintragServer({
    e1: {
      name: 'QA-T116-04 Wachssiegel',
      description: null,
      config: vollstaendigerGegenstandConfig(),
    },
  });
  const stand = server.eintraege.e1;

  const ergebnis = await pruefeUndSetzeNachbearbeitetHaken(server, 'e1', {
    name: stand.name,
    description: stand.description,
    config: stand.config,
  });

  assert.equal(ergebnis.unvollstaendig, true);
  assert.equal(readItemNachbearbeitet(server.eintraege.e1.config), false, 'Kein Flag gespeichert');
  assert.equal(
    itemZeigeUnvollstaendigHinweis({
      name: stand.name,
      description: stand.description,
      config: server.eintraege.e1.config,
    }),
    true,
    'Der Eintrag bleibt als unvollständig markiert',
  );
});

test('INT-000116: Nach dem Vervollständigen und Speichern wird der Haken gespeichert — die Markierung kehrt nicht zurück', async () => {
  // Ablauf wie TC-INT116-02/03: Der Eintrag ist unvollständig; der Haken-Klick
  // wird abgewiesen; das Formular vervollständigt ihn und speichert; der
  // erneute Haken-Klick setzt das Flag — dauerhaft (auch ein späteres Leeren
  // eines Feldes holt die Markierung nicht zurück, IT-UC-07).
  const server = new EintragServer({
    e1: {
      name: 'QA-T116-02 Reisetinte',
      description: null,
      config: JSON.stringify({ kategorie: 'gegenstand' }),
    },
  });
  const stand = () => server.eintraege.e1;

  // 1. Der unvollständige Eintrag bleibt markiert — kein Flag.
  const abgewiesen = await pruefeUndSetzeNachbearbeitetHaken(server, 'e1', {
    name: stand().name,
    description: stand().description,
    config: stand().config,
  });
  assert.equal(abgewiesen.unvollstaendig, true);

  // 2. Das Formular vervollständigt den Eintrag und speichert (PATCH mit dem
  //    neu aufgebauten config, inklusive Beschreibung).
  server.eintraege.e1 = {
    name: stand().name,
    description: 'Synthetischer Testdatensatz.',
    config: vollstaendigerGegenstandConfig(),
  };

  // 3. Die Markierung bleibt bis zum Haken-Klick bestehen (ein Formular-
  //    Speichern entfernt eine bestehende Markierung nicht). Die Markierung
  //    in der Liste folgt der View-Regel: kein Flag UND (Regel-Verstoß ODER
  //    in dieser Sitzung als unvollständig gemerkt — der Eintrag war es in
  //    Schritt 1; umgesetzt in ItemsView über `markiertGemerktRef`).
  const alsUnvollstaendigGemerkt = true;
  const bleibtMarkiert =
    !readItemNachbearbeitet(stand().config) &&
    (itemIstUnvollstaendig({
      name: stand().name,
      description: stand().description,
      config: stand().config,
    }) || alsUnvollstaendigGemerkt);
  assert.equal(
    bleibtMarkiert,
    true,
    'Die Markierung besteht weiter — der Eintrag trägt noch kein Flag',
  );

  // 4. Der Haken-Klick: Der Eintrag ist vollständig — das Flag wird gesetzt.
  const ergebnis = await pruefeUndSetzeNachbearbeitetHaken(server, 'e1', {
    name: stand().name,
    description: stand().description,
    config: stand().config,
  });
  assert.equal(ergebnis.ok, true);
  assert.equal(ergebnis.unvollstaendig, false);
  assert.equal(readItemNachbearbeitet(server.eintraege.e1.config), true);

  // 5. Persistenz über das Neuladen: Der Server-Schnappschuss enthält das
  //    Flag — der Eintrag bleibt dauerhaft unmarkiert.
  const nachladen = itemNachbearbeitetListeAnwenden(
    [{ id: 'e1', config: server.eintraege.e1.config }],
    {},
  );
  assert.equal(
    itemZeigeUnvollstaendigHinweis({
      name: stand().name,
      description: stand().description,
      config: nachladen.eintraege[0].config ?? null,
    }),
    false,
    'Nach dem Neuladen bleibt der Eintrag unmarkiert',
  );

  // 6. Persistenz über das Formular-Speichern: Ein späteres Leeren eines
  //    Feldes holt die Markierung nicht zurück (IT-UC-07 bleibt gültig).
  const geleert = JSON.parse(server.eintraege.e1.config ?? '{}') as Record<string, unknown>;
  delete geleert.preis;
  geleert[ITEM_NACHBEARBEITET_KEY] = itemNachbearbeitetFlag(JSON.stringify(geleert), false, true);
  const gespeichert = JSON.stringify(geleert);
  assert.equal(readItemNachbearbeitet(gespeichert), true, 'Das Flag übersteht das Speichern');
  const nachladen2 = itemNachbearbeitetListeAnwenden([{ id: 'e1', config: gespeichert }], {});
  assert.equal(
    itemZeigeUnvollstaendigHinweis({
      name: stand().name,
      description: '',
      config: nachladen2.eintraege[0].config ?? null,
    }),
    false,
    'Die Markierung kehrt auch nach dem Leeren eines Feldes nicht zurück',
  );
});

test('INT-000116: Die Vollständigkeitsprüfung nutzt den aktuellen Serverstand, nicht den Listenstand', async () => {
  // Variante 1: Der Listenstand ist veraltet-unvollständig, der Serverstand
  // ist inzwischen vollständig (zwischenzeitlich gespeichert) — der Haken
  // wird gesetzt.
  const server = new EintragServer({
    e1: {
      name: 'QA-T116 Aktualisiert',
      description: 'Synthetischer Testdatensatz.',
      config: vollstaendigerGegenstandConfig(),
    },
  });
  const veralteterListenstand = await pruefeUndSetzeNachbearbeitetHaken(server, 'e1', {
    name: 'QA-T116 Aktualisiert',
    description: null,
    config: JSON.stringify({ kategorie: 'gegenstand' }),
  });
  assert.equal(veralteterListenstand.ok, true, 'Maßgeblich ist der Serverstand');
  assert.equal(readItemNachbearbeitet(server.eintraege.e1.config), true);

  // Variante 2: Der Listenstand ist veraltet-vollständig, der Serverstand ist
  // NUR wegen der Beschreibung unvollständig (config vollständig, die
  // Beschreibung wurde geleert und gespeichert — ein geliefertes `null` ist
  // maßgeblich) — der Haken wird abgewiesen. Ein geliefertes `null` darf
  // nicht wie „nicht geliefert“ behandelt und durch den veralteten, hier
  // nicht-leeren Listenstand-Wert ersetzt werden (INT-000116-Nachbesserung).
  const server2 = new EintragServer({
    e1: {
      name: 'QA-T116 Geleert',
      description: null,
      config: vollstaendigerGegenstandConfig(),
    },
  });
  const veralteterListenstand2 = await pruefeUndSetzeNachbearbeitetHaken(server2, 'e1', {
    name: 'QA-T116 Geleert',
    description: 'Synthetischer Testdatensatz.',
    config: vollstaendigerGegenstandConfig(),
  });
  assert.equal(
    veralteterListenstand2.unvollstaendig,
    true,
    'Maßgeblich ist der Serverstand — die geleerte Beschreibung zählt',
  );
  assert.equal(
    readItemNachbearbeitet(server2.eintraege.e1.config),
    false,
    'Kein Flag gespeichert',
  );

  // Variante 3: Der Listenstand ist veraltet-vollständig, der Serverstand ist
  // aus anderen Gründen unvollständig (config unvollständig) — ebenfalls
  // abgewiesen (der config des Serverstands ist maßgeblich).
  const server3 = new EintragServer({
    e1: {
      name: 'QA-T116 Geleert',
      description: 'Synthetischer Testdatensatz.',
      config: JSON.stringify({ kategorie: 'gegenstand', verfuegbarkeit: 'dorf' }),
    },
  });
  const veralteterListenstand3 = await pruefeUndSetzeNachbearbeitetHaken(server3, 'e1', {
    name: 'QA-T116 Geleert',
    description: 'Synthetischer Testdatensatz.',
    config: vollstaendigerGegenstandConfig(),
  });
  assert.equal(veralteterListenstand3.unvollstaendig, true, 'Maßgeblich ist der Serverstand');
  assert.equal(readItemNachbearbeitet(server3.eintraege.e1.config), false);

  // Variante 4: Der Serverstand liefert Name/Beschreibung nicht (nur config) —
  // die Listenstand-Werte werden als Ersatz verwendet.
  const server4: ItemServerZugriff = {
    ladeEintrag: async () => ({ config: vollstaendigerGegenstandConfig() }),
    speichereConfig: async () => true,
  };
  const ersatz = await pruefeUndSetzeNachbearbeitetHaken(server4, 'e1', {
    name: 'QA-T116 Ersatz',
    description: 'Synthetischer Testdatensatz.',
    config: JSON.stringify({ kategorie: 'gegenstand' }),
  });
  assert.equal(ersatz.ok, true, 'Name und Beschreibung stammen aus dem Listenstand');
});

test('INT-000116: Ein abgewiesener Haken-Klick blockiert die Schreibkette nicht', async () => {
  // Die Abweisung ist ein fachliches Ergebnis (kein Fehler): Ein danach
  // angestoßener Vorgang läuft normal weiter.
  const server = new EintragServer({
    e1: {
      name: 'QA-T116 Blockiert',
      description: null,
      config: JSON.stringify({ kategorie: 'gegenstand' }),
    },
  });
  const kette = erstelleSchreibkette();

  const haken = kette.ausfuehren(() =>
    pruefeUndSetzeNachbearbeitetHaken(server, 'e1', {
      name: server.eintraege.e1.name,
      description: server.eintraege.e1.description,
      config: server.eintraege.e1.config,
    }),
  );
  const danach = kette.ausfuehren(async () => 'ok');

  const ergebnis = await haken;
  assert.equal(ergebnis.unvollstaendig, true);
  assert.equal(await danach, 'ok', 'Die Kette läuft nach der Abweisung weiter');
  assert.equal(readItemNachbearbeitet(server.eintraege.e1.config), false);
});
