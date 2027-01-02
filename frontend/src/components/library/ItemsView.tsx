import { useState, useEffect, useRef } from 'react'
import {
  ATTRIBUTE_KEYS,
  DEFAULT_ITEM_KATEGORIE,
  ITEM_KATEGORIEN,
  ITEM_KOMPLEXITAETSSTUFEN,
  ITEM_MAX_ATTRIBUTE_AKTIV,
  ITEM_VERFUEGBARKEITSSTUFEN,
  ITEM_NACHBEARBEITET_LABEL,
  ITEM_UNVOLLSTAENDIG_HINWEIS,
  bautItemConfig,
  itemHatAttributePanel,
  itemHatMindestattributePanel,
  itemKategorieDefinition,
  itemKomplexitaetsStufeLabel,
  itemMerkmale,
  itemMerkmalStufeEingabeWert,
  itemMerkmalStufeRoemisch,
  itemNachbearbeitetFlag,
  itemNachbearbeitetListeAnwenden,
  itemSpeichernAusfuehren,
  erstelleSchreibkette,
  pruefeUndSetzeNachbearbeitetHaken,
  MELDUNG_NACHBEARBEITET,
  MELDUNG_NACHBEARBEITET_UNVOLLSTAENDIG,
  MELDUNG_ITEM_SPEICHERN,
  type ItemServerZugriff,
  itemParameterFelder,
  itemVerfuegbarkeitLabel,
  itemWaffenarten,
  itemWaffenartLabel,
  itemWaffenartPflicht,
  itemZeigeUnvollstaendigHinweis,
  isItemMerkmalStufeZiffer,
  parseItemImport,
  planItemImport,
  fuehreItemImportAus,
  type ItemImportMeldung,
  isItemWaffenartKey,
  readItemAttributeKeys,
  readItemAttributeKeysInSpeicherReihenfolge,
  readItemKomplexitaetsStufe,
  readItemMerkmalAuswahl,
  readItemMerkmalStufenAngezeigt,
  readItemMindestattribute,
  readItemKategorie,
  readItemNachbearbeitet,
  readItemWaffenart,
  type ItemParameterFeld,
} from '@mcc/shared'
import { useAppContext } from '../../context/AppContext'

const API_BASE = import.meta.env.VITE_API_URL || ''

// INT-000105: Bibliothek → Items nach 5 Kategorien (Panel-Auswahl statt
// Typ-Dropdown), Architektur analog Reiter „Stärken" (Kartenliste, Formular,
// Detailbereich). Je nach Kategorie sind genau die im Auftrag gelisteten
// Parameter ausfüllbar; Merkmale, Verfügbarkeit und die Attribut-Panels sind
// Panels („Attribute" nur für Waffen, „Mindestattribute" für alle Kategorien
// außer „Gegenstand"). Alle Kategorie-/Merkmal-/Attributdaten liegen im
// config-JSON.
//
// INT-000106 (Auftraggeber-Rückmeldung): drei Verfeinerungen —
// 1. „Attribute" ist eine reine Ankreuzauswahl (10 Checkboxen, kein
//    Modifikator-Textfeld, Max 2); gespeichert werden nur die aktiven Kürzel.
//    „Mindestattribute" behält Checkbox + Textfeld.
// 2. „Komplexität" ist ein Stufen-Panel im Stil des Verfügbarkeits-Panels:
//    genau eine Stufe Ungelernt/Geselle/Fachmann/Meister (Radio-Gruppe) plus
//    der unabhängige Zusatzschalter „Anleitung"; bei allen 5 Kategorien.
// 3. Merkmale als kompaktes Raster (etwa 5 pro Zeile, siehe
//    .items-merkmale-grid in der theme.css); *-Merkmale als Instanzen mit je
//    eigenem, optionalem Textfeld (freier Vermerk/Wert).
//
// INT-000107 (Auftraggeber-Rückmeldung): zwei weitere Verfeinerungen —
// 1. „Attribute" übernimmt das Layout des Mindestattribute-Panels (gleiche
//    Zellgrößen, gleiche Anordnung der 10 Checkboxen, identische Struktur
//    attributeGrid + attributeRow); es bleibt eine reine Ankreuzauswahl ohne
//    Textfelder, Max-2-Sperre und Hinweistext bleiben.
// 2. *-Merkmale sind normale Checkboxen wie alle übrigen (anklicken = wählen,
//    erneut anklicken = abwählen) — keine „+ hinzufügen"-Buttons, keine
//    Chips mit „×", keine „Vermerk (Instanz n)"-Textfelder mehr. Beim
//    Ankreuzen erscheint dahinter, in derselben Zeile rechts der Checkbox,
//    ein Textfeld für die gewünschte Stufe (frei, optional; Abwählen leert
//    es). Speicherformat: `merkmale` als Array der Namen, `merkmalStufen`
//    als Record Name → Stufe; Altbestand im Instanz-Format wird defensiv
//    gelesen (readItemMerkmalAuswahl/readItemMerkmalStufen).
//
// INT-000108 (Auftraggeber-Rückmeldung + QA-Fix): drei Verfeinerungen —
// 1. „Attribute" und „Mindestattribute" zeigen die 10 Checkboxen im
//    5er-Raster (2 Zeilen à 5 auf Desktop 1280×720; schmalere Viewports
//    brechen responsiv um). Beide Panels teilen weiterhin dasselbe Zell-
//    raster (attributeGrid) und bleiben optisch identisch. Das Modifikator-
//    feld des Mindestattribute-Panels erscheint bei schmalen Zellen
//    innerhalb der Zelle unterhalb der Checkbox (attributeRow bricht um),
//    statt in die Nachbarzelle zu überlappen.
// 2. Merkmale-Raster mit von Anfang an fixer, einheitlicher Zellenhöhe:
//    der Platz für das Stufenfeld eines *-Merkmals ist in jeder Zelle
//    reserviert; das Feld liegt absolut innerhalb der eigenen Zelle, sein
//    Erscheinen verschiebt also keine andere Zelle, Zeile oder den Panel-
//    hinweistext (behebt TC-INT107-04). Der Hinweistext beschreibt das
//    Verhalten korrekt (Stufenfeld unterhalb der Checkbox in der Zelle).
// 3. Kategorie-Karten — ausdrücklich auch der alleinige Eintrag einer
//    Gruppe — sind echte <button>-Elemente: im Accessibility-Tree
//    zuverlässig als klickbare Karte (Rolle button, cursor=pointer)
//    erkennbar und per Tastatur bedienbar (behebt TC-INT107-06: alleiniger
//    Eintrag erschien als schlichter Text ohne Klick-Verhalten).
//
// INT-000109 (Auftraggeber-Rückmeldung zu SF-000032): Das Stufenfeld eines
// *-Merkmals steht jetzt rechts neben dem Merkmal in derselben Zeile (nicht
// darunter) und nimmt ausschließlich die Ziffern 1–5 entgegen — Buchstaben,
// „0“, „6“–„9“ und mehrstellige Zahlen sind weder per Tastatur noch per
// Paste eintragbar (Eingabeverhinderung, keine Fehlermeldung). Erst beim
// Verlassen des Feldes oder mit Enter wird die Ziffer in die römische Ziffer
// (I, II, III, IV, V) umgewandelt und dem Merkmalsnamen angehängt
// (z. B. „Defensiv II *“); danach verschwindet das Textfeld. Abwählen setzt
// Name und Eingabe zurück. Gespeichert wird der umgewandelte Wert in
// `merkmalStufen`; Altbestände mit Ziffern-Angabe („2“) werden beim Öffnen
// in die römische Darstellung überführt (readItemMerkmalStufenAngezeigt).
//
// INT-000110 (Auftraggeber-Rückmeldung zu SF-000032): Das Panel „Waffenart"
// steht unmittelbar unter dem Kategorie-Panel und vor dem Feld „Name *“ —
// im selben Stil wie „Kategorie“/„Verfügbarkeit“ (fieldset/legend, klickbare
// Auswahlkacheln mit Radio, kein Dropdown, kein Textfeld). Es erscheint nur
// bei Nahkampfwaffe (Hiebwaffen, Kettenwaffen, Klingenwaffen, Raufen,
// Stangenwaffen) und Fernkampfwaffe (Schusswaffen, Wurfwaffen) und ist dort
// Pflicht („Bitte eine Waffenart wählen.“); Schild, Rüstung und Gegenstand
// zeigen es weder sichtbar noch im DOM. Die Waffenart ist eine reine
// Zusatzangabe: sie verändert weder Parameter noch Attribute/Mindestattribute/
// Merkmale und wird nicht berechnet. Gespeichert wird sie als `waffenart`
// (stabiler Schlüssel je Option); die Listenkarte zeigt sie als zusätzliche
// Zeile „Waffenart: …“ im Stil der Preis-Zeile, der Detailbereich als eigene
// Zeile. Beim Kategoriewechsel wird eine dort ungültige Auswahl zurückgesetzt.
//
// INT-000113 (Auftraggeber-Rückmeldung zu SF-000033): Einträge, bei denen
// mindestens ein Feld ihrer Kategorie leer ist, werden auf der Listenkarte
// farblich hervorgehoben und tragen den sichtbaren Hinweis „unvollständig“
// sowie einen Haken „Nachbearbeitet“. Der Haken wird gesetzt, wenn der
// Eintrag nachbearbeitet wurde; die Markierung verschwindet dann sofort und
// dauerhaft (das Flag `nachbearbeitet` liegt im config-JSON und übersteht
// jedes Speichern). Technisch:
// 1. Die Karte ist jetzt ein Container (`div`) mit der Auswahl-Schaltfläche
//    (`button`) und — nur bei markierten Einträgen — der Hakenzeile. Ein
//    Checkbox-Element darf nicht in einem `button` verschachtelt sein; die
//    Auswahl-Schaltfläche bleibt aber wie bisher eine echte, per Maus und
//    Tastatur bedienbare Schaltfläche (auch als alleiniger Eintrag einer
//    Gruppe — INT-000108 darf nicht regressieren).
// 2. Der Hinweis „unvollständig“ steht innerhalb der Auswahl-Schaltfläche
//    (im Accessibility Tree als Text der Karte lesbar), der Haken
//    „Nachbearbeitet“ daneben — als eigenes, per Tab erreichbares
//    Checkbox-Element mit zugänglichem Namen.
// 3. Ein Klick auf den Haken wählt den Eintrag nicht aus (er liegt außerhalb
//    der Schaltfläche) und speichert nur das Flag „Nachbearbeitet“ (alle
//    übrigen config-Schlüssel bleiben unverändert).
// 4. Das config-Objekt wird beim Speichern über `bautItemConfig` (Shared)
//    aufgebaut; das Flag „Nachbearbeitet“ wird dabei übernommen, damit die
//    Markierung beim Bearbeiten und Speichern nicht verloren geht. Maßgeblich
//    ist der gespeicherte Stand des Eintrags: Der Haken kann auch gesetzt
//    werden, während das Formular für denselben Eintrag offen ist — das Flag
//    wird beim Speichern aus dem aktuellen Listenstand gelesen
//    (`itemNachbearbeitetFlag`), damit es nicht verloren geht.
// 5. Der Fehlerpfad des Hakens ist abgesichert: Netzwerkfehler und
//    Fehlerstatus werden gemeldet (keine unbehandelte Promise-Rejection),
//    das Ankreuzfeld ist kontrolliert an den gespeicherten Stand gebunden
//    und während des laufenden Vorgangs gesperrt. Ein config-Bestand, der
//    kein verwertbares JSON-Objekt ist, wird nicht überschrieben (kein
//    Datenverlust) — der Zustand wird gemeldet.
//
// INT-000116 (Auftraggeber-Rückmeldung zu SF-000033): Der Haken
// „Nachbearbeitet“ prüft beim Setzen erneut die Vollständigkeit des Eintrags —
// mit der bestehenden INT-000113-Regel, auf Basis des aktuellen Serverstands
// (Name, Beschreibung, config; der Listenstand dient als Ersatz):
// 1. Vollständig → wie bisher: Das Flag wird gespeichert; Markierung und Haken
//    verschwinden sofort und dauerhaft (auch späteres Leeren von Feldern holt
//    die Markierung nicht zurück).
// 2. Unvollständig → es wird kein Flag gespeichert: Der Eintrag bleibt bzw.
//    ist sofort wieder als unvollständig geflaggt — Hinweis „unvollständig“,
//    Hervorhebung und das unausgewählte Ankreuzfeld „Nachbearbeitet“ bleiben
//    sichtbar, auch nach dem Neuladen der Seite. Das Ankreuzfeld geht sofort
//    wieder in den unausgewählten Zustand zurück (kontrolliert gebunden,
//    `checked={false}`); zusätzlich erscheint eine kurze, neutrale Rückmeldung
//    auf der Karte (Implementierungsdetail, kein Konsolenfehler).
// 3. Die Prüfung läuft in der bestehenden Schreibkette und ändert die
//    Kartenauswahl nicht; Karten- und Checkbox-Bedienung (Maus/Tastatur)
//    bleiben unverändert.
// 4. Eine bestehende Markierung bleibt über ein Formular-Speichern hinweg
//    bestehen (ein Speichern entfernt sie nicht — der Haken ist der Weg, sie
//    zu beenden): Wird ein markierter Eintrag im Formular vervollständigt und
//    gespeichert, bleiben Hinweis, Hervorhebung und Haken sichtbar, bis der
//    Haken geklickt wird (dann Zweig 1 oder 2). Umgesetzt über eine
//    sitzungsbezogene Merkliste der als unvollständig gesehenen Einträge —
//    nach dem Neuladen folgt die Markierung der INT-000113-Regel.

interface ItemEntry {
  id: string
  name: string
  description: string | null
  config: string | null
  createdAt: number | null
  updatedAt: number | null
}

function parseConfig(config: string | null): Record<string, unknown> {
  try {
    const parsed = config ? JSON.parse(config) : null
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>
    }
  } catch {
    // Altbestand ohne gültiges JSON: ohne Kategorie-Konfiguration weiterlesen.
  }
  return {}
}

function readStringRecord(value: unknown): Record<string, string> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {}
  const result: Record<string, string> = {}
  for (const [key, entry] of Object.entries(value)) {
    if (typeof entry === 'string' && entry !== '') result[key] = entry
  }
  return result
}

export default function ItemsView() {
  const { reportApiError } = useAppContext()
  const [entries, setEntries] = useState<ItemEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  // INT-000112: Import aus Datei — Ergebniszeile und Meldungsliste.
  const importInputRef = useRef<HTMLInputElement>(null)
  const [importing, setImporting] = useState(false)
  const [importResult, setImportResult] = useState<{
    imported: number
    skipped: number
    meldungen: ItemImportMeldung[]
  } | null>(null)

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [kategorie, setKategorie] = useState<string | null>(null)
  const [verfuegbarkeit, setVerfuegbarkeit] = useState('')
  const [felder, setFelder] = useState<Record<string, string>>({})
  // INT-000106: „Attribute" ohne Textfelder — nur die aktiven Kürzel.
  const [attributAktiv, setAttributAktiv] = useState<string[]>([])
  // „Mindestattribute" unverändert: Checkbox + Modifikator-Textfeld, Max 2.
  const [mindestAttributAktiv, setMindestAttributAktiv] = useState<string[]>([])
  const [mindestAttributWerte, setMindestAttributWerte] = useState<Record<string, string>>({})
  // INT-000106: Komplexität als Stufen-Panel (wie Verfügbarkeit) — genau eine
  // Stufe (null = keine gewählt) plus unabhängiger Zusatzschalter „Anleitung".
  const [komplexitaetsStufe, setKomplexitaetsStufe] = useState<string | null>(null)
  const [komplexitaetAnleitung, setKomplexitaetAnleitung] = useState(false)
  // INT-000107: Merkmale als reine Checkbox-Auswahl — die gewählten Namen
  // (einfache und *-Merkmale, je Name höchstens einmal); *-Merkmale führen
  // zusätzlich ein optionales Stufenfeld neben der Checkbox.
  // INT-000109: Die Stufe ist eine Ziffer 1–5; umgewandelt wird sie beim
  // Verlassen des Feldes oder mit Enter in eine römische Ziffer, die dem
  // Merkmalsnamen angehängt wird (`merkmalStufen`).
  const [merkmalAktiv, setMerkmalAktiv] = useState<string[]>([])
  const [merkmalStufen, setMerkmalStufen] = useState<Record<string, string>>({})
  // INT-000109: Laufende Eingabe im offenen Stufenfeld (nur Ziffer 1–5).
  const [merkmalStufeEingabe, setMerkmalStufeEingabe] = useState<Record<string, string>>({})
  // INT-000110: Waffenart — reine Zusatzangabe der beiden Waffenkategorien
  // (null = keine gewählt); Pflicht beim Speichern einer Waffe.
  const [waffenart, setWaffenart] = useState<string | null>(null)
  // INT-000111: Optionale, mehrzeilige Beschreibung — letztes Formularfeld
  // vor den Schaltflächen; leeres/whitespace-only Feld wird als null
  // gespeichert.
  const [description, setDescription] = useState('')
  // INT-000113: Flag „Nachbearbeitet“ des bearbeiteten Eintrags — wird beim
  // Speichern in das neue config übernommen, damit die Markierung nicht
  // verloren geht.
  const [nachbearbeitet, setNachbearbeitet] = useState(false)
  // INT-000113: Laufender Vorgang „Haken setzen“ — der Haken des betroffenen
  // Eintrags wird während des Speicherns gesperrt (kein Doppelversand).
  const [nachbearbeitetPendingId, setNachbearbeitetPendingId] = useState<string | null>(null)
  // INT-000116: Rückmeldung für Einträge, deren Haken-Klick abgelehnt wurde,
  // weil der Eintrag weiterhin unvollständig ist (kein Flag gespeichert —
  // die Karte bleibt markiert). Je Eintrag die Meldung; keine Konsolenfehler
  // (AK 6) und keine Fehlermeldung — der Vorgang ist fachlich korrekt.
  const [nachbearbeitetAbgewiesen, setNachbearbeitetAbgewiesen] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState<string | null>(null)

  /**
   * INT-000112: Namen der Einträge, die dem Server nachweislich bekannt sind.
   * Der Import stützt sich darauf (statt auf den ggf. noch nicht aktualisierten
   * `entries`-State), damit ein direkt folgender Importlauf keine Dubletten
   * erzeugt. Der Stand wird bei jedem Neuladen aus der Serverantwort
   * übernommen und während eines Laufs um die neu angelegten Namen ergänzt.
   */
  const importBekannteNamenRef = useRef<string[]>([])

  /**
   * INT-000113: Schreibkette für die Items der Bibliothek — alle
   * Schreibvorgänge (Speichern im Formular, Haken „Nachbearbeitet“) laufen
   * nacheinander. Ohne diese Reihenfolge könnte ein parallel laufender
   * Haken-Vorgang das Flag „Nachbearbeitet“ wieder löschen (das Flag geht beim
   * Speichern verloren, die Markierung kehrt dauerhaft wieder).
   */
  const schreibketteRef = useRef(erstelleSchreibkette())

  /**
   * INT-000113: Das zuletzt gespeicherte Flag „Nachbearbeitet“ je Eintrag.
   * Der Eintrag kann während des offenen Formulars markiert werden; das
   * Flag liegt hier auch dann vor, wenn der Serverstand noch nicht wieder
   * gelesen wurde. Das Flag wird nie entfernt.
   */
  const nachbearbeitetFlagRef = useRef<Record<string, boolean>>({})

  /**
   * INT-000116: Die IDs der Einträge, deren Markierung „unvollständig“ in
   * dieser Sitzung bereits bestanden hat. Ein Formular-Speichern entfernt
   * eine bestehende Markierung nicht: Wird ein markierter Eintrag im Formular
   * vervollständigt und gespeichert, bleibt die Markierung (mit dem Haken
   * „Nachbearbeitet“) bestehen, bis der Haken gesetzt wird — der Klick prüft
   * dann erneut die Vollständigkeit (vollständig → Markierung weg, dauerhaft;
   * weiterhin unvollständig → bleibt markiert). Der Sitzungsbezug: Nach dem
   * Neuladen folgt die Markierung der Vollständigkeitsregel — Einträge, die
   * weiterhin unvollständig sind, bleiben ohnehin markiert; Einträge, die
   * vervollständigt wurden, ohne dass der Haken gesetzt wurde, zeigen nach
   * dem Neuladen wieder den reinen Feldstand.
   */
  const markiertGemerktRef = useRef<Set<string>>(new Set())

  /**
   * INT-000113: Der Eintrag, für den das Formular gerade offen ist — auch
   * wenn sich der Formularzustand zwischenzeitlich ändert.
   */
  const editingIdRef = useRef<string | null>(null)

  /**
   * INT-000113: Zugriff auf den Server für die Items — die beiden
   * HTTP-Aufrufe, die der Haken „Nachbearbeitet“ braucht (Stand laden und
   * config speichern).
   *
   * INT-000116: Der geladene Stand enthält neben dem config auch `name` und
   * `description` — die Vollständigkeit eines Eintrags bestimmt sich aus allen
   * drei Angaben (Name und Beschreibung sind eigene Felder des Eintrags, das
   * übrige liegt im config).
   */
  const itemServerZugriff: ItemServerZugriff = {
    ladeEintrag: async (id: string) => {
      const res = await fetch(`${API_BASE}/api/library/items/${id}`)
      if (!res.ok) return null
      const data = (await res.json()) as { config?: unknown; name?: unknown; description?: unknown }
      // INT-000116-Nachbesserung: Der Server liefert Name und Beschreibung
      // als volle Zeile — ein geliefertes `null` bedeutet „das Feld ist
      // leer“ und ist für die Vollständigkeitsprüfung maßgeblich. Nur ein
      // fehlendes Feld wird als `undefined` gemeldet; dafür setzt der Ablauf
      // den Listenstand-Wert als Ersatz ein (siehe
      // `pruefeUndSetzeNachbearbeitetHaken`).
      return {
        config: typeof data.config === 'string' ? data.config : null,
        name: data.name === null ? null : typeof data.name === 'string' ? data.name : undefined,
        description:
          data.description === null
            ? null
            : typeof data.description === 'string'
              ? data.description
              : undefined,
      }
    },
    speichereConfig: async (id: string, config: string) => {
      const res = await fetch(`${API_BASE}/api/library/items/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ config }),
      })
      return res.ok
    },
  }

  const load = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/library/items`)
      const data: ItemEntry[] = await res.json()
      const sorted = [...data].sort((a, b) => (a.createdAt ?? 0) - (b.createdAt ?? 0))
      importBekannteNamenRef.current = sorted.map(entry => entry.name)
      // INT-000113: Das gespeicherte Flag „Nachbearbeitet“ je Eintrag merken —
      // es wird beim Speichern im Formular übernommen (die Markierung geht
      // sonst verloren). Das Flag wird dabei MONOTON behandelt: Ein bereits
      // erfolgreich gespeichertes Flag wird durch einen älteren
      // Server-Schnappschuss ohne Flag nicht zurückgesetzt — die Markierung
      // kehrt dadurch nicht wieder (AK 4).
      const angewendet = itemNachbearbeitetListeAnwenden(
        sorted.map(entry => ({ id: entry.id, config: entry.config })),
        nachbearbeitetFlagRef.current,
      )
      nachbearbeitetFlagRef.current = { ...nachbearbeitetFlagRef.current, ...angewendet.flags }
      const eintraege = sorted.map((entry, index) => ({
        ...entry,
        config: angewendet.eintraege[index].config ?? null,
      }))
      // INT-000116: Die gemerkten Markierungen werden gepflegt — Einträge,
      // die nicht mehr existieren oder inzwischen das Flag „Nachbearbeitet“
      // tragen, fallen heraus; Einträge, die nach der INT-000113-Regel
      // unvollständig sind (ohne Flag), werden gemerkt. Eine bestehende
      // Markierung bleibt so über Formular-Speichern hinweg bestehen, bis
      // der Haken „Nachbearbeitet“ sie entfernt.
      const aktuelleIds = new Set(eintraege.map(entry => entry.id))
      const gemerkt = new Set<string>()
      for (const id of markiertGemerktRef.current) {
        const entry = aktuelleIds.has(id) ? eintraege.find(e => e.id === id) : undefined
        if (entry && !readItemNachbearbeitet(entry.config)) gemerkt.add(id)
      }
      for (const entry of eintraege) {
        if (
          itemZeigeUnvollstaendigHinweis({
            name: entry.name,
            description: entry.description,
            config: entry.config,
          })
        ) {
          gemerkt.add(entry.id)
        }
      }
      markiertGemerktRef.current = gemerkt
      setEntries(eintraege)
      setLoading(false)
    } catch {
      setLoading(false)
      reportApiError('Bibliotheksdaten konnten nicht geladen werden')
    }
  }

  useEffect(() => { load() }, [])

  const selectedEntry = entries.find(e => e.id === selectedId) ?? null

  const resetForm = () => {
    setName('')
    setKategorie(null)
    setVerfuegbarkeit('')
    setFelder({})
    setAttributAktiv([])
    setMindestAttributAktiv([])
    setMindestAttributWerte({})
    setKomplexitaetsStufe(null)
    setKomplexitaetAnleitung(false)
    setMerkmalAktiv([])
    setMerkmalStufen({})
    setMerkmalStufeEingabe({})
    setWaffenart(null)
    // INT-000111: Beschreibung leeren — kein Text aus einem bearbeiteten
    // Eintrag darf in einen neuen Eintrag übernommen werden.
    setDescription('')
    // INT-000113: Das Flag „Nachbearbeitet“ gehört zum Eintrag, nicht zum
    // Formular — ein neuer Eintrag startet ohne das Flag.
    setNachbearbeitet(false)
    setFormError(null)
    setEditingId(null)
    // INT-000113: Auch der Ref des bearbeiteten Eintrags wird zurückgesetzt.
    editingIdRef.current = null
  }

  const setFeld = (key: string, value: string) => {
    setFelder(prev => ({ ...prev, [key]: value }))
  }

  /**
   * INT-000110: Kategoriewechsel — eine in der neuen Kategorie ungültige
   * Waffenart wird zurückgesetzt (Wechsel auf Schild/Rüstung/Gegenstand oder
   * zwischen den beiden Waffenkategorien); eine gültige Auswahl bleibt
   * erhalten. Die Waffenart wirkt sonst auf keine anderen Felder.
   */
  const handleKategorieChange = (nextKategorie: string) => {
    setKategorie(nextKategorie)
    setWaffenart(prev => (prev !== null && isItemWaffenartKey(nextKategorie, prev) ? prev : null))
  }

  const toggleAttribut = (key: string, checked: boolean) => {
    // INT-000106: reine Ankreuzauswahl ohne Textfeld — die Max-2-Grenze bleibt.
    if (checked) {
      if (attributAktiv.length >= ITEM_MAX_ATTRIBUTE_AKTIV || attributAktiv.includes(key)) return
      setAttributAktiv([...attributAktiv, key])
    } else {
      setAttributAktiv(attributAktiv.filter(k => k !== key))
    }
  }

  const toggleMindestAttribut = (key: string, checked: boolean) => {
    if (checked) {
      // Dritte gleichzeitige Aktivierung wird verhindert (Max-2-Grenze).
      if (mindestAttributAktiv.length >= ITEM_MAX_ATTRIBUTE_AKTIV || mindestAttributAktiv.includes(key)) return
      setMindestAttributAktiv([...mindestAttributAktiv, key])
    } else {
      // Abwählen setzt das zugehörige Textfeld zurück auf leer.
      setMindestAttributAktiv(mindestAttributAktiv.filter(k => k !== key))
      const next = { ...mindestAttributWerte }
      delete next[key]
      setMindestAttributWerte(next)
    }
  }

  const setMindestAttributWert = (key: string, value: string) => {
    setMindestAttributWerte(prev => ({ ...prev, [key]: value }))
  }

  /**
   * INT-000107: An-/Abwählen eines Merkmals — für einfache und *-Merkmale
   * identisch (anklicken = wählen, erneut anklicken = abwählen). Abwählen
   * entfernt auch die zugehörige Stufe (das Stufenfeld wird geleert).
   *
   * INT-000109: Abwählen setzt Name und Eingabe vollständig zurück — die
   * römische Ziffer verschwindet aus dem Merkmalsnamen, der gespeicherte
   * Wert und die offene Eingabe werden gelöscht. Erneutes Ankreuzen zeigt
   * wieder den Namen ohne Ziffer und ein leeres Stufenfeld.
   */
  const toggleMerkmal = (merkmalName: string, checked: boolean) => {
    if (checked) {
      if (merkmalAktiv.includes(merkmalName)) return
      setMerkmalAktiv([...merkmalAktiv, merkmalName])
    } else {
      setMerkmalAktiv(merkmalAktiv.filter(n => n !== merkmalName))
      setMerkmalStufen(prev => {
        if (!(merkmalName in prev)) return prev
        const next = { ...prev }
        delete next[merkmalName]
        return next
      })
      setMerkmalStufeEingabe(prev => {
        if (!(merkmalName in prev)) return prev
        const next = { ...prev }
        delete next[merkmalName]
        return next
      })
    }
  }

  /**
   * INT-000109: Eingabe im Stufenfeld — es sind ausschließlich die Ziffern
   * 1 bis 5 erlaubt. Buchstaben, „0“, „6“–„9“ und sonstige Zeichen werden
   * gar nicht erst übernommen (Eingabeverhinderung, keine Fehlermeldung);
   * eine mehrstellige Zahl leert das Feld (im Feld steht nie eine
   * mehrstellige Zahl); leer ist der Feldinhalt ebenfalls zulässig.
   */
  const setMerkmalStufeEingabeWert = (merkmalName: string, value: string) => {
    const angenommen = itemMerkmalStufeEingabeWert(value)
    if (angenommen === null) return
    setMerkmalStufeEingabe(prev => ({ ...prev, [merkmalName]: angenommen }))
  }

  /**
   * INT-000109: Umwandlung beim Verlassen des Feldes oder mit Enter — die
   * eingegebene Ziffer wird in die römische Ziffer umgewandelt und dem
   * Merkmalsnamen angehängt; danach verschwindet das Textfeld. Ohne
   * Eingabe wird nichts umgewandelt (das Merkmal wird ohne Stufe
   * gespeichert, das Feld bleibt offen und leer).
   */
  const merkmalStufeUebernehmen = (merkmalName: string) => {
    const eingabe = merkmalStufeEingabe[merkmalName] ?? ''
    setMerkmalStufeEingabe(prev => {
      if (!(merkmalName in prev)) return prev
      const next = { ...prev }
      delete next[merkmalName]
      return next
    })
    if (!isItemMerkmalStufeZiffer(eingabe)) return
    setMerkmalStufen(prev => ({ ...prev, [merkmalName]: itemMerkmalStufeRoemisch(eingabe) }))
  }

  const startEdit = (entry: ItemEntry) => {
    const cfg = parseConfig(entry.config)
    // Review-Fix INT-000107: Die Kategorie wird lokal aus dem config
    // abgeleitet — `setKategorie` ändert den State erst beim nächsten Render,
    // der nachfolgende Lesevorgang der Merkmale darf daher nicht den alten
    // State-Wert (`kategorie`) nutzen, sonst laden gespeicherte Merkmale und
    // Stufen beim ersten „Bearbeiten“ leer (und wären beim Speichern weg).
    const kategorieKey = readItemKategorie(entry.config)
    setKategorie(kategorieKey)
    setVerfuegbarkeit(typeof cfg.verfuegbarkeit === 'string' ? cfg.verfuegbarkeit : '')
    setFelder(readStringRecord(cfg))
    // INT-000106: „Attribute" als Kürzel-Liste (Altbestand mit Modifikator-
    // Texten wird beim Lesen auf die Kürzel abgebildet); „Mindestattribute"
    // unverändert mit Textfeld-Werten.
    setAttributAktiv(readItemAttributeKeys(cfg.attribute))
    const mindest = readItemMindestattribute(cfg.mindestattribute)
    setMindestAttributAktiv(mindest.aktiv)
    setMindestAttributWerte(mindest.werte)
    // INT-000106: Komplexitätsstufe (Alt-Freitext ergibt null = keine
    // Vorauswahl) und unabhängiger „Anleitung"-Schalter.
    setKomplexitaetsStufe(readItemKomplexitaetsStufe(cfg.komplexitaet))
    setKomplexitaetAnleitung(cfg.komplexitaetAnleitung === true)
    // INT-000107: Merkmale defensiv lesen — das neue Format (Array der Namen
    // plus `merkmalStufen`) und der Altbestand im Instanz-Format (Instanz-
    // Zahlen in `merkmale`, Instanz-Texte in `merkmalTexte`) landen
    // gleichermaßen als angekreuzte Checkbox; mehrere Instanzen eines
    // *-Merkmals kollabieren zu einer Auswahl mit der ersten nicht-leeren
    // Stufe. Nur Merkmale der gewählten Kategorie werden übernommen; das
    // Formular schlägt beim Laden nie fehl.
    const merkmalAuswahl = readItemMerkmalAuswahl(cfg.merkmale)
    // INT-000109: Altbestand mit Ziffern-Stufe („2“) wird beim Öffnen in die
    // römische Darstellung überführt („II“); Werte außerhalb von 1–5
    // (z. B. „abc“) bleiben unverändert erhalten.
    const merkmalStufenGespeichert = readItemMerkmalStufenAngezeigt(cfg.merkmalStufen, cfg.merkmalTexte)
    const defs = itemMerkmale(kategorieKey)
    setMerkmalAktiv(defs.filter(d => merkmalAuswahl.includes(d.name)).map(d => d.name))
    setMerkmalStufen(
      Object.fromEntries(
        defs
          .filter(d => merkmalAuswahl.includes(d.name) && merkmalStufenGespeichert[d.name] !== undefined)
          .map(d => [d.name, merkmalStufenGespeichert[d.name]]),
      ),
    )
    // INT-000109: Gespeicherte Stufen sind bereits umgewandelt — es wird
    // kein offenes Stufenfeld angezeigt.
    setMerkmalStufeEingabe({})
    // INT-000110: Waffenart vollständig laden — nur ein für die Kategorie
    // gültiger Key wird übernommen (defensiv; ein Waffen-Eintrag ohne
    // gespeicherte Waffenart öffnet das Formular ohne Vorauswahl).
    setWaffenart(readItemWaffenart(kategorieKey, cfg.waffenart))
    // INT-000111: Beschreibung mit dem gespeicherten Text vorbelegen.
    setDescription(entry.description ?? '')
    // INT-000113: Flag „Nachbearbeitet“ laden — es wird beim Speichern
    // übernommen, damit die Markierung nicht verloren geht.
    setNachbearbeitet(readItemNachbearbeitet(entry.config))
    setName(entry.name)
    setFormError(null)
    setEditingId(entry.id)
    // INT-000113: Der bearbeitete Eintrag auch im Ref führen (der Haken
    // könnte gesetzt werden, während das Formular offen ist).
    editingIdRef.current = entry.id
    setShowForm(true)
  }

  const handleSubmit = async () => {
    if (!name.trim()) {
      setFormError('Bitte einen Namen eingeben.')
      return
    }
    if (!kategorie) {
      setFormError('Bitte zuerst eine Kategorie wählen.')
      return
    }
    // INT-000110: Waffenart ist bei den beiden Waffenkategorien Pflicht; für
    // Schild, Rüstung und Gegenstand gilt keine Pflicht.
    if (itemWaffenartPflicht(kategorie) && !waffenart) {
      setFormError('Bitte eine Waffenart wählen.')
      return
    }
    setFormError(null)
    // INT-000113: Das Speichern läuft in der Schreibkette: Es startet erst,
    // wenn ein laufender Haken-Vorgang abgeschlossen ist. Damit kann das
    // Flag „Nachbearbeitet“ nicht verloren gehen, auch wenn während des
    // Haken-Vorgangs gespeichert wird (Entscheidung 3 / AK 5).
    // INT-000113: Nur ein erfolgreiches Speichern schließt das Formular — im
    // Fehlerfall bleibt die Eingabe erhalten.
    let gespeichert = false
    try {
      await schreibketteRef.current.ausfuehren(async () => {
        // INT-000113: Der config-Aufbau liegt als reine Funktion im
        // Shared-Bereich (`bautItemConfig`) — dort wird auch das Flag
        // „Nachbearbeitet“ des bearbeiteten Eintrags übernommen, damit die
        // Markierung das Speichern übersteht. Der übrige Aufbau ist
        // unverändert gegenüber INT-000105 bis INT-000111 (nur gesetzte Werte
        // werden gespeichert, die Reihenfolge der Parameterfelder folgt der
        // Kategorie).
        // INT-000113: Das Flag „Nachbearbeitet“ gehört zum Eintrag, nicht zum
        // Formular: Es wird beim Speichern aus dem aktuellen Serverstand des
        // bearbeiteten Eintrags gelesen (der Haken kann auch gesetzt werden,
        // während das Formular für denselben Eintrag offen ist) und mit dem
        // Formularzustand und dem zuletzt gespeicherten Flag verknüpft. So geht
        // das Flag beim Speichern nicht verloren — die Markierung kehrt nicht
        // wieder.
        const bearbeiteterId = editingId
        let standConfig: string | null | undefined = bearbeiteterId
          ? entries.find(e => e.id === bearbeiteterId)?.config
          : undefined
        if (bearbeiteterId) {
          try {
            const serverStand = await itemServerZugriff.ladeEintrag(bearbeiteterId)
            if (serverStand) standConfig = serverStand.config
          } catch {
            // Der Serverstand ist nicht lesbar — der Listenstand wird verwendet.
          }
        }
        const flagNachbearbeitet = itemNachbearbeitetFlag(
          standConfig,
          nachbearbeitet,
          bearbeiteterId ? nachbearbeitetFlagRef.current[bearbeiteterId] === true : false,
        )
        const config = bautItemConfig({
          kategorie,
          waffenart,
          verfuegbarkeit,
          felder,
          attributAktiv,
          mindestAttributAktiv,
          mindestAttributWerte,
          komplexitaetsStufe,
          komplexitaetAnleitung,
          merkmalAktiv,
          merkmalStufen,
          nachbearbeitet: flagNachbearbeitet,
        })
        const body = {
          name: name.trim(),
          config: JSON.stringify(config),
          // INT-000111: Beschreibung ist optional — getrimmt gespeichert, eine
          // leere Eingabe als null (die vorhandene Beschreibung bleibt beim
          // Bearbeiten erhalten, solange das Feld gefüllt ist).
          description: description.trim() || null,
        }
        if (bearbeiteterId) {
          // INT-000113: Ein HTTP-Fehlerstatus wird ausgewertet (nicht nur ein
          // abgelehnter Request) — ein Fehlerstatus wird gemeldet, das Formular
          // bleibt offen.
          const ergebnis = await itemSpeichernAusfuehren(async () => {
            const res = await fetch(`${API_BASE}/api/library/items/${bearbeiteterId}`, {
              method: 'PATCH',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(body),
            })
            return { ok: res.ok, status: res.status }
          })
          if (!ergebnis.ok) {
            reportApiError(ergebnis.meldung ?? MELDUNG_ITEM_SPEICHERN)
            return
          }
        } else {
          const ergebnis = await itemSpeichernAusfuehren(async () => {
            const res = await fetch(`${API_BASE}/api/library/items`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(body),
            })
            return { ok: res.ok, status: res.status }
          })
          if (!ergebnis.ok) {
            reportApiError(ergebnis.meldung ?? MELDUNG_ITEM_SPEICHERN)
            return
          }
        }
        // INT-000113: Das Nachladen der Liste läuft im selben Kettenvorgang —
        // ein Listen-Schnappschuss kann so nicht parallel zu einem Haken-Vorgang
        // entstehen und die Markierung wiederherstellen.
        gespeichert = true
        await load()
      })
    } catch {
      // INT-000113: Ein Fehler beim Speichern wird gemeldet (keine
      // unbehandelte Promise-Rejection, keine Konsolenfehler).
      reportApiError(MELDUNG_ITEM_SPEICHERN)
    }
    // INT-000113: Das Formular wird nur bei einem erfolgreichen Speichern
    // geschlossen — im Fehlerfall bleibt die Eingabe erhalten, damit der
    // Vorgang wiederholt werden kann (kein Datenverlust).
    if (!gespeichert) return
    resetForm()
    setShowForm(false)
  }

  const handleDelete = async (id: string) => {
    const res = await fetch(`${API_BASE}/api/library/items/${id}`, { method: 'DELETE' })
    if (res.ok) {
      if (selectedId === id) setSelectedId(null)
      setDeleteConfirm(null)
      setDeleteError(null)
      load()
    } else {
      const data = await res.json()
      setDeleteError(data.message || 'Löschen fehlgeschlagen')
      setDeleteConfirm(null)
    }
  }

  /**
   * INT-000112 (SF-000033): Import einer Textdatei mit Gegenstands-Blöcken.
   *
   * Ablauf (Muster des Reiters „Stärken“): Datei lesen, die Blöcke parsen,
   * je Block einen Eintrag per POST anlegen. Vorhandene Namen (getrimmt, ohne
   * Groß-/Kleinschreibung) werden übersprungen; unbekannte oder ungültige
   * Angaben werden gemeldet, nicht übernommen — der Eintrag wird trotzdem
   * angelegt. Ein fehlgeschlagener POST (Fehlerstatus oder abgelehnter
   * Request) beendet den Lauf nicht: Der Eintrag zählt nicht als importiert,
   * wird gemeldet, und die übrigen Blöcke werden weiter verarbeitet.
   */
  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setImporting(true)
    setImportResult(null)
    try {
      const content = await file.text()
      const parseErgebnis = parseItemImport(content)
      // Bekannte Namen: der Server-Stand (frisch geladen) plus die Namen, die
      // in einem früheren Lauf bereits angelegt wurden. So entstehen auch bei
      // einem direkt folgenden zweiten Lauf keine Dubletten.
      const bekannteNamen = [
        ...importBekannteNamenRef.current,
        ...entries.map(en => en.name),
      ]
      const plan = planItemImport(parseErgebnis, bekannteNamen)
      const lauf = await fuehreItemImportAus(plan, async block => {
        const res = await fetch(`${API_BASE}/api/library/items`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: block.name,
            description: null,
            config: JSON.stringify(block.config),
          }),
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
      })
      // Die im Lauf angelegten Namen gelten sofort als bekannt — auch wenn
      // das Neuladen noch aussteht.
      importBekannteNamenRef.current.push(...lauf.angelegtNamen)
      setImportResult({
        imported: lauf.imported,
        skipped: lauf.skipped,
        meldungen: [...parseErgebnis.meldungen, ...lauf.meldungen],
      })
      // Der Bestand wird neu geladen, bevor der Import wieder freigegeben
      // wird — ein direkt folgender Lauf sieht so den aktuellen Stand.
      await load()
    } catch (err) {
      console.error('Import fehlgeschlagen:', err)
      setImportResult({
        imported: 0,
        skipped: 0,
        meldungen: [{ name: '', grund: 'Der Import ist fehlgeschlagen.' }],
      })
    } finally {
      setImporting(false)
      e.target.value = ''
    }
  }

  /**
   * INT-000113: Haken „Nachbearbeitet" setzen — der Eintrag gilt als
   * nachbearbeitet: Die Markierung verschwindet sofort und kehrt nicht wieder
   * (auch nicht, wenn später ein Feld geleert wird). Gespeichert wird nur das
   * Flag `nachbearbeitet` im config-JSON; alle übrigen Angaben des Eintrags
   * bleiben unverändert (das config wird nicht neu aufgebaut). Der Klick
   * wählt den Eintrag nicht aus (der Haken liegt außerhalb der
   * Auswahl-Schaltfläche).
   *
   * INT-000116: Vor dem Speichern wird der Eintrag erneut auf Vollständigkeit
   * geprüft — mit der bestehenden INT-000113-Regel, auf Basis des aktuellen
   * Serverstands (Name, Beschreibung, config):
   * - Vollständig → wie bisher: Flag gespeichert, Markierung und Haken
   *   verschwinden sofort und dauerhaft.
   * - Unvollständig → es wird kein Flag gespeichert: Hinweis „unvollständig“,
   *   Hervorhebung und das unausgewählte Ankreuzfeld bleiben sichtbar (auch
   *   nach dem Neuladen); das Ankreuzfeld geht sofort wieder in den
   *   unausgewählten Zustand zurück (es ist kontrolliert an den gespeicherten
   *   Stand gebunden). Zusätzlich erscheint eine kurze, neutrale Rückmeldung
   *   auf der Karte (kein Konsolenfehler — AK 6).
   *
   * Fehlerpfad: Ein nicht erreichbarer Server oder ein Fehlerstatus werden
   * abgefangen und gemeldet (keine unbehandelte Promise-Rejection, keine
   * Konsolenfehler); das Ankreuzfeld wird kontrolliert an den gespeicherten
   * Stand gebunden und während des laufenden Vorgangs gesperrt.
   */
  const handleNachbearbeitet = async (entry: ItemEntry) => {
    // INT-000113: Solange ein Vorgang läuft, wird kein zweiter gesendet.
    if (nachbearbeitetPendingId !== null) return
    setNachbearbeitetPendingId(entry.id)
    try {
      // INT-000113: Der Vorgang läuft in der Schreibkette — er startet erst,
      // wenn ein laufendes Speichern abgeschlossen ist, und ein während des
      // Haken-Vorgangs ausgelöstes Speichern startet erst danach. Das Flag
      // „Nachbearbeitet“ kann dadurch nicht verloren gehen.
      // INT-000116: Der Vorgang prüft zuerst die Vollständigkeit (Serverstand
      // mit Name/Beschreibung/config; der Listenstand dient als Ersatz).
      const ergebnis = await schreibketteRef.current.ausfuehren(() =>
        pruefeUndSetzeNachbearbeitetHaken(itemServerZugriff, entry.id, {
          name: entry.name,
          description: entry.description,
          config: entry.config,
        }),
      )
      // INT-000116: Weiterhin unvollständig — kein Flag gespeichert, der
      // Eintrag bleibt markiert (Hinweis, Hervorhebung und unausgewähltes
      // Ankreuzfeld bleiben); kurze neutrale Rückmeldung auf der Karte.
      if (ergebnis.unvollstaendig) {
        setNachbearbeitetAbgewiesen(prev => ({
          ...prev,
          [entry.id]: MELDUNG_NACHBEARBEITET_UNVOLLSTAENDIG,
        }))
        return
      }
      if (!ergebnis.ok) {
        reportApiError(ergebnis.meldung ?? MELDUNG_NACHBEARBEITET)
        return
      }
      const config = ergebnis.config ?? entry.config
      // Der gespeicherte Stand wird sofort übernommen — Markierung und Haken
      // verschwinden ohne Neuladen der Seite.
      setEntries(prev => prev.map(e => (e.id === entry.id ? { ...e, config } : e)))
      // INT-000116: Die gemerkte Markierung dieses Eintrags wird entfernt —
      // der Haken (mit Vollständigkeitsprüfung) ist der Weg, eine bestehende
      // Markierung zu beenden; sie kehrt nicht wieder (das Flag ist gesetzt).
      markiertGemerktRef.current.delete(entry.id)
      // INT-000116: Eine vorherige Abweisungs-Rückmeldung dieses Eintrags ist
      // hinfällig — der Haken ist jetzt gespeichert.
      setNachbearbeitetAbgewiesen(prev => {
        if (!(entry.id in prev)) return prev
        const next = { ...prev }
        delete next[entry.id]
        return next
      })
      // INT-000113: Das gespeicherte Flag wird gemerkt: Ein Speichern im
      // offenen Formular übernimmt es dadurch, auch wenn der Serverstand noch
      // nicht wieder gelesen wurde.
      nachbearbeitetFlagRef.current[entry.id] = true
      // Ist für diesen Eintrag gerade das Formular offen, wird der
      // Formularzustand nachgeführt — das Flag darf beim anschließenden
      // Speichern nicht verloren gehen.
      if (editingIdRef.current === entry.id) setNachbearbeitet(true)
    } catch {
      reportApiError(MELDUNG_NACHBEARBEITET)
    } finally {
      setNachbearbeitetPendingId(null)
    }
  }

  if (loading) return <div style={styles.loading}>Lade...</div>

  const gruppen = ITEM_KATEGORIEN.map(k => ({
    kategorie: k,
    eintraege: entries.filter(e => readItemKategorie(e.config) === k.key),
  }))

  const renderGrid = (gruppe: string, eintraege: ItemEntry[]) => (
    <div style={styles.gridSection}>
      <h3 style={styles.gridTitle}>{gruppe} ({eintraege.length})</h3>
      <div style={styles.grid}>
        {eintraege.map(entry => {
          const cfg = parseConfig(entry.config)
          const eintragKategorie = readItemKategorie(entry.config)
          // INT-000110: Waffenart als zusätzliche Zeile der Karte (im Stil
          // der Preis-Zeile); nur für die beiden Waffenkategorien und nur
          // bei einer gültigen gespeicherten Waffenart.
          const eintragWaffenart = itemWaffenartLabel(eintragKategorie, cfg.waffenart)
          // INT-000113: Markierung „unvollständig" — der Eintrag ist
          // unvollständig, wenn mindestens ein Feld seiner Kategorie leer ist,
          // und sein Flag „Nachbearbeitet" ist nicht gesetzt (dann kehrt die
          // Markierung nicht wieder).
          // INT-000116: Eine in dieser Sitzung bestehende Markierung bleibt
          // bestehen, bis der Haken gesetzt wird — auch wenn der Eintrag im
          // Formular vervollständigt und gespeichert wurde (ein Formular-
          // Speichern entfernt eine bestehende Markierung nicht; der Haken
          // prüft beim Klick erneut die Vollständigkeit). Nach dem Neuladen
          // folgt die Markierung der INT-000113-Regel.
          const markiert =
            itemZeigeUnvollstaendigHinweis({
              name: entry.name,
              description: entry.description,
              config: entry.config,
            }) ||
            (!readItemNachbearbeitet(entry.config) && markiertGemerktRef.current.has(entry.id))
          // INT-000108: Karte als echter <button> statt div mit onClick —
          // damit ist jeder Eintrag (auch der alleinige einer Gruppe) im
          // Accessibility-Tree als klickbare Karte (Rolle button,
          // cursor=pointer) erkennbar, per Maus und Tastatur bedienbar und
          // rendert unabhängig von der Gruppengröße identisch.
          // INT-000113: Der Container nimmt die Optik der Karte auf; die
          // Auswahl-Schaltfläche darin bleibt eine echte Schaltfläche, damit
          // die Checkbox „Nachbearbeitet" nicht in einem `button`
          // verschachtelt sein muss.
          return (
            <div
              key={entry.id}
              style={{
                ...styles.card,
                // INT-000113: Die Auswahl wird über den Rahmen (outline)
                // angezeigt, damit die Hervorhebung „unvollständig" (Hintergrund
                // und Rand) auch beim ausgewählten Eintrag sichtbar bleibt.
                ...(selectedId === entry.id ? styles.cardSelected : {}),
                ...(markiert ? styles.cardUnvollstaendig : {}),
              }}
            >
              <button
                type="button"
                style={styles.cardButton}
                onClick={(e) => {
                  setSelectedId(entry.id === selectedId ? null : entry.id)
                  ;(e.currentTarget as HTMLElement).blur()
                }}
              >
                <span style={styles.cardHeader}>
                  <span style={styles.cardName}>{entry.name}</span>
                  {typeof cfg.preis === 'string' && cfg.preis !== '' && (
                    <span style={styles.cardMeta}>Preis: {cfg.preis}</span>
                  )}
                  {eintragWaffenart !== '' && (
                    <span style={styles.cardMeta}>Waffenart: {eintragWaffenart}</span>
                  )}
                  {/* INT-000113: Der Hinweis „unvollständig" steht als Text
                      in der Karte (zusätzlich zur farblichen Hervorhebung —
                      Barrierefreiheit). */}
                  {markiert && (
                    <span style={styles.cardUnvollstaendigText}>{ITEM_UNVOLLSTAENDIG_HINWEIS}</span>
                  )}
                </span>
              </button>
              {/* INT-000113: Der Haken „Nachbearbeitet" liegt außerhalb der
                  Auswahl-Schaltfläche (eine Checkbox darf nicht in einem
                  `button` stehen) — er ist per Tab erreichbar, mit der
                  Leertaste umschaltbar und wählt den Eintrag nicht aus. */}
              {markiert && (
                <label style={styles.cardNachbearbeitet}>
                  {/* Das Ankreuzfeld ist kontrolliert an den gespeicherten
                      Stand gebunden: Solange das Flag nicht gespeichert ist,
                      ist es nicht angehakt (ein fehlgeschlagener Vorgang
                      hinterlässt keinen falschen Haken in der Oberfläche);
                      sobald das Flag gespeichert ist, verschwinden Markierung
                      und Hakenzeile vollständig. Während des laufenden
                      Vorgangs ist das Feld gesperrt (kein Doppelversand).
                      INT-000116: Wurde der Klick abgelehnt (der Eintrag ist
                      weiterhin unvollständig), geht das Feld sofort wieder in
                      den unausgewählten Zustand zurück — es bleibt auf der
                      Karte sichtbar, es entsteht kein dauerhafter Zustand
                      „angehakt“. */}
                  <input
                    type="checkbox"
                    aria-label={ITEM_NACHBEARBEITET_LABEL}
                    checked={false}
                    disabled={nachbearbeitetPendingId !== null}
                    onChange={() => { void handleNachbearbeitet(entry) }}
                  />
                  <span>{ITEM_NACHBEARBEITET_LABEL}</span>
                </label>
              )}
              {/* INT-000116: Kurze, neutrale Rückmeldung nach einem
                  abgelehnten Haken-Klick (der Eintrag ist weiterhin
                  unvollständig, es wurde kein Flag gespeichert). Sie steht
                  außerhalb des Labels (der zugängliche Name des Ankreuzfelds
                  bleibt „Nachbearbeitet“) und ist kein Fehler. */}
              {markiert && nachbearbeitetAbgewiesen[entry.id] && (
                <span style={styles.cardNachbearbeitetAbgewiesen}>
                  {nachbearbeitetAbgewiesen[entry.id]}
                </span>
              )}
            </div>
          )
        })}
        {eintraege.length === 0 && (
          <div style={styles.gridEmpty}>Keine Einträge vorhanden.</div>
        )}
      </div>
    </div>
  )

  /**
   * INT-000106: Das Panel „Attribute" ist eine reine Ankreuzauswahl — genau
   * die 10 Checkboxen, kein Modifikator-Textfeld (weder sichtbar noch im DOM),
   * keine Platzhalter; das dritte Ankreuzfeld bleibt bei zwei aktiven
   * Attributen gesperrt (Max 2).
   *
   * INT-000107: Identisches Layout wie „Mindestattribute" — gleiche Zellen
   * (attributeGrid) und gleiche Zeilenstruktur (attributeRow), sodass die
   * Checkboxen in beiden Panels gleich groß und gleich angeordnet sind;
   * referenziert ist das unveränderte Mindestattribute-Panel.
   */
  const renderAttributPanel = (aktive: string[]) => {
    const amLimit = aktive.length >= ITEM_MAX_ATTRIBUTE_AKTIV
    return (
      <fieldset style={styles.panel} key="attribute">
        <legend style={styles.panelLegend}>Attribute</legend>
        <div style={styles.attributeGrid}>
          {ATTRIBUTE_KEYS.map(key => {
            const istAktiv = aktive.includes(key)
            const gesperrt = !istAktiv && amLimit
            return (
              <div key={key} style={styles.attributeRow}>
                <label style={istAktiv ? styles.attributeLabelAktiv : styles.attributeLabel}>
                  <input
                    type="checkbox"
                    checked={istAktiv}
                    disabled={gesperrt}
                    onChange={e => toggleAttribut(key, e.target.checked)}
                  />
                  <span>{key}</span>
                </label>
              </div>
            )
          })}
        </div>
        <span style={styles.fieldHint}>
          Maximal {ITEM_MAX_ATTRIBUTE_AKTIV} Attribute gleichzeitig.
        </span>
      </fieldset>
    )
  }

  /** „Mindestattribute" unverändert: Checkbox mit Modifikator-Textfeld. */
  const renderMindestattributePanel = () => {
    const amLimit = mindestAttributAktiv.length >= ITEM_MAX_ATTRIBUTE_AKTIV
    return (
      <fieldset style={styles.panel} key="mindestattribute">
        <legend style={styles.panelLegend}>Mindestattribute</legend>
        <div style={styles.attributeGrid}>
          {ATTRIBUTE_KEYS.map(key => {
            const istAktiv = mindestAttributAktiv.includes(key)
            const gesperrt = !istAktiv && amLimit
            return (
              <div key={key} style={styles.attributeRow}>
                <label style={istAktiv ? styles.attributeLabelAktiv : styles.attributeLabel}>
                  <input
                    type="checkbox"
                    checked={istAktiv}
                    disabled={gesperrt}
                    onChange={e => toggleMindestAttribut(key, e.target.checked)}
                  />
                  <span>{key}</span>
                </label>
                {istAktiv && (
                  <input
                    type="text"
                    aria-label={`Modifikator für ${key}`}
                    placeholder="z. B. +1"
                    style={styles.attributeInput}
                    value={mindestAttributWerte[key] ?? ''}
                    onChange={e => setMindestAttributWert(key, e.target.value)}
                  />
                )}
              </div>
            )
          })}
        </div>
        <span style={styles.fieldHint}>
          Maximal {ITEM_MAX_ATTRIBUTE_AKTIV} Attribute gleichzeitig; Abwählen leert das Textfeld.
        </span>
      </fieldset>
    )
  }

  /**
   * INT-000106: Komplexität als Stufen-Panel im Stil des Verfügbarkeits-Panels.
   * Die vier Stufen sind eine Radio-Gruppe (jede Wahl ersetzt die vorherige);
   * „Anleitung" ist ein zusätzlicher, unabhängiger Schalter. Kein freies
   * Text-/Zahlenfeld. Bei allen 5 Kategorien vorhanden (Positionsmarke:
   * `stufenPanel`-Flag in der Kategorieliste, jeweils nach „Härte").
   */
  const renderKomplexitaetsPanel = (feld: ItemParameterFeld) => (
    <fieldset style={styles.panel} key={feld.key}>
      <legend style={styles.panelLegend}>{feld.label}</legend>
      <div style={styles.kategorieGrid}>
        {ITEM_KOMPLEXITAETSSTUFEN.map(stufe => (
          <label
            key={stufe.key}
            style={{
              ...styles.kategorieOption,
              ...(komplexitaetsStufe === stufe.key ? styles.kategorieOptionSelected : {}),
            }}
          >
            <input
              type="radio"
              name="item-komplexitaet-stufe"
              value={stufe.key}
              checked={komplexitaetsStufe === stufe.key}
              onChange={() => setKomplexitaetsStufe(stufe.key)}
            />
            <span>{stufe.label}</span>
          </label>
        ))}
        <label
          style={{
            ...styles.kategorieOption,
            ...(komplexitaetAnleitung ? styles.kategorieOptionSelected : {}),
          }}
        >
          <input
            type="checkbox"
            checked={komplexitaetAnleitung}
            onChange={e => setKomplexitaetAnleitung(e.target.checked)}
          />
          <span>Anleitung</span>
        </label>
      </div>
      <span style={styles.fieldHint}>
        Genau eine Stufe wählen (jede Wahl ersetzt die vorherige); „Anleitung" ist zusätzlich ein-/ausschaltbar.
      </span>
    </fieldset>
  )

  return (
    <div style={styles.layout}>
      <div style={styles.main}>
        {deleteError && (
          <div style={styles.errorBanner}>
            {deleteError}
            <button style={styles.errorClose} onClick={() => setDeleteError(null)}>×</button>
          </div>
        )}

        {importResult && (
          <div style={styles.importBox}>
            <div style={styles.successBanner}>
              <span>Import: {importResult.imported} importiert, {importResult.skipped} übersprungen.</span>
              <button
                style={styles.errorClose}
                title="Importmeldungen schließen"
                aria-label="Importmeldungen schließen"
                onClick={() => setImportResult(null)}
              >
                ×
              </button>
            </div>
            {importResult.meldungen.length > 0 && (
              <ul style={styles.importMeldungen}>
                {importResult.meldungen.map((meldung, index) => (
                  <li key={`${index}-${meldung.name}-${meldung.grund}`} style={styles.importMeldung}>
                    {meldung.name !== '' ? `${meldung.name}: ` : ''}{meldung.grund}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div style={styles.header}>
          <span style={styles.count}>{entries.length} Items</span>
          <div style={styles.headerActions}>
            {/* INT-000112: Die Beschriftung ist das bedienbare Element (wie im
                Reiter „Stärken“); `role="button"` macht sie als Schaltfläche
                im Accessibility Tree auffindbar, die Tastaturbedienung öffnet
                den Dateidialog. */}
            <label
              style={styles.importBtn}
              role="button"
              tabIndex={importing ? -1 : 0}
              aria-disabled={importing}
              onKeyDown={(e) => {
                if (importing) return
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  importInputRef.current?.click()
                }
              }}
            >
              <input
                ref={importInputRef}
                type="file"
                accept=".txt,.md"
                style={{ display: 'none' }}
                onChange={handleImport}
                disabled={importing}
              />
              {importing ? 'Importiere...' : 'Datei importieren'}
            </label>
            <button
              style={selectedId ? styles.editBtn : styles.editBtnDisabled}
              disabled={!selectedId}
              onClick={() => {
                if (!selectedEntry) return
                startEdit(selectedEntry)
              }}
            >
              Bearbeiten
            </button>
            <button
              style={selectedId ? styles.deleteBtn : styles.deleteBtnDisabled}
              disabled={!selectedId}
              onClick={() => { if (selectedId) setDeleteConfirm(selectedId) }}
            >
              Löschen
            </button>
            <button
              style={styles.addBtn}
              onClick={() => { if (showForm) { resetForm(); setShowForm(false) } else { resetForm(); setShowForm(true) } }}
            >
              {showForm ? 'Abbrechen' : '+ Neu'}
            </button>
          </div>
        </div>

        {showForm && (
          <div style={styles.form}>
            {/* Schritt 1: Kategorie als Panel-Auswahl (kein Dropdown). */}
            <fieldset style={styles.panel}>
              <legend style={styles.panelLegend}>Kategorie</legend>
              <div style={styles.kategorieGrid}>
                {ITEM_KATEGORIEN.map(k => (
                  <label
                    key={k.key}
                    style={{
                      ...styles.kategorieOption,
                      ...(kategorie === k.key ? styles.kategorieOptionSelected : {}),
                    }}
                  >
                    <input
                      type="radio"
                      name="item-kategorie"
                      value={k.key}
                      checked={kategorie === k.key}
                      onChange={() => handleKategorieChange(k.key)}
                    />
                    <span>{k.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {/* INT-000110: Panel „Waffenart" unmittelbar unter dem
                Kategorie-Panel und vor dem Feld „Name *“ — nur bei den
                beiden Waffenkategorien; Panel-Auswahl mit Radios (kein
                Dropdown, kein Textfeld), genau eine Wahl. */}
            {itemWaffenarten(kategorie).length > 0 && (
              <fieldset style={styles.panel}>
                <legend style={styles.panelLegend}>Waffenart</legend>
                <div style={styles.kategorieGrid}>
                  {itemWaffenarten(kategorie).map(waffenartDef => (
                    <label
                      key={waffenartDef.key}
                      style={{
                        ...styles.kategorieOption,
                        ...(waffenart === waffenartDef.key ? styles.kategorieOptionSelected : {}),
                      }}
                    >
                      <input
                        type="radio"
                        name="item-waffenart"
                        value={waffenartDef.key}
                        checked={waffenart === waffenartDef.key}
                        onChange={() => setWaffenart(waffenartDef.key)}
                      />
                      <span>{waffenartDef.label}</span>
                    </label>
                  ))}
                </div>
                <span style={styles.fieldHint}>
                  Genau eine Waffenart wählen (jede Wahl ersetzt die vorherige); Pflichtfeld bei Nah- und Fernkampfwaffen.
                </span>
              </fieldset>
            )}

            <div style={styles.formRow}>
              <label style={styles.label} htmlFor="item-name">Name *</label>
              <input
                id="item-name"
                style={styles.input}
                placeholder="Itemname"
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>

            {kategorie && (
              <>
                {/* Verfügbarkeit: genau eine der vier Stufen, keine freie Eingabe. */}
                <fieldset style={styles.panel}>
                  <legend style={styles.panelLegend}>Verfügbarkeit</legend>
                  <div style={styles.kategorieGrid}>
                    {ITEM_VERFUEGBARKEITSSTUFEN.map(stufe => (
                      <label
                        key={stufe.key}
                        style={{
                          ...styles.kategorieOption,
                          ...(verfuegbarkeit === stufe.key ? styles.kategorieOptionSelected : {}),
                        }}
                      >
                        <input
                          type="radio"
                          name="item-verfuegbarkeit"
                          value={stufe.key}
                          checked={verfuegbarkeit === stufe.key}
                          onChange={() => setVerfuegbarkeit(stufe.key)}
                        />
                        <span>{stufe.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                {/* Kategoriespezifische Parameter in Auftragsreihenfolge;
                    „Komplexität" (stufenPanel) wird als Stufen-Panel gerendert
                    statt als freies Textfeld (INT-000106). */}
                {itemParameterFelder(kategorie).map(feld =>
                  feld.stufenPanel ? renderKomplexitaetsPanel(feld) : (
                    <div style={styles.formRow} key={feld.key}>
                      <label style={styles.label} htmlFor={`item-${feld.key}`}>{feld.label}</label>
                      <input
                        id={`item-${feld.key}`}
                        style={styles.input}
                        type="text"
                        placeholder={feld.placeholder}
                        value={felder[feld.key] ?? ''}
                        onChange={e => setFeld(feld.key, e.target.value)}
                      />
                    </div>
                  ),
                )}

                {/* INT-000107: „Attribute" mit demselben Zellraster wie
                    „Mindestattribute"; INT-000108: beide Panels zeigen die
                    10 Checkboxen im 5er-Raster (2 Zeilen à 5) — „Attribute"
                    ohne Textfelder, „Mindestattribute" mit Modifikatorfeld
                    innerhalb der jeweiligen Zelle. */}
                {itemHatAttributePanel(kategorie) && renderAttributPanel(attributAktiv)}
                {itemHatMindestattributePanel(kategorie) && renderMindestattributePanel()}

                {kategorie !== DEFAULT_ITEM_KATEGORIE && (
                  <fieldset style={styles.panel}>
                    <legend style={styles.panelLegend}>Merkmale</legend>
                    {/* INT-000106/000107: kompaktes Raster mit 5 Elementen
                        pro Zeile (responsiv umbrochen auf schmalen Viewports,
                        siehe .items-merkmale-grid in der theme.css); alle
                        Merkmale — auch die mit * — sind normale Checkboxen
                        (anklicken = wählen, erneut anklicken = abwählen).
                        INT-000108: Jede Zelle hat von Anfang an eine fixe,
                        einheitliche Höhe mit reserviertem Platz — beim
                        Ankreuzen verschiebt sich nichts.
                        INT-000109: Das Stufenfeld eines *-Merkmals steht
                        rechts neben dem Merkmal in derselben Zeile (nicht
                        darunter) und nimmt nur die Ziffern 1–5 entgegen. */}
                    <div className="items-merkmale-grid">
                      {itemMerkmale(kategorie).map(merkmalDef => {
                        const istAktiv = merkmalAktiv.includes(merkmalDef.name)
                        // INT-000109: Bereits umgewandelte Stufe (römische
                        // Ziffer) wird dem Merkmalsnamen angehängt; solange
                        // keine Stufe gesetzt ist, ist das Stufenfeld offen.
                        const stufe = merkmalStufen[merkmalDef.name]
                        const stufenfeldOffen = istAktiv && stufe === undefined
                        const beschriftung = merkmalDef.mehrfach
                          ? `${merkmalDef.name}${stufe ? ` ${stufe}` : ''} *`
                          : merkmalDef.name
                        return (
                          <div key={merkmalDef.name} style={styles.merkmalZeile}>
                            <label style={istAktiv ? styles.merkmalLabelAktiv : styles.merkmalLabel}>
                              <input
                                type="checkbox"
                                checked={istAktiv}
                                onChange={e => toggleMerkmal(merkmalDef.name, e.target.checked)}
                              />
                              <span style={styles.merkmalLabelText}>
                                {beschriftung}
                              </span>
                            </label>
                            {/* Nur *-Merkmale: Stufenfeld rechts neben dem
                                Merkmal in derselben Zeile (INT-000109). Es
                                nimmt ausschließlich eine einzelne Ziffer 1–5
                                entgegen; beim Verlassen oder mit Enter wird
                                die Ziffer in eine römische Ziffer umgewandelt
                                und dem Merkmalsnamen angehängt — danach
                                verschwindet das Feld. Abwählen entfernt es
                                samt Wert. */}
                            {merkmalDef.mehrfach && stufenfeldOffen && (
                              <input
                                type="text"
                                inputMode="numeric"
                                aria-label={`Stufe für ${merkmalDef.name}`}
                                placeholder="1–5"
                                style={styles.merkmalStufenfeld}
                                value={merkmalStufeEingabe[merkmalDef.name] ?? ''}
                                onChange={e => setMerkmalStufeEingabeWert(merkmalDef.name, e.target.value)}
                                onBlur={() => merkmalStufeUebernehmen(merkmalDef.name)}
                                onKeyDown={e => {
                                  if (e.key === 'Enter') {
                                    e.preventDefault()
                                    merkmalStufeUebernehmen(merkmalDef.name)
                                  }
                                }}
                                onPaste={e => {
                                  // INT-000109: Unzulässige Werte (Buchstaben,
                                  // „0“, „6“–„9“, mehrstellige Zahlen) sind
                                  // auch per Paste nicht eintragbar.
                                  if (!isItemMerkmalStufeZiffer(e.clipboardData.getData('text'))) {
                                    e.preventDefault()
                                  }
                                }}
                              />
                            )}
                          </div>
                        )
                      })}
                    </div>
                    <span style={styles.fieldHint}>
                      Merkmale mit * zeigen beim Ankreuzen ein Stufenfeld rechts neben dem Merkmal in derselben Zeile; eintragbar sind nur die Ziffern 1–5, die beim Verlassen des Feldes oder mit Enter in eine römische Ziffer (I–V) umgewandelt und dem Merkmal angehängt werden. Abwählen setzt Name und Stufe zurück. Übrige Merkmale einfach an-/abwählbar.
                    </span>
                  </fieldset>
                )}
              </>
            )}

            {/* INT-000111: Optionales, mehrzeiliges Beschreibungsfeld — immer
                das letzte Formularfeld direkt vor „Abbrechen"/„Erstellen"
                (bei den Waffen-, Schild- und Rüstungs-Kategorien unterhalb
                des Panels „Merkmale", bei „Gegenstand" unterhalb des Panels
                „Komplexität"). Kein Pflichtfeld, keine Validierung. */}
            <div style={styles.formRow}>
              <label style={styles.label} htmlFor="item-description">Beschreibung</label>
              <textarea
                id="item-description"
                style={styles.textarea}
                placeholder="Beschreibung..."
                rows={3}
                value={description}
                onChange={e => setDescription(e.target.value)}
              />
            </div>

            {formError && (
              <div style={styles.errorBanner} role="alert">{formError}</div>
            )}

            <div style={styles.formActions}>
              <button
                style={styles.cancelBtn}
                onClick={() => { resetForm(); setShowForm(false) }}
              >
                Abbrechen
              </button>
              <button style={styles.saveBtn} onClick={handleSubmit}>
                {editingId ? 'Speichern' : 'Erstellen'}
              </button>
            </div>
          </div>
        )}

        {gruppen.map(({ kategorie: k, eintraege }) =>
          renderGrid(k.gruppe, eintraege),
        )}
      </div>

      <div style={styles.detailPanel}>
        {selectedEntry ? <ItemDetail entry={selectedEntry} /> : (
          <div style={styles.detailPlaceholder}>
            Klicke ein Item an, um die Details zu lesen.
          </div>
        )}
      </div>

      {deleteConfirm && (
        <div style={styles.modalOverlay} onClick={() => setDeleteConfirm(null)}>
          <div
            style={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-label="Eintrag löschen?"
            onClick={e => e.stopPropagation()}
          >
            <h3 style={styles.modalTitle}>Eintrag löschen?</h3>
            <p style={styles.modalText}>Kann nicht rückgängig gemacht werden.</p>
            <div style={styles.modalActions}>
              <button style={styles.modalCancel} onClick={() => setDeleteConfirm(null)}>
                Abbrechen
              </button>
              <button style={styles.modalDelete} onClick={() => handleDelete(deleteConfirm)}>
                Löschen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/** Detailbereich rechts: alle gespeicherten Parameter des gewählten Items. */
function ItemDetail({ entry }: { entry: ItemEntry }) {
  const cfg = parseConfig(entry.config)
  const kategorieKey = readItemKategorie(entry.config)
  const kategorie = itemKategorieDefinition(kategorieKey)
  // INT-000106: „Attribute" als Kürzel-Liste, Komplexität als Stufe + Schalter.
  // INT-000107: Merkmale als Auswahl mit optionaler Stufe („Defensiv 2");
  // Altbestand im Instanz-Format (Instanz-Zahlen/`merkmalTexte`) wird
  // defensiv auf die neue Darstellung abgebildet — unbekannte Namen bleiben
  // sichtbar.
  // INT-000109: Die Stufe wird in der Detailanzeige als römische Ziffer
  // ausgegeben („Defensiv II“); Altbestand mit Ziffern-Angabe („2“) wird
  // dabei umgewandelt, Werte außerhalb von 1–5 bleiben unverändert.
  // INT-000112: Die Anzeige folgt der Speicherreihenfolge (der Import
  // übernimmt sie aus der Datei: „BEW+INT“ → „GEW, INT“).
  const attribute = readItemAttributeKeysInSpeicherReihenfolge(cfg.attribute)
  const mindestattribute = readItemMindestattribute(cfg.mindestattribute)
  const komplexitaetsStufe = readItemKomplexitaetsStufe(cfg.komplexitaet)
  const komplexitaetAnleitung = cfg.komplexitaetAnleitung === true
  const merkmalAuswahl = readItemMerkmalAuswahl(cfg.merkmale)
  const merkmalStufen = readItemMerkmalStufenAngezeigt(cfg.merkmalStufen, cfg.merkmalTexte)
  const merkmalDefs = itemMerkmale(kategorieKey)
  const merkmaleAnzeige = [
    ...merkmalDefs
      .filter(d => merkmalAuswahl.includes(d.name))
      .map(d => (merkmalStufen[d.name] ? `${d.name} ${merkmalStufen[d.name]}` : d.name)),
    ...merkmalAuswahl.filter(n => !merkmalDefs.some(d => d.name === n)),
  ]
  const komplexitaetAnzeige = [
    komplexitaetsStufe ? itemKomplexitaetsStufeLabel(komplexitaetsStufe) : null,
    komplexitaetAnleitung ? 'Anleitung' : null,
  ].filter(Boolean).join(' + ')
  // INT-000110: Waffenart als eigene Detailzeile — nur bei den beiden
  // Waffenkategorien und nur bei einer gültigen gespeicherten Waffenart.
  const waffenartAnzeige = itemWaffenartLabel(kategorieKey, cfg.waffenart)

  return (
    <div style={styles.detailContent}>
      <h3 style={styles.detailName}>{entry.name}</h3>
      <div style={styles.detailMeta}>
        {kategorie.label}
        {typeof cfg.verfuegbarkeit === 'string' && cfg.verfuegbarkeit !== '' &&
          ` · Verfügbarkeit: ${itemVerfuegbarkeitLabel(cfg.verfuegbarkeit)}`}
      </div>
      {itemParameterFelder(kategorieKey).map(feld => {
        // INT-000106: Komplexität aus dem Stufen-Panel anzeigen (Stufe und
        // ggf. „+ Anleitung"); kein Rohwert und kein freier Text.
        if (feld.stufenPanel) {
          return komplexitaetAnzeige ? (
            <div key={feld.key} style={styles.detailZeile}>
              <span style={styles.detailZeileLabel}>{feld.label}:</span> {komplexitaetAnzeige}
            </div>
          ) : null
        }
        const value = cfg[feld.key]
        return typeof value === 'string' && value !== '' ? (
          <div key={feld.key} style={styles.detailZeile}>
            <span style={styles.detailZeileLabel}>{feld.label}:</span> {value}
          </div>
        ) : null
      })}
      {waffenartAnzeige !== '' && (
        <div style={styles.detailZeile}>
          <span style={styles.detailZeileLabel}>Waffenart:</span> {waffenartAnzeige}
        </div>
      )}
      {attribute.length > 0 && (
        <div style={styles.detailZeile}>
          <span style={styles.detailZeileLabel}>Attribute:</span>{' '}
          {attribute.join(', ')}
        </div>
      )}
      {mindestattribute.aktiv.length > 0 && (
        <div style={styles.detailZeile}>
          <span style={styles.detailZeileLabel}>Mindestattribute:</span>{' '}
          {mindestattribute.aktiv
            .map(key => `${key} ${mindestattribute.werte[key]}`)
            .join(', ')}
        </div>
      )}
      {merkmaleAnzeige.length > 0 && (
        <div style={styles.detailZeile}>
          <span style={styles.detailZeileLabel}>Merkmale:</span>{' '}
          {merkmaleAnzeige.join(', ')}
        </div>
      )}
      <div style={styles.detailDesc}>
        {entry.description || 'Keine Beschreibung vorhanden.'}
      </div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  layout: {
    display: 'flex', gap: 20, alignItems: 'flex-start',
  },
  main: {
    flex: 1, minWidth: 0,
  },
  detailPanel: {
    flex: '0 0 25%', width: '25%',
    background: 'var(--bg-primary)', border: '1px solid var(--border)',
    borderRadius: 12, padding: 20, position: 'sticky', top: 20,
    maxHeight: 'calc(100vh - 40px)', overflow: 'auto',
  },
  detailContent: {
    display: 'flex', flexDirection: 'column', gap: 12,
  },
  detailName: {
    fontSize: 20, fontWeight: 700, color: 'var(--text-primary)', margin: 0,
  },
  detailMeta: {
    fontSize: 13, color: 'var(--text-secondary)', fontWeight: 500,
  },
  detailZeile: {
    fontSize: 14, color: 'var(--text-primary)', lineHeight: 1.6,
  },
  detailZeileLabel: {
    fontWeight: 600, color: 'var(--text-secondary)',
  },
  detailDesc: {
    fontSize: 14, color: 'var(--text-primary)', lineHeight: 1.6,
    whiteSpace: 'pre-wrap',
  },
  detailPlaceholder: {
    color: 'var(--text-tertiary)', fontSize: 14, fontStyle: 'italic',
    textAlign: 'center', padding: 40,
  },
  loading: { color: 'var(--text-tertiary)', padding: 40 },
  errorBanner: {
    background: 'var(--bg-error)', border: '1px solid var(--danger)',
    borderRadius: 8, padding: '12px 16px', marginBottom: 16,
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    color: 'var(--danger)', fontSize: 14,
  },
  errorClose: {
    background: 'transparent', border: 'none', color: 'var(--danger)',
    cursor: 'pointer', fontSize: 18, padding: '0 4px',
  },
  header: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16,
  },
  count: { fontSize: 13, color: 'var(--text-secondary)' },
  headerActions: { display: 'flex', gap: 8 },
  /* INT-000112: „Datei importieren" — identisch zum Referenzmuster im
     Reiter „Stärken" (Beschriftung mit verstecktem Datei-Input). */
  importBtn: {
    background: 'var(--bg-secondary)', border: '1px solid var(--border)',
    borderRadius: 6, padding: '8px 16px', cursor: 'pointer', fontSize: 13, fontWeight: 500,
    color: 'var(--text-primary)', display: 'inline-flex', alignItems: 'center',
  },
  /* INT-000112: Ergebniszeile und Meldungsliste des Imports. */
  importBox: { marginBottom: 16 },
  successBanner: {
    background: 'var(--bg-success, rgba(76,175,80,0.1))', border: '1px solid var(--success)',
    borderRadius: 8, padding: '12px 16px',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    color: 'var(--success)', fontSize: 14,
  },
  importMeldungen: {
    margin: '8px 0 0 0', padding: '10px 16px 10px 32px',
    background: 'var(--bg-secondary)', border: '1px solid var(--border)',
    borderRadius: 8, fontSize: 13, color: 'var(--text-primary)',
    display: 'flex', flexDirection: 'column', gap: 4,
  },
  importMeldung: { overflowWrap: 'anywhere' },
  addBtn: {
    background: 'var(--accent)', border: 'none', color: '#fff',
    borderRadius: 6, padding: '8px 16px', cursor: 'pointer', fontSize: 13, fontWeight: 600,
  },
  editBtn: {
    background: 'transparent', border: '1px solid var(--accent)',
    color: 'var(--accent)', borderRadius: 6, padding: '8px 16px', cursor: 'pointer', fontSize: 13,
  },
  editBtnDisabled: {
    background: 'transparent', border: '1px solid var(--border)',
    color: 'var(--text-tertiary)', borderRadius: 6, padding: '8px 16px', fontSize: 13,
    opacity: 0.5, cursor: 'not-allowed',
  },
  deleteBtn: {
    background: 'transparent', border: '1px solid var(--danger)',
    color: 'var(--danger)', borderRadius: 6, padding: '8px 16px', cursor: 'pointer', fontSize: 13,
  },
  deleteBtnDisabled: {
    background: 'transparent', border: '1px solid var(--border)',
    color: 'var(--text-tertiary)', borderRadius: 6, padding: '8px 16px', fontSize: 13,
    opacity: 0.5, cursor: 'not-allowed',
  },
  form: {
    background: 'var(--bg-secondary)', border: '1px solid var(--border)',
    borderRadius: 8, padding: 16, marginBottom: 16, display: 'flex', flexDirection: 'column', gap: 12,
  },
  formRow: { display: 'flex', flexDirection: 'column', gap: 4 },
  label: { fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' },
  fieldHint: { fontSize: 11, color: 'var(--text-tertiary)' },
  input: {
    background: 'var(--bg-primary)', border: '1px solid var(--border)',
    borderRadius: 6, padding: '10px 12px', fontSize: 14, color: 'var(--text-primary)',
    outline: 'none', width: '100%',
  },
  // INT-000111: Mehrzeiliges Beschreibungsfeld (Stil wie im Reiter „Stärken").
  textarea: {
    background: 'var(--bg-primary)', border: '1px solid var(--border)',
    borderRadius: 6, padding: '10px 12px', fontSize: 13, color: 'var(--text-primary)',
    outline: 'none', resize: 'vertical', width: '100%',
  },
  formActions: { display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 },
  cancelBtn: {
    background: 'transparent', border: '1px solid var(--border)',
    color: 'var(--text-primary)', borderRadius: 6, padding: '8px 16px', cursor: 'pointer',
  },
  saveBtn: {
    background: 'var(--accent)', border: 'none', color: '#fff',
    borderRadius: 6, padding: '8px 16px', cursor: 'pointer', fontWeight: 600,
  },
  panel: {
    background: 'var(--bg-primary)', border: '1px solid var(--border)',
    borderRadius: 8, padding: 12, margin: 0,
    display: 'flex', flexDirection: 'column', gap: 8,
  },
  panelLegend: {
    fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', padding: '0 6px',
  },
  kategorieGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 8,
  },
  kategorieOption: {
    display: 'flex', alignItems: 'center', gap: 8,
    background: 'var(--bg-secondary)', border: '2px solid var(--border)',
    borderRadius: 8, padding: '10px 12px', cursor: 'pointer', fontSize: 14,
    color: 'var(--text-primary)', transition: 'border-color 0.15s, background 0.15s',
  },
  kategorieOptionSelected: {
    background: 'rgba(234,179,8,0.12)',
  },
  /* INT-000107: Beide Attribut-Panels nutzen dasselbe Raster (attributeGrid
     + attributeRow) — gleiche Zellgrößen und gleiche Anordnung der 10
     Checkboxen; „Attribute" bleibt ohne Textfelder.
     INT-000108: 5 Checkboxen pro Zeile (2 Zeilen à 5) auf Desktop-
     Viewports — minmax(120px, 1fr) ergibt bei der Panel-Innenbreite von
     ~696px (1280×720) genau 5 Spalten (Richtbereich 624–749px), auf
     schmaleren Viewports bricht das Raster responsiv um. alignItems
     'flex-start' hält die Checkboxen aller Zellen auf gemeinsamer
     y-Position, auch wenn eine Zelle (Modifikatorfeld) höher wird. */
  attributeGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
    gap: 6, alignItems: 'flex-start',
  },
  /* INT-000108: Umbrechen innerhalb der Zelle erlaubt — erscheint im
     Mindestattribute-Panel das Modifikatorfeld, passt es neben der Checkbox
     nicht mehr in die schmale 5er-Zelle und rutscht innerhalb derselben
     Zelle unter die Checkbox, statt in die Nachbarzelle zu überlappen. */
  attributeRow: {
    display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap',
  },
  attributeLabel: {
    display: 'flex', alignItems: 'center', gap: 6, fontSize: 14,
    color: 'var(--text-primary)', cursor: 'pointer', minWidth: 64,
  },
  attributeLabelAktiv: {
    display: 'flex', alignItems: 'center', gap: 6, fontSize: 14,
    color: 'var(--accent)', fontWeight: 600, cursor: 'pointer', minWidth: 64,
  },
  attributeInput: {
    background: 'var(--bg-secondary)', border: '1px solid var(--border)',
    borderRadius: 6, padding: '6px 10px', fontSize: 13, color: 'var(--text-primary)',
    outline: 'none', width: 110,
  },
  /* INT-000108: Zelle im Merkmale-Raster — von Anfang an fixe, einheitliche
     Höhe für alle Zellen (62px): 2 Beschriftungszeilen à 18px (für lange
     Merkmalsnamen) + Abstand + reservierter Bereich für das Stufenfeld.
     Das Erscheinen oder Verschwinden des Stufenfelds ändert daher keine
     Zellen-/Zeilenhöhe, keine y-Position anderer Zellen und nicht die
     Rastergesamthöhe (löst TC-INT107-04).
     INT-000109: Das Stufenfeld steht jetzt rechts neben dem Merkmal in
     derselben Zeile und läuft im Flex-Layout der Zelle mit (kein absolutes
     Positionieren mehr); die fixe Zellenhöhe bleibt erhalten, damit das
     Feld ohne Layout-Verschiebung erscheinen und verschwinden kann. */
  merkmalZeile: {
    position: 'relative', height: 62, minWidth: 0,
    display: 'flex', alignItems: 'flex-start', gap: 6,
  },
  merkmalLabel: {
    display: 'flex', alignItems: 'flex-start', gap: 6, fontSize: 14,
    color: 'var(--text-primary)', cursor: 'pointer',
    // INT-000109: Die Beschriftung darf schrumpfen, damit das Stufenfeld
    // rechts daneben in derselben Zeile Platz hat; der Text bricht innerhalb
    // der Beschriftung um (merkmalLabelText).
    flex: '0 1 auto', minWidth: 0,
  },
  merkmalLabelAktiv: {
    display: 'flex', alignItems: 'flex-start', gap: 6, fontSize: 14,
    color: 'var(--accent)', fontWeight: 600, cursor: 'pointer',
    flex: '0 1 auto', minWidth: 0,
  },
  merkmalLabelText: {
    flex: '1 1 auto', minWidth: 0,
    lineHeight: '18px', overflowWrap: 'anywhere',
  },
  /* INT-000109: Stufenfeld eines *-Merkmals — steht rechts neben dem
     Merkmal in derselben Zeile (DOM-Nachbar der Checkbox, gleiche
     y-Position). Es ist schmal (nur eine Ziffer 1–5) und die Zelle behält
     ihre fixe Höhe, daher verschiebt sein Erscheinen oder Verschwinden
     keine andere Zelle, Zeile oder den Panel-Hinweistext. */
  merkmalStufenfeld: {
    flex: '0 0 38px', width: 38, height: 24,
    boxSizing: 'border-box', padding: '2px 4px', fontSize: 12,
    textAlign: 'center', color: 'var(--text-primary)', outline: 'none',
    background: 'var(--bg-secondary)', border: '1px solid var(--border)',
    borderRadius: 6,
  },
  gridSection: { marginBottom: 24 },
  gridTitle: {
    fontSize: 15, fontWeight: 600, color: 'var(--text-secondary)', margin: '0 0 12px',
    textTransform: 'uppercase', letterSpacing: '0.05em',
  },
  grid: {
    display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 10,
  },
  gridEmpty: {
    gridColumn: '1 / -1', color: 'var(--text-tertiary)', fontSize: 13,
    padding: 12, fontStyle: 'italic',
  },
  /* INT-000108: Karte als echter <button> — die ergänzten Resets
     (textAlign, width) stellen sicher, dass der Kartenlook dem bisherigen
     div-basierten Kartenlook entspricht; cursor=pointer bleibt für den
     Accessibility-Nachweis „klickbare Karte" gesetzt.
     INT-000113: Der Container (`card`) trägt jetzt die Optik der Karte, die
     Auswahl-Schaltfläche (`cardButton`) liegt darin — sie ist weiterhin ein
     echtes <button> (Rolle button, cursor=pointer, per Tastatur bedienbar),
     bleibt aber ohne eigene Rahmen-/Hintergrundfarben, damit die Karte als
     Einheit erscheint. */
  card: {
    background: 'var(--bg-secondary)', border: '2px solid var(--border)',
    borderRadius: 8, padding: '10px 12px',
    transition: 'border-color 0.15s, background 0.15s', display: 'flex', flexDirection: 'column', gap: 6,
    minHeight: 60, width: '100%',
  },
  /* INT-000113: Auswahl-Schaltfläche innerhalb des Kartencontainers. */
  cardButton: {
    background: 'transparent', border: 'none', padding: 0, margin: 0,
    display: 'flex', flexDirection: 'column', gap: 6, cursor: 'pointer',
    textAlign: 'left', width: '100%',
    fontFamily: 'inherit', fontSize: 'inherit', color: 'inherit',
  },
  /* INT-000113: Farbliche Hervorhebung unvollständiger Einträge (in beiden
     Themes deutlich erkennbar — eigene Theme-Variablen). */
  cardUnvollstaendig: {
    borderColor: 'var(--warning)', background: 'var(--bg-warning)',
  },
  /* INT-000113: Sichtbarer Hinweis „unvollständig" als Text (Barrierefreiheit
     — die Information steht nicht nur in der Farbe). */
  cardUnvollstaendigText: {
    fontSize: 11, fontWeight: 700, color: 'var(--text-warning)',
    letterSpacing: '0.03em',
  },
  /* INT-000113: Haken „Nachbearbeitet" unterhalb der Auswahl-Schaltfläche. */
  cardNachbearbeitet: {
    display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer',
    fontSize: 12, color: 'var(--text-secondary)',
  },
  /* INT-000116: Rückmeldung nach einem abgelehnten Haken-Klick (der Eintrag
     ist weiterhin unvollständig, kein Flag gespeichert) — neutral, in beiden
     Themes lesbar, als eigener Text unterhalb der Hakenzeile. */
  cardNachbearbeitetAbgewiesen: {
    fontSize: 11, color: 'var(--text-secondary)', lineHeight: 1.4,
  },
  cardSelected: {
    outline: '2px solid var(--accent)', outlineOffset: '2px',
  },
  cardHeader: {
    display: 'flex', flexDirection: 'column', gap: 2,
  },
  cardName: {
    fontSize: 13, fontWeight: 600, color: 'var(--text-primary)',
    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
  },
  cardMeta: {
    fontSize: 11, color: 'var(--text-tertiary)',
  },
  modalOverlay: {
    position: 'fixed', inset: 0, background: 'var(--overlay)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
  },
  modal: {
    background: 'var(--bg-primary)', border: '1px solid var(--border)',
    borderRadius: 12, padding: 24, maxWidth: 400, width: '90%',
  },
  modalTitle: { fontSize: 18, fontWeight: 600, color: 'var(--text-primary)', margin: '0 0 8px' },
  modalText: { fontSize: 14, color: 'var(--text-secondary)', margin: '0 0 20px' },
  modalActions: { display: 'flex', gap: 12, justifyContent: 'flex-end' },
  modalCancel: {
    background: 'transparent', border: '1px solid var(--border)',
    color: 'var(--text-primary)', borderRadius: 6, padding: '8px 16px', cursor: 'pointer',
  },
  modalDelete: {
    background: 'var(--danger)', border: 'none',
    color: '#fff', borderRadius: 6, padding: '8px 16px', cursor: 'pointer', fontWeight: 600,
  },
}
