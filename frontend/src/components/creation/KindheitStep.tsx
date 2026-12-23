import { useState, useEffect, useRef } from 'react'
import { useAppContext } from '../../context/AppContext'
import { useStepFill } from '../../context/TestModeContext'
import { distributePoints, pickRandom } from '../../testmode/random'
import {
  alleCreationStaerkenAuswahlen,
  readMehrfachConfig,
  anzahlStaerkenKarten,
  staerkenPunkteVerbrauch,
  zaehleStaerkenAuswahlen,
  maxAuswahlVonEintrag,
  istStaerkeNochWaehlbar,
  formatTalentAttributpaar,
  type StaerkenWahlEintrag,
} from '@mcc/shared'

const INITIAL_POINTS = 20
// INT-000028: In Schritt „5. Kindheit" steht genau 1 Punkt für Stärken zur
// Verfügung. Die Budget- und Obergrenzenlogik stammt aus INT-000027 und wird
// hier über dieselben geteilten Helper angewendet.
const STAERKEN_PUNKTE = 1

interface SkillItem {
  id: string
  name: string
  description: string
  config: { kategorie: string; [key: string]: unknown }
}

// INT-000088: Jede Talentzeile trägt die beiden Attributkürzel des Talents
// (Option A – nur Kürzel, kein Modifikator, z. B. „GEW · KRA").
// INT-000097 (SF-000027): Kampffertigkeiten tragen kein Attributpaar – ihre
// waffenspezifische Zuordnung kommt später.
interface TalentZeile {
  id: string
  name: string
  paar: string
}

function talentZeileVon(s: SkillItem): TalentZeile {
  const cfg = s.config as Record<string, unknown>
  return {
    id: s.id,
    name: s.name,
    paar: formatTalentAttributpaar(
      typeof cfg.kategorie === 'string' ? cfg.kategorie : '',
      typeof cfg.attribut1 === 'string' ? cfg.attribut1 : '',
      typeof cfg.attribut2 === 'string' ? cfg.attribut2 : '',
    ),
  }
}

interface StrengthItem {
  id: string
  name: string
  description: string | null
  config: string | null
}

interface KulturStepProps {
  onValid: (valid: boolean) => void
}

export default function KulturStep({ onValid }: KulturStepProps) {
  const { computeBaseStats, stepDeltas, currentStep, updateStepDelta, reportApiError } = useAppContext()
  const stepData = stepDeltas[currentStep] ?? null
  const baseSkills = (computeBaseStats(currentStep).skills ?? {}) as Record<string, number>

  const [talents, setTalents] = useState<TalentZeile[]>([])
  const [weapons, setWeapons] = useState<TalentZeile[]>([])
  const [magicSchools, setMagicSchools] = useState<TalentZeile[]>([])
  const [staerkenData, setStaerkenData] = useState<{
    id: string; name: string; desc: string; kosten: number; kategorie: string;
    mehrfach: boolean; max: number | null;
  }[]>([])
  const [skillsLoading, setSkillsLoading] = useState(true)
  const [skillDelta, setSkillDelta] = useState<Record<string, number>>({})
  const [staerken, setStaerken] = useState<string[]>([])
  const initializedRef = useRef(false)

  useEffect(() => {
    const API_BASE = import.meta.env.VITE_API_URL || ''
    Promise.all([
      fetch(`${API_BASE}/api/library/skills`).then((r) => r.json()),
      fetch(`${API_BASE}/api/library/strengths`).then((r) => r.json()),
    ])
      .then(([skillsData, strengthsData]: [SkillItem[], StrengthItem[]]) => {
        const raw: { id: string; name: string; description: string; config: unknown }[] = skillsData as any
        const parsed: SkillItem[] = raw.map((s) => {
          const cfg = typeof s.config === 'string' ? JSON.parse(s.config) : (s.config ?? {})
          return { id: s.id, name: s.name, description: s.description, config: cfg }
        })
        setTalents(parsed.filter((s) => s.config.kategorie === 'fertigkeit').map(talentZeileVon))
        setWeapons(parsed.filter((s) => s.config.kategorie === 'kampf').map(talentZeileVon))
        setMagicSchools(parsed.filter((s) => s.config.kategorie === 'magie').map(talentZeileVon))
        setStaerkenData(strengthsData.map((s) => {
          const cfg = s.config ? JSON.parse(s.config) : {}
          const mehrfach = readMehrfachConfig(cfg)
          return {
            id: s.id,
            name: s.name,
            desc: s.description || '',
            kosten: parseInt(cfg.kosten) || 1,
            kategorie: cfg.kategorie || 'staerke',
            mehrfach: mehrfach.aktiv,
            max: mehrfach.max,
          }
        }).filter(s => s.kategorie !== 'rasse'))
      })
      .catch(() => reportApiError('Bibliotheksdaten konnten nicht geladen werden'))
      .finally(() => setSkillsLoading(false))
  }, [])

  useEffect(() => {
    if (initializedRef.current) return
    if (skillsLoading) return
    if (talents.length === 0) return
    initializedRef.current = true

    const saved = stepData as {
      skills?: Record<string, number>
      staerke?: string
      staerken?: string[]
    } | null

    setSkillDelta(saved?.skills ?? {})
    setStaerken(
      saved?.staerken?.length
        ? saved.staerken
        : saved?.staerke
          ? [saved.staerke]
          : [],
    )
  }, [stepData, skillsLoading, talents, weapons, magicSchools])

  useEffect(() => {
    return () => { initializedRef.current = false }
  }, [])

  const usedPoints = Object.values(skillDelta).reduce((a, b) => a + b, 0)
  const availablePoints = INITIAL_POINTS - usedPoints

  const getSkillValue = (id: string) => (baseSkills[id] ?? 0) + (skillDelta[id] ?? 0)

  const saveDelta = (newDelta: Record<string, number>, newStaerken: string[] = staerken) => {
    const cleaned: Record<string, number> = {}
    for (const [k, v] of Object.entries(newDelta)) {
      if (v > 0) cleaned[k] = v
    }
    updateStepDelta('kindheit', {
      skills: cleaned,
      staerke: newStaerken[0] ?? '',
      staerken: [...newStaerken],
    })
  }

  // INT-000028: Nur Stärken, deren regulärer Preis in das 1-Punkt-Budget
  // passt, können in Schritt 5 überhaupt gewählt werden.
  const eligibleStaerken = staerkenData.filter((s) => s.kosten <= STAERKEN_PUNKTE)
  const countOf = (id: string): number => zaehleStaerkenAuswahlen(staerken, id)
  const maxOf = (s: { mehrfach: boolean; max: number | null }): number =>
    maxAuswahlVonEintrag(s)
  // INT-000030: Die Auswahl-Obergrenze gilt charaktersweit, nicht je Schritt.
  // `stepDeltas` enthält die Auswahlen aller Creation-Schritte; eine in einem
  // späteren Schritt erreichte Obergrenze zählt beim erneuten Öffnen dieses
  // Schritts daher ebenfalls mit.
  const characterWeiteAuswahlen = alleCreationStaerkenAuswahlen(stepDeltas)
  const characterWeiteZahl = (id: string): number =>
    zaehleStaerkenAuswahlen(characterWeiteAuswahlen, id)

  // INT-000027: Jede Auswahl – auch die zweite einer mehrfach wählbaren
  // Stärke – zieht ihren regulären Preis vom Budget ab.
  const staerkenVerbrauch = staerkenPunkteVerbrauch(
    staerken,
    (id) => staerkenData.find((x) => x.id === id)?.kosten ?? 1,
  )
  const staerkenAvailable = STAERKEN_PUNKTE - staerkenVerbrauch

  // INT-000029: Mehrfach wählbare Stärken bleiben auch nach Erreichen der
  // Obergrenze im Abschnitt, damit ihre gewählten Karten abwählbar bleiben.
  // Die Anzahl der identischen Karten je Stärke bestimmt `anzahlStaerkenKarten`
  // beim Rendern; Obergrenze UND 1-Punkt-Budget (INT-000028) wirken wie in den
  // Schritten 6 und 8 gemeinsam.
  const angeboteneStaerken = eligibleStaerken

  useEffect(() => {
    const valid = staerkenAvailable <= 0 && availablePoints <= 0
    onValid(valid)
  }, [staerkenAvailable, availablePoints, onValid])

  const incrementSkill = (id: string) => {
    const current = getSkillValue(id)
    const max = getSkillMax(id)
    if (availablePoints <= 0 || current >= max) return
    const next = { ...skillDelta, [id]: (skillDelta[id] ?? 0) + 1 }
    setSkillDelta(next)
    saveDelta(next)
  }

  const decrementSkill = (id: string) => {
    const current = skillDelta[id] ?? 0
    if (current <= 0) return
    const next = { ...skillDelta, [id]: current - 1 }
    setSkillDelta(next)
    saveDelta(next)
  }

  const getSkillMax = (id: string): number => {
    if (magicSchools.some((m) => m.id === id)) {
      const hasOtherAt3 = magicSchools.some((m) => m.id !== id && (skillDelta[m.id] ?? 0) >= 3)
      const cap = hasOtherAt3 ? 2 : 3
      return (baseSkills[id] ?? 0) + cap
    }
    return 6;
  }

  // INT-000029: Jede Karte ist ein Toggle. Eine bereits gewählte Karte nimmt
  // genau eine Auswahl zurück und erstattet den Preis; eine ungewählte Karte
  // fügt eine Auswahl hinzu, sofern Obergrenze UND 1-Punkt-Budget es erlauben
  // (INT-000027/INT-000028). Ohne Entfernen-Kreuz und ohne Sonderbereich.
  const handleStaerke = (s: StaerkenWahlEintrag, isSelected: boolean) => {
    if (isSelected) {
      // Nicht mehrfach wählbare Stärken bleiben wie bisher komplett abwählbar;
      // bei mehrfach wählbaren nimmt ein Klick genau eine Auswahl zurück.
      if (!s.mehrfach) {
        const next = staerken.filter((value) => value !== s.id)
        setStaerken(next)
        saveDelta(skillDelta, next)
        return
      }
      removeOneStaerke(s.id)
      return
    }
    // INT-000030: Auch das Akzeptieren einer weiteren Auswahl folgt der
    // charaktersweiten Obergrenze (nicht nur das Angebot der Karten).
    if (!istStaerkeNochWaehlbar(s, staerken, staerkenAvailable, characterWeiteZahl(s.id))) return
    const next = [...staerken, s.id]
    setStaerken(next)
    saveDelta(skillDelta, next)
  }

  const removeOneStaerke = (id: string) => {
    const index = staerken.indexOf(id)
    if (index < 0) return
    const next = [...staerken]
    next.splice(index, 1)
    setStaerken(next)
    saveDelta(skillDelta, next)
  }

  // INT-000018: Testmodus – alle 20 Fertigkeitspunkte zufällig verteilen und
  // eine zulässige Stärke wählen. Magieschulen werden ausgelassen: Sie würden
  // im späteren Zauber-Schritt Zauberauswahlen erzwingen, für die die
  // Bibliothek keine passenden Einträge bereithält.
  const fillRandomly = () => {
    // INT-000030: nur Stärken anbieten, deren charaktersweite Obergrenze noch
    // nicht erreicht ist (z. B. beim erneuten Öffnen der Kindheit).
    const nochWaehlbar = eligibleStaerken.filter((s) =>
      istStaerkeNochWaehlbar(s, staerken, staerkenAvailable, characterWeiteZahl(s.id)),
    )
    const staerkeId = pickRandom(nochWaehlbar)?.id
    if (!staerkeId) return
    const skillIds = [...talents, ...weapons].map((s) => s.id)
    const next = distributePoints(
      skillIds,
      (id) => baseSkills[id] ?? 0,
      () => 6,
      INITIAL_POINTS,
    )
    setSkillDelta(next)
    setStaerken([staerkeId])
    saveDelta(next, [staerkeId])
  }
  useStepFill(fillRandomly, !skillsLoading && talents.length > 0)

  // INT-000097 (SF-000027): Für Kampffertigkeiten entfällt die Spalte
  // „Attribute" – sie zeigen weder ein Kürzelpaar noch einen Platzhalter.
  // Die Tabelle bleibt mit Name, Wert und Aktion vollständig.
  const renderSkillSection = (
    title: string,
    items: TalentZeile[],
    showAttributeColumn = true,
  ) => (
    <div style={styles.section}>
      <h3 style={styles.sectionTitle}>{title}</h3>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Skill</th>
            {showAttributeColumn && <th style={styles.th}>Attribute</th>}
            <th style={styles.th}>Wert</th>
            <th style={styles.th}>Aktion</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const value = getSkillValue(item.id)
            const max = getSkillMax(item.id)
            const canInc = availablePoints > 0 && value < max
            const canDec = (skillDelta[item.id] ?? 0) > 0
            return (
              <tr key={item.id}>
                <td style={styles.td}>{item.name}</td>
                {showAttributeColumn && (
                  <td style={{ ...styles.td, ...styles.attributeCell }}>{item.paar}</td>
                )}
                <td style={{ ...styles.td, ...styles.valueCell }}>{value}</td>
                <td style={styles.td}>
                  <div style={styles.buttonGroup}>
                    <button
                      style={{ ...styles.pointButton, ...(canDec ? {} : styles.pointButtonDisabled) }}
                      onClick={() => decrementSkill(item.id)}
                      disabled={!canDec}
                    >
                      −
                    </button>
                    <button
                      style={{ ...styles.pointButton, ...(canInc ? {} : styles.pointButtonDisabled) }}
                      onClick={() => incrementSkill(item.id)}
                      disabled={!canInc}
                    >
                      +
                    </button>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )

  return (
    <div style={styles.container}>
      {skillsLoading && <div style={styles.loading}>Lade Skills...</div>}

      <div style={styles.counters}>
        <div style={{ ...styles.counter, ...(staerkenAvailable === 0 ? styles.counterZero : {}) }}>
          Stärken Punkte: {staerkenAvailable}
        </div>
        <div style={{ ...styles.counter, ...(availablePoints === 0 ? styles.counterZero : {}) }}>
          Fertigkeits-Punkte: {availablePoints}
        </div>
      </div>

      <div style={styles.skillRow}>
        <div style={styles.skillCol}>
          {renderSkillSection('Fertigkeiten', talents)}
        </div>
        <div style={styles.skillCol}>
          {renderSkillSection('Kampffertigkeiten', weapons, false)}
          {renderSkillSection('Magieschulen', magicSchools)}
        </div>
      </div>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Stärke wählen</h3>
        <div style={styles.staerkenGrid}>
          {angeboteneStaerken.flatMap((s) => {
            // INT-000029: Eine Karte je getroffener Auswahl (abwählbar) und
            // eine weitere, identische Karte darunter, solange Obergrenze und
            // 1-Punkt-Budget eine Auswahl erlauben. Alle Karten tragen denselben
            // sichtbaren Namen; „Flink II" bleibt die Ergebnisdarstellung.
            const ausgewaehlt = countOf(s.id)
            // INT-000030: `ausgewaehlt` bleibt schrittbezogen (die hier
            // abwählbaren Karten); Angebot und Zähler folgen der charakters-
            // weiten Obergrenze.
            const characterWeit = characterWeiteZahl(s.id)
            const karten = anzahlStaerkenKarten(s, staerken, staerkenAvailable, characterWeit)
            const kannHinzufuegen = istStaerkeNochWaehlbar(
              s, staerken, staerkenAvailable, characterWeit,
            )
            return Array.from({ length: karten }, (_, index) => {
              const isSelected = index < ausgewaehlt
              const isDisabled = !isSelected && !kannHinzufuegen
              return (
                <button
                  key={`${s.id}-${index}`}
                  style={{
                    ...styles.staerkeCard,
                    ...(isSelected ? styles.staerkeCardSelected : {}),
                    ...(isDisabled ? styles.staerkeCardDisabled : {}),
                  }}
                  aria-pressed={isSelected}
                  onClick={() => handleStaerke(s, isSelected)}
                  disabled={isDisabled}
                >
                  <div style={styles.staerkeHeader}>
                    <span style={styles.staerkeName}>{s.name}</span>
                    <span style={styles.staerkeCost}>{s.kosten} Punkt{s.kosten > 1 ? 'e' : ''}</span>
                  </div>
                  {s.mehrfach && (
                    <span style={styles.staerkeCount}>Auswahl {characterWeit} / {maxOf(s)}</span>
                  )}
                  <span style={styles.staerkeDesc}>{s.desc}</span>
                </button>
              )
            })
          })}
        </div>
      </div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
    minHeight: 300,
  },
  skillRow: {
    display: 'flex',
    gap: 20,
    alignItems: 'flex-start',
  },
  skillCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
    flex: 1,
    minWidth: 0,
  },
  loading: {
    fontSize: 16,
    color: 'var(--text-secondary)',
    textAlign: 'center',
    padding: 24,
  },
  counters: {
    display: 'flex',
    gap: 12,
    flexWrap: 'wrap',
  },
  counter: {
    flex: 1,
    minWidth: 150,
    fontSize: 16,
    fontWeight: 700,
    color: 'var(--success)',
    padding: '12px 16px',
    background: 'var(--bg-primary)',
    borderRadius: 8,
    textAlign: 'center',
  },
  counterZero: {
    color: 'var(--accent)',
  },
  section: {
    background: 'var(--bg-primary)',
    borderRadius: 12,
    padding: 20,
  },
  sectionTitle: {
    margin: '0 0 16px 0',
    fontSize: 18,
    color: 'var(--text-primary)',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    textAlign: 'left',
    padding: '8px 12px',
    fontSize: 13,
    color: 'var(--text-secondary)',
    borderBottom: '1px solid var(--border)',
  },
  td: {
    padding: '8px 12px',
    fontSize: 14,
    color: 'var(--text-primary)',
    borderBottom: '1px solid var(--border-dark)',
  },
  valueCell: {
    textAlign: 'center',
    fontWeight: 600,
    fontSize: 16,
  },
  // INT-000088: Attributpaare (Option A) in Talenttabellen.
  attributeCell: {
    color: 'var(--text-secondary)',
    fontSize: 13,
    whiteSpace: 'nowrap',
  },
  buttonGroup: {
    display: 'flex',
    gap: 8,
  },
  pointButton: {
    width: 32,
    height: 32,
    fontSize: 18,
    fontWeight: 700,
    background: 'var(--bg-secondary)',
    color: 'var(--text-primary)',
    border: '2px solid var(--border)',
    borderRadius: 6,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pointButtonDisabled: {
    opacity: 0.3,
    cursor: 'not-allowed',
  },
  staerkenGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 12,
  },
  staerkeCard: {
    padding: 14,
    background: 'var(--bg-secondary)',
    color: 'var(--text-primary)',
    border: '2px solid var(--border)',
    borderRadius: 8,
    cursor: 'pointer',
    textAlign: 'left',
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  // INT-000029: pressed-Zustand neutral (nicht rot) – wie bei den anderen
  // Stärken per `aria-pressed` erfassbar, ohne Sonder-Hervorhebung.
  staerkeCardSelected: {
    border: '2px solid var(--border)',
    background: 'var(--bg-tertiary)',
  },
  staerkeCardDisabled: {
    opacity: 0.4,
    cursor: 'not-allowed',
  },
  staerkeName: {
    fontSize: 15,
    fontWeight: 600,
  },
  staerkeHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  staerkeCost: {
    fontSize: 11,
    fontWeight: 600,
    color: 'var(--accent)',
    background: 'rgba(233, 69, 96, 0.1)',
    padding: '2px 8px',
    borderRadius: 4,
  },
  staerkeDesc: {
    fontSize: 12,
    color: 'var(--text-secondary)',
  },
  staerkeCount: {
    fontSize: 11,
    fontWeight: 600,
    color: 'var(--accent)',
  },
}
