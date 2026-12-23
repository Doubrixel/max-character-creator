/**
 * INT-000088 (SF-000027, Rework): Verbindliche Attributzuordnung aller 46
 * Nicht-Kampftalente — Quelle: Nutzerliste aus SF-000027, Kürzel-Mapping
 * laut Nutzerentscheidung vom 23.12.2026 (Bew=GEW, Stä/KK=KRA, FF=FIN).
 * Die Reihenfolge (erster/zweiter Wert) ist ebenfalls verbindlich.
 *
 * Kampffertigkeiten sind ausgenommen; ihre waffenspezifische Zuordnung kommt
 * laut Anfragenden später und bleibt unverändert.
 *
 * Diskrepanzregel (Kriterium 4 aus INT-000088): Die Bibliothek enthält
 * „Feinmotorik" nicht — dort existiert „Motorik" (aktuell FIN/GEW). Diese
 * Zuordnung wird NICHT stillschweigend gemappt; „Motorik" und der
 * überzählige Eintrag „Kampfmagie" (MUT/MYS) bleiben unverändert. Die
 * Namensdiskrepanz ist im Ticket INT-000088 dokumentiert. Anzeigekomponenten
 * dürfen das Tabellenpaar für den Namen „Feinmotorik" zeigen, ohne dabei
 * Bibliotheksdaten oder „Motorik" zu verändern.
 *
 * Die Tabelle bewohnt absichtlich @mcc/shared: Backend-Seed und alle
 * Frontend-Anzeigen lösen die verbindliche Zuordnung aus einer Quelle auf,
 * statt sie pro Komponente aus der Bibliothek zu rekonstruieren.
 */
import { formatAttributePair } from './attributes'

/**
 * Kategorie der Kampffertigkeiten in der Bibliothek (`config.kategorie`).
 */
export const KAMPF_KATEGORIE = 'kampf'

/**
 * INT-000097 (SF-000027, Nutzerentscheidung „b"): Kampffertigkeiten zeigen
 * bis auf Weiteren in KEINER Ansicht ein Attributpaar – die waffenspezifische
 * Zuordnung der beiden modifizierten Attribute kommt später.
 *
 * Die gespeicherten Attributwerte bleiben unangetastet (keine Löschung, keine
 * Migration); nur die Anzeige wird unterdrückt, sodass sie später ohne
 * Datenverlust wieder eingespielt werden kann.
 */
export function istKampffertigkeit(kategorie: string | null | undefined): boolean {
  // INT-000097 (Rework, Review-Finding 2): bewusst strikt ohne Normierung –
  // die Klassierung und Filterung vergleichen überall exakt
  // (`kategorie === 'kampf'`, z. B. chronicleSheet.ts, KindheitStep,
  // PointDistributionStep, AbstammungStep, SkillsView). Bindet man die
  // Unterdrückung an dieselbe Bedingung, kann ein Eintrag nicht gleichzeitig
  // als Kampffertigkeit behandelt (Paar unterdrückt) und als Fertigkeit
  // gelistet (Platzhalter sichtbar) werden.
  return kategorie === KAMPF_KATEGORIE
}

/**
 * INT-000097 (SF-000027): Anzeige des Attributpaars eines Talents.
 *
 * Für Kampffertigkeiten wird bewusst kein Paar geliefert (auch kein
 * Platzhalter) – die Anzeige bleibt damit in jeder Ansicht leer. Alle
 * übrigen Talente zeigen unverändert ihr Kürzelpaar („GEW · KRA").
 */
export function formatTalentAttributpaar(
  kategorie: string | null | undefined,
  a1?: string | null,
  a2?: string | null,
): string {
  if (istKampffertigkeit(kategorie)) return ''
  return formatAttributePair(a1, a2)
}

/** Bibliothekseintrag als Quelle für die Paar-Auflösung je Talentname. */
export interface TalentPaarQuelle {
  name: string
  kategorie?: string | null
  attribut1?: string | null
  attribut2?: string | null
}

/**
 * INT-000097 (SF-000027): Paar je Talentname für die Anzeigen in der
 * Erstellung (Kultur, Abstammung, Meisterschaften).
 *
 * Kampffertigkeiten werden bewusst übergangen – sie zeigen in keiner Ansicht
 * ein Attributpaar. Für Tabellennamen, die die Bibliothek nicht führt (z. B.
 * „Feinmotorik"), greift weiterhin der Fallback aus der verbindlichen
 * Tabelle; ohne Namens-Mapping auf das Bibliotheks-„Motorik".
 */
export function baueTalentPaarNachName(entries: readonly TalentPaarQuelle[]): Map<string, string> {
  const map = new Map<string, string>()
  // INT-000097 (Rework, Review-Finding 1): Namen von Kampffertigkeiten merken,
  // damit der Tabellen-Fallback weiter unten für dieselben Namen kein Paar
  // wieder einfügt (z. B. eine Kampffertigkeit namens „Akrobatik").
  const kampfnamen = new Set<string>()
  for (const entry of entries) {
    if (istKampffertigkeit(entry.kategorie)) {
      kampfnamen.add(entry.name)
      continue
    }
    const paar = formatAttributePair(entry.attribut1, entry.attribut2)
    if (paar) map.set(entry.name, paar)
  }
  for (const [name, pair] of Object.entries(NICHT_KAMPF_TALENT_ATTRIBUTE)) {
    if (kampfnamen.has(name)) continue
    if (!map.has(name)) map.set(name, formatAttributePair(pair[0], pair[1]))
  }
  return map
}

/** Eingaben des Bibliotheks-Formulars für einen Fähigkeitseintrag. */
export interface SkillFormularEingabe {
  kategorie: string
  beschreibung: string
  attribut1: string
  attribut2: string
}

/**
 * INT-000097 (SF-000027): Baut die Konfiguration eines Bibliothekseintrags
 * aus den Formulareingaben und der bisher gespeicherten Konfiguration.
 *
 * Grundsatz: Bereits gespeicherte Werte werden nicht stillschweigend
 * verworfen. Für Kampffertigkeiten bleiben `attribut1`/`attribut2`
 * unverändert erhalten (sie werden im Formular gar nicht angeboten), damit
 * die waffenspezifische Zuordnung später ohne Datenverlust eingespielt
 * werden kann. Für alle übrigen Talente steuern die Formularfelder die
 * Attributwerte; ein leeres Feld entfernt das Attribut.
 */
export function baueSkillConfig(
  original: Readonly<Record<string, string>>,
  eingabe: SkillFormularEingabe,
): Record<string, string> {
  const cfg: Record<string, string> = { ...original }
  cfg.kategorie = eingabe.kategorie
  if (cfg.maxWert === undefined) cfg.maxWert = '18'
  if (eingabe.beschreibung.trim()) cfg.beschreibung = eingabe.beschreibung.trim()
  else delete cfg.beschreibung

  if (istKampffertigkeit(eingabe.kategorie)) {
    // Keine Attributfelder im Formular → gespeicherte Werte bleiben erhalten.
    if (original.attribut1) cfg.attribut1 = original.attribut1
    else delete cfg.attribut1
    if (original.attribut2) cfg.attribut2 = original.attribut2
    else delete cfg.attribut2
  } else {
    if (eingabe.attribut1.trim()) cfg.attribut1 = eingabe.attribut1.trim()
    else delete cfg.attribut1
    if (eingabe.attribut2.trim()) cfg.attribut2 = eingabe.attribut2.trim()
    else delete cfg.attribut2
  }
  return cfg
}

export const NICHT_KAMPF_TALENT_ATTRIBUTE: Readonly<Record<string, readonly [string, string]>> = {
  // Fertigkeiten
  'Akrobatik': ['GEW', 'KRA'],
  'Athletik': ['GEW', 'KRA'],
  'Feinmotorik': ['FIN', 'GEW'],
  'Heimlichkeit': ['GEW', 'INT'],
  'Schwimmen': ['KON', 'KRA'],
  'Tierführung': ['CHA', 'GEW'],
  'Überleben': ['INT', 'KON'],
  'Wahrnehmung': ['INT', 'KLU'],
  'Zähigkeit': ['KON', 'KRA'],
  'Anführen': ['MUT', 'CHA'],
  'Diplomatie': ['CHA', 'KLU'],
  'Empathie': ['INT', 'CHA'],
  'Redegewandtheit': ['CHA', 'INT'],
  'Entschlossenheit': ['CHA', 'KON'],
  'Arkane Kunde': ['MYS', 'KLU'],
  'Geschichten und Mythen': ['MYS', 'KLU'],
  'Götter und Okkultismus': ['HIN', 'KLU'],
  'Länderkunde': ['INT', 'KLU'],
  'Naturkunde': ['INT', 'KLU'],
  'Straßenkunde': ['CHA', 'INT'],
  'Alchemie': ['FIN', 'KLU'],
  'Darbietung': ['MUT', 'CHA'],
  'Edelhandwerk': ['KLU', 'FIN'],
  'Handwerk': ['KON', 'KRA'],
  'Heilkunde': ['INT', 'KLU'],
  'Mechanik': ['KLU', 'FIN'],
  'Seefahrt': ['GEW', 'KON'],
  // Magieschulen
  'Bannmagie': ['MYS', 'KLU'],
  'Beherrschungsmagie': ['MYS', 'KLU'],
  'Bewegungsmagie': ['MYS', 'GEW'],
  'Erkenntnismagie': ['MYS', 'KLU'],
  'Felsmagie': ['MYS', 'KON'],
  'Feuermagie': ['MYS', 'CHA'],
  'Heilungsmagie': ['MYS', 'KLU'],
  'Illusionsmagie': ['MYS', 'CHA'],
  'Lichtmagie': ['MYS', 'CHA'],
  'Naturmagie': ['MYS', 'CHA'],
  'Raummagie': ['MYS', 'KLU'],
  'Schattenmagie': ['MYS', 'INT'],
  'Schicksalsmagie': ['MYS', 'CHA'],
  'Schutzmagie': ['MYS', 'CHA'],
  'Stärkungsmagie': ['MYS', 'KRA'],
  'Todesmagie': ['MYS', 'KLU'],
  'Verwandlungsmagie': ['MYS', 'KON'],
  'Wassermagie': ['MYS', 'INT'],
  'Windmagie': ['MYS', 'KLU'],
}
