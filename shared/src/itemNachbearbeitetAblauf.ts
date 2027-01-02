/**
 * INT-000113 (SF-000033): Reihenfolge der Schreibvorgänge auf Items der
 * Bibliothek — Haken „Nachbearbeitet“ und Speichern im Formular.
 *
 * Hintergrund: Der Haken „Nachbearbeitet“ sitzt auf der Listenkarte, das
 * Formular ist gleichzeitig offen. Damit können zwei Schreibvorgänge
 * gleichzeitig laufen:
 *
 * 1. Der Haken wird gesetzt (PATCH auf den config des Eintrags).
 * 2. Das Formular wird gespeichert (PATCH mit einem neu aufgebauten config).
 *
 * Ohne Serialisierung kann der config des einen Vorgangs den des anderen
 * überschreiben: Wurde während eines laufenden Haken-Vorgangs gespeichert,
 * ging das Flag „Nachbearbeitet“ verloren — die Markierung kehrte dauerhaft
 * wieder (Verstoß gegen Entscheidung 3 und Abnahmekriterium 5 des
 * Arbeitsauftrags).
 *
 * Die Schreibkette führt die Vorgänge in der Reihenfolge aus, in der sie
 * angestoßen wurden: Der zweite Vorgang startet erst, wenn der erste
 * abgeschlossen ist. Damit gilt:
 * - Ein Speichern nach einem Haken übernimmt das Flag (der Serverstand
 *   enthält es).
 * - Ein Haken nach einem Speichern überschreibt die gespeicherten
 *   Formularänderungen nicht (der Haken liest den aktuellen Serverstand,
 *   statt den veralteten Listenstand zu verwenden).
 *
 * INT-000116 (SF-000033, Auftraggeber-Rückmeldung): Der Haken „Nachbearbeitet“
 * prüft beim Setzen erneut die Vollständigkeit des Eintrags — mit exakt der
 * Unvollständigkeitsregel aus INT-000113 (`itemIstUnvollstaendig`):
 * - Vollständig → wie bisher: Das Flag wird gespeichert, Markierung und Haken
 *   verschwinden sofort und dauerhaft.
 * - Unvollständig → es wird KEIN Flag gespeichert: Der Eintrag bleibt (bzw.
 *   ist sofort wieder) als unvollständig markiert — Hinweis, Hervorhebung und
 *   das unausgewählte Ankreuzfeld bleiben sichtbar, auch nach dem Neuladen.
 *
 * Die Bausteine liegen bewusst im Shared-Bereich, damit die Reihenfolge
 * automatisiert prüfbar ist (siehe
 * `backend/src/items/item-nachbearbeitet-ablauf.test.ts`).
 */

import {
  itemIstUnvollstaendig,
  itemNachbearbeitetSetzen,
  itemNachbearbeitetSetzbar,
  readItemNachbearbeitet,
} from './itemVollstaendigkeit'

/** Meldung an den Anwender, wenn der Haken nicht gespeichert werden konnte. */
export const MELDUNG_NACHBEARBEITET = 'Der Haken „Nachbearbeitet" konnte nicht gespeichert werden'

/**
 * INT-000116: Meldung an den Anwender, wenn der Haken bei einem weiterhin
 * unvollständigen Eintrag angeklickt wurde — das Flag wurde nicht gespeichert,
 * der Eintrag bleibt markiert.
 */
export const MELDUNG_NACHBEARBEITET_UNVOLLSTAENDIG =
  'Der Eintrag ist weiterhin unvollständig — der Haken „Nachbearbeitet" wurde nicht gespeichert'

/** Meldung an den Anwender, wenn ein Eintrag nicht gespeichert werden konnte. */
export const MELDUNG_ITEM_SPEICHERN = 'Der Eintrag konnte nicht gespeichert werden'

/**
 * Die Schreibkette: Sie führt die angestoßenen Vorgänge nacheinander aus.
 */
export interface Schreibkette {
  /**
   * Führt einen Vorgang aus. Der Vorgang startet erst, wenn alle zuvor
   * angestoßenen Vorgänge abgeschlossen sind; der Rückgabewert ist das
   * Ergebnis des Vorgangs (ein Fehler des Vorgangs wird an den Aufrufer
   * weitergereicht, die Kette läuft danach weiter).
   */
  ausfuehren<T>(vorgang: () => Promise<T>): Promise<T>
  /** Wartet, bis alle angestoßenen Vorgänge abgeschlossen sind. */
  warten(): Promise<void>
}

/**
 * Erzeugt eine Schreibkette. Die Kette läuft nach einem Fehler weiter —
 * ein fehlgeschlagener Vorgang darf keinen folgenden Vorgang blockieren.
 */
export function erstelleSchreibkette(): Schreibkette {
  let kette: Promise<unknown> = Promise.resolve()
  const ohneFehler = (p: Promise<unknown>): Promise<void> => p.then(() => undefined, () => undefined)
  return {
    ausfuehren<T>(vorgang: () => Promise<T>): Promise<T> {
      // Der Vorgang startet nach dem Abschluss des Vorgangs davor — auch
      // wenn dieser fehlgeschlagen ist.
      const ergebnis = kette.then(
        () => vorgang(),
        () => vorgang(),
      )
      kette = ohneFehler(ergebnis)
      return ergebnis
    },
    warten(): Promise<void> {
      return ohneFehler(kette)
    },
  }
}

/**
 * Der Zugriff auf den Server für die Items der Bibliothek. Die beiden
 * Funktionen bilden genau die HTTP-Aufrufe ab, die der Haken braucht.
 */
export interface ItemServerZugriff {
  /**
   * Lädt den aktuellen Stand eines Eintrags. Liefert `null`, wenn der
   * Eintrag nicht lesbar ist (Fehlerstatus oder nicht erreichbarer Server) —
   * der Aufrufer nutzt dann den übergebenen Stand als Ersatz.
   *
   * INT-000116: Neben dem config enthält der Stand optional auch `name` und
   * `description` — die Vollständigkeit eines Eintrags bestimmt sich aus
   * allen drei Angaben. Für beide Felder gilt (INT-000116-Nachbesserung):
   * - Ein gelieferter Wert ist maßgeblich — auch explizit `null` (das Feld
   *   ist auf dem Server leer; `items.description` ist nullable und die
   *   Route liefert die volle Zeile).
   * - Nur ein tatsächlich nicht gelieferter Wert (`undefined`, z. B.
   *   ältere Aufrufer/Ersatz-Server) wird durch den übergebenen
   *   Listenstand-Wert ersetzt.
   */
  ladeEintrag(id: string): Promise<{
    config: string | null
    name?: string | null
    description?: string | null
  } | null>
  /**
   * Speichert den config eines Eintrags. `true` bedeutet: der Vorgang war
   * erfolgreich (der Serverstand enthält den config).
   */
  speichereConfig(id: string, config: string): Promise<boolean>
}

/** Das Ergebnis eines Haken-Vorgangs. */
export interface NachbearbeitetErgebnis {
  /** Wurde das Flag gespeichert? */
  ok: boolean
  /**
   * INT-000116: Wurde der Haken abgelehnt, weil der Eintrag zum Zeitpunkt
   * des Klicks unvollständig ist? Dann wurde kein Flag gespeichert und der
   * Eintrag bleibt als unvollständig markiert.
   */
  unvollstaendig: boolean
  /** Der gespeicherte config (nur bei `ok`). */
  config: string | null
  /** Meldung für den Anwender (nur bei `!ok`). */
  meldung: string | null
}

/**
 * Setzt den Haken „Nachbearbeitet“ für einen Eintrag.
 *
 * Der aktuelle Serverstand des Eintrags ist die Basis des gespeicherten
 * config: Dadurch werden zwischenzeitlich gespeicherte Formularänderungen
 * nicht überschrieben (der Haken wird über die Schreibkette ohnehin erst
 * nach einem laufenden Speichern ausgeführt). Ist der Serverstand nicht
 * lesbar, wird der übergebene Stand (Listenstand) verwendet.
 *
 * Ein nicht verwertbarer config (ungültiges JSON, JSON-Array/-String) wird
 * nicht überschrieben — das Flag kann dann nicht gespeichert werden, und
 * der Anwender wird informiert (kein Datenverlust).
 */
export async function setzeNachbearbeitetHaken(
  server: ItemServerZugriff,
  id: string,
  standConfig: string | null | undefined,
): Promise<NachbearbeitetErgebnis> {
  let basis: string | null | undefined = standConfig
  try {
    const serverStand = await server.ladeEintrag(id)
    if (serverStand) basis = serverStand.config
  } catch {
    // Der Serverstand ist nicht lesbar — der übergebene Stand wird verwendet.
  }
  return speichereNachbearbeitetFlag(server, id, basis)
}

/**
 * INT-000116: Die Angaben eines Eintrags, aus denen die Vollständigkeit beim
 * Haken-Klick bestimmt wird. `name` und `description` sind die Listenstand-
 * Werte (Ersatz, wenn der Serverstand sie nicht liefert).
 */
export interface NachbearbeitetPruefStand {
  name?: string | null
  description?: string | null
  config: string | null | undefined
}

/**
 * INT-000116: Setzt den Haken „Nachbearbeitet“ — aber nur, wenn der Eintrag
 * zum Zeitpunkt des Klicks vollständig ist.
 *
 * Ablauf:
 * 1. Der aktuelle Serverstand des Eintrags wird geladen (Name, Beschreibung
 *    und config — nicht lesbar: der übergebene Listenstand wird verwendet,
 *    wie beim bisherigen Haken-Vorgang).
 * 2. Der Stand wird mit der bestehenden INT-000113-Regel auf Vollständigkeit
 *    geprüft (`itemIstUnvollstaendig` — jedes leere Feld der Kategorie zählt;
 *    „Anleitung“ und das optionale Stufenfeld eines *-Merkmals zählen nicht).
 * 3. Unvollständig → es wird NICHTS gespeichert (`unvollstaendig: true`,
 *    `ok: false`): Der Eintrag bleibt bzw. ist sofort wieder als unvollständig
 *    markiert — Hinweis, Hervorhebung und das unausgewählte Ankreuzfeld
 *    bleiben sichtbar, auch nach dem Neuladen der Seite.
 * 4. Vollständig → wie bisher: Das Flag wird auf den aktuellen Serverstand
 *    gesetzt und gespeichert; Markierung und Haken verschwinden sofort und
 *    dauerhaft.
 */
export async function pruefeUndSetzeNachbearbeitetHaken(
  server: ItemServerZugriff,
  id: string,
  stand: NachbearbeitetPruefStand,
): Promise<NachbearbeitetErgebnis> {
  let basis: { name: string | null; description: string | null; config: string | null } = {
    name: stand.name ?? null,
    description: stand.description ?? null,
    config: stand.config ?? null,
  }
  try {
    const serverStand = await server.ladeEintrag(id)
    if (serverStand) {
      basis = {
        // INT-000116-Nachbesserung: Ein gelieferter Serverwert ist immer
        // maßgeblich — auch explizit `null` (= „das Feld ist auf dem Server
        // leer“). Nur ein tatsächlich nicht gelieferter Wert (`undefined`)
        // wird durch den Listenstand ersetzt. Ein `??`-Merge würde ein
        // geliefertes `null` wie „nicht geliefert“ behandeln und an dessen
        // Stelle einen ggf. veralteten Listenstand-Wert setzen — die Prüfung
        // wäre dann nicht mehr auf dem aktuellen Serverstand (der Eintrag
        // wäre z. B. nur wegen der geleerten Beschreibung unvollständig,
        // würde aber anhand der alten Listen-Beschreibung als vollständig
        // durchgehen).
        name: serverStand.name !== undefined ? serverStand.name : basis.name,
        description:
          serverStand.description !== undefined ? serverStand.description : basis.description,
        config: serverStand.config,
      }
    }
  } catch {
    // Der Serverstand ist nicht lesbar — der übergebene Stand wird verwendet.
  }
  if (itemIstUnvollstaendig({ name: basis.name, description: basis.description, config: basis.config })) {
    // Kein Speichern: der Eintrag bleibt als unvollständig markiert.
    return { ok: false, unvollstaendig: true, config: null, meldung: MELDUNG_NACHBEARBEITET_UNVOLLSTAENDIG }
  }
  return speichereNachbearbeitetFlag(server, id, basis.config)
}

/**
 * Setzt das Flag „Nachbearbeitet“ auf dem übergebenen Stand und speichert den
 * config (gemeinsamer Kern von `setzeNachbearbeitetHaken` und
 * `pruefeUndSetzeNachbearbeitetHaken`).
 */
async function speichereNachbearbeitetFlag(
  server: ItemServerZugriff,
  id: string,
  basis: string | null | undefined,
): Promise<NachbearbeitetErgebnis> {
  if (!itemNachbearbeitetSetzbar(basis)) {
    return {
      ok: false,
      unvollstaendig: false,
      config: null,
      meldung: `${MELDUNG_NACHBEARBEITET} — die gespeicherten Daten des Eintrags sind ungültig`,
    }
  }
  const config = itemNachbearbeitetSetzen(basis, true)
  let ok = false
  try {
    ok = await server.speichereConfig(id, config)
  } catch {
    ok = false
  }
  if (!ok) return { ok: false, unvollstaendig: false, config: null, meldung: MELDUNG_NACHBEARBEITET }
  return { ok: true, unvollstaendig: false, config, meldung: null }
}

/**
 * INT-000113 (SF-000033): Das Flag „Nachbearbeitet“ beim Nachladen der Liste.
 *
 * Ein Listen-Nachladen (GET der Items) kann einen älteren Server-Schnappschuss
 * liefern, der das inzwischen gespeicherte Flag „Nachbearbeitet“ noch nicht
 * enthält. Ein solcher Schnappschuss darf das Flag nicht zurücksetzen — die
 * Markierung würde sonst wiederkehren, obwohl der Eintrag nachbearbeitet ist
 * (Verstoß gegen Entscheidung 3 und Abnahmekriterium 4).
 *
 * Das Flag wird deshalb monoton behandelt: Ein bereits erfolgreich
 * gespeichertes Flag bleibt erhalten, und der config des Eintrags wird um das
 * Flag ergänzt (der übrige Inhalt des Serverstands bleibt unverändert).
 */
export function itemNachbearbeitetFlagMergen(
  config: string | null | undefined,
  flagGespeichert: boolean,
): string | null | undefined {
  if (!flagGespeichert) return config
  if (readItemNachbearbeitet(config)) return config
  const roh = config ?? ''
  const gemergt = itemNachbearbeitetSetzen(roh, true)
  // Ein nicht verwertbarer Bestand bleibt unverändert (kein Datenverlust) —
  // das Flag lässt sich dort nicht setzen.
  if (gemergt === roh) return config
  return gemergt
}

/** Ein Eintrag der Item-Liste (für das Nachladen). */
export interface ItemListenEintrag {
  id: string
  config: string | null | undefined
}

/**
 * Das Ergebnis des Nachladens der Item-Liste: die anzuzeigenden Einträge und
 * die gemerkten Flags „Nachbearbeitet“ je Eintrag.
 */
export interface ItemListenAnwendung {
  /** Die Einträge der Liste (mit dem ggf. ergänzten Flag). */
  eintraege: ItemListenEintrag[]
  /** Die Flags je Eintrag (monoton: einmal gesetzt, immer gesetzt). */
  flags: Record<string, boolean>
}

/**
 * Wendet einen Serverstand der Item-Liste auf den lokalen Stand an.
 *
 * Für jeden Eintrag gilt: Das Flag „Nachbearbeitet“ ist gesetzt, wenn der
 * Serverstand es enthält ODER wenn es lokal erfolgreich gespeichert wurde. Der
 * config des Eintrags wird um das Flag ergänzt, damit die Markierung und der
 * Haken nicht wiederkehren (der Rest des Serverstands bleibt unverändert).
 */
export function itemNachbearbeitetListeAnwenden(
  serverEintraege: ItemListenEintrag[],
  gespeicherteFlags: Record<string, boolean>,
): ItemListenAnwendung {
  const flags: Record<string, boolean> = {}
  const eintraege = serverEintraege.map(entry => {
    const lokalFlag = gespeicherteFlags[entry.id] === true
    const serverFlag = readItemNachbearbeitet(entry.config)
    flags[entry.id] = serverFlag || lokalFlag
    return { ...entry, config: itemNachbearbeitetFlagMergen(entry.config, lokalFlag) }
  })
  return { eintraege, flags }
}

/** Die Antwort des Servers auf einen Speichervorgang. */
export interface ItemSpeichernAntwort {
  /** War der Vorgang erfolgreich (`res.ok`)? */
  ok: boolean
  /** Der HTTP-Status (für die Meldung an den Anwender). */
  status?: number
}

/** Das Ergebnis eines Speichervorgangs im Formular. */
export interface ItemSpeichernErgebnis {
  /** Wurde gespeichert? Nur dann wird das Formular geschlossen. */
  ok: boolean
  /** Meldung an den Anwender (nur wenn `ok` false). */
  meldung: string | null
  /** Der HTTP-Status des Fehlers (falls vorhanden). */
  status: number | null
}

/**
 * Führt einen Speichervorgang aus und wertet ihn aus.
 *
 * Ein abgelehnter Request (Netzwerkabbruch) und ein HTTP-Fehlerstatus werden
 * gleich behandelt: Das Ergebnis meldet den Fehler, das Formular bleibt offen
 * (die Eingabe geht nicht verloren, der Vorgang kann wiederholt werden). Nur
 * ein erfolgreiches Speichern schließt das Formular.
 */
export async function itemSpeichernAusfuehren(
  speichern: () => Promise<ItemSpeichernAntwort>,
): Promise<ItemSpeichernErgebnis> {
  let antwort: ItemSpeichernAntwort
  try {
    antwort = await speichern()
  } catch {
    // Der Server ist nicht erreichbar — der Vorgang ist fehlgeschlagen.
    return { ok: false, meldung: MELDUNG_ITEM_SPEICHERN, status: null }
  }
  if (antwort.ok) return { ok: true, meldung: null, status: null }
  const status = typeof antwort.status === 'number' ? antwort.status : null
  return {
    ok: false,
    meldung: status !== null ? `${MELDUNG_ITEM_SPEICHERN} (HTTP ${status})` : MELDUNG_ITEM_SPEICHERN,
    status,
  }
}
