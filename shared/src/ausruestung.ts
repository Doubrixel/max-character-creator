/**
 * INT-000125 (SF-000035): Ausrüstungs-Reiter der Chronik — Geldbeutel,
 * Shop/Warenkorb, Inventar mit Anlegen/Ablegen und Verkaufen.
 *
 * Die reine Logik bewohnt absichtlich @mcc/shared (Muster wie
 * `chronicleSheet.ts`), damit sie im bestehenden Backend-Testlauf geprüft
 * werden kann: Preis-Parsing der Bibliotheks-Items, Geldrechnung des
 * Geldbeutels und die Inventar-Operationen von Kauf und Verkauf.
 *
 * Geldregel (Auftraggeber, Klärung Antwort „2c"):
 * - Ein Kauf ist nur möglich, wenn die Summe aller Münzen (in Lunare
 *   umgerechnet) reicht. Abgezogen wird immer zuerst aus den Lunaren; bei
 *   Bedarf darf eine größere Münze in kleinere gewechselt werden
 *   (Implementierungsdetail). Alle Felder bleiben ganzzahlig und nicht-negativ.
 * - Umrechnung rein informativ: 1 Solare = 10 Lunare, 1 Lunare = 10 Telare.
 * - Startgeld: jeder Charakter erhält einmalig 10 Lunare.
 */

import { DEFAULT_ITEM_KATEGORIE } from './itemKategorien'

/** Umrechnung (rein informativ, für die ganzzahlige Rechnung genutzt). */
export const TELARE_PRO_LUNARE = 10
export const TELARE_PRO_SOLARE = 100

/** Einmaliges Startgeld pro Charakter (Antwort „3a" der Klärung). */
export const STARTGELD_LUNARE = 10

/** Der Geldbeutel: drei unabhängige, editierbare Ganzzahl-Felder. */
export interface Geldbeutel {
  solare: number
  lunare: number
  telare: number
}

/** Frischer, leerer Geldbeutel. */
export const LEERER_GELD_BEUTEL: Geldbeutel = { solare: 0, lunare: 0, telare: 0 }

/**
 * Startgeld-Beutel bei Charaktererstellung: genau 10 Lunare, Solare und
 * Telare auf 0 (unabhängig von der Ressource Vermögen — der Regeltext
 * „25 Lunare pro Vermögen-Stufe" bleibt Regeltext).
 */
export function startGeldbeutel(): Geldbeutel {
  return { ...LEERER_GELD_BEUTEL, lunare: STARTGELD_LUNARE }
}

/**
 * Vergibt das einmalige Startgeld auf einen bestehenden Geldbeutel: die 10
 * Lunare werden dem aktuellen Stand hinzugerechnet, Solare und Telare bleiben
 * unverändert (Review-Rework INT-000125, Startgeld-Race). Route (Aktion
 * „startgeld") und Frontend (optimistische Übernahme beim Auslösen der
 * Anfrage) nutzen denselben Helfer, damit beide Seiten den Beutel garantiert
 * gleich aufbauen: Tippt der Nutzer, während die startgeld-Anfrage läuft,
 * baut der Client manuelle Geldeinträge bereits auf dem gewährten Beutel auf
 * und das nachgelagerte geld-Schreiben enthält die 10 Lunare.
 */
export function vergibStartgeld(beutel: Geldbeutel): Geldbeutel {
  const stand = normalisiereGeldbeutel(beutel)
  return { ...stand, lunare: stand.lunare + STARTGELD_LUNARE }
}

/**
 * Liest einen gespeicherten Geldbeutel defensiv: nicht-numerische und
 * negative Eingaben ergeben 0, gebrochene Zahlen werden auf die Ganzzahl
 * abgerundet — die Felder bleiben ganzzahlig und nicht-negativ, es geht
 * kein weiterer Bestand verloren.
 */
export function normalisiereGeldbeutel(value: unknown): Geldbeutel {
  const roh = (value && typeof value === 'object' && !Array.isArray(value)
    ? value
    : {}) as Record<string, unknown>
  const zahl = (eintrag: unknown): number => {
    if (typeof eintrag === 'number' && Number.isFinite(eintrag)) {
      return Math.max(0, Math.floor(eintrag))
    }
    if (typeof eintrag === 'string' && /^\d+$/.test(eintrag.trim())) {
      return parseInt(eintrag.trim(), 10)
    }
    return 0
  }
  return {
    solare: zahl(roh.solare),
    lunare: zahl(roh.lunare),
    telare: zahl(roh.telare),
  }
}

/** Gesamtwert des Geldbeutels in Telare-Einheiten (ganzzahlig). */
export function geldbeutelInTelaren(beutel: Geldbeutel): number {
  return (
    beutel.solare * TELARE_PRO_SOLARE +
    beutel.lunare * TELARE_PRO_LUNARE +
    beutel.telare
  )
}

/**
 * Preisangabe eines Bibliotheks-Items (Freitext im config-Feld `preis`) als
 * eindeutig numerischer Lunare-Betrag: „8 L" → 8, „15" → 15, „8,5" → 8.5.
 * Items ohne eindeutig numerischen Preis (leer, Text ohne führende Zahl,
 * Zahlbereiche wie „8-12", negative Angaben) sind nicht kaufbar und erscheinen
 * nicht im Shop (Klärung Antwort „4a").
 */
export function parseItemPreisInLunaren(preis: unknown): number | null {
  if (typeof preis === 'number') {
    return Number.isFinite(preis) && preis >= 0 ? preis : null
  }
  if (typeof preis !== 'string') return null
  const text = preis.trim()
  if (text === '') return null
  // Nur ein einzelner Zahlenwert, dahinter optional eine Währungsangabe
  // (L/Lunare(n)) — alles andere gilt als nicht eindeutig numerisch.
  const match = /^(\d+(?:[.,]\d+)?)(?:\s*(?:L|Lu|Lunare|Lunaren))?$/i.exec(text)
  if (!match) return null
  const wert = Number.parseFloat(match[1].replace(',', '.'))
  return Number.isFinite(wert) && wert >= 0 ? wert : null
}

/** Lunare-Betrag in Telare-Einheiten (ganzzahlig, kaufmännisch gerundet). */
export function preisInTelaren(preisInLunaren: number): number {
  return Math.round(preisInLunaren * TELARE_PRO_LUNARE)
}

/**
 * Formatiert einen Betrag in Telare-Einheiten als Lunare-Angabe — Preise und
 * Kosten werden immer in Lunaren angegeben; ein Rest kleiner als ein Lunare
 * erscheint zusätzlich als Telare-Angabe.
 */
export function formatLunarenBetrag(telaren: number): string {
  const t = Math.max(0, Math.round(telaren))
  const lunare = Math.floor(t / TELARE_PRO_LUNARE)
  const rest = t % TELARE_PRO_LUNARE
  if (rest === 0) return `${lunare} L`
  return `${lunare} L ${rest} Telare`
}

/**
 * Bucht `preisTelaren` vom Geldbeutel ab. Rückgabe null, wenn das Geld nicht
 * reicht (keine Abbuchung). Reihenfolge wie verbindlich geklärt: zuerst die
 * Lunare; reicht das nicht, werden größere Münzen wertgleich gebrochen und
 * das Wechselgeld verbleibt ganzzahlig in den kleineren Feldern. Die Telare
 * werden erst angefasst, wenn Lunare und Solare nicht mehr decken; die Summe
 * aller Münzen sinkt exakt um den Preis.
 */
export function bucheKaufAb(
  beutel: Geldbeutel,
  preisTelaren: number,
): Geldbeutel | null {
  if (!Number.isInteger(preisTelaren) || preisTelaren < 0) return null
  if (geldbeutelInTelaren(beutel) < preisTelaren) return null

  let solare = beutel.solare
  let lunare = beutel.lunare
  let telare = beutel.telare
  let rest = preisTelaren

  // 1. Zuerst aus den Lunaren — ganze Lunare, solange sie vollständig decken.
  const nutzbareLunare = Math.min(lunare, Math.floor(rest / TELARE_PRO_LUNARE))
  lunare -= nutzbareLunare
  rest -= nutzbareLunare * TELARE_PRO_LUNARE

  // 2. Kleiner Rest (< 1 Lunare): einen Lunare brechen, Wechselgeld als Telare.
  if (rest > 0 && lunare > 0) {
    lunare -= 1
    telare += TELARE_PRO_LUNARE - rest
    rest = 0
  }

  // 3. Danach Solare brechen (1 Solare = 10 Lunare); das Wechselgeld bleibt
  //    als ganze Lunare (und ggf. Telare) im Beutel.
  while (rest > 0 && solare > 0) {
    solare -= 1
    const verbraucht = Math.min(TELARE_PRO_SOLARE, rest)
    const wechselRest = TELARE_PRO_SOLARE - verbraucht
    lunare += Math.floor(wechselRest / TELARE_PRO_LUNARE)
    telare += wechselRest % TELARE_PRO_LUNARE
    rest -= verbraucht
  }

  // 4. Zuletzt die Telare selbst.
  if (rest > 0) {
    if (telare < rest) return null // nach der Vorab-Prüfung unerreichbar
    telare -= rest
    rest = 0
  }

  return { solare, lunare, telare }
}

/**
 * Bucht einen Verkaufserlös gut: die Kosten werden immer in Lunaren angegeben
 * und der Erlös landet bei den Lunaren (Antwort „2a"); ein eventuell
 * gebrochener Rest (nicht-ganzzahliger Einzelpreis) geht auf die Telare,
 * damit alle Felder ganzzahlig bleiben.
 */
export function bucheVerkaufGut(beutel: Geldbeutel, erloesTelaren: number): Geldbeutel {
  const erloes = Math.max(0, Math.round(erloesTelaren))
  return {
    solare: beutel.solare,
    lunare: beutel.lunare + Math.floor(erloes / TELARE_PRO_LUNARE),
    telare: beutel.telare + (erloes % TELARE_PRO_LUNARE),
  }
}

/**
 * Ein Inventar-Eintrag des Charakters: Schnappschuss des gekauften
 * Bibliotheks-Items plus Besitzstand (menge) und der Angelegt-Markierung.
 * Der Schnappschuss hält die Anzeige robust gegen spätere Bibliotheks-
 * änderungen; das Datenmodell der Bibliothek selbst wird nicht geändert.
 */
export interface InventarEintrag {
  itemId: string
  name: string
  /** ItemKategorieKey (nahkampfwaffe, fernkampfwaffe, schild, ruestung, gegenstand). */
  kategorie: string
  /** Waffenart-Schlüssel oder null (nur bei den beiden Waffenkategorien). */
  waffenart: string | null
  /** Kaufpreis in Lunaren (Kaufzeitpunkt) oder null, wenn preislos. */
  preis: number | null
  /** Regel-/Beschreibungstext des Bibliothekseintrags (Spalte description). */
  beschreibung: string
  /** config-JSON-Schnappschuss für die Detailanzeige. */
  config: Record<string, unknown>
  menge: number
  /** Schieberegler Angelegt/Abgelegt — reine Markierung ohne Werteffekt. */
  angelegt: boolean
}

/**
 * Liest ein gespeichertes Inventar defensiv: beschädigte Einträge und
 * Bestände mit menge ≤ 0 entfallen, alle übrigen Felder bleiben wert-
 * erhaltend (niemand wird stillschweigend verworfen).
 */
export function normalisiereInventar(value: unknown): InventarEintrag[] {
  if (!Array.isArray(value)) return []
  const liste: InventarEintrag[] = []
  for (const roh of value) {
    if (!roh || typeof roh !== 'object' || Array.isArray(roh)) continue
    const e = roh as Record<string, unknown>
    if (typeof e.itemId !== 'string' || e.itemId === '') continue
    const menge =
      typeof e.menge === 'number' && Number.isFinite(e.menge)
        ? Math.floor(e.menge)
        : 0
    if (menge <= 0) continue
    liste.push({
      itemId: e.itemId,
      name: typeof e.name === 'string' && e.name !== '' ? e.name : e.itemId,
      kategorie: typeof e.kategorie === 'string' ? e.kategorie : DEFAULT_ITEM_KATEGORIE,
      waffenart: typeof e.waffenart === 'string' ? e.waffenart : null,
      preis:
        typeof e.preis === 'number' && Number.isFinite(e.preis) && e.preis >= 0
          ? e.preis
          : null,
      beschreibung: typeof e.beschreibung === 'string' ? e.beschreibung : '',
      config:
        e.config && typeof e.config === 'object' && !Array.isArray(e.config)
          ? (e.config as Record<string, unknown>)
          : {},
      menge,
      angelegt: e.angelegt === true,
    })
  }
  return liste
}

/**
 * Fügt eine Kaufmenge in das Inventar ein: das Item erscheint — wie verbindlich
 * geklärt (Antwort „7a") — genau einmal mit seiner Stückzahl; ein bereits
 * vorhandener Eintrag desselben Items wird zusammengeführt.
 */
export function fuegeInventarHinzu(
  inventar: InventarEintrag[],
  eintrag: InventarEintrag,
  menge: number,
): InventarEintrag[] {
  const stueck = Math.max(0, Math.floor(menge))
  if (stueck <= 0) return inventar
  const vorhanden = inventar.some((e) => e.itemId === eintrag.itemId)
  if (!vorhanden) return [...inventar, { ...eintrag, menge: stueck }]
  return inventar.map((e) =>
    e.itemId === eintrag.itemId ? { ...e, menge: e.menge + stueck } : e,
  )
}

/**
 * Entfernt `menge` Stück eines Items aus dem Inventar. Rückgabe null, wenn
 * das Item nicht im Inventar ist oder mehr Stücke verkauft werden sollen,
 * als vorhanden sind; angelegte Items müssen erst abgelegt werden (fest-
 * gehaltene Annahme der Klärung) — das prüft der Aufrufer anhand der
 * zurückgegebenen Einträge bzw. vorab.
 */
export function verkaufeAusInventar(
  inventar: InventarEintrag[],
  itemId: string,
  menge: number,
): InventarEintrag[] | null {
  const stueck = Math.floor(menge)
  if (stueck < 1) return null
  const eintrag = inventar.find((e) => e.itemId === itemId)
  if (!eintrag || eintrag.menge < stueck) return null
  return inventar
    .map((e) => (e.itemId === itemId ? { ...e, menge: e.menge - stueck } : e))
    .filter((e) => e.menge > 0)
}

/**
 * Ausrüstbar sind Waffen (Nahkampf und Fernkampf), Rüstungen und Schilde —
 * nur sie erhalten den Schieberegler Angelegt/Abgelegt (Auftrag, Antwort „6a").
 */
export function istAusruestbareKategorie(kategorie: string): boolean {
  return (
    kategorie === 'nahkampfwaffe' ||
    kategorie === 'fernkampfwaffe' ||
    kategorie === 'schild' ||
    kategorie === 'ruestung'
  )
}
