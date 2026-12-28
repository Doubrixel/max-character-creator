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
 * Die Bausteine liegen bewusst im Shared-Bereich, damit die Reihenfolge
 * automatisiert prüfbar ist (siehe
 * `backend/src/items/item-nachbearbeitet-ablauf.test.ts`).
 */

import { itemNachbearbeitetSetzen, itemNachbearbeitetSetzbar } from './itemVollstaendigkeit'

/** Meldung an den Anwender, wenn der Haken nicht gespeichert werden konnte. */
export const MELDUNG_NACHBEARBEITET = 'Der Haken „Nachbearbeitet" konnte nicht gespeichert werden'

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
   */
  ladeEintrag(id: string): Promise<{ config: string | null } | null>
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
  if (!itemNachbearbeitetSetzbar(basis)) {
    return {
      ok: false,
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
  if (!ok) return { ok: false, config: null, meldung: MELDUNG_NACHBEARBEITET }
  return { ok: true, config, meldung: null }
}
