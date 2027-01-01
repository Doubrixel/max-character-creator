/**
 * INT-000113 (SF-000033): Aufbau des config-JSONs eines Items aus dem
 * Formularzustand — als reine Funktion im Shared-Bereich.
 *
 * Vorher baute die View (ItemsView) das config-Objekt beim Speichern selbst
 * auf. Für INT-000113 ist das problematisch geworden: Das Flag
 * „Nachbearbeitet“ (config-Schlüssel `nachbearbeitet`) muss jedes Speichern
 * überstehen — der config wird dabei vollständig neu aufgebaut. Mit der
 * Auslagerung in eine reine, testbare Funktion ist die Regel
 * „Markierung/Flag übersteht das Formular-Speichern“ automatisiert prüfbar.
 *
 * Der Aufbau ist unverändert gegenüber der bisherigen View-Logik
 * (INT-000105 bis INT-000111): nur gesetzte Werte werden gespeichert, die
 * Reihenfolge der Parameterfelder folgt der Kategorie.
 */

import {
  DEFAULT_ITEM_KATEGORIE,
  ITEM_MAX_ATTRIBUTE_AKTIV,
  itemHatAttributePanel,
  itemHatMindestattributePanel,
  itemMerkmale,
  itemParameterFelder,
  itemWaffenartPflicht,
  isItemWaffenartKey,
} from './itemKategorien'
import { ITEM_NACHBEARBEITET_KEY, readItemNachbearbeitet } from './itemVollstaendigkeit'

/** Der Zustand des Items-Formulars beim Speichern. */
export interface ItemFormularZustand {
  /** Gewählte Kategorie (config-Schlüssel `kategorie`). */
  kategorie: string
  /** Gewählte Waffenart (nur bei den Waffenkategorien). */
  waffenart: string | null
  /** Gewählte Verfügbarkeitsstufe (leer = keine gewählt). */
  verfuegbarkeit: string
  /** Die Textwerte der Parameterfelder (Schlüssel = config-Schlüssel). */
  felder: Record<string, string>
  /** Aktive Attribut-Kürzel (nur Waffen). */
  attributAktiv: string[]
  /** Aktive Mindestattribute (alle Kategorien außer „Gegenstand“). */
  mindestAttributAktiv: string[]
  /** Die Modifikator-Werte der Mindestattribute. */
  mindestAttributWerte: Record<string, string>
  /** Gewählte Komplexitätsstufe (leer = keine gewählt). */
  komplexitaetsStufe: string | null
  /** Zusatzschalter „Anleitung“ (zählt nicht als Leerzustand). */
  komplexitaetAnleitung: boolean
  /** Gewählte Merkmale (Namen der Kategorie). */
  merkmalAktiv: string[]
  /** Die Stufen der gewählten *-Merkmale (optional). */
  merkmalStufen: Record<string, string>
  /**
   * INT-000113: Ist das Flag „Nachbearbeitet“ des bearbeiteten Eintrags
   * gesetzt? Es wird beim Speichern übernommen, damit die Markierung nicht
   * verloren geht.
   */
  nachbearbeitet: boolean
}

/**
 * Baut das config-JSON eines Items aus dem Formularzustand. Nur gesetzte
 * Werte werden gespeichert; das Flag „Nachbearbeitet“ wird übernommen, wenn
 * es für den bearbeiteten Eintrag gesetzt war.
 */
export function bautItemConfig(zustand: ItemFormularZustand): Record<string, unknown> {
  const config: Record<string, unknown> = { kategorie: zustand.kategorie }

  // Reine Zusatzangabe — nur eine gültige Waffenart wird gespeichert.
  if (
    itemWaffenartPflicht(zustand.kategorie) &&
    isItemWaffenartKey(zustand.kategorie, zustand.waffenart)
  ) {
    config.waffenart = zustand.waffenart
  }

  if (zustand.verfuegbarkeit) config.verfuegbarkeit = zustand.verfuegbarkeit

  for (const feld of itemParameterFelder(zustand.kategorie)) {
    // „komplexitaet" kommt aus dem Stufen-Panel, nicht aus einem Textfeld.
    if (feld.stufenPanel) continue
    const value = (zustand.felder[feld.key] ?? '').trim()
    if (value) config[feld.key] = value
  }

  // Stufe und „Anleitung"-Schalter aus dem Stufen-Panel.
  if (zustand.komplexitaetsStufe) config.komplexitaet = zustand.komplexitaetsStufe
  if (zustand.komplexitaetAnleitung) config.komplexitaetAnleitung = true

  // „Attribute" als reine Ankreuzauswahl — nur die aktiven Kürzel.
  if (itemHatAttributePanel(zustand.kategorie)) {
    const attribute = zustand.attributAktiv.slice(0, ITEM_MAX_ATTRIBUTE_AKTIV)
    if (attribute.length > 0) config.attribute = attribute
  }

  // Mindestattribute: Panel für alle Kategorien außer „Gegenstand“.
  if (itemHatMindestattributePanel(zustand.kategorie)) {
    const mindestattribute: Record<string, string> = {}
    for (const key of zustand.mindestAttributAktiv) {
      const value = (zustand.mindestAttributWerte[key] ?? '').trim()
      if (value) mindestattribute[key] = value
    }
    if (Object.keys(mindestattribute).length > 0) config.mindestattribute = mindestattribute
  }

  if (zustand.kategorie !== DEFAULT_ITEM_KATEGORIE) {
    // Auswahl als Array der Merkmalsnamen (kanonische Reihenfolge der
    // Kategorieliste, je Name höchstens einmal); Stufen als `merkmalStufen`.
    const auswahl = itemMerkmale(zustand.kategorie)
      .filter(d => zustand.merkmalAktiv.includes(d.name))
      .map(d => d.name)
    if (auswahl.length > 0) {
      config.merkmale = auswahl
      const stufen: Record<string, string> = {}
      for (const merkmalName of auswahl) {
        const stufe = (zustand.merkmalStufen[merkmalName] ?? '').trim()
        if (stufe) stufen[merkmalName] = stufe
      }
      if (Object.keys(stufen).length > 0) config.merkmalStufen = stufen
    }
  }

  // INT-000113: Das Flag „Nachbearbeitet“ übersteht jedes Speichern.
  if (zustand.nachbearbeitet) config[ITEM_NACHBEARBEITET_KEY] = true

  return config
}

/**
 * INT-000113: Das beim Speichern zu übernehmende Flag „Nachbearbeitet“.
 *
 * Das Flag gehört zum Eintrag, nicht zum Formular: Es wird beim Öffnen des
 * Formulars in den Formularzustand geladen, kann aber während des offenen
 * Formulars auf der Listenkarte gesetzt werden (der Haken liegt neben der
 * Karte). Deshalb wird beim Speichern der aktuelle Stand des bearbeiteten
 * Eintrags mitgelesen: Ist das Flag dort gesetzt,
 * wird es übernommen — das Flag kann beim Speichern also nicht verloren gehen.
 * Das Flag wird nie entfernt (es ist dauerhaft), deshalb genügt die
 * ODER-Verknüpfung aller Quellen.
 *
 * Die Quellen:
 * - `formularFlag`: der Formularzustand (beim Öffnen des Formulars geladen).
 * - `standConfig`: der config des Eintrags (Server- oder Listenstand).
 * - `gespeichertesFlag`: das zuletzt erfolgreich gespeicherte Flag des
 *   Eintrags (Haken-Vorgang) — es liegt auch dann vor, wenn der Serverstand
 *   noch nicht wieder gelesen wurde.
 */
export function itemNachbearbeitetFlag(
  standConfig: string | null | undefined,
  formularFlag: boolean,
  gespeichertesFlag = false,
): boolean {
  return formularFlag || gespeichertesFlag || readItemNachbearbeitet(standConfig)
}
