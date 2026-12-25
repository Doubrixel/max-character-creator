import { useState, useEffect } from 'react'
import {
  ATTRIBUTE_KEYS,
  DEFAULT_ITEM_KATEGORIE,
  ITEM_KATEGORIEN,
  ITEM_KOMPLEXITAETSSTUFEN,
  ITEM_MAX_ATTRIBUTE_AKTIV,
  ITEM_VERFUEGBARKEITSSTUFEN,
  itemHatAttributePanel,
  itemHatMindestattributePanel,
  itemKategorieDefinition,
  itemKomplexitaetsStufeLabel,
  itemMerkmale,
  itemParameterFelder,
  itemVerfuegbarkeitLabel,
  readItemAttributeKeys,
  readItemKomplexitaetsStufe,
  readItemMerkmalTexte,
  readItemMindestattribute,
  readItemKategorie,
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

function readMerkmalAnzahlen(value: unknown): Record<string, number> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {}
  const result: Record<string, number> = {}
  for (const [name, entry] of Object.entries(value)) {
    if (typeof entry === 'number' && Number.isFinite(entry) && entry >= 1) {
      result[name] = Math.floor(entry)
    } else if (entry === true) {
      result[name] = 1
    }
  }
  return result
}

/**
 * Merkmale-Zustand (INT-000106): Record aus Merkmalname → Array der
 * Instanz-Texte. Die Array-Länge ist die Instanzzahl; einfache Merkmale
 * führen höchstens den einen Eintrag ohne Textfeld. Die optionalen
 * Instanz-Texte werden beim Speichern als `merkmalTexte` abgelegt.
 */
type MerkmaleZustand = Record<string, string[]>

/** Baut den Merkmale-Zustand aus dem config-JSON (Instanz-Zahlen + Texte). */
function readMerkmaleZustand(cfg: Record<string, unknown>): MerkmaleZustand {
  const anzahlen = readMerkmalAnzahlen(cfg.merkmale)
  const texte = readItemMerkmalTexte(cfg.merkmalTexte, anzahlen)
  const zustand: MerkmaleZustand = {}
  for (const [merkmalName, anzahl] of Object.entries(anzahlen)) {
    zustand[merkmalName] = texte[merkmalName] ?? Array.from({ length: anzahl }, () => '')
  }
  return zustand
}

export default function ItemsView() {
  const { reportApiError } = useAppContext()
  const [entries, setEntries] = useState<ItemEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)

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
  // INT-000106: Merkmale als Raster; *-Merkmale als Instanz-Arrays mit je
  // eigenem, optionalem Textfeld.
  const [merkmale, setMerkmale] = useState<MerkmaleZustand>({})
  const [formError, setFormError] = useState<string | null>(null)

  const load = () => {
    fetch(`${API_BASE}/api/library/items`)
      .then(r => r.json())
      .then((data: ItemEntry[]) => {
        const sorted = [...data].sort((a, b) => (a.createdAt ?? 0) - (b.createdAt ?? 0))
        setEntries(sorted)
        setLoading(false)
      })
      .catch(() => { setLoading(false); reportApiError('Bibliotheksdaten konnten nicht geladen werden') })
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
    setMerkmale({})
    setFormError(null)
    setEditingId(null)
  }

  const setFeld = (key: string, value: string) => {
    setFelder(prev => ({ ...prev, [key]: value }))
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

  const addMerkmalInstanz = (merkmalName: string) => {
    setMerkmale(prev => ({ ...prev, [merkmalName]: [...(prev[merkmalName] ?? []), ''] }))
  }

  /** Entfernt genau die eine Instanz (inkl. ihres Textfeld-Werts). */
  const removeMerkmalInstanz = (merkmalName: string, index: number) => {
    setMerkmale(prev => {
      const texte = prev[merkmalName]
      if (!texte || index < 0 || index >= texte.length) return prev
      const next = { ...prev }
      const rest = texte.filter((_, i) => i !== index)
      if (rest.length > 0) next[merkmalName] = rest
      else delete next[merkmalName]
      return next
    })
  }

  const setMerkmalText = (merkmalName: string, index: number, value: string) => {
    setMerkmale(prev => {
      const texte = prev[merkmalName]
      if (!texte || index < 0 || index >= texte.length) return prev
      return { ...prev, [merkmalName]: texte.map((t, i) => (i === index ? value : t)) }
    })
  }

  const toggleEinfachesMerkmal = (merkmalName: string, checked: boolean) => {
    setMerkmale(prev => {
      const next = { ...prev }
      if (checked) next[merkmalName] = ['']
      else delete next[merkmalName]
      return next
    })
  }

  const startEdit = (entry: ItemEntry) => {
    const cfg = parseConfig(entry.config)
    setKategorie(readItemKategorie(entry.config))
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
    setMerkmale(readMerkmaleZustand(cfg))
    setName(entry.name)
    setFormError(null)
    setEditingId(entry.id)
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
    setFormError(null)
    const config: Record<string, unknown> = { kategorie }
    if (verfuegbarkeit) config.verfuegbarkeit = verfuegbarkeit
    for (const feld of itemParameterFelder(kategorie)) {
      // INT-000106: „komplexitaet" kommt aus dem Stufen-Panel, nicht aus
      // einem Textfeld.
      if (feld.stufenPanel) continue
      const value = (felder[feld.key] ?? '').trim()
      if (value) config[feld.key] = value
    }
    // INT-000106: Stufe und „Anleitung"-Schalter aus dem Stufen-Panel; nur
    // gesetzte Angaben werden gespeichert.
    if (komplexitaetsStufe) config.komplexitaet = komplexitaetsStufe
    if (komplexitaetAnleitung) config.komplexitaetAnleitung = true
    // INT-000106: „Attribute" als reine Ankreuzauswahl — nur die aktiven
    // Kürzel werden gespeichert (keine Modifikator-Werte mehr).
    if (itemHatAttributePanel(kategorie)) {
      const attribute = attributAktiv.slice(0, ITEM_MAX_ATTRIBUTE_AKTIV)
      if (attribute.length > 0) config.attribute = attribute
    }
    // Mindestattribute: Panel für Nahkampfwaffe, Fernkampfwaffe, Schild und
    // Rüstung (nur „Gegenstand" bleibt ohne).
    if (itemHatMindestattributePanel(kategorie)) {
      const mindestattribute: Record<string, string> = {}
      for (const key of mindestAttributAktiv) {
        const value = (mindestAttributWerte[key] ?? '').trim()
        if (value) mindestattribute[key] = value
      }
      if (Object.keys(mindestattribute).length > 0) config.mindestattribute = mindestattribute
    }
    if (kategorie !== DEFAULT_ITEM_KATEGORIE) {
      // INT-000106: Instanz-Zahlen (Format wie in INT-000105) plus optionale
      // Instanz-Texte — index-glatt, nur wenn mindestens ein Text gesetzt ist.
      const merkmaleSpeicher: Record<string, number> = {}
      const merkmalTexteSpeicher: Record<string, string[]> = {}
      for (const [merkmalName, texte] of Object.entries(merkmale)) {
        if (texte.length === 0) continue
        merkmaleSpeicher[merkmalName] = texte.length
        if (texte.some(t => t !== '')) merkmalTexteSpeicher[merkmalName] = texte
      }
      if (Object.keys(merkmaleSpeicher).length > 0) {
        config.merkmale = merkmaleSpeicher
        if (Object.keys(merkmalTexteSpeicher).length > 0) {
          config.merkmalTexte = merkmalTexteSpeicher
        }
      }
    }
    const body = {
      name: name.trim(),
      config: JSON.stringify(config),
    }
    if (editingId) {
      await fetch(`${API_BASE}/api/library/items/${editingId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
    } else {
      await fetch(`${API_BASE}/api/library/items`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
    }
    resetForm()
    setShowForm(false)
    load()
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
          return (
            <div
              key={entry.id}
              tabIndex={-1}
              style={{
                ...styles.card,
                ...(selectedId === entry.id ? styles.cardSelected : {}),
              }}
              onClick={(e) => {
                setSelectedId(entry.id === selectedId ? null : entry.id)
                ;(e.currentTarget as HTMLElement).blur()
              }}
            >
              <div style={styles.cardHeader}>
                <span style={styles.cardName}>{entry.name}</span>
                {typeof cfg.preis === 'string' && cfg.preis !== '' && (
                  <span style={styles.cardMeta}>Preis: {cfg.preis}</span>
                )}
              </div>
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
   */
  const renderAttributPanel = (aktive: string[]) => {
    const amLimit = aktive.length >= ITEM_MAX_ATTRIBUTE_AKTIV
    return (
      <fieldset style={styles.panel} key="attribute">
        <legend style={styles.panelLegend}>Attribute</legend>
        <div style={styles.attributeCheckboxGrid}>
          {ATTRIBUTE_KEYS.map(key => {
            const istAktiv = aktive.includes(key)
            const gesperrt = !istAktiv && amLimit
            return (
              <label key={key} style={istAktiv ? styles.attributeLabelAktiv : styles.attributeLabel}>
                <input
                  type="checkbox"
                  checked={istAktiv}
                  disabled={gesperrt}
                  onChange={e => toggleAttribut(key, e.target.checked)}
                />
                <span>{key}</span>
              </label>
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

        <div style={styles.header}>
          <span style={styles.count}>{entries.length} Items</span>
          <div style={styles.headerActions}>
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
                      onChange={() => setKategorie(k.key)}
                    />
                    <span>{k.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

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

                {/* INT-000106: „Attribute" ohne Textfelder;
                    „Mindestattribute" unverändert mit Modifikator-Textfeld. */}
                {itemHatAttributePanel(kategorie) && renderAttributPanel(attributAktiv)}
                {itemHatMindestattributePanel(kategorie) && renderMindestattributePanel()}

                {kategorie !== DEFAULT_ITEM_KATEGORIE && (
                  <fieldset style={styles.panel}>
                    <legend style={styles.panelLegend}>Merkmale</legend>
                    {/* INT-000106: kompaktes Raster mit etwa 5 Elementen pro
                        Zeile (responsiv umbrochen auf schmalen Viewports,
                        siehe .items-merkmale-grid in der theme.css). */}
                    <div className="items-merkmale-grid">
                      {itemMerkmale(kategorie).map(merkmalDef => {
                        const texte = merkmale[merkmalDef.name] ?? []
                        if (!merkmalDef.mehrfach) {
                          return (
                            <label
                              key={merkmalDef.name}
                              style={texte.length > 0 ? styles.attributeLabelAktiv : styles.attributeLabel}
                            >
                              <input
                                type="checkbox"
                                checked={texte.length > 0}
                                onChange={e => toggleEinfachesMerkmal(merkmalDef.name, e.target.checked)}
                              />
                              <span>{merkmalDef.name}</span>
                            </label>
                          )
                        }
                        return (
                          <div key={merkmalDef.name} style={styles.merkmalZelle}>
                            <div style={styles.merkmalKopf}>
                              <span style={styles.merkmalName}>{merkmalDef.name} *</span>
                              <button
                                type="button"
                                style={styles.merkmalAddBtn}
                                aria-label={`${merkmalDef.name} hinzufügen`}
                                onClick={() => addMerkmalInstanz(merkmalDef.name)}
                              >
                                +
                              </button>
                            </div>
                            {/* Jede Instanz mit Entfernen-Knopf und eigenem,
                                optionalem Textfeld (freier Vermerk/Wert). */}
                            {texte.map((text, index) => (
                              <div key={index} style={styles.merkmalInstanz}>
                                <span style={styles.merkmalChip}>
                                  {merkmalDef.name}
                                  <button
                                    type="button"
                                    style={styles.merkmalRemoveBtn}
                                    aria-label={`${merkmalDef.name}-Instanz entfernen`}
                                    onClick={() => removeMerkmalInstanz(merkmalDef.name, index)}
                                  >
                                    ×
                                  </button>
                                </span>
                                <input
                                  type="text"
                                  aria-label={`Vermerk für ${merkmalDef.name} (Instanz ${index + 1})`}
                                  placeholder="Vermerk"
                                  style={styles.merkmalTextfeld}
                                  value={text}
                                  onChange={e => setMerkmalText(merkmalDef.name, index, e.target.value)}
                                />
                              </div>
                            ))}
                          </div>
                        )
                      })}
                    </div>
                    <span style={styles.fieldHint}>
                      Merkmale mit * sind mehrfach wählbar (mit optionalem Textfeld); übrige einfach an-/abwählbar.
                    </span>
                  </fieldset>
                )}
              </>
            )}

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
  // INT-000106: „Attribute" als Kürzel-Liste, Komplexität als Stufe + Schalter,
  // Merkmale mit optionalen Instanz-Texten.
  const attribute = readItemAttributeKeys(cfg.attribute)
  const mindestattribute = readItemMindestattribute(cfg.mindestattribute)
  const merkmale = readMerkmalAnzahlen(cfg.merkmale)
  const merkmalTexte = readItemMerkmalTexte(cfg.merkmalTexte, merkmale)
  const komplexitaetsStufe = readItemKomplexitaetsStufe(cfg.komplexitaet)
  const komplexitaetAnleitung = cfg.komplexitaetAnleitung === true
  const komplexitaetAnzeige = [
    komplexitaetsStufe ? itemKomplexitaetsStufeLabel(komplexitaetsStufe) : null,
    komplexitaetAnleitung ? 'Anleitung' : null,
  ].filter(Boolean).join(' + ')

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
      {Object.keys(merkmale).length > 0 && (
        <div style={styles.detailZeile}>
          <span style={styles.detailZeileLabel}>Merkmale:</span>{' '}
          {Object.entries(merkmale)
            .map(([merkmalName, anzahl]) => {
              const basis = anzahl > 1 ? `${merkmalName} ×${anzahl}` : merkmalName
              const texte = (merkmalTexte[merkmalName] ?? []).filter(t => t !== '')
              return texte.length > 0 ? `${basis} (${texte.join('; ')})` : basis
            })
            .join(', ')}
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
  attributeGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 6,
  },
  /* INT-000106: kompaktes Raster für die reine Ankreuzauswahl ohne Textfelder. */
  attributeCheckboxGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))', gap: 6,
  },
  attributeRow: {
    display: 'flex', alignItems: 'center', gap: 8,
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
  /* INT-000106: Zellen des Merkmale-Rasters (Grid-Layout über die CSS-Klasse
     .items-merkmale-grid in der theme.css — dort auch die responsiven
     Umbrechungen). */
  merkmalZelle: {
    display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0,
  },
  merkmalKopf: {
    display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap',
  },
  merkmalInstanz: {
    display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-start',
  },
  merkmalName: {
    fontSize: 14, color: 'var(--text-primary)', fontWeight: 500,
  },
  merkmalAddBtn: {
    background: 'var(--bg-secondary)', border: '1px solid var(--border)',
    color: 'var(--text-primary)', borderRadius: 6, padding: '4px 10px',
    cursor: 'pointer', fontSize: 13, fontWeight: 600,
  },
  merkmalChip: {
    display: 'inline-flex', alignItems: 'center', gap: 4,
    background: 'rgba(234,179,8,0.12)', border: '1px solid var(--accent)',
    color: 'var(--text-primary)', borderRadius: 999, padding: '2px 6px 2px 10px', fontSize: 13,
  },
  merkmalRemoveBtn: {
    background: 'transparent', border: 'none', color: 'var(--danger)',
    cursor: 'pointer', fontSize: 14, padding: '0 2px', lineHeight: 1,
  },
  merkmalTextfeld: {
    background: 'var(--bg-secondary)', border: '1px solid var(--border)',
    borderRadius: 6, padding: '6px 10px', fontSize: 13, color: 'var(--text-primary)',
    outline: 'none', width: '100%', maxWidth: 220,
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
  card: {
    background: 'var(--bg-secondary)', border: '2px solid var(--border)',
    borderRadius: 8, padding: '10px 12px', cursor: 'pointer',
    transition: 'border-color 0.15s, background 0.15s', display: 'flex', flexDirection: 'column', gap: 6,
    minHeight: 60, outline: 'none',
  },
  cardSelected: {
    background: 'rgba(234,179,8,0.12)',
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
