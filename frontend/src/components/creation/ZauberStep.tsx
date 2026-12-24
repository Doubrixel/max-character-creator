import { useState, useEffect, useRef } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { useAppContext } from '../../context/AppContext'
import { useStepFill } from '../../context/TestModeContext'
import { pickRandom } from '../../testmode/random'
import {
  MEISTERSCHAFTS_SKILL_SCHWELLE,
  istMeisterschaftsRelevanteKategorie,
  masteryMatchesSkill,
  readMehrfachConfig,
  displayNameWithCount,
  filterVerfuegbareMeisterschaften,
  setzeMeisterschaftAuswahl,
  formatTalentAttributpaar,
} from '@mcc/shared'
import type { PickedItem, PflichtMeisterschaft, PickedSpell } from '@mcc/shared'

interface LibraryItem {
  id: string
  name: string
  description: string | null
  config: string | unknown | null
}

interface SkillRef {
  id: string
  name: string
  category: string
  // INT-000088: Attributpaar des Talents (Option A, z. B. „MYS · KLU").
  paar: string
}

interface MasteryInfo {
  id: string
  name: string
  description: string
  effekt: string
  kategorieName: string | null
  schwelle: string | null
  voraussetzungTyp: string | null
  voraussetzungId: string | null
  voraussetzungWert: string | null
  mehrfach: boolean
  max: number | null
}

interface QualifyingSkill {
  id: string
  name: string
  category: string
  value: number
  pool: MasteryInfo[]
  // INT-000088: Attributpaar des Talents (Option A, z. B. „MYS · KLU").
  paar: string
}

interface SpellInfo {
  id: string
  name: string
  description: string | null
  schulen: { id: string; name: string; wert: number }[]
  artefakt: string
  schwierigkeit: string
  kosten: string
  zauberdauer: string
  reichweite: string
}

interface ZauberStepProps {
  onValid: (valid: boolean) => void
}

function parseConfig(config: string | unknown | null): Record<string, unknown> {
  if (typeof config === 'string') {
    try { return JSON.parse(config) } catch { return {} }
  }
  return (config ?? {}) as Record<string, unknown>
}

function gradToSchulenwert(grad: number): number {
  if (grad === 0) return 1
  return grad * 3
}

function getAvailableGrades(skillValue: number): number[] {
  const grades: number[] = []
  for (let grade = 0; grade <= 5; grade++) {
    if (skillValue >= gradToSchulenwert(grade)) {
      grades.push(grade)
    }
  }
  return grades
}

export default function ZauberStep({ onValid }: ZauberStepProps) {
  const { computeBaseStats, stepDeltas, currentStep, updateStepDelta, reportApiError } = useAppContext()
  const stepData = stepDeltas[currentStep] ?? null
  const baseSkills = (computeBaseStats(currentStep).skills ?? {}) as Record<string, number>

  const [masteries, setMasteries] = useState<MasteryInfo[]>([])
  const [skills, setSkills] = useState<SkillRef[]>([])
  const [spells, setSpells] = useState<SpellInfo[]>([])
  const [pflicht, setPflicht] = useState<Record<string, PickedItem[]>>({})
  const [pickedSpells, setPickedSpells] = useState<PickedSpell[]>([])
  const [dataLoading, setDataLoading] = useState(true)
  const initializedRef = useRef(false)

  useEffect(() => {
    const API_BASE = import.meta.env.VITE_API_URL || ''
    Promise.all([
      fetch(`${API_BASE}/api/library/masteries`).then((r) => r.json()),
      fetch(`${API_BASE}/api/library/skills`).then((r) => r.json()),
      fetch(`${API_BASE}/api/library/spells`).then((r) => r.json()),
    ])
      .then(([masteriesData, skillsData, spellsData]: [LibraryItem[], LibraryItem[], LibraryItem[]]) => {
        setSkills(skillsData.map((s) => {
          const cfg = parseConfig(s.config)
          const kategorie = typeof cfg.kategorie === 'string' ? cfg.kategorie : ''
          return {
            id: s.id,
            name: s.name,
            category: kategorie,
            // INT-000097 (SF-000027): Kampffertigkeiten zeigen kein
            // Attributpaar – ihre waffenspezifische Zuordnung kommt später.
            paar: formatTalentAttributpaar(
              kategorie,
              typeof cfg.attribut1 === 'string' ? cfg.attribut1 : '',
              typeof cfg.attribut2 === 'string' ? cfg.attribut2 : '',
            ),
          }
        }))

        setMasteries(masteriesData.map((m) => {
          const cfg = parseConfig(m.config)
          const mehrfach = readMehrfachConfig(cfg)
          return {
            id: m.id,
            name: m.name,
            description: m.description ?? '',
            effekt: typeof cfg.effekt === 'string' ? cfg.effekt : (m.description ?? ''),
            kategorieName: typeof cfg.kategorie_name === 'string' ? cfg.kategorie_name : null,
            schwelle: typeof cfg.schwelle === 'string' ? cfg.schwelle : null,
            voraussetzungTyp: typeof cfg.voraussetzung_typ === 'string' ? cfg.voraussetzung_typ : null,
            voraussetzungId: typeof cfg.voraussetzung_id === 'string' ? cfg.voraussetzung_id : null,
            voraussetzungWert: typeof cfg.voraussetzung_wert === 'string' ? cfg.voraussetzung_wert : null,
            mehrfach: mehrfach.aktiv,
            max: mehrfach.max,
          }
        }))

        setSpells(spellsData.map((s) => {
          const cfg = parseConfig(s.config)
          const schulenRaw = cfg.schulen || '[]'
          const schulen = typeof schulenRaw === 'string' ? JSON.parse(schulenRaw) : schulenRaw
          const field = (key: string): string => (typeof cfg[key] === 'string' ? cfg[key] as string : '')
          return {
            id: s.id,
            name: s.name,
            description: s.description,
            schulen: schulen as { id: string; name: string; wert: number }[],
            artefakt: field('artefakt') || 'Spruch',
            schwierigkeit: field('schwierigkeit'),
            kosten: field('kosten'),
            zauberdauer: field('zauberdauer'),
            reichweite: field('reichweite'),
          }
        }))
      })
      .catch(() => reportApiError('Meisterschaften konnten nicht geladen werden'))
      .finally(() => setDataLoading(false))
  }, [])

  useEffect(() => {
    if (initializedRef.current) return
    if (dataLoading) return
    initializedRef.current = true

    const saved = stepData as { pflicht?: PflichtMeisterschaft[]; spells?: PickedSpell[] } | null
    const restoredPflicht: Record<string, PickedItem[]> = {}
    for (const p of saved?.pflicht ?? []) {
      ;(restoredPflicht[p.skillId] ??= []).push(p.meisterschaft)
    }
    setPflicht(restoredPflicht)
    setPickedSpells(saved?.spells ?? [])
  }, [stepData, dataLoading])

  useEffect(() => {
    return () => { initializedRef.current = false }
  }, [])

  const masteryMatchesSkillFor = (m: MasteryInfo, skill: SkillRef, skillValue: number): boolean =>
    masteryMatchesSkill(
      {
        id: m.id,
        name: m.name,
        schwelle: m.schwelle,
        kategorieName: m.kategorieName,
        voraussetzungTyp: m.voraussetzungTyp,
        voraussetzungId: m.voraussetzungId,
        voraussetzungWert: m.voraussetzungWert,
      },
      { id: skill.id, name: skill.name, category: skill.category },
      skillValue,
    )

  const qualifyingSkills: QualifyingSkill[] = skills
    .filter((s) => istMeisterschaftsRelevanteKategorie(s.category))
    .map((s) => {
      const value = baseSkills[s.id] ?? 0
      return {
        id: s.id,
        name: s.name,
        category: s.category,
        value,
        paar: s.paar,
        pool: masteries.filter((m) => masteryMatchesSkillFor(m, s, value)),
      }
    })
    .filter((s) => s.value >= MEISTERSCHAFTS_SKILL_SCHWELLE && s.pool.length > 0)
    .sort((a, b) => a.name.localeCompare(b.name))

  const magicSchoolsWithValue = skills
    .filter((s) => s.category === 'magie' && (baseSkills[s.id] ?? 0) >= 1)
    .map((s) => ({
      id: s.id,
      name: s.name,
      value: baseSkills[s.id] ?? 0,
      paar: s.paar,
    }))
    .sort((a, b) => a.name.localeCompare(b.name))

  const missingPflichtCount = qualifyingSkills.filter((s) => !(pflicht[s.id]?.length)).length
  const allPflichtCovered = missingPflichtCount === 0

  const allSpellsCovered = magicSchoolsWithValue.every(school => {
    const grades = getAvailableGrades(school.value)
    return grades.every(grade =>
      pickedSpells.some(s => s.schoolId === school.id && s.grade === grade)
    )
  })

  useEffect(() => {
    onValid(allPflichtCovered && allSpellsCovered)
  }, [onValid, allPflichtCovered, allSpellsCovered])

  const toPflichtArray = (values: Record<string, PickedItem[]>): PflichtMeisterschaft[] =>
    Object.entries(values).flatMap(([skillId, items]) =>
      items.map((meisterschaft) => ({ skillId, meisterschaft })),
    )

  /**
   * INT-000090 (SF-000028): Je qualifizierender Fertigkeit wird genau eine
   * Meisterschaft gewählt. Eine erneute Wahl im Auswahlfeld ERSETZT die
   * bisherige Auswahl dieser Fertigkeit (Ersetzen statt Aufstocken).
   *
   * Die characterweite Obergrenze mehrfach wählbarer Meisterschaften bleibt
   * bestehen: Sie zählt über alle Fertigkeiten hinweg, wird also erreicht,
   * sobald der Eintrag für mehrere VERSCHIEDENE Fertigkeiten gewählt wurde.
   * Nicht mehrfach wählbare Meisterschaften bleiben je Fertigkeit einzeln
   * wählbar und stehen anderen Fertigkeiten weiterhin zur Verfügung.
   */
  const poolForSkill = (
    skill: QualifyingSkill,
    state: Record<string, PickedItem[]>,
  ): MasteryInfo[] =>
    filterVerfuegbareMeisterschaften(
      skill.pool,
      Object.values(state).flat(),
      state[skill.id] ?? [],
    )

  const availablePool = (skill: QualifyingSkill): MasteryInfo[] =>
    poolForSkill(skill, pflicht)

  const setPflichtForSkill = (skill: QualifyingSkill, m: PickedItem) => {
    // INT-000090: Ersetzen statt Aufstocken – je Fertigkeit genau eine
    // Meisterschaft.
    const next = setzeMeisterschaftAuswahl(pflicht, skill.id, m)
    setPflicht(next)
    updateStepDelta('Zauber', {
      pflicht: toPflichtArray(next),
      spells: pickedSpells,
    })
  }

  const removePflichtAt = (skillId: string, index: number) => {
    const next = { ...pflicht }
    const items = [...(next[skillId] ?? [])]
    items.splice(index, 1)
    if (items.length > 0) next[skillId] = items
    else delete next[skillId]
    setPflicht(next)
    updateStepDelta('Zauber', {
      pflicht: toPflichtArray(next),
      spells: pickedSpells,
    })
  }

  const setSpellForGrade = (schoolId: string, schoolName: string, grade: number, spell: SpellInfo | null) => {
    let next: PickedSpell[]
    if (spell) {
      const existing = pickedSpells.findIndex(s => s.schoolId === schoolId && s.grade === grade)
      if (existing >= 0) {
        next = [...pickedSpells]
        next[existing] = {
          spellId: spell.id,
          spellName: spell.name,
          schoolId,
          schoolName,
          grade,
        }
      } else {
        next = [...pickedSpells, {
          spellId: spell.id,
          spellName: spell.name,
          schoolId,
          schoolName,
          grade,
        }]
      }
    } else {
      next = pickedSpells.filter(s => !(s.schoolId === schoolId && s.grade === grade))
    }
    setPickedSpells(next)
    updateStepDelta('Zauber', {
      pflicht: toPflichtArray(pflicht),
      spells: next,
    })
  }

  const getAvailableSpells = (schoolId: string, grade: number): SpellInfo[] => {
    return spells.filter(spell => {
      const hasSchool = spell.schulen.some(s => s.id === schoolId)
      const correctLevel = spell.schulen.some(s => s.id === schoolId && s.wert === gradToSchulenwert(grade))
      
      // Spell ist für einen ANDEREN Grad dieser Schule gewählt
      const pickedForOtherGrade = pickedSpells.some(s => 
        s.schoolId === schoolId && 
        s.spellId === spell.id && 
        s.grade !== grade
      )
      
      return hasSchool && correctLevel && !pickedForOtherGrade
    })
  }

  // INT-000018: Testmodus – alle geforderten Pflicht-Meisterschaften und
  // Zaubergrade mit zufällig gewählten, verfügbaren Einträgen belegen.
  const fillRandomly = () => {
    const nextPflicht: Record<string, PickedItem[]> = {}
    for (const skill of qualifyingSkills) {
      // Gegen den bereits gefüllten Zwischenstand prüfen, damit auch im
      // Testmodus die characterweite Obergrenze eingehalten wird.
      const mastery = pickRandom(poolForSkill(skill, nextPflicht))
      if (mastery) nextPflicht[skill.id] = [{ id: mastery.id, name: mastery.name }]
    }

    const nextSpells: PickedSpell[] = []
    for (const school of magicSchoolsWithValue) {
      const usedSpellIds = new Set<string>()
      for (const grade of getAvailableGrades(school.value)) {
        const available = spells.filter((spell) =>
          spell.schulen.some((s) => s.id === school.id && s.wert === gradToSchulenwert(grade)) &&
          !usedSpellIds.has(spell.id),
        )
        const spell = pickRandom(available)
        if (!spell) continue
        usedSpellIds.add(spell.id)
        nextSpells.push({
          spellId: spell.id,
          spellName: spell.name,
          schoolId: school.id,
          schoolName: school.name,
          grade,
        })
      }
    }

    setPflicht(nextPflicht)
    setPickedSpells(nextSpells)
    updateStepDelta('Zauber', {
      pflicht: toPflichtArray(nextPflicht),
      spells: nextSpells,
    })
  }
  useStepFill(fillRandomly, !dataLoading)

  if (dataLoading) {
    return <div style={styles.loading}>Lade Meisterschaften und Zauber...</div>
  }

  const hasQualifyingSkills = qualifyingSkills.length > 0
  const hasMagicSchools = magicSchoolsWithValue.length > 0

  // INT-000020: Die Hinweismeldung darf nur angezeigt werden, wenn sie zutrifft.
  // Fertigkeiten, die den Wert-Schwellenwert erreichen, aber für die keine
  // Pflicht-Meisterschaft wählbar ist, erhalten einen eigenen Hinweistext.
  const schwellenSkills = skills.filter(
    (s) => istMeisterschaftsRelevanteKategorie(s.category) && (baseSkills[s.id] ?? 0) >= MEISTERSCHAFTS_SKILL_SCHWELLE,
  )
  const schwellenOhneWahlmoeglichkeit = schwellenSkills.filter(
    (s) => !qualifyingSkills.some((q) => q.id === s.id),
  )

  if (!hasQualifyingSkills && !hasMagicSchools) {
    if (schwellenSkills.length > 0) {
      return (
        <div style={styles.container}>
          <p style={styles.hint}>
            Fertigkeiten mit einem Wert von {MEISTERSCHAFTS_SKILL_SCHWELLE} oder mehr sind vorhanden
            {schwellenOhneWahlmoeglichkeit.length > 0
              ? `, aber für ${schwellenOhneWahlmoeglichkeit.map((s) => `„${s.name}“`).join(', ')} ist derzeit keine Pflicht-Meisterschaft wählbar (Schwelle 1 bzw. Voraussetzung nicht erfüllt)`
              : ''}
            . Es sind keine Pflicht-Meisterschaften oder Zauber nötig.
          </p>
        </div>
      )
    }
    return (
      <div style={styles.container}>
        <p style={styles.hint}>
          Keine Talent-, Kampf- oder Magie-Fertigkeit hat einen Wert von {MEISTERSCHAFTS_SKILL_SCHWELLE} oder mehr.
          Es sind keine Pflicht-Meisterschaften oder Zauber nötig.
        </p>
      </div>
    )
  }

  return (
    <div style={styles.container}>
      {hasQualifyingSkills && (
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Pflicht-Meisterschaften</h3>
          <p style={styles.hint}>
            Für jede Talent-, Kampf- und Magie-Fertigkeit mit einem Wert von 6 oder mehr
            musst du genau eine Meisterschaft mit Schwelle 1 wählen.
          </p>
          {qualifyingSkills.map((skill) => {
            const selected = pflicht[skill.id] ?? []
            const pool = availablePool(skill)
            const anzahlProId = new Map<string, number>()
            for (const p of selected) {
              anzahlProId.set(p.id, (anzahlProId.get(p.id) ?? 0) + 1)
            }
            return (
              <div key={skill.id} style={styles.skillRow}>
                <div style={styles.skillInfo}>
                  <span style={styles.skillName}>{skill.name}</span>
                  {/* INT-000088: Paaranzeige Option A – nur Kürzel, kein
                      Modifikator. */}
                  {skill.paar && <span style={styles.skillPaar}>{skill.paar}</span>}
                  <span style={styles.skillValue}>Wert {skill.value}</span>
                </div>
                {selected.length > 0 && (
                  <div style={styles.selectedMasteries}>
                    {selected.map((p, i) => (
                      <span key={i} style={styles.selectedMastery}>
                        {displayNameWithCount(p.name, anzahlProId.get(p.id) ?? 1)}
                        <button
                          type="button"
                          style={styles.removeMastery}
                          aria-label={`${p.name} entfernen`}
                          onClick={() => removePflichtAt(skill.id, i)}
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
                {pool.length === 0 && (
                  <p style={styles.hint}>Keine weitere Meisterschaft verfügbar.</p>
                )}
                {/* INT-000090: Das Auswahlfeld bleibt sichtbar; eine erneute
                    Wahl ersetzt die bisherige Auswahl dieser Fertigkeit. */}
                <select
                  style={styles.select}
                  aria-label={`Meisterschaft für ${skill.name}`}
                  value=""
                  onChange={(e) => {
                    const mastery = pool.find((m) => m.id === e.target.value)
                    if (mastery) setPflichtForSkill(skill, { id: mastery.id, name: mastery.name })
                  }}
                >
                  <option value="">— Meisterschaft wählen —</option>
                  {pool.map((m) => (
                    <option key={m.id} value={m.id}>{m.name}</option>
                  ))}
                </select>
                {selected.map((p, i) => {
                  const effekt = skill.pool.find((m) => m.id === p.id)?.effekt
                  return effekt
                    ? <span key={`effekt-${i}`} style={styles.masteryEffect}>{effekt}</span>
                    : null
                })}
              </div>
            )
          })}
          {missingPflichtCount > 0 && (
            <p style={styles.missingHint}>
              Noch {missingPflichtCount} Fertigkeit{missingPflichtCount > 1 ? 'en' : ''} ohne Meisterschaft.
            </p>
          )}
        </div>
      )}

      {hasMagicSchools && (
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Zauber</h3>
          <p style={styles.hint}>
            Für jede Magieschule musst du für jeden verfügbaren Grad genau einen Zauber wählen.
          </p>
          {magicSchoolsWithValue.map((school) => {
            const grades = getAvailableGrades(school.value)
            return (
              <div key={school.id} style={styles.schoolSection}>
                <div style={styles.schoolHeader}>
                  <span style={styles.schoolName}>
                    {school.name}
                    {/* INT-000088: Paaranzeige Option A – nur Kürzel, kein
                        Modifikator. */}
                    {school.paar && <span style={styles.skillPaar}> · {school.paar}</span>}
                  </span>
                  <span style={styles.skillValue}>Wert {school.value}</span>
                </div>
                {grades.map((grade) => {
                  const picked = pickedSpells.find(s => s.schoolId === school.id && s.grade === grade)
                  const available = getAvailableSpells(school.id, grade)
                  return (
                    <div key={grade} style={styles.gradeRow}>
                      <span style={styles.gradeLabel}>Grad {grade}:</span>
                      <div style={styles.gradeContent}>
                        <select
                          style={styles.select}
                          aria-label={`Zauber für ${school.name}, Grad ${grade}`}
                          value={picked?.spellId ?? ''}
                          onChange={(e) => {
                            const spell = available.find(s => s.id === e.target.value) ?? null
                            setSpellForGrade(school.id, school.name, grade, spell)
                          }}
                        >
                          <option value="">— Zauber wählen —</option>
                          {available.map((s) => (
                            <option key={s.id} value={s.id}>{s.name}</option>
                          ))}
                        </select>
                        {picked && (() => {
                          const spell = spells.find(s => s.id === picked.spellId)
                          if (!spell) return null
                          const metaParts = [
                            spell.schwierigkeit && `Schwierigkeit ${spell.schwierigkeit}`,
                            spell.kosten && `Kosten ${spell.kosten}`,
                            spell.zauberdauer && `Dauer ${spell.zauberdauer}`,
                            spell.reichweite && `Reichweite ${spell.reichweite}`,
                          ].filter(Boolean)
                          return (
                            <div style={styles.spellDescription}>
                              {spell.description && (
                                <div className="markdown">
                                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{spell.description}</ReactMarkdown>
                                </div>
                              )}
                              {metaParts.length > 0 && (
                                <div style={styles.spellMeta}>{metaParts.join(' · ')}</div>
                              )}
                            </div>
                          )
                        })()}
                      </div>
                    </div>
                  )
                })}
              </div>
            )
          })}
          {!allSpellsCovered && (
            <p style={styles.missingHint}>
              Noch nicht alle Grade belegt.
            </p>
          )}
        </div>
      )}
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
  hint: {
    fontSize: 14,
    color: 'var(--text-secondary)',
    margin: 0,
  },
  loading: {
    fontSize: 16,
    color: 'var(--text-secondary)',
    textAlign: 'center',
    padding: 24,
  },
  section: {
    background: 'var(--bg-primary)',
    borderRadius: 12,
    padding: 20,
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  sectionTitle: {
    margin: 0,
    fontSize: 18,
    color: 'var(--text-primary)',
  },
  schoolSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    padding: 12,
    background: 'var(--bg-secondary)',
    borderRadius: 8,
    border: '2px solid var(--border)',
  },
  schoolHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  schoolName: {
    fontSize: 16,
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  gradeRow: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 12,
    paddingLeft: 8,
  },
  gradeLabel: {
    fontSize: 14,
    fontWeight: 600,
    color: 'var(--text-secondary)',
    minWidth: 60,
  },
  gradeContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    flex: 1,
  },
  spellDescription: {
    fontSize: 12,
    color: 'var(--text-secondary)',
    lineHeight: 1.4,
    fontStyle: 'italic',
  },
  spellMeta: {
    marginTop: 4,
    fontSize: 11,
    fontWeight: 600,
    fontStyle: 'normal',
    color: 'var(--text-tertiary)',
  },
  skillRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
    padding: 12,
    background: 'var(--bg-secondary)',
    borderRadius: 8,
    border: '2px solid var(--border)',
  },
  skillInfo: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  skillName: {
    fontSize: 15,
    fontWeight: 600,
    color: 'var(--text-primary)',
  },
  // INT-000088: Attributpaar (Option A) neben dem Talentnamen.
  skillPaar: {
    fontSize: 12,
    fontWeight: 500,
    color: 'var(--text-secondary)',
  },
  skillValue: {
    fontSize: 12,
    fontWeight: 600,
    color: 'var(--accent)',
    background: 'rgba(233, 69, 96, 0.1)',
    padding: '2px 8px',
    borderRadius: 4,
  },
  select: {
    padding: '8px 10px',
    fontSize: 14,
    background: 'var(--bg-primary)',
    color: 'var(--text-primary)',
    border: '2px solid var(--border)',
    borderRadius: 8,
    flex: 1,
  },
  masteryEffect: {
    fontSize: 12,
    color: 'var(--text-secondary)',
  },
  selectedMasteries: {
    display: 'flex', flexWrap: 'wrap', gap: 6,
  },
  selectedMastery: {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    background: 'var(--bg-tertiary)', border: '1px solid var(--border)',
    borderRadius: 6, padding: '4px 8px', fontSize: 13, color: 'var(--text-primary)',
  },
  removeMastery: {
    background: 'transparent', border: 'none', color: 'var(--text-secondary)',
    cursor: 'pointer', fontSize: 16, lineHeight: 1, padding: 0,
  },
  missingHint: {
    fontSize: 13,
    color: 'var(--accent)',
    margin: 0,
    fontWeight: 600,
  },
}
