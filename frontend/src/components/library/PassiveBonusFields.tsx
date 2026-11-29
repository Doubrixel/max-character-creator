import { useEffect, useRef, useState } from 'react'
import {
  isIntegerInput,
  passiveStatFieldLabel,
  PASSIVE_ATTRIBUTE_STATS,
  PASSIVE_DERIVED_STATS,
} from '@mcc/shared'

const STATS = [...PASSIVE_ATTRIBUTE_STATS, ...PASSIVE_DERIVED_STATS]

interface PassiveBonusFieldsProps {
  aktiv: boolean
  werte: Record<string, number>
  onAktivChange: (aktiv: boolean) => void
  onWerteChange: (werte: Record<string, number>) => void
  idPrefix: string
}

function IntegerField({
  id,
  label,
  value,
  onChange,
}: {
  id: string
  label: string
  value: number | undefined
  onChange: (value: number | undefined) => void
}) {
  const [draft, setDraft] = useState(value === undefined ? '' : String(value))
  // Letzter von dieser Komponente an den Parent gemeldeter Wert. Damit lässt
  // sich der Reset auf wirklich externe Änderungen beschränken (z. B. Laden
  // eines anderen Bibliothekseintrags).
  const reported = useRef<number | undefined>(value)

  useEffect(() => {
    // Nur bei extern geänderten Werten überschreiben. Insbesondere der
    // Zwischenzustand "-" (Vorzeichen ohne Ziffer) muss erhalten bleiben,
    // sonst lässt sich ein bestehender Wert nicht mehr negativ machen: das
    // onChange(undefined) entfernt den Schlüssel und würde den Effekt mit
    // value -> undefined auslösen, der das Minus dann löscht.
    if (value === reported.current) return
    reported.current = value
    setDraft(value === undefined ? '' : String(value))
  }, [value])

  const handleChange = (raw: string) => {
    // Zwischenzustände wie "-" bleiben im Entwurf, werden aber nicht gespeichert.
    if (!isIntegerInput(raw)) return
    setDraft(raw)
    if (/^-?\d+$/.test(raw)) {
      const parsed = Number.parseInt(raw, 10)
      const next = Number.isSafeInteger(parsed) ? parsed : undefined
      reported.current = next
      onChange(next)
    } else {
      reported.current = undefined
      onChange(undefined)
    }
  }

  return (
    // INT-000032: Jedes Kürzel-Feld-Paar ist eine eigene benannte Gruppe.
    // Der zugängliche Name der Gruppe ist das Kürzel; die Gruppe enthält
    // genau ein Textfeld (dessen zugänglicher Name ebenfalls das Kürzel ist).
    <div role="group" aria-label={label} style={styles.statRow}>
      <label htmlFor={id} style={styles.statLabel}>{label}</label>
      <input
        id={id}
        aria-label={label}
        type="text"
        inputMode="numeric"
        pattern="-?[0-9]*"
        placeholder="—"
        value={draft}
        onChange={(e) => handleChange(e.target.value)}
        style={styles.statInput}
      />
    </div>
  )
}

export default function PassiveBonusFields({
  aktiv,
  werte,
  onAktivChange,
  onWerteChange,
  idPrefix,
}: PassiveBonusFieldsProps) {
  const setValue = (key: string, value: number | undefined) => {
    const next = { ...werte }
    if (value === undefined || value === 0) delete next[key]
    else next[key] = value
    onWerteChange(next)
  }

  return (
    <div style={styles.section}>
      <label style={styles.toggleLabel}>
        <input
          type="checkbox"
          checked={aktiv}
          onChange={(e) => onAktivChange(e.target.checked)}
          style={styles.toggle}
        />
        <span>Passiver Bonus</span>
      </label>

      {aktiv && (
        <div style={styles.values} role="group" aria-label="Passive Boni">
          <div style={styles.valuesTitle}>Passive Boni</div>
          <div style={styles.grid}>
            {STATS.map((stat) => {
              // INT-000021: nur das etablierte Kürzel als Feldbezeichnung,
              // kein vollständiger Attribut-/Wert-Name.
              const label = passiveStatFieldLabel(stat)
              return (
                <IntegerField
                  key={stat.key}
                  id={`${idPrefix}-passive-${stat.key}`}
                  label={label}
                  value={werte[stat.key]}
                  onChange={(value) => setValue(stat.key, value)}
                />
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  section: {
    borderTop: '1px solid var(--border)',
    paddingTop: 12,
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  toggleLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: 14,
    color: 'var(--text-primary)',
    cursor: 'pointer',
  },
  toggle: { cursor: 'pointer' },
  values: {
    background: 'var(--bg-primary)',
    border: '1px solid var(--border)',
    borderRadius: 8,
    padding: 12,
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  valuesTitle: {
    fontSize: 13,
    fontWeight: 600,
    color: 'var(--text-secondary)',
  },
  grid: {
    // INT-000032: Paare nebeneinander legen. Der Abstand *zwischen* den
    // Paaren (columnGap) ist deutlich größer als der Abstand *innerhalb*
    // eines Paars (statRow.gap) → „Kürzel, Textfeld, große Lücke, nächstes
    // Kürzel“ statt „Kürzel, große Lücke, Textfeld“.
    display: 'flex',
    flexWrap: 'wrap',
    columnGap: 24,
    rowGap: 10,
  },
  statRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  statLabel: {
    // Kein flex:1 mehr: das Label soll nur so breit wie sein Kürzel sein,
    // damit das Textfeld unmittelbar dahinter steht.
    fontSize: 13,
    color: 'var(--text-primary)',
    whiteSpace: 'nowrap',
  },
  statInput: {
    width: 80,
    background: 'var(--bg-secondary)',
    border: '1px solid var(--border)',
    borderRadius: 6,
    padding: '6px 8px',
    fontSize: 13,
    color: 'var(--text-primary)',
    outline: 'none',
  },
}
