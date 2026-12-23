/**
 * INT-000087 (SF-000027): Zentrales 10-Attribute-Schema.
 *
 * Es gibt genau 10 Attribute; das Kürzel ist jeweils der erste 3-Buchstaben-
 * Abschnitt in Caps (Nutzerentscheidung vom 23.12.2026). HIN steht überall
 * für „Hingabe" — niemals für „Hinterhalt". Fingerfertigkeit ist FIN (nicht
 * FF); das Altkürzel FF wird beim Lesen von Altbeständen auf FIN normiert.
 */
export function attributeModifier(value: number): number {
  return Math.floor((value - 10) / 2)
}

/** Alle Attribut-Kürzel in der Anzeigereihenfolge des Systems. */
export const ATTRIBUTE_KEYS = [
  'MUT', 'KLU', 'INT', 'CHA', 'MYS', 'HIN', 'FIN', 'GEW', 'KON', 'KRA',
] as const

export type AttributeKey = (typeof ATTRIBUTE_KEYS)[number]

/** Vollname je Attribut-Kürzel, wie vom Anfragenden benannt. */
export const ATTRIBUTE_FULL_NAMES: Record<AttributeKey, string> = {
  MUT: 'Mut',
  KLU: 'Klugheit',
  INT: 'Intuition',
  CHA: 'Charisma',
  MYS: 'Mystik',
  HIN: 'Hingabe',
  FIN: 'Fingerfertigkeit',
  GEW: 'Gewandtheit',
  KON: 'Konstitution',
  KRA: 'Kraft',
}

/**
 * Altkürzel vor INT-000087 (z. B. FF für Fingerfertigkeit aus gespeicherten
 * Charakterständen und Bibliothekseinträgen). Altbestände bleiben kompatibel:
 * gespeicherte Werte werden nicht verändert, nur die Schlüssel beim Lesen
 * auf das kanonische Schema abgebildet.
 */
const LEGACY_ATTRIBUTE_KEYS: Readonly<Record<string, AttributeKey>> = {
  FF: 'FIN',
}

/**
 * Bildet einen Attribut-Kürzel-Schlüssel auf das kanonische Schema ab.
 * Unbekannte Schlüssel werden unverändert zurückgegeben, damit niemand
 * stillschweigend verworfen wird.
 */
export function normalizeAttributeKey(key: string): AttributeKey {
  return LEGACY_ATTRIBUTE_KEYS[key] ?? (key as AttributeKey)
}

/**
 * Einheitliches Anzeigeformat für Attributmodifikatoren appweit:
 * positive Werte mit explizitem „+", negative mit „-".
 */
export function formatAttributeModifier(value: number): string {
  return value > 0 ? `+${value}` : String(value)
}

/**
 * INT-000088 (SF-000027): Einheitliches Paar-Format für die beiden Attribute
 * eines Talents (Nutzerentscheidung Option A): nur die Kürzel, getrennt mit
 * „·", OHNE Modifikatorwert (z. B. „GEW · KRA"). Altbestände werden über
 * `normalizeAttributeKey` auf das kanonische Schema normiert (FF → FIN).
 */
export function formatAttributePair(
  a1?: string | null,
  a2?: string | null,
): string {
  const first = a1 ? normalizeAttributeKey(a1) : ''
  const second = a2 ? normalizeAttributeKey(a2) : ''
  return [first, second].filter(Boolean).join(' · ')
}
