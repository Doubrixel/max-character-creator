import { useState, useEffect } from 'react'
import {
  ATTRIBUTE_KEYS,
  DEFAULT_ITEM_KATEGORIE,
  ITEM_KATEGORIEN,
  ITEM_VERFUEGBARKEITSSTUFEN,
  itemHatAttributePanel,
  itemHatMindestattributePanel,
  itemKategorieDefinition,
  itemMerkmale,
  itemParameterFelder,
  itemVerfuegbarkeitLabel,
  readItemKategorie,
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

interface ItemEntry {
  id: string
  name: string
  description: string | null
  config: string | null
  createdAt: number | null
  updatedAt: number | null
}

/** Höchstzahl gleichzeitig aktiver Attribute je Panel (Auftragsvorgabe). */
const MAX_ATTRIBUTE_AKTIV = 2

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

/** Aktive Attribut-Kürzel aus dem config-JSON, auf die 10 Attribute normiert. */
function readAktiveAttribute(
  value: unknown,
  werte: Record<string, string>,
): string[] {
  const gespeichert = readStringRecord(value)
  const aktiv: string[] = []
  for (const key of ATTRIBUTE_KEYS) {
    if (aktiv.length >= MAX_ATTRIBUTE_AKTIV) break
    if (gespeichert[key] !== undefined) {
      aktiv.push(key)
      werte[key] = gespeichert[key]
    }
  }
  return aktiv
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
  const [attributAktiv, setAttributAktiv] = useState<string[]>([])
  const [attributWerte, setAttributWerte] = useState<Record<string, string>>({})
  const [mindestAttributAktiv, setMindestAttributAktiv] = useState<string[]>([])
  const [mindestAttributWerte, setMindestAttributWerte] = useState<Record<string, string>>({})
  const [merkmale, setMerkmale] = useState<Record<string, number>>({})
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
    setAttributWerte({})
    setMindestAttributAktiv([])
    setMindestAttributWerte({})
    setMerkmale({})
    setFormError(null)
    setEditingId(null)
  }

  const setFeld = (key: string, value: string) => {
    setFelder(prev => ({ ...prev, [key]: value }))
  }

  const toggleAttribut = (
    which: 'attribute' | 'mindestattribute',
    key: string,
    checked: boolean,
  ) => {
    const [aktive, setAktive, werte, setWerte] = which === 'attribute'
      ? [attributAktiv, setAttributAktiv, attributWerte, setAttributWerte]
      : [mindestAttributAktiv, setMindestAttributAktiv, mindestAttributWerte, setMindestAttributWerte]
    if (checked) {
      // Dritte gleichzeitige Aktivierung wird verhindert (Max-2-Grenze).
      if (aktive.length >= MAX_ATTRIBUTE_AKTIV || aktive.includes(key)) return
      setAktive([...aktive, key])
    } else {
      // Abwählen setzt das zugehörige Textfeld zurück auf leer.
      setAktive(aktive.filter(k => k !== key))
      const next = { ...werte }
      delete next[key]
      setWerte(next)
    }
  }

  const setAttributWert = (
    which: 'attribute' | 'mindestattribute',
    key: string,
    value: string,
  ) => {
    const setWerte = which === 'attribute' ? setAttributWerte : setMindestAttributWerte
    setWerte(prev => ({ ...prev, [key]: value }))
  }

  const addMerkmalInstanz = (merkmalName: string) => {
    setMerkmale(prev => ({ ...prev, [merkmalName]: (prev[merkmalName] ?? 0) + 1 }))
  }

  const removeMerkmalInstanz = (merkmalName: string) => {
    setMerkmale(prev => {
      const next = { ...prev }
      const anzahl = (next[merkmalName] ?? 0) - 1
      if (anzahl >= 1) next[merkmalName] = anzahl
      else delete next[merkmalName]
      return next
    })
  }

  const toggleEinfachesMerkmal = (merkmalName: string, checked: boolean) => {
    setMerkmale(prev => {
      const next = { ...prev }
      if (checked) next[merkmalName] = 1
      else delete next[merkmalName]
      return next
    })
  }

  const startEdit = (entry: ItemEntry) => {
    const cfg = parseConfig(entry.config)
    setKategorie(readItemKategorie(entry.config))
    setVerfuegbarkeit(typeof cfg.verfuegbarkeit === 'string' ? cfg.verfuegbarkeit : '')
    setFelder(readStringRecord(cfg))
    const attributStart: Record<string, string> = {}
    const mindestStart: Record<string, string> = {}
    setAttributAktiv(readAktiveAttribute(cfg.attribute, attributStart))
    setMindestAttributAktiv(readAktiveAttribute(cfg.mindestattribute, mindestStart))
    setAttributWerte(attributStart)
    setMindestAttributWerte(mindestStart)
    setMerkmale(readMerkmalAnzahlen(cfg.merkmale))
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
      const value = (felder[feld.key] ?? '').trim()
      if (value) config[feld.key] = value
    }
    if (itemHatAttributePanel(kategorie)) {
      const attribute: Record<string, string> = {}
      for (const key of attributAktiv) {
        const value = (attributWerte[key] ?? '').trim()
        if (value) attribute[key] = value
      }
      if (Object.keys(attribute).length > 0) config.attribute = attribute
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
    if (kategorie !== DEFAULT_ITEM_KATEGORIE && Object.keys(merkmale).length > 0) {
      config.merkmale = merkmale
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

  const renderAttributPanel = (
    which: 'attribute' | 'mindestattribute',
    legende: string,
    aktive: string[],
    werte: Record<string, string>,
  ) => {
    const amLimit = aktive.length >= MAX_ATTRIBUTE_AKTIV
    return (
      <fieldset style={styles.panel} key={which}>
        <legend style={styles.panelLegend}>{legende}</legend>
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
                    onChange={e => toggleAttribut(which, key, e.target.checked)}
                  />
                  <span>{key}</span>
                </label>
                {istAktiv && (
                  <input
                    type="text"
                    aria-label={`Modifikator für ${key}`}
                    placeholder="z. B. +1"
                    style={styles.attributeInput}
                    value={werte[key] ?? ''}
                    onChange={e => setAttributWert(which, key, e.target.value)}
                  />
                )}
              </div>
            )
          })}
        </div>
        <span style={styles.fieldHint}>
          Maximal {MAX_ATTRIBUTE_AKTIV} Attribute gleichzeitig; Abwählen leert das Textfeld.
        </span>
      </fieldset>
    )
  }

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

                {/* Kategoriespezifische Parameter in Auftragsreihenfolge. */}
                {itemParameterFelder(kategorie).map(feld => (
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
                ))}

                {itemHatAttributePanel(kategorie) && renderAttributPanel(
                  'attribute', 'Attribute', attributAktiv, attributWerte,
                )}
                {itemHatMindestattributePanel(kategorie) && renderAttributPanel(
                  'mindestattribute', 'Mindestattribute', mindestAttributAktiv, mindestAttributWerte,
                )}

                {kategorie !== DEFAULT_ITEM_KATEGORIE && (
                  <fieldset style={styles.panel}>
                    <legend style={styles.panelLegend}>Merkmale</legend>
                    <div style={styles.merkmaleList}>
                      {itemMerkmale(kategorie).map(merkmalDef => {
                        const anzahl = merkmale[merkmalDef.name] ?? 0
                        if (!merkmalDef.mehrfach) {
                          return (
                            <label
                              key={merkmalDef.name}
                              style={anzahl > 0 ? styles.attributeLabelAktiv : styles.attributeLabel}
                            >
                              <input
                                type="checkbox"
                                checked={anzahl > 0}
                                onChange={e => toggleEinfachesMerkmal(merkmalDef.name, e.target.checked)}
                              />
                              <span>{merkmalDef.name}</span>
                            </label>
                          )
                        }
                        return (
                          <div key={merkmalDef.name} style={styles.merkmalRow}>
                            <span style={styles.merkmalName}>{merkmalDef.name} *</span>
                            <button
                              type="button"
                              style={styles.merkmalAddBtn}
                              aria-label={`${merkmalDef.name} hinzufügen`}
                              onClick={() => addMerkmalInstanz(merkmalDef.name)}
                            >
                              +
                            </button>
                            {Array.from({ length: anzahl }).map((_, index) => (
                              <span key={index} style={styles.merkmalChip}>
                                {merkmalDef.name}
                                <button
                                  type="button"
                                  style={styles.merkmalRemoveBtn}
                                  aria-label={`${merkmalDef.name}-Instanz entfernen`}
                                  onClick={() => removeMerkmalInstanz(merkmalDef.name)}
                                >
                                  ×
                                </button>
                              </span>
                            ))}
                          </div>
                        )
                      })}
                    </div>
                    <span style={styles.fieldHint}>
                      Merkmale mit * sind mehrfach wählbar; übrige einfach an-/abwählbar.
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
  const attribute = readStringRecord(cfg.attribute)
  const mindestattribute = readStringRecord(cfg.mindestattribute)
  const merkmale = readMerkmalAnzahlen(cfg.merkmale)

  return (
    <div style={styles.detailContent}>
      <h3 style={styles.detailName}>{entry.name}</h3>
      <div style={styles.detailMeta}>
        {kategorie.label}
        {typeof cfg.verfuegbarkeit === 'string' && cfg.verfuegbarkeit !== '' &&
          ` · Verfügbarkeit: ${itemVerfuegbarkeitLabel(cfg.verfuegbarkeit)}`}
      </div>
      {itemParameterFelder(kategorieKey).map(feld => {
        const value = cfg[feld.key]
        return typeof value === 'string' && value !== '' ? (
          <div key={feld.key} style={styles.detailZeile}>
            <span style={styles.detailZeileLabel}>{feld.label}:</span> {value}
          </div>
        ) : null
      })}
      {Object.keys(attribute).length > 0 && (
        <div style={styles.detailZeile}>
          <span style={styles.detailZeileLabel}>Attribute:</span>{' '}
          {Object.entries(attribute).map(([key, value]) => `${key} ${value}`).join(', ')}
        </div>
      )}
      {Object.keys(mindestattribute).length > 0 && (
        <div style={styles.detailZeile}>
          <span style={styles.detailZeileLabel}>Mindestattribute:</span>{' '}
          {Object.entries(mindestattribute).map(([key, value]) => `${key} ${value}`).join(', ')}
        </div>
      )}
      {Object.keys(merkmale).length > 0 && (
        <div style={styles.detailZeile}>
          <span style={styles.detailZeileLabel}>Merkmale:</span>{' '}
          {Object.entries(merkmale)
            .map(([merkmalName, anzahl]) => anzahl > 1 ? `${merkmalName} ×${anzahl}` : merkmalName)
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
  merkmaleList: {
    display: 'flex', flexDirection: 'column', gap: 6,
  },
  merkmalRow: {
    display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap',
  },
  merkmalName: {
    fontSize: 14, color: 'var(--text-primary)', fontWeight: 500, minWidth: 150,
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
