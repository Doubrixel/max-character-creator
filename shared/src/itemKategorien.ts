/**
 * INT-000105 (SF-000032): Bibliothek → Items nach 5 Kategorien.
 *
 * Beim Anlegen eines Items wird zuerst die Kategorie bestimmt (Panel-Auswahl,
 * kein Dropdown); je nach Kategorie sind genau die gelisteten Parameter
 * ausfüllbar. Die Kategorien ersetzen das alte Typ-Dropdown vollständig
 * (Waffe/Rüstung/Zubehör/Verbrauchsgegenstand/Diverses entfallen).
 * Bestandseinträge (Heiltrank, Ration, Seil) werden als „Gegenstand"
 * übernommen — siehe ensureItemKategorieInConfig().
 *
 * Reihenfolge und Inhalte der Parameter bzw. Merkmale entsprechen wörtlich
 * dem Auftrag; offensichtliche Tippfehler wurden normalisiert
 * („Komlexität"→„Komplexität", „Mindestatribute"→„Mindestattribute",
 * „Entwaffnungsimunität"→„Entwaffnungsimmunität").
 */

export interface ItemKategorieDefinition {
  /** Stabiler Schlüssel für das config-JSON (kategorie). */
  key: string
  /** Singular-Bezeichnung wie im Auftrag (Kategorien-Panel, Formular). */
  label: string
  /** Plural-Bezeichnung für Listen-Gruppenüberschriften. */
  gruppe: string
}

export const ITEM_KATEGORIEN: readonly ItemKategorieDefinition[] = [
  { key: 'nahkampfwaffe', label: 'Nahkampfwaffe', gruppe: 'Nahkampfwaffen' },
  { key: 'fernkampfwaffe', label: 'Fernkampfwaffe', gruppe: 'Fernkampfwaffen' },
  { key: 'schild', label: 'Schild', gruppe: 'Schilde' },
  { key: 'ruestung', label: 'Rüstung', gruppe: 'Rüstungen' },
  { key: 'gegenstand', label: 'Gegenstand', gruppe: 'Gegenstände' },
]

export type ItemKategorieKey = (typeof ITEM_KATEGORIEN)[number]['key']

const ITEM_KATEGORIE_KEYS = new Set(ITEM_KATEGORIEN.map(k => k.key))

/** Kategorie ohne gespeicherte Angabe: Bestandsmigration auf „Gegenstand". */
export const DEFAULT_ITEM_KATEGORIE: ItemKategorieKey = 'gegenstand'

export function isItemKategorieKey(value: unknown): value is ItemKategorieKey {
  return typeof value === 'string' && ITEM_KATEGORIE_KEYS.has(value)
}

export function itemKategorieDefinition(
  key: string | null | undefined,
): ItemKategorieDefinition {
  return (
    ITEM_KATEGORIEN.find(k => k.key === key) ??
    ITEM_KATEGORIEN.find(k => k.key === DEFAULT_ITEM_KATEGORIE)!
  )
}

export function itemKategorieLabel(key: string | null | undefined): string {
  return itemKategorieDefinition(key).label
}

export function itemKategorieGruppe(key: string | null | undefined): string {
  return itemKategorieDefinition(key).gruppe
}

/** Die vier Verfügbarkeitsstufen — immer genau eine wählbar, keine freie Eingabe. */
export const ITEM_VERFUEGBARKEITSSTUFEN: readonly { key: string; label: string }[] = [
  { key: 'dorf', label: 'Dorf' },
  { key: 'kleinstadt', label: 'Kleinstadt' },
  { key: 'grossstadt', label: 'Großstadt' },
  { key: 'metropole', label: 'Metropole' },
]

export function itemVerfuegbarkeitLabel(key: string | null | undefined): string {
  return ITEM_VERFUEGBARKEITSSTUFEN.find(s => s.key === key)?.label ?? ''
}

export interface ItemParameterFeld {
  /** Schlüssel im config-JSON. */
  key: string
  /** Beschriftung wie im Auftrag. */
  label: string
  placeholder?: string
}

const feld = (key: string, label: string, placeholder?: string): ItemParameterFeld => ({
  key,
  label,
  ...(placeholder ? { placeholder } : {}),
})

const FELD_PREIS = feld('preis', 'Preis', 'z. B. 25')
const FELD_LAST = feld('last', 'Last', 'z. B. 2')
const FELD_HAERTE = feld('haerte', 'Härte', 'z. B. 6')
const FELD_KOMPLEXITAET = feld('komplexitaet', 'Komplexität', 'z. B. 3')
const FELD_SCHADEN = feld('schaden', 'Schaden', 'z. B. 1W6+2')
const FELD_WAFFENGESCHWINDIGKEIT = feld('waffengeschwindigkeit', 'Waffengeschwindigkeit', 'z. B. 5')
const FELD_REICHWEITE = feld('reichweite', 'Reichweite', 'z. B. 50/100/200')
const FELD_VERTEIDIGUNG = feld('verteidigung', 'Verteidigung', 'z. B. 3')
const FELD_SCHADENSREDUKTION = feld('schadensreduktion', 'Schadensreduktion', 'z. B. 2')
const FELD_BEHINDERUNG = feld('behinderung', 'Behinderung', 'z. B. 1')
const FELD_TICK_ZUSCHLAG = feld('tickZuschlag', 'Tick-Zuschlag', 'z. B. 2')

/**
 * Parameterfelder je Kategorie in der Reihenfolge des Auftrags — ohne die
 * Panels „Verfügbarkeit" (immer an Position 2, nach dem Kategorie-Panel),
 * „Attribute", „Mindestattribute" und „Merkmale", die die View als eigene
 * Panels rendert. Genau diese Felder erscheinen je Kategorie; keine Felder
 * fremder Kategorien.
 */
const PARAMETER_FELDER: Record<ItemKategorieKey, readonly ItemParameterFeld[]> = {
  nahkampfwaffe: [
    FELD_PREIS, FELD_LAST, FELD_HAERTE, FELD_KOMPLEXITAET,
    FELD_SCHADEN, FELD_WAFFENGESCHWINDIGKEIT,
  ],
  fernkampfwaffe: [
    FELD_PREIS, FELD_LAST, FELD_HAERTE, FELD_KOMPLEXITAET,
    FELD_SCHADEN, FELD_WAFFENGESCHWINDIGKEIT, FELD_REICHWEITE,
  ],
  schild: [
    FELD_PREIS, FELD_LAST, FELD_HAERTE, FELD_KOMPLEXITAET,
    FELD_VERTEIDIGUNG, FELD_BEHINDERUNG, FELD_TICK_ZUSCHLAG,
  ],
  ruestung: [
    FELD_PREIS, FELD_LAST, FELD_HAERTE, FELD_KOMPLEXITAET,
    FELD_VERTEIDIGUNG, FELD_SCHADENSREDUKTION, FELD_BEHINDERUNG, FELD_TICK_ZUSCHLAG,
  ],
  gegenstand: [FELD_PREIS, FELD_LAST, FELD_HAERTE, FELD_KOMPLEXITAET],
}

export function itemParameterFelder(kategorie: string | null | undefined): readonly ItemParameterFeld[] {
  return isItemKategorieKey(kategorie) ? PARAMETER_FELDER[kategorie] : []
}

export interface ItemMerkmalDefinition {
  name: string
  /** *-Merkmale sind mehrfach wählbar; übrige einfach an-/abwählbar. */
  mehrfach: boolean
}

const merkmal = (name: string, mehrfach = false): ItemMerkmalDefinition => ({ name, mehrfach })

/**
 * Merkmale je Kategorie wie im Auftrag gelistet; „Gegenstand" bietet keine
 * Merkmale an.
 */
const MERKMALE: Record<Exclude<ItemKategorieKey, 'gegenstand'>, readonly ItemMerkmalDefinition[]> = {
  ruestung: [
    merkmal('Gehärtet'), merkmal('Primitiv'), merkmal('Stabil'),
    merkmal('Standfestigkeit'), merkmal('Wattiert'),
  ],
  schild: [
    merkmal('Deckung'), merkmal('Defensiv', true), merkmal('Dornen'),
    merkmal('Gehärtet'), merkmal('Schildwall'),
  ],
  nahkampfwaffe: [
    merkmal('Ablenkend', true), merkmal('Defensiv', true), merkmal('Doppelwaffe'),
    merkmal('Durchdringung', true), merkmal('Entwaffnend', true),
    merkmal('Entwaffnungsimmunität'), merkmal('Entwaffnungsschutz', true),
    merkmal('Exakt', true), merkmal('Freihändig'), merkmal('Improvisiert'),
    merkmal('Kletterhilfe'), merkmal('Kritisch', true), merkmal('Lange Waffe'),
    merkmal('Paarwaffe'), merkmal('Parierwaffe'), merkmal('Primitiv'),
    merkmal('Reiterwaffe', true), merkmal('Scharf', true), merkmal('Stumpf'),
    merkmal('Teilbar'), merkmal('Umklammern'), merkmal('Unhandlich'),
    merkmal('Unauffällig'), merkmal('Vielseitig'), merkmal('Wuchtig'),
    merkmal('Wurffähig'), merkmal('Zweihändig'),
  ],
  fernkampfwaffe: [
    merkmal('Durchdringung', true), merkmal('Exakt', true), merkmal('Ferndistanz'),
    merkmal('Improvisiert'), merkmal('Kletterhilfe'), merkmal('Kritisch', true),
    merkmal('Nahkampftauglich'), merkmal('Primitiv'), merkmal('Reiterwaffe', true),
    merkmal('Rückkehrend'), merkmal('Scharf', true), merkmal('Stumpf'),
    merkmal('Teilbar'), merkmal('Treffsicher'), merkmal('Unhandlich'),
    merkmal('Unauffällig'), merkmal('Wuchtig'), merkmal('Zweihändig'),
  ],
}

export function itemMerkmale(kategorie: string | null | undefined): readonly ItemMerkmalDefinition[] {
  return isItemKategorieKey(kategorie) && kategorie !== 'gegenstand' ? MERKMALE[kategorie] : []
}

/**
 * Panel-Sichtbarkeit je Kategorie wie im Auftrag gelistet (Rework INT-000105):
 * „Attribute" nur für die beiden Waffenkategorien; „Mindestattribute" für
 * Nahkampfwaffe, Fernkampfwaffe, Schild und Rüstung; nur „Gegenstand" bietet
 * keine der beiden Panels an.
 */
export function itemHatAttributePanel(kategorie: string | null | undefined): boolean {
  return kategorie === 'nahkampfwaffe' || kategorie === 'fernkampfwaffe'
}

export function itemHatMindestattributePanel(kategorie: string | null | undefined): boolean {
  return (
    kategorie === 'nahkampfwaffe' || kategorie === 'fernkampfwaffe' ||
    kategorie === 'schild' || kategorie === 'ruestung'
  )
}

/**
 * Stellt sicher, dass ein Item-config-JSON einen kategorie-Schlüssel trägt.
 * Fehlt er (Altbestand vor INT-000105), wird „gegenstand" ergänzt und alle
 * übrigen Schlüssel unverändert erhalten — es gehen keine Bestandsdaten
 * verloren. Ungültiges JSON bzw. Nicht-Objekte bleiben unangetastet.
 * Gibt den (ggf. unveränderten) config-Text zurück; `null`/leer ergibt ein
 * frisches `{ kategorie: "gegenstand" }`.
 */
export function ensureItemKategorieInConfig(
  config: string | null | undefined,
): string {
  if (config === null || config === undefined || config === '') {
    return JSON.stringify({ kategorie: DEFAULT_ITEM_KATEGORIE })
  }
  let parsed: unknown
  try {
    parsed = JSON.parse(config)
  } catch {
    return config
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return config
  }
  const obj = parsed as Record<string, unknown>
  if (typeof obj.kategorie === 'string' && obj.kategorie !== '') {
    return config
  }
  return JSON.stringify({ kategorie: DEFAULT_ITEM_KATEGORIE, ...obj })
}

/**
 * Liest die Kategorie aus einem Item-config-JSON; fehlt sie, zählt der
 * Eintrag als „Gegenstand" (Bestandsmuster). Validiert, dass der gespeicherte
 * Wert zu den 5 Kategorien gehört.
 */
export function readItemKategorie(config: string | null | undefined): ItemKategorieKey {
  if (!config) return DEFAULT_ITEM_KATEGORIE
  try {
    const parsed = JSON.parse(config) as Record<string, unknown> | null
    const kategorie = parsed?.kategorie
    return isItemKategorieKey(kategorie) ? kategorie : DEFAULT_ITEM_KATEGORIE
  } catch {
    return DEFAULT_ITEM_KATEGORIE
  }
}
