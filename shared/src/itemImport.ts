/**
 * INT-000112 (SF-000033): Import von Gegenständen aus einer Textdatei in die
 * Bibliothek → Items.
 *
 * Das Format ist blockweise: Eine Zeile, die genau einem der fünf
 * Kategorie-Labels entspricht (Nahkampfwaffe, Fernkampfwaffe, Schild, Rüstung,
 * Gegenstand), beginnt einen Block; der Block endet vor der nächsten solchen
 * Zeile bzw. am Dateiende. Innerhalb des Blocks stehen Zeilen der Form
 * „Label: Wert“.
 *
 * Grundsätze der Zuordnung (verbindliche Auftraggeber-Entscheidungen):
 * - Jeder Block wird ein eigener Bibliothekseintrag; die Kopfzeile bestimmt
 *   die Kategorie.
 * - Unbekannte oder ungültige Angaben werden NICHT übernommen (das Feld
 *   bleibt leer) und in der Meldungsliste genannt; der Eintrag wird trotzdem
 *   angelegt. Es wird nichts halb angelegt und nichts abgebrochen.
 * - Übersprungen wird ausschließlich, wenn der Name (getrimmt, ohne
 *   Groß-/Kleinschreibung) bereits in der Bibliothek existiert.
 * - Ein Block ohne Zeile „Name:“ wird trotzdem angelegt (leerer Name).
 *
 * Der Parser ist rein (kein Netzzugriff, kein Zustand) und deshalb direkt
 * automatisiert testbar; die Duplikaterkennung und das Anlegen der Einträge
 * passieren im Frontend (Muster des Reiters „Stärken“).
 *
 * INT-000115 (SF-000033): Markdown-Fettformatierung wird toleriert. Vor der
 * Block-Erkennung und der Feldzuordnung werden `**`-Fettmarker aus jeder
 * Zeile entfernt — „**Nahkampfwaffe**“ ist damit dieselbe Kopfzeile wie
 * „Nahkampfwaffe“, „**Name:** Khopesh“ ergibt Label „Name“ und Wert
 * „Khopesh“. Nur `**`-Paare werden entfernt; ein einzeln stehendes `*`
 * bleibt erhalten (z. B. „Teilbar(*)“). Keine weitere Markdown-Syntax wird
 * interpretiert (keine `#`-Überschriften, kein `*kursiv*`, keine
 * Listenpunkte). Nachgestellte doppelte Leerzeichen (Markdown-Zeilenumbruch)
 * sind durch das bestehende Trimming abgedeckt.
 */

import { ATTRIBUTE_KEYS, type AttributeKey } from './attributes'
import {
  ITEM_KATEGORIEN,
  ITEM_KOMPLEXITAETSSTUFEN,
  ITEM_MAX_ATTRIBUTE_AKTIV,
  itemHatAttributePanel,
  itemHatMindestattributePanel,
  itemKategorieDefinition,
  itemMerkmale,
  itemMerkmalStufeRoemisch,
  itemParameterFelder,
  itemWaffenarten,
  type ItemKategorieKey,
} from './itemKategorien'

/** Eine einzelne Meldung des Imports (Name des Eintrags + Grund). */
export interface ItemImportMeldung {
  /** Name des betroffenen Eintrags (leer, wenn es keinen gibt). */
  name: string
  /** Grund der Meldung. */
  grund: string
}

/** Ein aus der Datei gelesener Gegenstandsblock. */
export interface ItemImportBlock {
  /** Kategorie aus der Kopfzeile des Blocks. */
  kategorie: ItemKategorieKey
  /** Name (bereinigt: ohne hochgestellte Ziffern); leer, wenn nicht vorhanden. */
  name: string
  /** Das config-JSON des anzulegenden Eintrags. */
  config: Record<string, unknown>
  /** Meldungen zu diesem Block (unbekannte/ungültige Angaben). */
  meldungen: ItemImportMeldung[]
}

/** Ergebnis des Parsens einer Importdatei. */
export interface ItemImportParseErgebnis {
  /** Die erkannten Blöcke in Dateireihenfolge. */
  bloecke: ItemImportBlock[]
  /** Meldungen ohne Blockbezug (z. B. Text vor der ersten Kopfzeile). */
  meldungen: ItemImportMeldung[]
}

/** Plan eines Importlaufs: was wird angelegt, was wird übersprungen. */
export interface ItemImportPlan {
  /** Blöcke, die angelegt werden sollen. */
  importieren: ItemImportBlock[]
  /** Blöcke, die wegen eines bereits vorhandenen Namens übersprungen werden. */
  ueberspringen: { name: string; grund: string; block: ItemImportBlock }[]
  /**
   * Blöcke, deren Name im laufenden Import bereits behandet wurde (Dublette
   * innerhalb derselben Datei). Sie werden weder angelegt noch gezählt,
   * aber gemeldet — es entsteht keine Dublette in der Bibliothek.
   */
  doppelt: { name: string; grund: string; block: ItemImportBlock }[]
}

/** Meldungstext eines übersprungenen Eintrags (exakt so in der Liste). */
export const ITEM_IMPORT_UEBERSPRUNGEN_GRUND = 'übersprungen: Name existiert bereits'

/* ------------------------------------------------------------------ */
/* Stammdaten                                                           */
/* ------------------------------------------------------------------ */

/**
 * Kategorie-Label (klein geschrieben) → Kategorie-Schlüssel.
 *
 * Bewusst als `Map`: Ein einfaches Objektliteral würde geerbte Eigenschaften
 * von `Object.prototype` (z. B. „constructor“, „__proto__“) als Treffer
 * liefern — eine Dateizeile „constructor“ würde dann fälschlich als
 * Kategorie-Kopfzeile gelten.
 */
const KATEGORIE_NACH_LABEL = new Map<string, ItemKategorieKey>()
for (const kategorie of ITEM_KATEGORIEN) {
  KATEGORIE_NACH_LABEL.set(kategorie.label.toLowerCase(), kategorie.key)
}

/**
 * Label (klein geschrieben) → config-Schlüssel der Parameterfelder. Die
 * Labels sind über alle Kategorien hinweg eindeutig; „Komplexität“ liegt in
 * jeder Kategorie vor und wird gesondert behandelt (Stufen-Panel).
 * Siehe `KATEGORIE_NACH_LABEL` — auch hier kein Objektliteral.
 */
const PARAMETER_KEY_LABEL = new Map<string, string>()
for (const kategorie of ITEM_KATEGORIEN) {
  for (const feld of itemParameterFelder(kategorie.key)) {
    const label = feld.label.toLowerCase()
    if (!PARAMETER_KEY_LABEL.has(label)) PARAMETER_KEY_LABEL.set(label, feld.key)
  }
}

/** Kürzel, die nicht dem App-Schema entsprechen, werden auf dieses abgebildet. */
const ATTRIBUT_ALIASE = new Map<string, AttributeKey>([
  ['BEW', 'GEW'],
  ['STÄ', 'KRA'],
])

/** Kurzform der Komplexitätsstufen → config-Schlüssel. */
const KOMPLEXITAET_KUERZEL = new Map<string, string>([
  ['U', 'ungelernt'],
  ['G', 'geselle'],
  ['F', 'fachmann'],
  ['M', 'meister'],
])

/* ------------------------------------------------------------------ */
/* Kleine Helfer                                                        */
/* ------------------------------------------------------------------ */

/** Kürzt einen Text auf eine Höchstlänge (mit Auslassungspunkten). */
function kuerzen(text: string, max: number): string {
  return text.length <= max ? text : `${text.slice(0, max - 1)}…`
}

/**
 * Entfernt hochgestellte Ziffern (und hochgestellte Zeichen allgemein) aus
 * einem Namen — „Khopesh⁵“ wird zu „Khopesh“.
 */
export function itemImportNameBereinigen(wert: string): string {
  return wert.replace(/[\u00B2\u00B3\u00B9\u2070-\u209F]/g, '').trim()
}

/**
 * Erkennt die Kategorie-Kopfzeile einer Zeile (getrimmt, ohne
 * Groß-/Kleinschreibung). Liefert `null`, wenn die Zeile keine Kopfzeile ist.
 */
export function itemImportKategorieVonZeile(zeile: string): ItemKategorieKey | null {
  return KATEGORIE_NACH_LABEL.get(zeile.trim().toLowerCase()) ?? null
}

/**
 * INT-000115 (SF-000033): Entfernt Markdown-Fettmarker aus einer Zeile.
 *
 * Es werden ausschließlich die beiden Sterne eines Fett-Markers (`**`)
 * entfernt — bei „**Nahkampfwaffe**“ (Kopfzeile), „**Name:** Khopesh“
 * (Label-Präfix) und „Merkmale: **Scharf** 2“ (reiner Wertanteil) gleicher-
 * maßen. Ein einzeln stehendes `*` bleibt unverändert, damit Werte wie
 * „Teilbar(*)“ nicht verfälscht werden. Keine weitere Markdown-Syntax wird
 * interpretiert (keine `#`-Überschriften, kein `*kursiv*`, keine Listenpunkte).
 */
export function itemImportFettmarkerEntfernen(zeile: string): string {
  return zeile.replace(/\*\*/g, '')
}

/** Bildet ein Attribut-Kürzel (inkl. „BEW“/„STÄ“) auf das App-Schema ab. */
function attributKeyAusToken(token: string): AttributeKey | null {
  const norm = token.trim().toUpperCase()
  const alias = ATTRIBUT_ALIASE.get(norm)
  if (alias) return alias
  if ((ATTRIBUTE_KEYS as readonly string[]).includes(norm)) return norm as AttributeKey
  return null
}

/** Ermittelt den config-Schlüssel der Komplexitätsstufe (oder `null`). */
function komplexitaetKey(wert: string): string | null {
  const norm = wert.trim().toUpperCase()
  const kuerzel = KOMPLEXITAET_KUERZEL.get(norm)
  if (kuerzel) return kuerzel
  const ausgeschrieben = ITEM_KOMPLEXITAETSSTUFEN.find(
    s => s.label.toUpperCase() === wert.trim().toUpperCase() || s.key.toUpperCase() === norm,
  )
  return ausgeschrieben ? ausgeschrieben.key : null
}

/**
 * INT-000115 (Annahme A2): Ein allein stehendes „–“ (En-Dash) oder „-“ in
 * einem wörtlichen Textfeld bedeutet „keine Angabe“ — das Feld bleibt leer
 * und es gibt keine Meldung (konsistent zu den bereits entschiedenen
 * „–“-Regeln bei Merkmalen und Mindestattributen). Allein stehende
 * Minuszeichen innerhalb von Werten (z. B. „1W6-1“) bleiben unverändert.
 *
 * Betrifft genau die Parameter-Textfelder (Preis, Last, Härte, Schaden,
 * Waffengeschwindigkeit, Reichweite, Verteidigung, Schadensreduktion,
 * Behinderung, Tick-Zuschlag); „Komplexität“ ist das einzige Parameterfeld
 * ohne wörtlichen Textwert (Stufen-Panel) — dort gilt die bestehende
 * Unbekannt-Meldung.
 */
function istKeineAngabeTextfeld(key: string, wert: string): boolean {
  if (key === 'komplexitaet') return false
  return wert === '–' || wert === '-'
}

/* ------------------------------------------------------------------ */
/* Parser                                                               */
/* ------------------------------------------------------------------ */

interface RawBlock {
  kategorie: ItemKategorieKey
  zeilen: string[]
}

/**
 * Liest eine Importdatei und liefert die erkannten Blöcke samt Meldungen.
 * Der Parser bricht nie ab: Unbekanntes wird gemeldet, nicht übernommen.
 */
export function parseItemImport(text: string): ItemImportParseErgebnis {
  const zeilen = text.split(/\r?\n/)
  const rawBloecke: RawBlock[] = []
  const vorspann: string[] = []
  let aktuell: RawBlock | null = null

  for (const rohZeile of zeilen) {
    // INT-000115: Markdown-Fettmarker (`**`) werden vor der Block-Erkennung
    // und der Feldzuordnung entfernt — gleichermaßen für Kategorie-Kopfzeilen,
    // Label-Präfixe und reine Wertanteile.
    const zeile = itemImportFettmarkerEntfernen(rohZeile)
    const kategorie = itemImportKategorieVonZeile(zeile)
    if (kategorie) {
      aktuell = { kategorie, zeilen: [] }
      rawBloecke.push(aktuell)
      continue
    }
    if (aktuell) aktuell.zeilen.push(zeile)
    else vorspann.push(zeile)
  }

  const meldungen: ItemImportMeldung[] = []
  const vorspannText = vorspann.map(z => z.trim()).filter(z => z !== '').join(' ')
  if (vorspannText !== '') {
    meldungen.push({
      name: '',
      grund:
        `Nicht als Gegenstand erkannt (keine Kategorie-Zeile) und daher nicht importiert: ` +
        `„${kuerzen(vorspannText, 120)}"`,
    })
  }

  const bloecke = rawBloecke.map(block => parseItemImportBlock(block))

  if (bloecke.length === 0 && meldungen.length === 0) {
    meldungen.push({
      name: '',
      grund: 'Die Datei enthält keine Gegenstände (keine Kategorie-Zeile gefunden).',
    })
  }

  return { bloecke, meldungen }
}

/** Liest einen einzelnen Block (Kopfzeile + „Label: Wert“-Zeilen). */
function parseItemImportBlock(raw: RawBlock): ItemImportBlock {
  const kategorie = raw.kategorie
  const kategorieLabel = itemKategorieDefinition(kategorie).label
  const hinweise: string[] = []

  // 1. Zeilen einsammeln (Leerzeilen werden ignoriert).
  const werte = new Map<string, string>()
  const labels = new Map<string, string>()
  for (const zeile of raw.zeilen) {
    const getrimmt = zeile.trim()
    if (getrimmt === '') continue
    const trenner = getrimmt.indexOf(':')
    if (trenner < 0) {
      hinweise.push(`Zeile „${kuerzen(getrimmt, 60)}" konnte keinem Feld zugeordnet werden.`)
      continue
    }
    const labelOriginal = getrimmt.slice(0, trenner).trim()
    const label = labelOriginal.toLowerCase()
    const wert = getrimmt.slice(trenner + 1).trim()
    if (label === '') {
      hinweise.push(`Zeile „${kuerzen(getrimmt, 60)}" konnte keinem Feld zugeordnet werden.`)
      continue
    }
    if (werte.has(label)) {
      hinweise.push(`Feld „${labelOriginal}" kommt mehrfach vor — es wurde der erste Wert übernommen.`)
      continue
    }
    werte.set(label, wert)
    labels.set(label, labelOriginal)
  }

  const config: Record<string, unknown> = { kategorie }

  // 2. Name (hochgestellte Ziffern werden entfernt).
  let name = ''
  const nameWert = werte.get('name')
  if (nameWert !== undefined) {
    name = itemImportNameBereinigen(nameWert)
  }
  if (name === '') {
    hinweise.push('Name fehlt — der Eintrag wird ohne Namen angelegt.')
  }

  // 3. Waffenkategorie → Waffenart (nur bei den beiden Waffenkategorien).
  const waffenarten = itemWaffenarten(kategorie)
  const waffenWert = werte.get('waffenkategorie')
  if (waffenarten.length > 0) {
    if (waffenWert === undefined) {
      hinweise.push('Waffenkategorie fehlt — die Waffenart bleibt leer.')
    } else {
      const treffer = waffenarten.find(w => w.label.toLowerCase() === waffenWert.toLowerCase())
      if (treffer) {
        config.waffenart = treffer.key
      } else {
        hinweise.push(
          `Waffenkategorie „${waffenWert}" ist für die Kategorie „${kategorieLabel}" ungültig — ` +
          `die Waffenart bleibt leer.`,
        )
      }
    }
  } else if (waffenWert !== undefined) {
    hinweise.push(
      `„${labels.get('waffenkategorie')}" gehört nicht zur Kategorie „${kategorieLabel}" — ` +
      `der Wert wird nicht gespeichert.`,
    )
  }

  // 4. Parameterfelder (je Kategorie genau die dort gelisteten).
  const erlaubteFelder = itemParameterFelder(kategorie).map(feld => feld.key)
  for (const [label, wert] of werte) {
    if (label === 'name' || label === 'waffenkategorie') continue
    if (label === 'attribute' || label === 'mindestattribute' || label === 'merkmale') continue
    const key = PARAMETER_KEY_LABEL.get(label)
    const labelOriginal = labels.get(label) ?? label
    if (key === undefined) {
      hinweise.push(`Unbekanntes Feld „${labelOriginal}" — der Wert wird nicht gespeichert.`)
      continue
    }
    if (key === 'komplexitaet') {
      const stufe = komplexitaetKey(wert)
      if (stufe) {
        config.komplexitaet = stufe
      } else {
        hinweise.push(`Komplexität „${wert}" ist unbekannt — das Feld bleibt leer.`)
      }
      continue
    }
    if (!erlaubteFelder.includes(key)) {
      hinweise.push(
        `„${labelOriginal}" gehört nicht zur Kategorie „${kategorieLabel}" — der Wert wird nicht gespeichert.`,
      )
      continue
    }
    // INT-000115 (Annahme A2): Ein allein stehendes „–“ oder „-“ bedeutet
    // „keine Angabe“ — das Feld bleibt leer, ohne Meldung.
    if (wert !== '' && !istKeineAngabeTextfeld(key, wert)) config[key] = wert
  }

  // 5. Attribute (nur bei den beiden Waffenkategorien).
  const attributWert = werte.get('attribute')
  if (attributWert !== undefined) {
    if (!itemHatAttributePanel(kategorie)) {
      hinweise.push(
        `„${labels.get('attribute')}" gehört nicht zur Kategorie „${kategorieLabel}" — ` +
        `der Wert wird nicht gespeichert.`,
      )
    } else {
      const attribute: AttributeKey[] = []
      const tokens = attributWert.split(/[+,]/).map(t => t.trim()).filter(t => t !== '')
      for (const token of tokens) {
        const key = attributKeyAusToken(token)
        if (!key) {
          hinweise.push(`Unbekanntes Attribut-Kürzel „${token}" — nicht übernommen.`)
          continue
        }
        if (attribute.includes(key)) {
          hinweise.push(`Attribut „${key}" kommt mehrfach vor — nicht erneut übernommen.`)
          continue
        }
        if (attribute.length >= ITEM_MAX_ATTRIBUTE_AKTIV) {
          hinweise.push(
            `Weiteres Attribut „${key}" nicht übernommen — es sind höchstens ` +
            `${ITEM_MAX_ATTRIBUTE_AKTIV} Attribute möglich.`,
          )
          continue
        }
        attribute.push(key)
      }
      if (attribute.length > 0) config.attribute = attribute
    }
  }

  // 6. Mindestattribute (alle Kategorien außer „Gegenstand“).
  const mindestWert = werte.get('mindestattribute')
  if (mindestWert !== undefined) {
    if (!itemHatMindestattributePanel(kategorie)) {
      hinweise.push(
        `„${labels.get('mindestattribute')}" gehört nicht zur Kategorie „${kategorieLabel}" — ` +
        `der Wert wird nicht gespeichert.`,
      )
    } else {
      const mindestattribute: Record<string, string> = {}
      const eintraege = mindestWert.split(',').map(t => t.trim()).filter(t => t !== '')
      for (const eintrag of eintraege) {
        const treffer = /^(.+?)\s+(\S+)$/.exec(eintrag)
        if (!treffer) {
          hinweise.push(`Mindestattribut „${eintrag}" konnte nicht gelesen werden — nicht übernommen.`)
          continue
        }
        const key = attributKeyAusToken(treffer[1])
        if (!key) {
          hinweise.push(`Unbekanntes Attribut-Kürzel „${treffer[1]}" — nicht übernommen.`)
          continue
        }
        if (Object.prototype.hasOwnProperty.call(mindestattribute, key)) {
          hinweise.push(`Mindestattribut „${key}" kommt mehrfach vor — nicht erneut übernommen.`)
          continue
        }
        if (Object.keys(mindestattribute).length >= ITEM_MAX_ATTRIBUTE_AKTIV) {
          hinweise.push(
            `Weiteres Mindestattribut „${key}" nicht übernommen — es sind höchstens ` +
            `${ITEM_MAX_ATTRIBUTE_AKTIV} Mindestattribute möglich.`,
          )
          continue
        }
        mindestattribute[key] = treffer[2]
      }
      if (Object.keys(mindestattribute).length > 0) config.mindestattribute = mindestattribute
    }
  }

  // 7. Merkmale (alle Kategorien außer „Gegenstand“).
  const merkmalWert = werte.get('merkmale')
  if (merkmalWert !== undefined) {
    const merkmalDefs = itemMerkmale(kategorie)
    if (merkmalDefs.length === 0) {
      hinweise.push(
        `„${labels.get('merkmale')}" gehört nicht zur Kategorie „${kategorieLabel}" — ` +
        `der Wert wird nicht gespeichert.`,
      )
    } else {
      const roh = merkmalWert.trim()
      // „–“, „-“ und ein leerer Wert bedeuten: keine Merkmale.
      if (roh !== '' && roh !== '–' && roh !== '-') {
        const auswahl: string[] = []
        const stufen: Record<string, string> = {}
        const teile = roh.split(',').map(t => t.trim()).filter(t => t !== '')
        for (const teil of teile) {
          // Der gesamte Eintrag wird zuerst gegen die Merkmalsnamen der
          // Kategorie geprüft — Merkmalsnamen können Leerzeichen enthalten
          // (z. B. „Lange Waffe“ bei der Nahkampfwaffe). Nur wenn der
          // gesamte Eintrag nicht passt, wird ein abschließender
          // Stufen-Token abgetrennt und der Rest erneut geprüft.
          let def = merkmalDefs.find(d => d.name.toLowerCase() === teil.toLowerCase())
          let stufeTeil: string | undefined
          let nameFuerMeldung = teil
          if (!def) {
            const trenner = teil.lastIndexOf(' ')
            if (trenner > 0) {
              const nameTeil = teil.slice(0, trenner).trim()
              const rest = teil.slice(trenner + 1).trim()
              const treffer = merkmalDefs.find(d => d.name.toLowerCase() === nameTeil.toLowerCase())
              if (treffer) {
                def = treffer
                stufeTeil = rest
              } else {
                nameFuerMeldung = nameTeil
              }
            }
          }
          if (!def) {
            hinweise.push(
              `Unbekanntes Merkmal „${nameFuerMeldung}" — in dieser Kategorie nicht angelegt.`,
            )
            continue
          }
          if (auswahl.includes(def.name)) {
            hinweise.push(`Merkmal „${def.name}" kommt mehrfach vor — nicht erneut angelegt.`)
            continue
          }
          auswahl.push(def.name)
          if (stufeTeil === undefined) continue
          if (!def.mehrfach) {
            hinweise.push(
              `Merkmal „${def.name}" hat keine Stufe — die Angabe „${stufeTeil}" wurde verworfen.`,
            )
            continue
          }
          const roemisch = itemMerkmalStufeRoemisch(stufeTeil)
          if (!roemisch) {
            hinweise.push(
              `Stufe „${stufeTeil}" für das Merkmal „${def.name}" ist ungültig (erlaubt sind 1–5) — ` +
              `das Merkmal wird ohne Stufe angelegt.`,
            )
            continue
          }
          stufen[def.name] = roemisch
        }
        if (auswahl.length > 0) {
          config.merkmale = auswahl
          if (Object.keys(stufen).length > 0) config.merkmalStufen = stufen
        }
      }
    }
  }

  return {
    kategorie,
    name,
    config,
    meldungen: hinweise.map(grund => ({ name, grund })),
  }
}

/* ------------------------------------------------------------------ */
/* Duplikaterkennung                                                    */
/* ------------------------------------------------------------------ */

/** Vergleichsschlüssel eines Namens (getrimmt, ohne Groß-/Kleinschreibung). */
export function itemImportNameSchluessel(name: string): string {
  return name.trim().toLowerCase()
}

/**
 * Erstellt den Importplan:
 *
 * - Ein Name (getrimmt, ohne Groß-/Kleinschreibung), der bereits in der
 *   Bibliothek existiert, wird übersprungen (mit Meldung).
 * - Ein Name, der im laufenden Import bereits behandet wurde (Dublette
 *   innerhalb derselben Datei), wird weder angelegt noch gezählt — es
 *   entsteht keine Dublette; der Block wird gemeldet.
 * - Leere Namen nehmen nicht an der Duplikaterkennung teil: Zwei Blöcke ohne
 *   „Name:“ erzeugen zwei Einträge.
 */
export function planItemImport(
  ergebnis: ItemImportParseErgebnis,
  vorhandeneNamen: readonly string[],
): ItemImportPlan {
  const vorhanden = new Set<string>()
  for (const name of vorhandeneNamen) {
    const key = itemImportNameSchluessel(name)
    if (key !== '') vorhanden.add(key)
  }

  const importieren: ItemImportBlock[] = []
  const ueberspringen: { name: string; grund: string; block: ItemImportBlock }[] = []
  const doppelt: { name: string; grund: string; block: ItemImportBlock }[] = []
  const behandelt = new Set<string>()

  for (const block of ergebnis.bloecke) {
    const key = itemImportNameSchluessel(block.name)
    if (key === '') {
      // Kein Name: der Eintrag wird ohne Namen angelegt (Entscheidung 6).
      importieren.push(block)
      continue
    }
    if (behandelt.has(key)) {
      doppelt.push({
        name: block.name,
        grund:
          `Der Name „${block.name}" kommt in der Datei mehrfach vor — ` +
          `der Eintrag wird nur einmal angelegt.`,
        block,
      })
      continue
    }
    behandelt.add(key)
    if (vorhanden.has(key)) {
      ueberspringen.push({
        name: block.name,
        grund: ITEM_IMPORT_UEBERSPRUNGEN_GRUND,
        block,
      })
      continue
    }
    importieren.push(block)
  }

  return { importieren, ueberspringen, doppelt }
}

/* ------------------------------------------------------------------ */
/* Ausführung des Imports                                              */
/* ------------------------------------------------------------------ */

/** Meldungstext, wenn das Speichern eines Eintrags fehlschlägt. */
export const ITEM_IMPORT_SPEICHERN_FEHLGESCHLAGEN =
  'Speichern fehlgeschlagen — der Eintrag wurde nicht angelegt.'

/** Ergebnis eines Importlaufs. */
export interface ItemImportLaufErgebnis {
  /** Anzahl der erfolgreich angelegten Einträge. */
  imported: number
  /** Anzahl der wegen eines vorhandenen Namens übersprungenen Blöcke. */
  skipped: number
  /** Alle Meldungen des Laufs (in Reihenfolge). */
  meldungen: ItemImportMeldung[]
  /** Namen der in diesem Lauf erfolgreich angelegten Einträge. */
  angelegtNamen: string[]
}

/**
 * Speichert einen Block. Der Rückgabewert wird nicht ausgewertet; ein
 * Fehler (z. B. HTTP-Fehlerstatus oder ein abgelehnter Request) wird als
 * Fehlschlag des Eintrags behandelt.
 */
export type ItemImportSpeichern = (block: ItemImportBlock) => Promise<void>

/**
 * Führt einen Importplan aus: Je Block wird `speichern` aufgerufen.
 *
 * Ein fehlgeschlagener Block (Fehlerstatus oder abgelehnter Request) bricht
 * den Lauf nicht ab: Der Eintrag zählt nicht als importiert, es wird eine
 * Meldung mit Namen und Grund erzeugt, und die restlichen Blöcke werden
 * weiter verarbeitet. Nur so meldet die Ergebniszeile die tatsächlich
 * angelegten Einträge.
 */
export async function fuehreItemImportAus(
  plan: ItemImportPlan,
  speichern: ItemImportSpeichern,
): Promise<ItemImportLaufErgebnis> {
  const meldungen: ItemImportMeldung[] = []
  const angelegtNamen: string[] = []
  let imported = 0

  for (const block of plan.importieren) {
    try {
      await speichern(block)
    } catch {
      meldungen.push({ name: block.name, grund: ITEM_IMPORT_SPEICHERN_FEHLGESCHLAGEN })
      continue
    }
    imported++
    if (block.name !== '') angelegtNamen.push(block.name)
    meldungen.push(...block.meldungen)
  }

  for (const uebersprungen of plan.ueberspringen) {
    meldungen.push({ name: uebersprungen.name, grund: uebersprungen.grund })
  }
  for (const doppelt of plan.doppelt) {
    meldungen.push({ name: doppelt.name, grund: doppelt.grund })
  }

  return { imported, skipped: plan.ueberspringen.length, meldungen, angelegtNamen }
}
