import { useState, useEffect } from 'react'
import { useAppContext } from '../../context/AppContext'

// INT-000104: Reiter „Regeln" – reines Nachschlagewerk (keine Teilnahme an der
// Charakterberechnung). Architektur analog StrengthsView: Kartenraster, Klick
// auf Karte → Detailpanel rechts, „+ Neu / Bearbeiten / Löschen" mit Bestätig-
//ungsdialog, Lade- und Fehlerzustände. Eintragsfelder ausschließlich Titel
// (Pflicht) und Regeltext (mehrzeilig, optional); der Regeltext liegt als
// JSON-Konfiguration ({ regeltext }) im config-Feld.
const API_BASE = import.meta.env.VITE_API_URL || ''

interface RuleEntry {
  id: string
  name: string
  description: string | null
  config: string | null
  createdAt: number | null
  updatedAt: number | null
}

/** Liest den Regeltext aus dem config-JSON; nicht-lesbare Konfiguration → ''. */
const getRegeltext = (entry: RuleEntry): string => {
  try {
    const cfg = entry.config ? JSON.parse(entry.config) : {}
    return typeof cfg.regeltext === 'string' ? cfg.regeltext : ''
  } catch {
    return ''
  }
}

export default function RulesView() {
  const { reportApiError } = useAppContext()
  const [entries, setEntries] = useState<RuleEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [regeltext, setRegeltext] = useState('')
  const [formError, setFormError] = useState<string | null>(null)

  const load = () => {
    fetch(`${API_BASE}/api/library/rules`)
      .then(r => r.json())
      .then((data: RuleEntry[]) => {
        // Sortierung nach Erstellung, analog dem Reiter „Stärken".
        const sorted = [...data].sort((a, b) => (a.createdAt ?? 0) - (b.createdAt ?? 0))
        setEntries(sorted)
        setLoading(false)
      })
      .catch(() => { setLoading(false); reportApiError('Bibliotheksdaten konnten nicht geladen werden') })
  }

  useEffect(() => { load() }, [])

  const normalizedQuery = query.trim().toLowerCase()
  // Markierte Annahme (INT-000104): Die Suche trifft auf Titel und Regeltext.
  const filtered = entries.filter(entry =>
    !normalizedQuery ||
    entry.name.toLowerCase().includes(normalizedQuery) ||
    getRegeltext(entry).toLowerCase().includes(normalizedQuery)
  )
  const selectedEntry = entries.find(e => e.id === selectedId) ?? null

  const resetForm = () => {
    setName('')
    setRegeltext('')
    setFormError(null)
    setEditingId(null)
  }

  const handleSubmit = async () => {
    if (!name.trim()) {
      setFormError('Bitte einen Titel eingeben – nur der Regeltext darf leer bleiben.')
      return
    }
    setFormError(null)
    const body = {
      name: name.trim(),
      description: null,
      config: JSON.stringify({ regeltext }),
    }
    if (editingId) {
      await fetch(`${API_BASE}/api/library/rules/${editingId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
    } else {
      await fetch(`${API_BASE}/api/library/rules`, {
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
    const res = await fetch(`${API_BASE}/api/library/rules/${id}`, { method: 'DELETE' })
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

  const startEdit = (entry: RuleEntry) => {
    setName(entry.name)
    setRegeltext(getRegeltext(entry))
    setFormError(null)
    setEditingId(entry.id)
    setShowForm(true)
  }

  if (loading) return <div style={styles.loading}>Lade...</div>

  return (
    <div style={styles.layout}>
      <div style={styles.main}>
        {deleteError && (
          <div style={styles.errorBanner}>
            {deleteError}
            <button style={styles.errorClose} onClick={() => setDeleteError(null)} aria-label="Fehlermeldung schließen">×</button>
          </div>
        )}

        <div style={styles.header}>
          <span style={styles.count}>
            {normalizedQuery
              ? `${filtered.length} von ${entries.length} Regeln sichtbar`
              : `${entries.length} Regeln`}
          </span>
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
              onClick={() => { resetForm(); setShowForm(!showForm) }}
            >
              {showForm ? 'Abbrechen' : '+ Neu'}
            </button>
          </div>
        </div>

        {showForm && (
          <div style={styles.form}>
            <div style={styles.formRow}>
              <label style={styles.label} htmlFor="rules-titel">Titel *</label>
              <input
                id="rules-titel"
                style={styles.input}
                placeholder="Regeltitel"
                value={name}
                onChange={e => { setName(e.target.value); setFormError(null) }}
              />
            </div>
            <div style={styles.formRow}>
              <label style={styles.label} htmlFor="rules-regeltext">Regeltext</label>
              <textarea
                id="rules-regeltext"
                style={styles.textarea}
                placeholder="Regeltext..."
                value={regeltext}
                onChange={e => setRegeltext(e.target.value)}
                rows={6}
              />
            </div>
            {formError && (
              <div style={styles.errorBanner} role="alert">{formError}</div>
            )}
            <div style={styles.formActions}>
              <button style={styles.cancelBtn} onClick={() => { resetForm(); setShowForm(false) }}>
                Abbrechen
              </button>
              <button style={styles.saveBtn} onClick={handleSubmit}>
                Speichern
              </button>
            </div>
          </div>
        )}

        <div style={styles.searchRow}>
          <label style={styles.label} htmlFor="rules-suche">Suchen</label>
          <input
            id="rules-suche"
            style={styles.searchInput}
            type="search"
            placeholder="Titel oder Regeltext durchsuchen..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </div>

        <div style={styles.gridSection}>
          <h3 style={styles.gridTitle}>Regeln ({filtered.length})</h3>
          <div style={styles.grid}>
            {filtered.map(entry => (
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
                <div style={styles.cardName}>{entry.name}</div>
              </div>
            ))}
            {entries.length === 0 && (
              <div style={styles.gridEmpty}>Keine Einträge vorhanden.</div>
            )}
            {entries.length > 0 && filtered.length === 0 && (
              <div style={styles.gridEmpty}>Keine Regeln gefunden.</div>
            )}
          </div>
        </div>
      </div>

      <div style={styles.detailPanel}>
        {selectedEntry ? (
          <div style={styles.detailContent}>
            <h3 style={styles.detailName}>{selectedEntry.name}</h3>
            <div style={styles.detailDesc}>
              {getRegeltext(selectedEntry) || 'Kein Regeltext vorhanden.'}
            </div>
          </div>
        ) : (
          <div style={styles.detailPlaceholder}>
            Klicke eine Regel an, um den Regeltext zu lesen.
          </div>
        )}
      </div>

      {deleteConfirm && (
        <div style={styles.modalOverlay} onClick={() => setDeleteConfirm(null)}>
          <div
            style={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="rules-delete-title"
            onClick={e => e.stopPropagation()}
          >
            <h3 id="rules-delete-title" style={styles.modalTitle}>Eintrag löschen?</h3>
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
  input: {
    background: 'var(--bg-primary)', border: '1px solid var(--border)',
    borderRadius: 6, padding: '10px 12px', fontSize: 14, color: 'var(--text-primary)',
    outline: 'none', width: '100%',
  },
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
  searchRow: {
    display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 16,
  },
  searchInput: {
    background: 'var(--bg-primary)', border: '1px solid var(--border)',
    borderRadius: 6, padding: '10px 12px', fontSize: 14, color: 'var(--text-primary)',
    outline: 'none', width: '100%',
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
  cardName: {
    fontSize: 13, fontWeight: 600, color: 'var(--text-primary)',
    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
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
