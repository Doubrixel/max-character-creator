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
