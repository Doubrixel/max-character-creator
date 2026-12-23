/**
 * INT-000089 (SF-000027, Rework): Reine Logik für den einheitlichen
 * Chronik-Charakterbogen. Sie bewohnt absichtlich @mcc/shared, damit die
 * Talentklassierung, die 0-Auffüllung, der Altbestands-Fallback und die
 * Attributreihenfolge im bestehenden Backend-Testlauf geprüft werden können
 * (Review INT-000089, Finding 8) — wie bei den Vorgänger-Paketen mit
 * `attributes.ts` und `talentAttribute.ts`.
 */

import { ATTRIBUTE_KEYS, normalizeAttributeKey } from './attributes'
import { formatTalentAttributpaar } from './talentAttribute'

/** Eintrag der Talentbibliothek, wie der Chronik-Bogen ihn liest. */
export interface TalentBibliothekEintrag {
  name: string
  /** Regeltext: bevorzugt `config.beschreibung`, Fallback Spalte `description`. */
  beschreibung: string
  kategorie: string
  attribut1: string
  attribut2: string
}

/** Eine Zeile des Talentbereichs im Chronik-Bogen. */
export interface ChronikTalentZeile {
  id: string
  name: string
  /**
   * Attributpaar als Kürzel (Option A, z. B. „MYS · KLU").
   *
   * INT-000097 (SF-000027): Für Kampffertigkeiten ist das Paar leer – sie
   * zeigen in keiner Ansicht ein Attributpaar (auch keinen Platzhalter).
   */
  paar: string
  /** Talente ohne gespeicherten Wert erscheinen mit Wert 0. */
  wert: number
  /** Anzeigetyp für das Info-/Detailfenster (z. B. „Kampffertigkeit"). */
  typ: string
  beschreibung: string
}

const KATEGORIE_TYPEN: Readonly<Record<string, string>> = {
  fertigkeit: 'Fertigkeit',
  kampf: 'Kampffertigkeit',
  magie: 'Magieschule',
}

/**
 * Anzeigetyp einer Talentzeile für das Info-/Detailfenster (Review-Finding 6):
 * die Kategorie der Bibliothek bestimmt die Beschriftung statt einer
 * hart kodierten Angabe; unbekannte Kategorien bleiben „Fertigkeit".
 */
export function talentTyp(kategorie: string): string {
  return KATEGORIE_TYPEN[kategorie] ?? 'Fertigkeit'
}

export interface ChronikTalentBereiche {
  fertigkeiten: ChronikTalentZeile[]
  kampffertigkeiten: ChronikTalentZeile[]
  magieschulen: ChronikTalentZeile[]
  weitereTalente: ChronikTalentZeile[]
}

/**
 * Baut die Talentzeilen des Chronik-Bogens: Jeder Bibliothekseintrag erscheint
 * — auch mit gespeicherten Wert 0 oder ohne gespeicherten Wert — in der Tabelle
 * seiner Kategorie (`kategorie: 'kampf' | 'magie' | sonst`). Gespeicherte
 * Talente aus Altbeständen ohne Bibliothekseintrag bleiben als „weitere
 * Talente" erhalten und werden nie stillschweigend verworfen; für deren
 * Anzeigenamen kann ein Fallback-Nachschlag (z. B. historische Seed-Slugs)
 * übergeben werden.
 */
export function baueTalentZeilen(
  bibliothek: Record<string, TalentBibliothekEintrag>,
  gespeicherteSkills: Record<string, number>,
  nameFallback?: Readonly<Record<string, string>>,
): ChronikTalentBereiche {
  const fertigkeiten: ChronikTalentZeile[] = []
  const kampffertigkeiten: ChronikTalentZeile[] = []
  const magieschulen: ChronikTalentZeile[] = []
  const weitereTalente: ChronikTalentZeile[] = []
  const libraryIds = new Set<string>()

  for (const [id, s] of Object.entries(bibliothek)) {
    libraryIds.add(id)
    const zeile: ChronikTalentZeile = {
      id,
      name: s.name,
      // INT-000097 (SF-000027): Kampffertigkeiten zeigen kein Attributpaar
      // (auch keinen Platzhalter) – die gespeicherten Werte bleiben erhalten.
      paar: formatTalentAttributpaar(s.kategorie, s.attribut1, s.attribut2),
      wert: gespeicherteSkills[id] ?? 0,
      typ: talentTyp(s.kategorie),
      beschreibung: s.beschreibung,
    }
    if (s.kategorie === 'kampf') kampffertigkeiten.push(zeile)
    else if (s.kategorie === 'magie') magieschulen.push(zeile)
    else fertigkeiten.push(zeile)
  }

  // Altbestand: gespeicherte Talente ohne Bibliothekseintrag.
  for (const [id, wert] of Object.entries(gespeicherteSkills)) {
    if (libraryIds.has(id)) continue
    weitereTalente.push({
      id,
      name: nameFallback?.[id] ?? id,
      paar: '',
      wert,
      typ: 'Talent',
      beschreibung: '',
    })
  }

  return { fertigkeiten, kampffertigkeiten, magieschulen, weitereTalente }
}

/** Attribut-Kürzel mit gespeichertem Wert, wie der Bogen es anzeigt. */
export interface ChronikAttributEintrag {
  key: string
  value: number | string
}

/**
 * INT-000096 (SF-000027): Inhalt des Info-/Detailfensters im Chronik-Bogen.
 * Die Struktur liegt in @mcc/shared, damit der Fall „Element ohne
 * hinterlegten Regeltext" einheitlich behandelt und automatisiert geprüft
 * werden kann.
 */
export interface ChronikDetailInfo {
  /** Anzeigetyp des Elements (z. B. „Attribut", „Kultur", „Fertigkeit"). */
  type: string
  /** Anzeigename des Elements. */
  name: string
  /** Regeltext/Erklärung; leer, wenn kein Regeltext hinterlegt ist. */
  description: string
  /** Zusatztext (z. B. Effekt einer Meisterschaft). */
  extra?: string
  /** Weitere Textdaten (z. B. Zauberdaten). */
  meta?: string[]
  /**
   * Vorhandene Daten des Elements (z. B. „Wert: 0"), die auch ohne
   * Regeltext angezeigt werden.
   */
  daten?: string[]
  /** Neutraler Hinweis, wenn in der Bibliothek kein Regeltext hinterlegt ist. */
  note?: string
}

/**
 * INT-000096: Neutraler Hinweistext für Elemente ohne hinterlegten
 * Regeltext. Er ist bewusst ohne Aussage über Regeln, damit das
 * Info-/Detailfenster nie leer oder abgebrochen wirkt.
 */
export const KEIN_REGELTEXT_HINWEIS =
  'Für dieses Element ist in der Bibliothek kein Regeltext hinterlegt.';

/**
 * INT-000096: Baut den Fensterinhalt für ein Element ohne hinterlegten
 * Regeltext. Name und Typ bleiben erhalten, die vorhandenen Daten werden
 * angezeigt und der neutrale Hinweis ersetzt den fehlenden Regeltext —
 * das Fenster ist damit nie leer.
 */
export function detailOhneRegeltext(
  type: string,
  name: string,
  daten: string[] = [],
): ChronikDetailInfo {
  return {
    type,
    name,
    description: '',
    daten: daten.filter(d => d.trim().length > 0),
    note: KEIN_REGELTEXT_HINWEIS,
  };
}

/**
 * Normiert gespeicherte Attributschlüssel auf das kanonische Schema (Alt-
 * kürzel wie FF → FIN) und liefert sie in der festen Anzeigereihenfolge
 * ATTRIBUTE_KEYS (Review-Finding 5): die Darstellung hängt nicht mehr von der
 * Speicherreihenfolge ab. Unbekannte, normierte Restschlüssel werden
 * wert-erhaltend angehängt, damit niemand stillschweigend verworfen wird.
 */
export function normiereAttribute(
  attribute: Record<string, number | string>,
): ChronikAttributEintrag[] {
  const normalized: Record<string, number | string> = {}
  for (const [key, value] of Object.entries(attribute)) {
    normalized[normalizeAttributeKey(key)] = value
  }
  const known: ChronikAttributEintrag[] = []
  for (const key of ATTRIBUTE_KEYS) {
    if (key in normalized) known.push({ key, value: normalized[key] })
  }
  const knownSet = new Set(known.map((e) => e.key))
  const unknown = Object.entries(normalized)
    .filter(([key]) => !knownSet.has(key))
    .map(([key, value]) => ({ key, value }))
  return [...known, ...unknown]
}

/**
 * Liest den Regeltext eines Bibliothekstalents (Review-Finding 3): Die
 * Bibliotheksmaske pflegt Texte ausschließlich im Konfigurationsfeld
 * `beschreibung` und schreibt die Spalte `description` nicht; diese Spalte
 * dient nur als Fallback für Altbestände.
 */
export function talentBeschreibung(
  cfg: Record<string, unknown>,
  spalte: string | null,
): string {
  if (typeof cfg.beschreibung === 'string' && cfg.beschreibung) return cfg.beschreibung
  return spalte || ''
}

/**
 * INT-000095 (SF-000027): Ordnung der Kacheln im Balken „Abgeleitete Werte"
 * des Chronik-Bogens. Bekannte Schlüssel erscheinen in der kanonischen
 * Reihenfolge (LP, FK, SP, VTD, KW, GW, SS, INI, GK, GES) — unabhängig von
 * der Speicherreihenfolge im Charakterstand. Unbekannte Restschlüssel
 * bleiben wert-erhaltend am Ende, damit niemand stillschweigend verworfen
 * wird.
 */
export function sortiereAbgeleiteteWerte(
  werte: Record<string, number>,
  kanonischeSchluessel: readonly string[],
): Array<[string, number]> {
  const position = (key: string) => kanonischeSchluessel.indexOf(key)
  const alle = Object.entries(werte) as Array<[string, number]>
  const bekannt = alle
    .filter(([key]) => position(key) >= 0)
    .sort((a, b) => position(a[0]) - position(b[0]))
  const rest = alle.filter(([key]) => position(key) < 0)
  return [...bekannt, ...rest]
}
