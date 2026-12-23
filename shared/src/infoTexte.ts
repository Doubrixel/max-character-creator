/**
 * INT-000089 (SF-000027): Kurze Erklärungstexte für Elemente des Chronik-
 * Charakterbogens. Sie füllen das rechts geöffnete Info-/Detailfenster für
 * Elemente, für die es keine Bibliothekstexte gibt (Attribute und Ressourcen).
 * Talente, Stärken, Meisterschaften, Zauber, Rassen und Kulturen verwenden
 * weiterhin die Beschreibungen aus der Bibliothek.
 */

import type { AttributeKey } from './attributes'

/** Erklärung je Attribut (kanonisches 10-Attribute-Schema, HIN = Hingabe). */
export const ATTRIBUTE_ERKLAERUNGEN: Record<AttributeKey, string> = {
  MUT: 'Mut misst Willenskraft, Nervenruhe und den Entschluss, im entscheidenden Moment zu handeln. Er geht in Proben gegen Furcht, Einschüchterung und magische Beeinflussung ein.',
  KLU: 'Klugheit beschreibt logisches Denkvermögen, Gedächtnis und die Fähigkeit, Zusammenhänge zu erkennen und Schlüsse zu ziehen.',
  INT: 'Intuition steht für Wahrnehmungsgabe, Gespür für Situationen und Menschen und das schnelle Erfassen des Unausgesprochenen.',
  CHA: 'Charisma umfasst Ausstrahlung, Überzeugungskraft und die Fähigkeit, andere zu führen, zu beeinflussen und für sich einzunehmen.',
  MYS: 'Mystik misst die Verbindung des Charakters zu magischen Kräften und die Fähigkeit, sie zu spüren und zu kanalisieren.',
  HIN: 'Hingabe beschreibt Widmung, Vertrauen und die Stärke, sich voll einer Sache, einem Ziel oder einem Glauben zu verschreiben.',
  FIN: 'Fingerfertigkeit umfasst die Geschicklichkeit der Hände für Feinarbeit, präzise Handgriffe und filigrane Arbeiten.',
  GEW: 'Gewandtheit beschreibt Beweglichkeit, Reaktionsschnelligkeit und Körperkontrolle.',
  KON: 'Konstitution misst Widerstandskraft, Ausdauer und die Gesundheit des Körpers.',
  KRA: 'Kraft steht für rohe Körperkraft und Muskelstärke.',
}

/** Erklärung je Ressource (Schlüssel in Kleinschreibung, Lookup case-insensitive). */
export const RESSOURCEN_ERKLAERUNGEN: Readonly<Record<string, string>> = {
  geld: 'Geld umfasst Münzen, Wertsachen und liquide Mittel des Charakters.',
  ruf: 'Ruf beschreibt, wie bekannt und angesehen der Charakter in der Welt ist.',
  kontakt: 'Kontakte sind Personen, an die sich der Charakter für Informationen oder Hilfe wenden kann.',
  artefakt: 'Artefakte sind besondere Gegenstände mit Bedeutung oder besonderen Eigenschaften.',
  begleiter: 'Begleiter sind Tiere oder Gefährten, die dem Charakter zur Seite stehen.',
  organisation: 'Organisationen sind Gruppierungen, denen der Charakter angehört oder die ihn unterstützen.',
  lehrmeister: 'Lehrmeister sind erfahrene Lehrer, von denen der Charakter neue Fertigkeiten erlernen kann.',
}
