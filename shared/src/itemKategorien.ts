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
 *
 * INT-000106 (Auftraggeber-Rückmeldung zu SF-000032): drei Verfeinerungen —
 * 1. Das Panel „Attribute" ist eine reine Ankreuzauswahl ohne Modifikator-
 *    Textfeld (das Textfeld gibt es nur bei „Mindestattribute"); gespeichert
 *    werden nur die aktiven Kürzel (readItemAttributeKeys).
 * 2. „Komplexität" ist kein freies Textfeld mehr, sondern ein Stufen-Panel im
 *    Stil des Verfügbarkeits-Panels: genau eine der Stufen Ungelernt, Geselle,
 *    Fachmann, Meister (jede Wahl ersetzt die vorherige), plus der unabhängige
 *    Zusatzschalter „Anleitung" (ITEM_KOMPLEXITAET_ANLEITUNG_KEY), der mit
 *    jeder Stufe kombinierbar ist. Das Panel steht bei allen 5 Kategorien an
 *    der Auftragsposition (in jeder Liste direkt nach „Härte") — die Liste
 *    markiert die Position über das `stufenPanel`-Flag, die View rendert dort
 *    das Panel statt eines Textfelds.
 * 3. Das Merkmale-Panel ist ein Raster mit etwa 5 Elementen pro Zeile;
 *    *-Merkmale sind weiterhin mehrfach wählbar, jede Instanz erhält ein
 *    eigenes, optionales Textfeld (freier Vermerk/Wert) — gespeichert als
 *    `merkmalTexte` (readItemMerkmalTexte), index-glatt mit der Instanzzahl
 *    in `merkmale`.
 *
 * INT-000109 (Auftraggeber-Rückmeldung zu SF-000032): Das Stufenfeld eines
 * *-Merkmals steht jetzt rechts neben dem Merkmal in derselben Zeile und
 * nimmt ausschließlich die Ziffern 1–5 entgegen; beim Verlassen des Feldes
 * oder mit Enter wird die Ziffer in die römische Ziffer (I, II, III, IV, V)
 * umgewandelt und dem Merkmalsnamen angehängt (z. B. „Defensiv II"). Abwählen
 * setzt Name und Eingabe zurück. Gespeichert wird der umgewandelte Wert in
 * `merkmalStufen`; Altbestände mit Ziffern-Angabe werden beim Lesen in die
 * römische Darstellung überführt (readItemMerkmalStufenAngezeigt), Werte
 * außerhalb von 1–5 bleiben unverändert erhalten.
 *
 * INT-000107 (Auftraggeber-Rückmeldung zu SF-000032): zwei weitere
 * Verfeinerungen des Items-Formulars —
 * 1. Das Panel „Attribute" übernimmt das Layout des Mindestattribute-Panels
 *    (gleiche Zellgrößen und gleiche Anordnung der 10 Checkboxen); es bleibt
 *    eine reine Ankreuzauswahl ohne Textfelder (rein Ansichtssache der View,
 *    hier keine Datenlogik).
 * 2. *-Merkmale sind normale Checkboxen wie alle übrigen Merkmale (anklicken
 *    = wählen, erneut anklicken = abwählen); der Instanz-Mechanismus
 *    („+ hinzufügen"-Buttons, Chips mit „×", „Vermerk (Instanz n)"-Textfelder)
 *    entfällt. Beim Ankreuzen erscheint stattdessen hinter der Checkbox — in
 *    derselben Zeile — ein Textfeld für die gewünschte Stufe (frei, optional,
 *    nicht berechnet; Abwählen leert es). Die Mehrfach-Wahl eines *-Merkmals
 *    drückt sich künftig über seine Stufe aus.
 *    Speicherformat: `merkmale` ist ein Array der gewählten Merkmalsnamen
 *    (je Name höchstens einmal; readItemMerkmalAuswahl), `merkmalStufen` ein
 *    Record Name → Stufe mit nur nicht-leeren Einträgen (readItemMerkmal-
 *    Stufen). Altbestand im Instanz-Format (Instanz-Zahlen in `merkmale`,
 *    Instanz-Texte in `merkmalTexte`) wird defensiv gelesen: erstes
 *    Vorkommen als angekreuzt mit dessen Stufe — kein Migrationsauftrag.
 *
 * INT-000110 (Auftraggeber-Rückmeldung zu SF-000032): Das Panel „Waffenart"
 * steht direkt unter dem Kategorie-Panel (vor „Name *") und ist eine reine
 * Zusatzangabe: bei Nahkampfwaffe stehen Hiebwaffen, Kettenwaffen,
 * Klingenwaffen, Raufen, Stangenwaffen zur Auswahl, bei Fernkampfwaffe
 * Schusswaffen und Wurfwaffen (jeweils als Panel-Auswahl mit Radios). Für
 * beide Waffenkategorien ist die Waffenart Pflicht; Schild, Rüstung und
 * Gegenstand zeigen das Panel nicht. Gespeichert wird sie als `waffenart`
 * (stabiler Schlüssel je Option, itemWaffenarten/itemWaffenartLabel); sie
 * verändert weder Parameter noch Attribute/Mindestattribute/Merkmale und
 * nimmt an keiner Charakterberechnung teil.
 */

import { ATTRIBUTE_KEYS, type AttributeKey } from './attributes'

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

/**
 * INT-000106: Komplexität als Stufen-Panel im Stil des Verfügbarkeits-Panels.
 * Die ersten vier Optionen verhalten sich wie eine Radio-Gruppe: genau eine
 * Stufe ist gewählt, eine neue Wahl ersetzt die vorherige, keine freie Text-/
 * Zahleneingabe. „Anleitung" (ITEM_KOMPLEXITAET_ANLEITUNG_KEY) ist ein
 * zusätzlicher, unabhängiger Schalter: jederzeit extra ein-/ausschaltbar und
 * mit jeder der vier Stufen kombinierbar; allein ersetzt er keine Stufenwahl.
 * Gespeichert wird die Stufe als `komplexitaet` (einer der vier Keys bzw.
 * absent, wenn nichts gewählt ist) und der Schalter als boolesches
 * `komplexitaetAnleitung: true` (absent = aus).
 */
export const ITEM_KOMPLEXITAETSSTUFEN: readonly { key: string; label: string }[] = [
  { key: 'ungelernt', label: 'Ungelernt' },
  { key: 'geselle', label: 'Geselle' },
  { key: 'fachmann', label: 'Fachmann' },
  { key: 'meister', label: 'Meister' },
]

/** Schlüssel des unabhängigen Zusatzschalters „Anleitung" im Stufen-Panel. */
export const ITEM_KOMPLEXITAET_ANLEITUNG_KEY = 'anleitung'

const ITEM_KOMPLEXITAETSSTUFEN_KEYS = new Set(ITEM_KOMPLEXITAETSSTUFEN.map(s => s.key))

export function isItemKomplexitaetsStufeKey(value: unknown): value is string {
  return typeof value === 'string' && ITEM_KOMPLEXITAETSSTUFEN_KEYS.has(value)
}

export function itemKomplexitaetsStufeLabel(key: string | null | undefined): string {
  return ITEM_KOMPLEXITAETSSTUFEN.find(s => s.key === key)?.label ?? ''
}

/**
 * Liest die gespeicherte Komplexitätsstufe aus dem config-JSON. Werte, die
 * keiner der vier Stufen entsprechen (u. a. Freitext/„3" aus dem Format vor
 * INT-000106), ergeben null — das Panel startet dann ohne Vorauswahl; es
 * gehen keine Bestandsdaten verloren (Seed-Items haben leere Komplexität).
 */
export function readItemKomplexitaetsStufe(value: unknown): string | null {
  return isItemKomplexitaetsStufeKey(value) ? value : null
}

/**
 * INT-000110 (SF-000032): Waffenart — reine Zusatzangabe der beiden
 * Waffenkategorien. Das Panel steht direkt unter dem Kategorie-Panel (vor
 * „Name *"), ist eine Panel-Auswahl mit Radios (kein Dropdown, kein Textfeld)
 * und für Nahkampfwaffe/Fernkampfwaffe Pflicht; Schild, Rüstung und Gegenstand
 * bieten es nicht an (das Panel erscheint dort weder sichtbar noch im DOM).
 *
 * Gespeichert wird die Waffenart als `waffenart` im config-JSON mit einem
 * stabilen Schlüssel je Option (z. B. `klingenwaffen`); angezeigt wird sie
 * über das Label-Mapping analog der Verfügbarkeits-/Komplexitätsstufen.
 * Die Waffenart beeinflusst weder Parameter noch Attribute/Mindestattribute/
 * Merkmale und nimmt an keiner Charakterberechnung teil.
 */
export interface ItemWaffenartDefinition {
  /** Stabiler Schlüssel für das config-JSON (waffenart). */
  key: string
  /** Beschriftung wie im Auftrag. */
  label: string
}

/**
 * Waffenarten je Kategorie in der Reihenfolge des Auftraggebers:
 * Nahkampfwaffe → Hiebwaffen, Kettenwaffen, Klingenwaffen, Raufen,
 * Stangenwaffen; Fernkampfwaffe → Schusswaffen, Wurfwaffen.
 */
export const ITEM_WAFFENARTEN: Partial<
  Record<ItemKategorieKey, readonly ItemWaffenartDefinition[]>
> = {
  nahkampfwaffe: [
    { key: 'hiebwaffen', label: 'Hiebwaffen' },
    { key: 'kettenwaffen', label: 'Kettenwaffen' },
    { key: 'klingenwaffen', label: 'Klingenwaffen' },
    { key: 'raufen', label: 'Raufen' },
    { key: 'stangenwaffen', label: 'Stangenwaffen' },
  ],
  fernkampfwaffe: [
    { key: 'schusswaffen', label: 'Schusswaffen' },
    { key: 'wurffwaffen', label: 'Wurfwaffen' },
  ],
}

/**
 * Die für die Kategorie gültigen Waffenarten (leer für Kategorien ohne
 * Waffenart — Schild, Rüstung, Gegenstand und „keine Kategorie").
 */
export function itemWaffenarten(
  kategorie: string | null | undefined,
): readonly ItemWaffenartDefinition[] {
  if (!isItemKategorieKey(kategorie)) return []
  return ITEM_WAFFENARTEN[kategorie] ?? []
}

/**
 * Pflicht-Feld: nur die beiden Waffenkategorien verlangen eine Waffenart.
 */
export function itemWaffenartPflicht(kategorie: string | null | undefined): boolean {
  return itemWaffenarten(kategorie).length > 0
}

/**
 * Prüft, ob ein gespeicherter Wert eine in der Kategorie gültige Waffenart
 * ist — für den Kategoriewechsel (ungültige Auswahl wird zurückgesetzt) und
 * für das defensive Lesen beim Bearbeiten.
 */
export function isItemWaffenartKey(
  kategorie: string | null | undefined,
  value: unknown,
): value is string {
  return typeof value === 'string' && itemWaffenarten(kategorie).some(w => w.key === value)
}

/**
 * Liest die gespeicherte Waffenart defensiv: nur ein für die Kategorie
 * gültiger Key wird übernommen, sonst `null` (das Formular startet dann ohne
 * Vorauswahl; die Pflicht greift erst beim Speichern).
 */
export function readItemWaffenart(
  kategorie: string | null | undefined,
  value: unknown,
): string | null {
  return isItemWaffenartKey(kategorie, value) ? value : null
}

/** Anzeige-Label der Waffenart (leer, wenn keine gültige Waffenart vorliegt). */
export function itemWaffenartLabel(
  kategorie: string | null | undefined,
  value: unknown,
): string {
  if (!isItemWaffenartKey(kategorie, value)) return ''
  return itemWaffenarten(kategorie).find(w => w.key === value)?.label ?? ''
}

export interface ItemParameterFeld {
  /** Schlüssel im config-JSON. */
  key: string
  /** Beschriftung wie im Auftrag. */
  label: string
  placeholder?: string
  /**
   * INT-000106: Das Feld ist als Stufen-Panel umgesetzt (nur „Komplexität"),
   * nicht als freies Textfeld — die View rendert an dieser Listenposition das
   * Panel und speichert die Werte aus dem Panel (nicht aus einem Textfeld).
   */
  stufenPanel?: boolean
}

const feld = (key: string, label: string, placeholder?: string): ItemParameterFeld => ({
  key,
  label,
  ...(placeholder ? { placeholder } : {}),
})

const FELD_PREIS = feld('preis', 'Preis', 'z. B. 25')
const FELD_LAST = feld('last', 'Last', 'z. B. 2')
const FELD_HAERTE = feld('haerte', 'Härte', 'z. B. 6')
/** INT-000106: Positionsmarke des Komplexitäts-Stufen-Panel (nach „Härte"). */
const FELD_KOMPLEXITAET: ItemParameterFeld = {
  key: 'komplexitaet',
  label: 'Komplexität',
  stufenPanel: true,
}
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
 * fremder Kategorien. Der Eintrag „komplexitaet" (INT-000106) steht als
 * Positionsmarke des Stufen-Panels in jeder Liste direkt nach „Härte" und
 * wird von der View als Panel statt als Textfeld gerendert.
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

/** Höchstzahl gleichzeitig aktiver Attribute je Attribut-Panel (INT-000105). */
export const ITEM_MAX_ATTRIBUTE_AKTIV = 2

/**
 * INT-000106: Das Panel „Attribute" ist eine reine Ankreuzauswahl — gespeichert
 * werden nur die aktiven Attribut-Kürzel als Array (z. B. ["MUT", "KRA"]).
 * Altbestände im Format vor INT-000106 (Record aus Kürzel → Modifikator-Text,
 * nur nicht-leere Texte wurden gespeichert) werden beim Lesen auf die Kürzel
 * abgebildet, damit keine Auswahl verloren geht. Unbekannte Kürzel entfallen
 * (die Panel-Checkboxen kennen genau die 10 Systemattribute), die
 * Max-2-Grenze bleibt auch beim Lesen bestehen; die Ausgabe folgt der
 * kanonischen Reihenfolge der ATTRIBUTE_KEYS.
 */
export function readItemAttributeKeys(value: unknown): AttributeKey[] {
  const gefunden = new Set<string>()
  if (Array.isArray(value)) {
    for (const eintrag of value) {
      if (typeof eintrag === 'string') gefunden.add(eintrag)
    }
  } else if (value && typeof value === 'object') {
    // Altbestand vor INT-000106: Kürzel mit nicht-leerem Modifikator-Text
    // galten als angekreuzt.
    for (const [key, eintrag] of Object.entries(value as Record<string, unknown>)) {
      if (typeof eintrag === 'string' && eintrag !== '') gefunden.add(key)
    }
  }
  return ATTRIBUTE_KEYS.filter(key => gefunden.has(key)).slice(0, ITEM_MAX_ATTRIBUTE_AKTIV)
}

/**
 * INT-000112 (SF-000033): Liest die aktiven Attribut-Kürzel in der
 * Speicherreihenfolge. Der Item-Import übernimmt die Reihenfolge der
 * Quelldatei (z. B. „BEW+INT“ → „GEW, INT“), die Anzeige im Detailbereich
 * folgt dieser Reihenfolge. Unbekannte Kürzel und Dubletten entfallen, die
 * Max-2-Grenze bleibt bestehen. Altbestände im Record-Format (vor
 * INT-000106) werden wie bei `readItemAttributeKeys` gelesen (dort folgt die
 * Ausgabe der kanonischen Reihenfolge).
 */
export function readItemAttributeKeysInSpeicherReihenfolge(value: unknown): AttributeKey[] {
  if (!Array.isArray(value)) return readItemAttributeKeys(value)
  const gefunden: AttributeKey[] = []
  for (const eintrag of value) {
    if (typeof eintrag !== 'string') continue
    if (!(ATTRIBUTE_KEYS as readonly string[]).includes(eintrag)) continue
    const key = eintrag as AttributeKey
    if (gefunden.includes(key)) continue
    gefunden.push(key)
    if (gefunden.length >= ITEM_MAX_ATTRIBUTE_AKTIV) break
  }
  return gefunden
}

/**
 * Liest „Mindestattribute" (Checkbox mit Modifikator-Textfeld — unverändert
 * zur Umsetzung in INT-000106): nur Kürzel mit nicht-leerem Text gelten als
 * aktiv; die Max-2-Grenze bleibt auch beim Lesen bestehen; die Ausgabe folgt
 * der kanonischen Reihenfolge der ATTRIBUTE_KEYS. Die Textfeld-Werte werden
 * mitgeliefert, damit das Bearbeiten die Werte vollständig lädt.
 */
export function readItemMindestattribute(value: unknown): {
  aktiv: AttributeKey[]
  werte: Record<string, string>
} {
  const gespeichert: Record<string, string> = {}
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    for (const [key, eintrag] of Object.entries(value as Record<string, unknown>)) {
      if (typeof eintrag === 'string' && eintrag !== '') gespeichert[key] = eintrag
    }
  }
  const aktiv: AttributeKey[] = []
  const werte: Record<string, string> = {}
  for (const key of ATTRIBUTE_KEYS) {
    if (aktiv.length >= ITEM_MAX_ATTRIBUTE_AKTIV) break
    if (gespeichert[key] !== undefined) {
      aktiv.push(key)
      werte[key] = gespeichert[key]!
    }
  }
  return { aktiv, werte }
}

/**
 * INT-000106: Optionale Textfeld-Werte der *-Merkmal-Instanzen (freier,
 * nicht berechneter Vermerk/Wert). Gespeichert als `merkmalTexte`: Record aus
 * Merkmalname → Array der Instanz-Texte, index-glatt mit der Instanzzahl im
 * Record `merkmale`; Einträge ohne nicht-leeren Text werden nicht gespeichert.
 * Beim Lesen werden die Arrays auf die Instanzzahl gestutzt bzw. mit leeren
 * Texten aufgefüllt; Namen ohne gültige Instanzzahl oder ohne nicht-leeren
 * Text entfallen.
 */
export function readItemMerkmalTexte(
  value: unknown,
  anzahlen: Record<string, number>,
): Record<string, string[]> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {}
  const result: Record<string, string[]> = {}
  for (const [name, eintraege] of Object.entries(value as Record<string, unknown>)) {
    const anzahl = anzahlen[name]
    if (typeof anzahl !== 'number' || !Number.isFinite(anzahl) || anzahl < 1) continue
    if (!Array.isArray(eintraege)) continue
    const anzahlGanz = Math.floor(anzahl)
    const texte: string[] = []
    for (let i = 0; i < anzahlGanz; i++) {
      const eintrag = eintraege[i]
      texte.push(typeof eintrag === 'string' ? eintrag : '')
    }
    if (texte.some(t => t !== '')) result[name] = texte
  }
  return result
}

/**
 * INT-000107: Merkmale-Auswahl im config-JSON — neues Format ist ein Array
 * der gewählten Merkmalsnamen (einfache und *-Merkmale, je Name höchstens
 * einmal; die frühere Mehrfach-Instanz-Wahl drückt sich über die Stufe aus).
 * Altbestand im INT-000105/INT-000106-Format (Record Name → Instanz-Zahl ≥ 1
 * bzw. `true`) wird defensiv gelesen: jedes genannte Merkmal gilt als
 * einmal angekreuzt, mehrere Instanzen kollabieren zu einer Auswahl — das
 * Formular schlägt beim Laden nie fehl. Nicht-Strings und leere Namen
 * entfallen; die Rückgabe enthält keine Duplikate (Reihenfolge des ersten
 * Vorkommens).
 */
export function readItemMerkmalAuswahl(value: unknown): string[] {
  const gefunden = new Set<string>()
  if (Array.isArray(value)) {
    for (const eintrag of value) {
      if (typeof eintrag === 'string' && eintrag !== '') gefunden.add(eintrag)
    }
  } else if (value && typeof value === 'object') {
    for (const [name, eintrag] of Object.entries(value as Record<string, unknown>)) {
      if (typeof eintrag === 'number' && Number.isFinite(eintrag) && eintrag >= 1) {
        gefunden.add(name)
      } else if (eintrag === true) {
        gefunden.add(name)
      }
    }
  }
  return [...gefunden]
}

/**
 * INT-000107: Stufen der gewählten *-Merkmale — neues Format `merkmalStufen`
 * (Record Name → freier, optionaler Stufen-Text; beim Speichern werden nur
 * nicht-leere Einträge abgelegt). Altbestand im INT-000106-Format
 * (`merkmalTexte`, Record Name → Array der Instanz-Texte) wird defensiv
 * gelesen: der erste nicht-leere Text gilt als Stufe, mehrere Instanzen
 * kollabieren („erstes Vorkommen als angekreuzt mit Stufe übernehmen").
 * Namen ohne nicht-leeren Text entfallen; Einträge des neuen Formats haben
 * Vorrang vor dem Altbestand.
 */
export function readItemMerkmalStufen(
  stufenValue: unknown,
  legacyTexteValue?: unknown,
): Record<string, string> {
  const result: Record<string, string> = {}
  const leseStufen = (value: unknown) => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return
    for (const [name, eintrag] of Object.entries(value as Record<string, unknown>)) {
      if (typeof eintrag === 'string' && eintrag !== '') result[name] = eintrag
    }
  }
  const leseLegacyTexte = (value: unknown) => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return
    for (const [name, eintraege] of Object.entries(value as Record<string, unknown>)) {
      if (result[name] !== undefined || !Array.isArray(eintraege)) continue
      const erster = eintraege.find(t => typeof t === 'string' && t !== '')
      if (erster !== undefined) result[name] = erster
    }
  }
  leseStufen(stufenValue)
  leseLegacyTexte(legacyTexteValue)
  return result
}

/**
 * INT-000109: Stufen der *-Merkmale — erlaubt sind ausschließlich die
 * Ziffern 1 bis 5. Beim Verlassen des Stufenfeldes oder mit Enter wird die
 * eingegebene Ziffer in die römische Ziffer (I, II, III, IV, V) umgewandelt
 * und dem Merkmalsnamen angehängt (z. B. „Defensiv II").
 *
 * Gespeichert wird der umgewandelte Wert (römische Ziffer) im Record
 * `merkmalStufen` (Name → Wert). Altbestände mit Ziffern-Angabe (z. B. „2")
 * werden beim Lesen in die römische Darstellung überführt; Werte außerhalb
 * von 1–5 (z. B. freie Texte aus INT-000107/108) bleiben unverändert
 * erhalten und gehen nicht verloren.
 */
export const ITEM_MERKMAL_STUFEN_ZIFFERN: readonly string[] = ['1', '2', '3', '4', '5']

/** Römische Ziffern zu den Stufen 1–5 (Index = Stufenziffer). */
export const ITEM_MERKMAL_STUFEN_ROEMISCH: readonly string[] = ['', 'I', 'II', 'III', 'IV', 'V']

/** Prüft, ob ein Wert eine einzelne erlaubte Stufenziffer (1–5) ist. */
export function isItemMerkmalStufeZiffer(value: unknown): value is string {
  return typeof value === 'string' && ITEM_MERKMAL_STUFEN_ZIFFERN.includes(value)
}

/**
 * Wandelt eine erlaubte Stufenziffer (1–5) in die römische Ziffer um
 * (1→I, 2→II, 3→III, 4→IV, 5→V). Unerlaubte Werte ergeben einen leeren
 * String (es wird nichts umgewandelt und nichts gespeichert).
 */
export function itemMerkmalStufeRoemisch(ziffer: string): string {
  const index = ITEM_MERKMAL_STUFEN_ZIFFERN.indexOf(ziffer)
  return index >= 0 ? ITEM_MERKMAL_STUFEN_ROEMISCH[index + 1] : ''
}

/**
 * Nimmt eine Eingabe in das Stufenfeld an: ausschließlich eine einzelne
 * Ziffer 1–5. Buchstaben, „0“, „6“–„9“ und sonstige Zeichen werden
 * abgewiesen (Rückgabe `null` — der Feldinhalt bleibt unverändert); eine
 * mehrstellige Zahl (z. B. „12“) setzt das Feld auf leer zurück (Rückgabe
 * `''` — im Feld steht nie eine mehrstellige Zahl); ein leeres Feld
 * (Löschen des Inhalts) ist zulässig (Rückgabe `''`).
 */
export function itemMerkmalStufeEingabeWert(value: string): string | null {
  if (value === '') return ''
  if (isItemMerkmalStufeZiffer(value)) return value
  if (/^[0-9]{2,}$/.test(value)) return ''
  return null
}

/**
 * Normalisiert einen gespeicherten Stufenwert für die Anzeige: Ziffern 1–5
 * werden in die römische Ziffer umgewandelt, alle anderen Werte (z. B. „abc"
 * oder „12" aus INT-000107/108) bleiben unverändert — es geht kein
 * Bestandswert verloren.
 */
export function readItemMerkmalStufeAnzeige(value: string): string {
  return isItemMerkmalStufeZiffer(value) ? itemMerkmalStufeRoemisch(value) : value
}

/**
 * INT-000109: Liest die Stufen der gewählten *-Merkmale in der Darstellung
 * der Oberfläche — wie `readItemMerkmalStufen`, aber mit umgewandelten
 * Ziffern-Stufen (Altbestand „2" → „II"). Werte außerhalb von 1–5 bleiben
 * unverändert.
 */
export function readItemMerkmalStufenAngezeigt(
  stufenValue: unknown,
  legacyTexteValue?: unknown,
): Record<string, string> {
  const roh = readItemMerkmalStufen(stufenValue, legacyTexteValue)
  const result: Record<string, string> = {}
  for (const [name, wert] of Object.entries(roh)) result[name] = readItemMerkmalStufeAnzeige(wert)
  return result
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
