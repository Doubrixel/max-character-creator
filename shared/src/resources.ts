/**
 * INT-000117 (SF-000034): Die wählbaren Ressourcen der Punkte-Verteilung
 * (Schritt 6 „Ausbildung" und Schritt 8 „Hobbybedarf").
 *
 * Umbenennung überall (inkl. Altbestände): Geld → Vermögen, Ruf → Ansehen,
 * Organisation → Zuflucht, Lehrmeister → Mentor. Neu ist „Stand" — ausschließlich
 * in Schritt 6/8 wählbar; die Abstammung (Schritt 3) vergibt keine Stand-Grundwerte.
 *
 * „Stand" startet wie die übrigen Ressourcen ohne Abstammungsgrundwert bei 0.
 */
export const ALL_RESOURCES = [
  'Vermögen',
  'Ansehen',
  'Kontakt',
  'Artefakt',
  'Begleiter',
  'Zuflucht',
  'Mentor',
  'Stand',
] as const

/**
 * INT-000117: Altbestände (gespeicherte Charaktere und zwischengespeicherte
 * Erstellungen) tragen Ressourcenwerte noch unter den alten Bezeichnungen.
 * Die Zuordnung bildet sie beim Lesen wert-erhaltend auf die neuen Namen ab —
 * der gespeicherte Bestand selbst bleibt unverändert (Muster wie
 * `normalizeAttributeKey` für Attribut-Kürzel). Schlüssel sind Klein- schreibungen.
 */
export const RESSOURCEN_UMBENENNUNG: Readonly<Record<string, string>> = {
  geld: 'Vermögen',
  ruf: 'Ansehen',
  organisation: 'Zuflucht',
  lehrmeister: 'Mentor',
  // Historische Pluralform aus alten Abstammungsdaten (wurde dort bereits als
  // Ressourcenname erkannt); sie fließt in denselben Bestandsschlüssel ein.
  kontakte: 'Kontakt',
}

/**
 * Alle Namen, die als Ressource erkannt werden: die aktuellen Bezeichnungen
 * (ALL_RESOURCES), die Alt-Schreibweisen aus RESSOURCEN_UMBENENNUNG sowie die
 * historische Pluralform „Kontakte" aus alten Abstammungsdaten — jeweils in
 * Kleinschreibung. Begriffe innerhalb von Regeltexten sind davon unberührt.
 */
const BEKANNTE_RESSOURCEN_NAMEN: ReadonlySet<string> = new Set([
  ...ALL_RESOURCES.map((name) => name.toLowerCase()),
  ...Object.keys(RESSOURCEN_UMBENENNUNG),
  'kontakte',
])

/**
 * Ordnet einen Ressourcennamen auf die aktuelle Bezeichnung zu (Altbestand →
 * neuer Name); unbekannte Namen bleiben unverändert. Die Zuordnung ist
 * case-insensitive, damit auch abweichend geschriebene Bestandsschlüssel
 * (z. B. GELD) erfasst werden.
 */
export function normalisiereRessourcenName(name: string): string {
  return RESSOURCEN_UMBENENNUNG[name.toLowerCase()] ?? name
}

/** Entscheidet, ob ein Name (aktuell oder als Alt-Schreibweise) eine Ressource bezeichnet. */
export function istRessourcenName(name: string): boolean {
  return BEKANNTE_RESSOURCEN_NAMEN.has(name.toLowerCase())
}

/**
 * INT-000117: Normiert einen gespeicherten Ressourcen-Bestand für die Anzeige
 * und Weiterverarbeitung (Chronik-Bogen, Punkte-Verteilung, gelesener
 * Charakterzustand):
 *
 * - Alt-Schlüssel (Geld, Ruf, Organisation, Lehrmeister) werden wert-erhaltend
 *   auf die neuen Namen abgebildet; existieren Alt- und Neu-Schlüssel nebenei-
 *   nander, werden ihre Werte addiert (kein Verlust, keine Doppeltzeile).
 * - Bekannte Ressourcen erscheinen in der festen Reihenfolge ALL_RESOURCES,
 *   unabhängig von der Speicherreihenfolge (Muster wie `normiereAttribute`).
 * - Unbekannte Restschlüssel bleiben wert-erhaltend am Ende, damit niemand
 *   stillschweigend verworfen wird.
 */
export function normiereRessourcenBestand(
  ressourcen: Record<string, number>,
): Record<string, number> {
  const zusammengefasst: Record<string, number> = {}
  for (const [key, value] of Object.entries(ressourcen)) {
    const canonical = normalisiereRessourcenName(key)
    zusammengefasst[canonical] = (zusammengefasst[canonical] ?? 0) + value
  }
  const bekannt: Record<string, number> = {}
  for (const name of ALL_RESOURCES) {
    if (name in zusammengefasst) bekannt[name] = zusammengefasst[name]
  }
  const bekannteNamen = new Set<string>(ALL_RESOURCES)
  const rest = Object.entries(zusammengefasst).filter(([key]) => !bekannteNamen.has(key))
  return { ...bekannt, ...Object.fromEntries(rest) }
}
