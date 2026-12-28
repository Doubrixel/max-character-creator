/**
 * INT-000113 (SF-000033): Markierung unvollständiger Items in der Bibliothek
 * → Items und der Haken „Nachbearbeitet“.
 *
 * Zwei Bausteine:
 * 1. Die Unvollständigkeitsregel — ein Eintrag ist unvollständig, wenn
 *    mindestens eines der Felder seiner Kategorie leer ist (Name, Waffenart,
 *    Verfügbarkeit, die Parameterfelder der Kategorie, Attribute,
 *    Mindestattribute, Merkmale, Beschreibung). Nicht gezählt werden der
 *    Zusatzschalter „Anleitung“ (boolescher Schalter ohne Leerzustand) und
 *    das optionale Stufenfeld eines *-Merkmals.
 * 2. Das Flag „Nachbearbeitet“ — es wird im config-JSON gespeichert
 *    (`nachbearbeitet: true`). Ist es gesetzt, zeigt der Eintrag weder
 *    Markierung noch Haken und die Markierung kehrt nicht wieder
 *    (auch nicht, wenn später ein Feld geleert wird).
 *
 * Die Regel ist eine reine Funktion über Name, Beschreibung und
 * config-JSON — damit ist sie je Kategorie direkt testbar und im Frontend
 * (Listenkarte) wie im Formular (Speichern) identisch nutzbar.
 */

import {
  ITEM_VERFUEGBARKEITSSTUFEN,
  itemHatAttributePanel,
  itemHatMindestattributePanel,
  itemMerkmale,
  itemParameterFelder,
  itemWaffenartPflicht,
  isItemKomplexitaetsStufeKey,
  isItemWaffenartKey,
  readItemAttributeKeys,
  readItemKategorie,
  readItemMerkmalAuswahl,
  readItemMindestattribute,
} from './itemKategorien'

/** Schlüssel des Flags „Nachbearbeitet" im config-JSON der Items. */
export const ITEM_NACHBEARBEITET_KEY = 'nachbearbeitet'

/** Sichtbarer Hinweistext auf der markierten Karte. */
export const ITEM_UNVOLLSTAENDIG_HINWEIS = 'unvollständig'

/** Beschriftung des Hakens auf der markierten Karte. */
export const ITEM_NACHBEARBEITET_LABEL = 'Nachbearbeitet'

/** Die Angaben eines Bibliothekseintrags, die die Vollständigkeit bestimmen. */
export interface ItemVollstaendigkeitsEingabe {
  /** Name des Eintrags (darf leer sein — z. B. beim Import ohne „Name:“). */
  name?: string | null
  /** Beschreibung des Eintrags (eigenes DB-Feld `description`). */
  description?: string | null
  /** Das config-JSON des Eintrags (Text). */
  config?: string | null
}

/** Liest das config-JSON defensiv; unlesbare Texte ergeben ein leeres Objekt. */
function configObjekt(config: string | null | undefined): Record<string, unknown> {
  if (!config) return {}
  try {
    const parsed = JSON.parse(config) as unknown
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>
    }
  } catch {
    // Altbestand ohne gültiges JSON: alle Felder gelten als leer.
  }
  return {}
}

/** Prüft, ob ein gespeicherter Wert ein nicht-leerer Text (oder eine Zahl) ist. */
function istTextGesetzt(value: unknown): boolean {
  if (typeof value === 'string') return value.trim() !== ''
  if (typeof value === 'number') return Number.isFinite(value)
  return false
}

/**
 * Liest das Flag „Nachbearbeitet“ aus dem config-JSON. Nur der exakte Wert
 * `true` gilt als gesetzt (defensiv gegenüber Altbeständen).
 */
export function readItemNachbearbeitet(config: string | null | undefined): boolean {
  return configObjekt(config)[ITEM_NACHBEARBEITET_KEY] === true
}

/**
 * Setzt bzw. entfernt das Flag „Nachbearbeitet“ im config-JSON und gibt den
 * neuen config-Text zurück. Alle übrigen Schlüssel bleiben unverändert —
 * die Markierung übersteht damit jedes Speichern im Formular (der config
 * wird dort neu aufgebaut). Ist der config-Text kein gültiges JSON-Objekt,
 * bleibt er unverändert (es geht kein Inhalt verloren).
 */
export function itemNachbearbeitetSetzen(
  config: string | null | undefined,
  nachbearbeitet: boolean,
): string {
  const roh = config ?? ''
  let objekt: Record<string, unknown> | null = null
  try {
    const parsed = JSON.parse(roh) as unknown
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      objekt = parsed as Record<string, unknown>
    }
  } catch {
    objekt = null
  }
  if (!objekt) {
    // Kein verwertbarer config-Text: nur das Flag setzen, sonst bleibt der
    // Bestand unverändert (kein Datenverlust durch das Umschreiben).
    return nachbearbeitet ? JSON.stringify({ [ITEM_NACHBEARBEITET_KEY]: true }) : roh
  }
  if (nachbearbeitet) objekt[ITEM_NACHBEARBEITET_KEY] = true
  else delete objekt[ITEM_NACHBEARBEITET_KEY]
  return JSON.stringify(objekt)
}

/**
 * Die Labels der Felder, die bei einem Eintrag leer sind (leer = unvollständig).
 * Reihenfolge: Name, Waffenart, Verfügbarkeit, Parameterfelder der Kategorie,
 * Attribute, Mindestattribute, Merkmale, Beschreibung.
 */
export function itemUnvollstaendigeFelder(eingabe: ItemVollstaendigkeitsEingabe): string[] {
  const fehlend: string[] = []
  const cfg = configObjekt(eingabe.config)
  const kategorie = readItemKategorie(eingabe.config)

  // Name — leer oder nur Leerzeichen.
  if (!istTextGesetzt(eingabe.name)) fehlend.push('Name')

  // Waffenart — nur bei den beiden Waffenkategorien (dort Pflicht).
  if (itemWaffenartPflicht(kategorie) && !isItemWaffenartKey(kategorie, cfg.waffenart)) {
    fehlend.push('Waffenart')
  }

  // Verfügbarkeit — genau eine der vier Stufen muss gewählt sein.
  const verfuegbarkeitStufe = ITEM_VERFUEGBARKEITSSTUFEN.find(s => s.key === cfg.verfuegbarkeit)
  if (!verfuegbarkeitStufe) fehlend.push('Verfügbarkeit')

  // Parameterfelder der Kategorie (Preis, Last, Härte, Komplexität, …).
  for (const feld of itemParameterFelder(kategorie)) {
    if (feld.stufenPanel) {
      // „Komplexität" ist ein Stufen-Panel: ohne Stufenwahl ist das Feld leer.
      if (!isItemKomplexitaetsStufeKey(cfg[feld.key])) fehlend.push(feld.label)
      continue
    }
    if (!istTextGesetzt(cfg[feld.key])) fehlend.push(feld.label)
  }

  // Attribute — nur bei Waffen (Panel mit Ankreuzauswahl).
  if (itemHatAttributePanel(kategorie) && readItemAttributeKeys(cfg.attribute).length === 0) {
    fehlend.push('Attribute')
  }

  // Mindestattribute — alle Kategorien außer „Gegenstand“.
  if (
    itemHatMindestattributePanel(kategorie) &&
    readItemMindestattribute(cfg.mindestattribute).aktiv.length === 0
  ) {
    fehlend.push('Mindestattribute')
  }

  // Merkmale — alle Kategorien außer „Gegenstand“.
  if (itemMerkmale(kategorie).length > 0 && readItemMerkmalAuswahl(cfg.merkmale).length === 0) {
    fehlend.push('Merkmale')
  }

  // Beschreibung — eigenes DB-Feld, optional, aber ohne Text = leer.
  if (!istTextGesetzt(eingabe.description)) fehlend.push('Beschreibung')

  return fehlend
}

/** Ist der Eintrag unvollständig (mindestens ein Feld seiner Kategorie leer)? */
export function itemIstUnvollstaendig(eingabe: ItemVollstaendigkeitsEingabe): boolean {
  return itemUnvollstaendigeFelder(eingabe).length > 0
}

/**
 * Zeigt die Karte die Markierung „unvollständig“ (mit Haken „Nachbearbeitet“)?
 * Die Markierung erscheint nur für unvollständige Einträge, deren Flag
 * „Nachbearbeitet“ nicht gesetzt ist — gesetzte Flags bleiben dauerhaft
 * (die Markierung kehrt nicht wieder).
 */
export function itemZeigeUnvollstaendigHinweis(eingabe: ItemVollstaendigkeitsEingabe): boolean {
  if (readItemNachbearbeitet(eingabe.config)) return false
  return itemIstUnvollstaendig(eingabe)
}
