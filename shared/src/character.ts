import type { SchicksalDelta, RasseDelta, AbstammungDelta, KulturDelta, PickedItem, PickedSpell } from './steps'
import type { Geldbeutel, InventarEintrag } from './ausruestung'
import { attributeModifier } from './attributes'

// INT-000087: Kanonische Schlüssel des 10-Attribute-Schemas. Altbestände mit
// dem Altkürzel FF werden beim Lesen über `normalizeAttributeKey` auf FIN
// abgebildet; gespeicherte Werte selbst bleiben unverändert.
export interface AttributeValues {
  MUT?: number
  KLU?: number
  INT?: number
  CHA?: number
  HIN?: number
  MYS?: number
  FIN?: number
  GEW?: number
  KON?: number
  KRA?: number
}

export interface DerivedValues {
  LP: number
  FK: number
  SP: number
  VTD: number
  KW: number
  GW: number
  SS: number
  INI: number
  GES: number
}

/**
 * INT-000019 (SF-000011): Geschwindigkeit (GES) ist ein rein abgeleiteter Wert
 * mit der verbindlichen Formel GES = GK + GE — Größenklasse plus Modifikator
 * des Attributs Gewandtheit (GEW). Die Berechnung steht zentral hier, damit
 * Erstellung, Chronik und Bibliothek konsistent denselben Wert liefern
 * (die Kachel der Erstellung nutzt dieselbe Semantik über die Formel „GK + GE").
 * Fehlt GEW (unvollständige Daten), gilt der durchschnittliche Attributswert 10
 * (Modifikator 0). Der Wert ist nicht manuell editierbar und aktualisiert sich
 * automatisch, sobald GK oder GE sich ändern.
 */
export function geschwindigkeit(groessenklasse: number, gewandheit: number | undefined): number {
  return groessenklasse + attributeModifier(gewandheit ?? 10)
}

export interface CharacterState {
  schicksal?: SchicksalDelta
  rasse?: RasseDelta
  abstammung?: AbstammungDelta
  kultur?: KulturDelta
  skills?: Record<string, number>
  staerke?: string
  staerken?: string[]
  ressourcen?: Record<string, number>
  meisterschaften?: PickedItem[]
  name?: string
  attribute?: AttributeValues
  derived?: DerivedValues
}

export const FINAL_CHARACTER_VERSION = 1

export interface FinalCharacter {
  version: typeof FINAL_CHARACTER_VERSION
  name: string
  schicksal: SchicksalDelta | null
  rasse: RasseDelta | null
  groessenklasse: number
  kultur: KulturDelta | null
  attribute: AttributeValues
  derived: DerivedValues
  skills: Record<string, number>
  rassenVorteile: string[]
  rassenNachteile: string[]
  staerken: string[]
  ressourcen: Record<string, number>
  meisterschaften: PickedItem[]
  spells: PickedSpell[]
  xp: number
  /**
   * INT-000125 (SF-000035): Ausrüstung des Charakters. Neu erstellte
   * Charaktere erhalten bei der Erstellung einmalig das Startgeld (10 Lunare)
   * — der Startgeld-Flag verhindert, dass Bestandscharaktere beim ersten
   * Öffnen des Ausrüstungs-Reiters ein zweites Mal bedacht werden.
   */
  geldbeutel?: Geldbeutel
  inventar?: InventarEintrag[]
  startgeldVergeben?: boolean
}
