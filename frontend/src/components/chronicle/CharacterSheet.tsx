import { useState, useEffect, useRef } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { useAppContext } from '../../context/AppContext'
import XpPanel from './XpPanel'
import AusruestungView from './AusruestungView'
import { readMehrfachConfig, zaehleAuswahlen, displayNameWithCount } from '@mcc/shared'
import {
  attributeModifier,
  ATTRIBUTE_FULL_NAMES,
  ATTRIBUTE_ERKLAERUNGEN,
  PASSIVE_DERIVED_STATS,
  formatAttributeModifier,
  normalizeAttributeKey,
  normiereRessourcenBestand,
  baueTalentZeilen,
  normiereAttribute,
  sortiereAbgeleiteteWerte,
  talentBeschreibung,
  detailOhneRegeltext,
  type AttributeKey,
  type ChronikDetailInfo,
  type ChronikTalentZeile,
  type TalentBibliothekEintrag,
} from '@mcc/shared'

const API_BASE = import.meta.env.VITE_API_URL || ''

interface CharacterSheetProps {
  characterId: string
  /**
   * INT-000095: Name des Charakters für den Kopfbereich (Feld für Name und
   * EXP). Die Chronik-Liste kennt ihn bereits; der Bogen übernimmt ihn,
   * ohne einen zusätzlichen Request auszulösen.
   */
  characterName?: string
  onDelete: (id: string) => void
}

// INT-000096: Die Struktur des Info-/Detailfensters liegt in @mcc/shared
// (chronicleSheet.ts) — auch der Fall „Element ohne hinterlegten Regeltext"
// (neutraler Hinweis statt leerem Fenster) wird dort einheitlich gebaut und
// automatisiert geprüft.
type DetailInfo = ChronikDetailInfo

const SKILL_NAMES: Record<string, string> = {
  akrobatik: 'Akrobatik', schleichen: 'Schleichen', wahrnehmung: 'Wahrnehmung',
  wissen: 'Wissen', ueberleben: 'Überleben', nahkampf: 'Nahkampf',
  distanz: 'Distanz', schild: 'Schild', elementar: 'Elementarmagie', heilung: 'Heilungsmagie',
}

// INT-000087: Attribut-Kürzel und Vollnamen kommen zentral aus @mcc/shared
// (10-Attribute-Schema); Altkürzel wie FF werden beim Lesen auf FIN normiert.
// INT-000089 (Rework): Die Talentzeilen-Logik (Klassierung, 0-Auffüllung,
// Altbestands-Fallback) und die Attributnormierung kommen ebenfalls aus
// @mcc/shared (chronicleSheet.ts) und sind dort automatisiert geprüft.

export default function CharacterSheet({ characterId, characterName, onDelete }: CharacterSheetProps) {
  const { reportApiError } = useAppContext()
  const [state, setState] = useState<Record<string, unknown> | null>(null)
  const [strengthNames, setStrengthNames] = useState<Record<string, string>>({})
  const [strengthConfigs, setStrengthConfigs] = useState<Record<string, unknown>>({})
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState(false)
  const [selectedDetail, setSelectedDetail] = useState<DetailInfo | null>(null)
  // INT-000125 (SF-000035): Reiterleiste neben der Überschrift. Der bisherige
  // Bogen bleibt unverändert im Reiter „Charakterbogen“; der Reiter
  // „Ausrüstung“ zeigt die drei Drittel mit Geldbeutel, Shop/Warenkorb,
  // Inventar und Beschreibungsbereich. Kopfbereich (Name/XP) und die Balken
  // „Attribute“/„Abgeleitete Werte“ bleiben in beiden Reitern sichtbar
  // (Klärung Antwort „1a“).
  const [aktiverReiter, setAktiverReiter] = useState<'bogen' | 'ausruestung'>('bogen')

  // INT-000126: Der Beschreibungsbereich des Ausrüstungs-Reiters klebt beim
  // Scrollen sticky unterhalb der Balken. Auf breiten Viewports sind die
  // Balken selbst sticky (INT-000095) und würden mit ihrem opaken Hintergrund
  // die klebende Beschreibungskarte verdecken. Ihre gemessene Höhe wird
  // deshalb dem Ausrüstungs-Panel als CSS-Variable bereitgestellt
  // (--ausruestung-balken-hoehe), von der .ausruestung-detail-slot den
  // Klebe-Abstand und die Höhenbegrenzung ableitet.
  const balkenRef = useRef<HTMLDivElement | null>(null)
  const ausruestungPanelRef = useRef<HTMLDivElement | null>(null)
  useEffect(() => {
    const panel = ausruestungPanelRef.current
    if (!panel) return
    const balken = balkenRef.current
    if (!balken) {
      // Ohne Balken klebt die Beschreibung direkt unterhalb des Kopfbereichs.
      panel.style.setProperty('--ausruestung-balken-hoehe', '0px')
      return
    }
    const uebernehmen = () => {
      panel.style.setProperty('--ausruestung-balken-hoehe', `${balken.offsetHeight}px`)
    }
    uebernehmen()
    // ResizeObserver statt fixem Maß: die Balkenhöhe hängt von den
    // Kachel-Reihen (Fensterbreite, abgeleitete Werte) und Font-Metriken ab.
    const observer = new ResizeObserver(uebernehmen)
    observer.observe(balken)
    return () => observer.disconnect()
    // Das Panel (und damit die Refs) existiert nur im Reiter „Ausrüstung“;
    // beim Reiterwechsel wird neu gemessen.
  }, [aktiverReiter])

  const [skillMap, setSkillMap] = useState<Record<string, TalentBibliothekEintrag>>({})
  // INT-000089 (Rework): Bibliothekstexte der abgeleiteten Werte (Beschreibung
  // + Formel) für das Info-/Detailfenster; Schlüssel ist der Bibliotheksname.
  const [derivedInfoMap, setDerivedInfoMap] = useState<Record<string, { name: string; description: string; formel: string }>>({})
  const [strengthMap, setStrengthMap] = useState<Record<string, { name: string; description: string }>>({})
  const [masteryMap, setMasteryMap] = useState<Record<string, { name: string; description: string; effekt: string }>>({})
  const [spellMap, setSpellMap] = useState<Record<string, { name: string; description: string; meta: string[] }>>({})
  const [raceMap, setRaceMap] = useState<Record<string, { name: string; description: string }>>({})
  const [cultureMap, setCultureMap] = useState<Record<string, { name: string; description: string }>>({})
  // INT-000117 (SF-000034): Bibliothekstexte der Ressourcen (Tab „Ressourcen");
  // Schlüssel ist der Ressourcenname. Hat eine Ressource einen Bibliotheks-
  // eintrag, zeigt das Ressourcen-Infofenster diesen Text.
  const [resourceInfoMap, setResourceInfoMap] = useState<Record<string, string>>({})

  const load = () => {
    Promise.all([
      fetch(`${API_BASE}/api/characters/${characterId}/state`)
        .then(async r => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`)
          return r.json()
        }),
      fetch(`${API_BASE}/api/library/strengths`)
        .then(async r => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`)
          return r.json()
        }),
      fetch(`${API_BASE}/api/library/skills`)
        .then(async r => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`)
          return r.json()
        }),
      fetch(`${API_BASE}/api/library/masteries`)
        .then(async r => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`)
          return r.json()
        }),
      fetch(`${API_BASE}/api/library/spells`)
        .then(async r => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`)
          return r.json()
        }),
      fetch(`${API_BASE}/api/library/races`)
        .then(async r => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`)
          return r.json()
        }),
      fetch(`${API_BASE}/api/library/cultures`)
        .then(async r => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`)
          return r.json()
        }),
      fetch(`${API_BASE}/api/library/derived-values`)
        .then(async r => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`)
          return r.json()
        }),
      // INT-000117 (SF-000034): Bibliothekseinträge des Tab „Ressourcen" —
      // ihre Beschreibungen zeigt das Ressourcen-Infofenster des Bogens.
      fetch(`${API_BASE}/api/library/resources`)
        .then(async r => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`)
          return r.json()
        }),
    ])
      .then(([charData, strengthsData, skillsData, masteriesData, spellsData, racesData, culturesData, derivedData, libraryResources]: [
        { state: Record<string, unknown> },
        { id: string; name: string; description: string | null; config: string | null }[],
        { id: string; name: string; description: string | null; config: string | null }[],
        { id: string; name: string; description: string | null; config: string | null }[],
        { id: string; name: string; description: string | null; config: string | null }[],
        { id: string; name: string; description: string | null; config: string | null }[],
        { id: string; name: string; description: string | null; config: string | null }[],
        { id: string; name: string; description: string | null; config: string | null }[],
        { id: string; name: string; description: string | null; config: string | null }[],
      ]) => {
        setState(charData.state)

        const sMap: Record<string, string> = {}
        for (const s of strengthsData) sMap[s.id] = s.name
        setStrengthNames(sMap)

        const sCfg: Record<string, unknown> = {}
        for (const s of strengthsData) {
          if (!s.config) continue
          try { sCfg[s.id] = JSON.parse(s.config) } catch { sCfg[s.id] = {} }
        }
        setStrengthConfigs(sCfg)

        const strMap: Record<string, { name: string; description: string }> = {}
        for (const s of strengthsData) strMap[s.id] = { name: s.name, description: s.description || '' }
        setStrengthMap(strMap)

        // INT-000089: Die Talentzeilen des Chronik-Bogens kommen aus der
        // Bibliothek (Name, Beschreibung, Kategorie, Attributpaar). Die
        // Attributpaare stammen aus derselben Quelle wie in der Erstellung.
        // INT-000089 (Rework, Finding 4): Auch ein unlesbares config-Feld darf
        // den gesamten Bogen nicht ausfallen lassen — wie bei Stärken und in
        // der Bibliotheksmaske wird der Fehler abgefangen.
        const skMap: Record<string, TalentBibliothekEintrag> = {}
        for (const s of skillsData) {
          let cfg: Record<string, unknown> = {}
          try { cfg = s.config ? JSON.parse(s.config) : {} } catch { cfg = {} }
          skMap[s.id] = {
            name: s.name,
            // Review-Finding 3: Die Bibliotheksmaske pflegt Regeltexte im
            // Konfigurationsfeld `beschreibung` (Spalte `description` bleibt
            // NULL); erst diese Quelle macht über "+ Neu" gepflegte Talente
            // im Bogen anklickbar. Die Spalte dient als Fallback.
            beschreibung: talentBeschreibung(cfg, s.description),
            kategorie: typeof cfg.kategorie === 'string' ? cfg.kategorie : '',
            attribut1: typeof cfg.attribut1 === 'string' ? cfg.attribut1 : '',
            attribut2: typeof cfg.attribut2 === 'string' ? cfg.attribut2 : '',
          }
        }
        setSkillMap(skMap)

        const mstMap: Record<string, { name: string; description: string; effekt: string }> = {}
        for (const m of masteriesData) {
          const config = m.config ? JSON.parse(m.config) : {}
          mstMap[m.id] = {
            name: m.name,
            description: m.description || '',
            effekt: config.effekt || ''
          }
        }
        setMasteryMap(mstMap)

        const spMap: Record<string, { name: string; description: string; meta: string[] }> = {}
        for (const s of spellsData) {
          const cfg = s.config ? JSON.parse(s.config) : {}
          const metaParts = [
            typeof cfg.schwierigkeit === 'string' && cfg.schwierigkeit && `Schwierigkeit ${cfg.schwierigkeit}`,
            typeof cfg.kosten === 'string' && cfg.kosten && `Kosten ${cfg.kosten}`,
            typeof cfg.zauberdauer === 'string' && cfg.zauberdauer && `Dauer ${cfg.zauberdauer}`,
            typeof cfg.reichweite === 'string' && cfg.reichweite && `Reichweite ${cfg.reichweite}`,
          ].filter(Boolean)
          spMap[s.id] = { name: s.name, description: s.description || '', meta: metaParts as string[] }
        }
        setSpellMap(spMap)

        const rMap: Record<string, { name: string; description: string }> = {}
        for (const r of racesData) {
          const cfg = r.config ? JSON.parse(r.config) : {}
          rMap[r.id] = { name: r.name, description: cfg.beschreibung || r.description || '' }
        }
        setRaceMap(rMap)

        const cMap: Record<string, { name: string; description: string }> = {}
        for (const c of culturesData) cMap[c.id] = { name: c.name, description: c.description || '' }
        setCultureMap(cMap)

        // INT-000089 (Rework, Finding 7): Regeltexte der abgeleiteten Werte
        // (Bibliothek „derived-values" mit Beschreibung und Formel), damit
        // auch die Kacheln „Abgeleitete Werte" das Infofenster öffnen.
        const dvMap: Record<string, { name: string; description: string; formel: string }> = {}
        for (const d of derivedData) {
          let cfg: Record<string, unknown> = {}
          try { cfg = d.config ? JSON.parse(d.config) : {} } catch { cfg = {} }
          dvMap[d.name] = {
            name: d.name,
            description: d.description || '',
            formel: typeof cfg.formel === 'string' ? cfg.formel : '',
          }
        }
        setDerivedInfoMap(dvMap)

        // INT-000117 (SF-000034): Nachschlag Ressourcenname → Bibliothekstext
        // (exakter Name, zusätzlich klein-geschrieben als Fallback).
        const resMap: Record<string, string> = {}
        for (const r of libraryResources) {
          if (!r.description) continue
          resMap[r.name] = r.description
          resMap[r.name.toLowerCase()] = r.description
        }
        setResourceInfoMap(resMap)

        setLoading(false)
      })
      .catch(() => {
        setLoadError(true)
        setLoading(false)
        reportApiError('Charakter konnte nicht geladen werden')
      })
  }

  useEffect(() => { load() }, [characterId])

  // INT-000089: Das Info-/Detailfenster lässt sich zusätzlich mit Escape schließen.
  useEffect(() => {
    if (!selectedDetail) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedDetail(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedDetail])

  const handleDelete = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/characters/${characterId}`, { method: 'DELETE' })
      if (res.ok) onDelete(characterId)
      else reportApiError('Löschen fehlgeschlagen')
    } catch {
      reportApiError('Löschen fehlgeschlagen')
    }
  }

  if (loading) return <div style={styles.loading}>Lade...</div>
  if (loadError) return <div style={styles.error}>Charakter konnte nicht geladen werden.</div>
  if (!state) return <div style={styles.error}>Charakter nicht gefunden.</div>

  const skills = (state.skills ?? {}) as Record<string, number>
  const attribute = (state.attribute ?? {}) as Record<string, number | string>
  // INT-000087: Altkürzel von Altbeständen (z. B. FF für Fingerfertigkeit)
  // beim Lesen auf das kanonische 10-Attribute-Schema normieren.
  // INT-000089 (Rework, Finding 5): Der Bogen iteriert über die feste
  // Anzeigereihenfolge ATTRIBUTE_KEYS statt über die Speicherreihenfolge —
  // jedes Gespeicherte erscheint in derselben Struktur und Reihenfolge,
  // unbekannte Restschlüssel bleiben wert-erhaltend am Ende.
  const attributListe = normiereAttribute(attribute)
  const derived = (state.derived ?? {}) as Record<string, number>
  const staerken = (state.staerken ?? []) as string[]
  // INT-000117 (SF-000034): Altbestand-Ressourcen (Geld, Ruf, Organisation,
  // Lehrmeister) erscheinen wert-erhaltend unter den neuen Namen, geordnet
  // nach ALL_RESOURCES; unbekannte Restschlüssel bleiben am Ende.
  const resources = normiereRessourcenBestand((state.ressourcen ?? {}) as Record<string, number>)

  // Neue Charaktere (seit Trennung) speichern Vorteile/Nachteile separat.
  // Alte Charaktere haben alles gemischt in staerken -> Backward-Compatibility.
  const hasSeparateRassenStrengths = Array.isArray(state.rassenVorteile) || Array.isArray(state.rassenNachteile)
  const rassenVorteile = (state.rassenVorteile ?? []) as string[]
  const rassenNachteile = (state.rassenNachteile ?? []) as string[]

  const displayedRassenVorteile = rassenVorteile.filter(v => v && v.toLowerCase() !== 'keine')
  const displayedRassenNachteile = rassenNachteile.filter(v => v && v.toLowerCase() !== 'keine')

  const resolveStaerkeId = (raw: string): string => {
    const value = (raw ?? '').trim()
    if (!value || value.toLowerCase() === 'keine') return ''
    if (strengthMap[value]) return value
    // Fallback: alte Seed-Slugs (staerke_zaeh, ...) per Name-Slug auflösen
    const slug = value.toLowerCase().replace(/^staerke_/, '').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/\s+/g, '_')
    for (const [id, s] of Object.entries(strengthMap)) {
      const nameSlug = s.name.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/\s+/g, '_')
      if (nameSlug === slug) return id
    }
    return value
  }

  const displayedStaerken = (() => {
    const counts = new Map<string, { id: string; name: string; count: number }>()
    const order: string[] = []
    for (const raw of staerken) {
      const id = resolveStaerkeId(raw)
      if (!id) continue
      // Try to find the strength in strengthMap, fallback to using the raw ID
      const name = strengthNames[id] ?? strengthMap[id]?.name ?? id
      const existing = counts.get(id)
      if (existing === undefined) {
        counts.set(id, { id, name, count: 1 })
        order.push(id)
      } else {
        existing.count++
      }
    }
    return order.map((id) => {
      const data = counts.get(id)!
      return { id: data.id, displayName: displayNameWithCount(data.name, data.count) }
    })
  })()

  // INT-000023: Mehrfach gewählte Meisterschaften erscheinen ebenfalls nur
  // einmal mit römischer Zählung statt als mehrere gleichnamige Einträge.
  const resolveMeisterschaftId = (raw: string): string => {
    const value = (raw ?? '').trim()
    if (!value || value.toLowerCase() === 'keine') return ''
    if (masteryMap[value]) return value
    const slug = value.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/\s+/g, '_')
    for (const [id, m] of Object.entries(masteryMap)) {
      const nameSlug = m.name.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/\s+/g, '_')
      if (nameSlug === slug) return id
    }
    return value
  }

  const displayedMeisterschaften = (() => {
    const meisterschaften = (state.meisterschaften ?? []) as { id: string; name: string }[]
    const counts = new Map<string, { id: string; name: string; count: number }>()
    const order: string[] = []
    for (const m of meisterschaften) {
      const id = resolveMeisterschaftId(m.id || m.name)
      if (!id) continue
      const name = masteryMap[id]?.name || m.name || id
      const existing = counts.get(id)
      if (existing === undefined) {
        counts.set(id, { id, name, count: 1 })
        order.push(id)
      } else {
        existing.count++
      }
    }
    return order.map((id) => {
      const data = counts.get(id)!
      return { id: data.id, displayName: displayNameWithCount(data.name, data.count) }
    })
  })()

  // Bei alten Charakteren stecken die Rassen-Vorteile/-Nachteile noch im staerken-Array:
  // dann dort gar nicht doppelt als eigene Sections zeigen.
  const effectiveRassenVorteile = hasSeparateRassenStrengths ? displayedRassenVorteile : []
  const effectiveRassenNachteile = hasSeparateRassenStrengths ? displayedRassenNachteile : []

  // Extract data from delta objects
  const schicksalRaw = state.schicksal as { id?: string; name?: string; ruleText?: string } | null
  const schicksalName = schicksalRaw?.name ?? null
  const schicksalRuleText = schicksalRaw?.ruleText ?? null

  const rasseRaw = state.rasse as { id?: string; name?: string; groessenklasse?: number } | null
  const rasseId = rasseRaw?.id ?? null
  const rasseName = rasseRaw?.name ?? null

  const kulturRaw = state.kultur as { kulturId?: string; kulturName?: string } | null
  const kulturId = kulturRaw?.kulturId ?? null
  const kulturName = kulturRaw?.kulturName ?? null

  const groessenklasse = rasseRaw?.groessenklasse ?? null

  // INT-000095: Abstammung (Klasse/Origin) wird im Kopfbereich angezeigt,
  // falls der Charakter sie gespeichert hat; ältere Bestände ohne diesen
  // Datenknoten erscheinen unverändert ohne die Zeile.
  const abstammungRaw = state.abstammung as { className?: string | null; originName?: string | null } | null
  const abstammungText = [abstammungRaw?.className, abstammungRaw?.originName]
    .filter((teil): teil is string => typeof teil === 'string' && teil.trim().length > 0)
    .join(' · ')

  // INT-000095: Der Balken „Abgeleitete Werte" zeigt die Werte in der
  // kanonischen Reihenfolge (PASSIVE_DERIVED_STATS: LP, FK, SP, VTD, KW,
  // GW, SS, INI, GK, GES), unabhängig von der Speicherreihenfolge im
  // Charakterstand. Die reine Sortierlogik liegt in @mcc/shared
  // (chronicleSheet.ts) und ist dort automatisiert geprüft; unbekannte
  // Restschlüssel bleiben wert-erhaltend am Ende.
  const derivedEintraege = sortiereAbgeleiteteWerte(derived, PASSIVE_DERIVED_STATS.map(s => s.key))


  // ---------------------------------------------------------------
  // INT-000089: Talentzeilen im einheitlichen Bogenlayout. Grundlage ist
  // die Bibliothek: Jede Fertigkeit, jedes Kampftalent und jede Magieschule
  // erscheint mit Name, Attributpaar und Wert – auch mit Wert 0. Talente
  // aus Altbeständen, die es in der Bibliothek nicht mehr gibt, bleiben als
  // eigene Zeilen erhalten und werden nie stillschweigend verworfen.
  // INT-000089 (Rework, Finding 8): Die reine Logik dafür liegt in
  // @mcc/shared (chronicleSheet.ts) und ist dort automatisiert geprüft.
  // ---------------------------------------------------------------
  const { fertigkeiten, kampffertigkeiten, magieschulen, weitereTalente } =
    baueTalentZeilen(skillMap, skills, SKILL_NAMES)

  const openTalentDetail = (t: ChronikTalentZeile) => {
    if (t.beschreibung) {
      // Review-Finding 6: Der Fenstertyp folgt der Kategorie der Zeile
      // („Fertigkeit", „Kampffertigkeit", „Magieschule", „Talent").
      setSelectedDetail({ type: t.typ, name: t.name, description: t.beschreibung })
      return
    }
    // INT-000096: Auch Talente ohne hinterlegten Regeltext sind anklickbar
    // und öffnen ein sinnvolles Fenster (Typ, Wert, Attributpaar, neutraler
    // Hinweis) statt gar nichts zu tun.
    const daten = [`Wert: ${t.wert}`]
    if (t.paar) daten.push(`Attribute: ${t.paar}`)
    setSelectedDetail(detailOhneRegeltext(t.typ, t.name, daten))
  }

  const openAttributeDetail = (key: string, val: number | string) => {
    const canonical = normalizeAttributeKey(key) as AttributeKey
    const fullName = ATTRIBUTE_FULL_NAMES[canonical] ?? key
    const numeric = typeof val === 'number'
      ? val
      : typeof val === 'string' && /^-?\d+$/.test(val.trim())
        ? parseInt(val.trim(), 10)
        : null
    const display = numeric !== null
      ? `${numeric} (${formatAttributeModifier(attributeModifier(numeric))})`
      : String(val)
    const erklaerung = ATTRIBUTE_ERKLAERUNGEN[canonical]
      ?? `„${key}" gehört nicht zum kanonischen 10-Attribute-Schema (MUT, KLU, INT, CHA, MYS, HIN, FIN, GEW, KON, KRA); der gespeicherte Wert bleibt unverändert.`
    setSelectedDetail({
      type: 'Attribut',
      name: fullName,
      description: `${erklaerung}\n\nAktueller Wert: **${display}**`,
    })
  }

  const openResourceDetail = (key: string, val: number) => {
    // INT-000117 (SF-000034): Hat die Ressource einen Bibliothekseintrag,
    // zeigt das Infofenster dessen Regeltext; sonst bleibt der neutrale
    // allgemeine Hinweis. Der aktuelle Wert wird in beiden Fällen genannt.
    const erklaerung = resourceInfoMap[key] ?? resourceInfoMap[key.toLowerCase()]
      ?? 'Ressourcen beschreiben die weltlichen Mittel und Rückgriffsmöglichkeiten des Charakters.'
    setSelectedDetail({
      type: 'Ressource',
      name: key,
      description: `${erklaerung}\n\nAktueller Wert: **${val}**`,
    })
  }

  const openDerivedDetail = (key: string, val: number) => {
    // INT-000089 (Rework, Finding 7): Auch die Kacheln „Abgeleitete Werte"
    // öffnen das Info-/Detailfenster mit dem vorhandenen Regeltext und der
    // Formel aus der Bibliothek (Kürzel → Bibliotheksname über die zentrale
    // PASSIVE_DERIVED_STATS-Zuordnung).
    const label = PASSIVE_DERIVED_STATS.find(s => s.key === key)?.label ?? key
    const info = derivedInfoMap[label]
    const teile: string[] = []
    if (info?.description) teile.push(info.description)
    if (info?.formel) teile.push(`Formel: **${info.formel}**`)
    teile.push(`Aktueller Wert: **${val}**`)
    setSelectedDetail({
      type: 'Abgeleiteter Wert',
      name: info?.name ?? key,
      description: teile.join('\n\n'),
    })
  }

  const openRassenDetail = (raw: string, typ: 'Rassen-Vorteil' | 'Rassen-Nachteil') => {
    const id = resolveStaerkeId(raw)
    const info = id ? strengthMap[id] : undefined
    if (info?.description) {
      setSelectedDetail({ type: typ, name: info.name, description: info.description })
      return
    }
    // INT-000096: Rassen-Vorteile/-Nachteile ohne hinterlegten Regeltext
    // bleiben anklickbar und zeigen Name und neutralen Hinweis.
    setSelectedDetail(detailOhneRegeltext(typ, info?.name ?? raw, [`Eintrag: ${raw}`]))
  }

  // ---------------------------------------------------------------
  // INT-000095: Identitätsangaben wandern in den Kopfbereich (Feld für
  // Name und EXP) statt als separater Info-Zeilen-Block unter dem XP-Panel.
  // Jede Angabe behält ihr Klick-Infofenster.
  // INT-000096: Alle Identitätsangaben sind ausnahmslos anklickbar — auch
  // ohne hinterlegten Regeltext öffnen sie ein Fenster mit Name, Typ,
  // vorhandenen Daten und neutralem Hinweis. Die accessible Namen lauten wie
  // bisher „Schicksal: …", „Rasse: … (Größenklasse n)", „Kultur: …",
  // „Abstammung: …".
  // ---------------------------------------------------------------
  const rasseAnzeige = rasseName
    ? `${rasseName}${groessenklasse !== null ? ` (Größenklasse ${groessenklasse})` : ''}`
    : null
  const abstammungDaten = [
    abstammungRaw?.className ? `Klasse: ${abstammungRaw.className}` : '',
    abstammungRaw?.originName ? `Herkunft: ${abstammungRaw.originName}` : '',
  ].filter(d => d.length > 0)

  const identityRows = (
    <div style={styles.identityList}>
      {schicksalName && (
        <button
          type="button"
          style={{ ...styles.identityRow, ...styles.identityRowClickable }}
          onClick={() => {
            if (schicksalRuleText) {
              setSelectedDetail({
                type: 'Schicksal',
                name: schicksalName,
                description: schicksalRuleText,
              })
              return
            }
            setSelectedDetail(detailOhneRegeltext('Schicksal', schicksalName, [`Schicksal: ${schicksalName}`]))
          }}
        >
          <span style={styles.infoLabel}>Schicksal:</span>
          <span>{schicksalName}</span>
        </button>
      )}
      {rasseAnzeige && (
        <button
          type="button"
          style={{ ...styles.identityRow, ...styles.identityRowClickable }}
          onClick={() => {
            if (rasseId && raceMap[rasseId]?.description) {
              setSelectedDetail({
                type: 'Rasse',
                name: rasseName as string,
                description: raceMap[rasseId].description,
              })
              return
            }
            setSelectedDetail(detailOhneRegeltext('Rasse', rasseAnzeige, [`Rasse: ${rasseAnzeige}`]))
          }}
        >
          <span style={styles.infoLabel}>Rasse:</span>
          <span>{rasseAnzeige}</span>
        </button>
      )}
      {kulturName && (
        <button
          type="button"
          style={{ ...styles.identityRow, ...styles.identityRowClickable }}
          onClick={() => {
            if (kulturId && cultureMap[kulturId]?.description) {
              setSelectedDetail({
                type: 'Kultur',
                name: kulturName,
                description: cultureMap[kulturId].description,
              })
              return
            }
            setSelectedDetail(detailOhneRegeltext('Kultur', kulturName, [`Kultur: ${kulturName}`]))
          }}
        >
          <span style={styles.infoLabel}>Kultur:</span>
          <span>{kulturName}</span>
        </button>
      )}
      {abstammungText && (
        <button
          type="button"
          style={{ ...styles.identityRow, ...styles.identityRowClickable }}
          onClick={() => setSelectedDetail(detailOhneRegeltext('Abstammung', abstammungText, abstammungDaten))}
        >
          <span style={styles.infoLabel}>Abstammung:</span>
          <span>{abstammungText}</span>
        </button>
      )}
    </div>
  )


  const renderTalentTable = (
    title: string,
    rows: ChronikTalentZeile[],
    // INT-000097 (SF-000027): Für Kampffertigkeiten entfällt die Spalte
    // „Attribute" vollständig – sie zeigen weder ein Kürzelpaar noch einen
    // Platzhalter. Die Tabelle bleibt mit Name und Wert vollständig.
    showAttributeColumn = true,
  ) => (
    <Section title={title}>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Fertigkeit</th>
            {showAttributeColumn && <th style={styles.th}>Attribute</th>}
            <th style={styles.th}>Wert</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((t) => (
            <tr
              key={t.id}
              style={{ ...styles.tr, ...styles.clickable }}
              onClick={() => openTalentDetail(t)}
            >
              <td style={styles.td}>
                {/* INT-000096: Jede Talentzeile ist eine echte Schaltfläche –
                    auch ohne hinterlegten Regeltext öffnet sie das
                    Info-/Detailfenster. */}
                <button type="button" style={styles.talentNameBtn} onClick={() => openTalentDetail(t)}>{t.name}</button>
              </td>
              {showAttributeColumn && (
                <td style={{ ...styles.td, ...styles.attributeCell }}>{t.paar || '—'}</td>
              )}
              <td style={{ ...styles.td, ...styles.valueCell }}>{t.wert}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  )

  // INT-000096: Rassen-Vorteile und Rassen-Nachteile stehen jetzt in der
  // zweiten Spalte des Kopfbereichs, oberhalb der Stärken. Sie erscheinen
  // weiterhin nur, wenn der Charakter Einträge hat, und bleiben anklickbar.
  const rassenVorteileBereich = effectiveRassenVorteile.length > 0 && (
    <Section title="Rassen-Vorteile">
      <div style={styles.tagList}>
        {effectiveRassenVorteile.map((name, i) => (
          <button
            key={i}
            type="button"
            style={{ ...styles.tag, ...styles.clickable }}
            onClick={() => openRassenDetail(name, 'Rassen-Vorteil')}
          >
            {name}
          </button>
        ))}
      </div>
    </Section>
  )

  const rassenNachteileBereich = effectiveRassenNachteile.length > 0 && (
    <Section title="Rassen-Nachteile">
      <div style={styles.tagList}>
        {effectiveRassenNachteile.map((name, i) => (
          <button
            key={i}
            type="button"
            style={{ ...styles.tag, ...styles.clickable }}
            onClick={() => openRassenDetail(name, 'Rassen-Nachteil')}
          >
            {name}
          </button>
        ))}
      </div>
    </Section>
  )

  // INT-000095: Die Zauber-Sektion steht in Spalte 2 direkt bei den
  // Magieschulen; Inhalt und Klick-Infofenster bleiben unverändert.
  const spellsListe = (state.spells ?? []) as { spellId: string; spellName: string; schoolId: string; schoolName: string; grade: number }[]
  const zauberBereich = spellsListe.length > 0 && (
    <Section title="Zauber">
      {(() => {
        const spellsBySchool = new Map<string, { spellId: string; spellName: string; grade: number }[]>()
        for (const spell of spellsListe) {
          const existing = spellsBySchool.get(spell.schoolName) ?? []
          existing.push({ spellId: spell.spellId, spellName: spell.spellName, grade: spell.grade })
          spellsBySchool.set(spell.schoolName, existing)
        }
        return Array.from(spellsBySchool.entries()).map(([schoolName, schoolSpells]) => (
          <div key={schoolName} style={styles.spellSchool}>
            <div style={styles.spellSchoolName}>{schoolName}</div>
            {schoolSpells
              .sort((a, b) => a.grade - b.grade)
              .map((spell, i) => (
                <div key={i} style={styles.spellItem}>
                  <span style={styles.spellGrade}>Grad {spell.grade}:</span>
                  {(() => {
                    // INT-000096: Auch Zauber ohne hinterlegten Text sind
                    // anklickbar und öffnen ein Fenster mit Name, Typ,
                    // vorhandenen Daten und neutralem Hinweis.
                    const info = spellMap[spell.spellId]
                    return (
                      <button
                        type="button"
                        style={styles.talentNameBtn}
                        onClick={() => {
                          const daten = [`Grad: ${spell.grade}`, `Magieschule: ${schoolName}`]
                          if (info?.description || info?.meta.length) {
                            setSelectedDetail({
                              type: 'Zauber',
                              name: spell.spellName,
                              description: info.description,
                              meta: info.meta,
                              daten,
                            })
                            return
                          }
                          setSelectedDetail(detailOhneRegeltext('Zauber', spell.spellName, daten))
                        }}
                      >
                        {spell.spellName}
                      </button>
                    )
                  })()}
                </div>
              ))}
          </div>
        ))
      })()}
    </Section>
  )

  // INT-000095: Stärken rücken neben das EXP-Feld in die 2. Spalte des
  // Kopfbereichs; Rendering (inkl. Klick-Infofenster) bleibt unverändert.
  // INT-000096: Auch Stärken ohne hinterlegten Regeltext sind anklickbar
  // und öffnen ein Fenster mit neutralem Hinweis.
  const staerkenBereich = displayedStaerken.length > 0 && (
    <Section title="Stärken">
      <div style={styles.tagList}>
        {displayedStaerken.map((item, i) => (
          <button
            key={i}
            type="button"
            style={{ ...styles.tag, ...styles.clickable }}
            onClick={() => {
              const info = strengthMap[item.id]
              if (info?.description) {
                setSelectedDetail({
                  type: 'Stärke',
                  name: item.displayName,
                  description: info.description
                })
                return
              }
              setSelectedDetail(detailOhneRegeltext('Stärke', item.displayName))
            }}
          >
            {item.displayName}
          </button>
        ))}
      </div>
    </Section>
  )

  // ---------------------------------------------------------------
  // INT-000125 (SF-000035): Kopfbereich (Name/XP mit Identitätsangaben) und
  // die Balken „Attribute“/„Abgeleitete Werte“ sind in beiden Reitern
  // sichtbar (Klärung Antwort „1a“) — sie werden einmal gebaut und in
  // „Charakterbogen“ sowie „Ausrüstung“ gerendert.
  // ---------------------------------------------------------------
  const kopfBereich = (
    <div className="chronicle-head">
      <div className="chronicle-head-main">
        <XpPanel
          characterId={characterId}
          name={characterName}
          identity={identityRows}
          knownSkills={Object.entries(skills).map(([id, value]) => ({ id, name: skillMap[id]?.name ?? SKILL_NAMES[id] ?? id, value }))}
          learnableSkills={Object.entries(skillMap)
            .filter(([id]) => !(id in skills))
            .map(([id, m]) => ({ id, name: m.name }))}
          learnableStrengths={Object.entries(strengthMap)
            .filter(([id, m]) => {
              // INT-000023: mehrfach wählbare Stärken bleiben bis zur
              // Obergrenze zum regulären Preis erwerbbar.
              const mehrfach = readMehrfachConfig(strengthConfigs[id])
              const anzahl = zaehleAuswahlen(staerken, { id, namen: [m.name] })
              return mehrfach.aktiv && mehrfach.max !== null
                ? anzahl < mehrfach.max
                : anzahl === 0
            })
            .map(([id, m]) => ({ id, name: m.name }))}
          onChanged={load}
        />
      </div>
      {(rassenVorteileBereich || rassenNachteileBereich || staerkenBereich) && (
        <div className="chronicle-head-side">
          {rassenVorteileBereich}
          {rassenNachteileBereich}
          {staerkenBereich}
        </div>
      )}
    </div>
  )

  // INT-000095: Balken für Attribute und abgeleitete Werte über den
  // Inhaltsspalten. Beide Balken zeigen klickbare Kacheln (Wert + Modifikator
  // bzw. Kürzel + Wert) und bleiben auf breiten Viewports beim vertikalen
  // Scrollen sticky am oberen Rand sichtbar (CSS-Klasse .chronicle-bars).
  const balkenBereich = (attributListe.length > 0 || derivedEintraege.length > 0) ? (
    <div className="chronicle-bars" ref={balkenRef}>
      {attributListe.length > 0 && (
        <div className="chronicle-bar" role="group" aria-label="Attribute">
          <div style={styles.barLabel}>Attribute</div>
          <div className="chronicle-bar-tiles chronicle-bar-tiles-attribute">
            {/* INT-000087: Wert und Modifikator stehen appweit im
                einheitlichen Format „12 (+1)" gemeinsam sichtbar.
                INT-000089: Jedes Attribut ist anklickbar und öffnet das
                Info-/Detailfenster mit Erklärung und aktuellem Wert. */}
            {attributListe.map(({ key, value }: { key: string; value: number | string }) => {
              // Review INT-000087: Altbestände können Attributwerte auch als
              // String speichern. Für die Anzeige werden ganzzahlige Strings
              // in Zahlen überführt, damit Wert und Modifikator weiterhin im
              // einheitlichen Format „12 (+1)" gemeinsam erscheinen; andere
              // nicht-numerische Werte werden wert-erhaltend angezeigt.
              const numeric = typeof value === 'number'
                ? value
                : typeof value === 'string' && /^-?\d+$/.test(value.trim())
                  ? parseInt(value.trim(), 10)
                  : null
              const fullName = ATTRIBUTE_FULL_NAMES[normalizeAttributeKey(key) as AttributeKey] ?? key
              const display = numeric !== null
                ? `${numeric} (${formatAttributeModifier(attributeModifier(numeric))})`
                : String(value)
              return (
                <button
                  key={key}
                  type="button"
                  className="chronicle-tile chronicle-tile-attr"
                  onClick={() => openAttributeDetail(key, value)}
                >
                  <span className="chronicle-tile-name">{fullName}</span>
                  <span className="chronicle-tile-value">{display}</span>
                </button>
              )
            })}
          </div>
        </div>
      )}
      {derivedEintraege.length > 0 && (
        <div className="chronicle-bar" role="group" aria-label="Abgeleitete Werte">
          <div style={styles.barLabel}>Abgeleitete Werte</div>
          <div className="chronicle-bar-tiles chronicle-bar-tiles-derived">
            {/* INT-000089 (Rework, Finding 7): Die Kacheln sind echte
                Buttons und öffnen das Info-/Detailfenster mit Regeltext
                und Formel aus der Bibliothek – wie die Attribute. */}
            {derivedEintraege.map(([key, val]) => (
              <button
                key={key}
                type="button"
                className="chronicle-tile"
                onClick={() => openDerivedDetail(key, val)}
              >
                <span className="chronicle-tile-name">{key}</span>
                <span className="chronicle-tile-value">{val}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  ) : null

  return (
    <div className="chronicle-layout">
      <div className="chronicle-sheet">
        <div style={styles.sheetHeader}>
          <h2 style={styles.sheetTitle}>Charakterbogen</h2>
          {/* INT-000125: Reiterleiste neben der Überschrift — semantische
              Tab-Rolle mit aria-selected, damit QA die Umschaltung über den
              Accessibility-Tree prüfen kann. Nur der aktive Reiter wird
              gerendert (keine doppelten Bedienelemente im a11y-Baum). */}
          <div className="chronicle-tabs" role="tablist" aria-label="Charakteransicht">
            <button
              type="button"
              role="tab"
              id="reiter-charakterbogen"
              aria-selected={aktiverReiter === 'bogen'}
              aria-controls="panel-charakterbogen"
              className="chronicle-tab"
              onClick={() => setAktiverReiter('bogen')}
            >
              Charakterbogen
            </button>
            <button
              type="button"
              role="tab"
              id="reiter-ausruestung"
              aria-selected={aktiverReiter === 'ausruestung'}
              aria-controls="panel-ausruestung"
              className="chronicle-tab"
              onClick={() => setAktiverReiter('ausruestung')}
            >
              Ausrüstung
            </button>
          </div>
          <button style={styles.deleteBtn} onClick={() => setDeleteConfirm(true)}>
            Löschen
          </button>
        </div>

        {aktiverReiter === 'bogen' && (
          <div role="tabpanel" id="panel-charakterbogen" aria-labelledby="reiter-charakterbogen">
            {/* INT-000095: Kopfbereich des Bogens. Spalte 1 = Feld für Name,
                Level und EXP mit den integrierten Identitätsangaben; Spalte 2 =
                Rassen-Vorteile/-Nachteile (INT-000096) und Stärken neben dem
                EXP-Feld. Der bisherige separate Info-Zeilen-Block unter dem
                XP-Panel entfällt (keine Dopplung der Labels). */}
            {kopfBereich}
            {balkenBereich}

        {/* INT-000095: Talentverteilung auf zwei Inhaltsspalten: Spalte 1 =
            Fertigkeiten (+ „Weitere Talente" des Altbestands), Spalte 2 =
            Kampffertigkeiten, Magieschulen und Zauber. Darunter folgen über
            die volle Breite Meisterschaften und zuletzt Ressourcen
            (INT-000096: Rassen-Vorteile/-Nachteile stehen im Kopfbereich). */}
        <div className="chronicle-columns">
          <div className="chronicle-col">
            {renderTalentTable('Fertigkeiten', fertigkeiten)}
            {weitereTalente.length > 0 && renderTalentTable('Weitere Talente', weitereTalente)}
          </div>
          <div className="chronicle-col">
            {renderTalentTable('Kampffertigkeiten', kampffertigkeiten, false)}
            {renderTalentTable('Magieschulen', magieschulen)}
            {zauberBereich}
          </div>
        </div>

        {displayedMeisterschaften.length > 0 && (
          <Section title="Meisterschaften">
            <div style={styles.tagList}>
              {displayedMeisterschaften.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  style={{ ...styles.tag, ...styles.clickable }}
                  onClick={() => {
                    // INT-000096: Meisterschaften ohne hinterlegten Text sind
                    // ebenfalls anklickbar (neutraler Hinweis statt Nichts).
                    const info = masteryMap[item.id]
                    if (info && (info.description || info.effekt)) {
                      setSelectedDetail({
                        type: 'Meisterschaft',
                        name: item.displayName,
                        description: info.description,
                        extra: info.effekt
                      })
                      return
                    }
                    setSelectedDetail(detailOhneRegeltext('Meisterschaft', item.displayName))
                  }}
                >
                  {item.displayName}
                </button>
              ))}
            </div>
          </Section>
        )}

        {/* INT-000095: Ressourcen sind der letzte Bereich des Bogens. */}
        {Object.keys(resources).length > 0 && (
          <Section title="Ressourcen">
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Ressource</th>
                  <th style={styles.th}>Wert</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(resources).map(([id, val]) => (
                  <tr key={id} style={{ ...styles.tr, ...styles.clickable }} onClick={() => openResourceDetail(id, val)}>
                    <td style={styles.td}>
                      {/* INT-000117: Zeilenname = aktuelle Ressourcenbezeichnung
                          (Altbestand zuvor normiert), nicht mehr in Großbuchstaben. */}
                      <button type="button" style={styles.talentNameBtn} onClick={() => openResourceDetail(id, val)}>
                        {id}
                      </button>
                    </td>
                    <td style={{ ...styles.td, ...styles.valueCell }}>{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Section>
        )}
          </div>
        )}

        {/* INT-000125 (SF-000035): Reiter „Ausrüstung" — Kopfbereich und
            Balken bleiben sichtbar, darunter teilen sich die drei Drittel den
            Platz: Geldbeutel mit Shop-Zugang und Ressourcen, Inventar
            (bzw. Warenkorb bei geöffnetem Shop) und der Beschreibungsbereich. */}
        {aktiverReiter === 'ausruestung' && (
          <div
            role="tabpanel"
            id="panel-ausruestung"
            aria-labelledby="reiter-ausruestung"
            ref={ausruestungPanelRef}
          >
            {kopfBereich}
            {balkenBereich}
            <AusruestungView characterId={characterId} />
          </div>
        )}

        {deleteConfirm && (
          <div style={styles.modalOverlay} onClick={() => setDeleteConfirm(false)}>
            <div style={styles.modal} onClick={e => e.stopPropagation()}>
              <h3 style={styles.modalTitle}>Charakter löschen?</h3>
              <p style={styles.modalText}>Diese Aktion kann nicht rückgängig gemacht werden.</p>
              <div style={styles.modalActions}>
                <button style={styles.modalCancel} onClick={() => setDeleteConfirm(false)}>
                  Abbrechen
                </button>
                <button style={styles.modalDelete} onClick={handleDelete}>
                  endgültig löschen
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* INT-000096/INT-000101: Das rechte Drittel des Bogenbereichs ist
          dauerhaft für das Info-/Detailfenster reserviert; der Bogenbereich
          füllt dabei die volle, rechts der Navigation verfügbare Breite
          (kein 1440-px-Deckel mehr). Der Platzhalter wird immer
          gerendert — dadurch bleibt die Geometrie des Bogens beim Öffnen und
          Schließen des Fensters unverändert (kein Reflow, kein Sprung). Bei
          geschlossenem Fenster bleibt der reservierte Bereich leer.
          INT-000125: Im Reiter „Ausrüstung" teilen sich die drei Drittel die
          volle Breite; der Beschreibungsbereich ist dort das dritte Drittel,
          das reservierte Detailfenster entfällt. */}
      {aktiverReiter === 'bogen' && (
        <div className="chronicle-detail-slot">
        {selectedDetail && (
          <>
            {/* INT-000089: Auf schmalen Viewports legt das CSS den Drawer als
                Overlay an; das Scrim ist auf breiten Viewports ausgeblendet. */}
            <div
              className="chronicle-detail-scrim"
              aria-hidden="true"
              onClick={() => setSelectedDetail(null)}
            />
            <aside
              className="chronicle-detail"
              role="dialog"
              aria-label={`Details: ${selectedDetail.name}`}
            >
              <div style={styles.detailHeader}>
                <h3 style={styles.detailTitle}>{selectedDetail.name}</h3>
                <button
                  type="button"
                  style={styles.detailClose}
                  aria-label="Schließen"
                  onClick={() => setSelectedDetail(null)}
                >
                  ×
                </button>
              </div>
              <div style={styles.detailType}>{selectedDetail.type}</div>
              <div style={styles.detailContent}>
                {selectedDetail.meta && selectedDetail.meta.length > 0 && (
                  <div style={styles.detailSection}>
                    <div style={styles.detailSectionTitle}>Zauberdaten</div>
                    <div style={styles.detailMetaValue}>{selectedDetail.meta.join(' · ')}</div>
                  </div>
                )}
                {selectedDetail.description && (
                  <div style={styles.detailSection}>
                    <div style={styles.detailSectionTitle}>Beschreibung</div>
                    <div className="markdown" style={styles.detailText}>
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{selectedDetail.description}</ReactMarkdown>
                    </div>
                  </div>
                )}
                {/* INT-000096: Vorhandene Daten des Elements (z. B. aktueller
                    Wert) — auch dann sichtbar, wenn kein Regeltext hinterlegt
                    ist. */}
                {selectedDetail.daten && selectedDetail.daten.length > 0 && (
                  <div style={styles.detailSection}>
                    <div style={styles.detailSectionTitle}>Daten</div>
                    <div style={styles.detailMetaValue}>{selectedDetail.daten.join(' · ')}</div>
                  </div>
                )}
                {/* INT-000096: Neutraler Hinweis, wenn in der Bibliothek kein
                    Regeltext hinterlegt ist — das Fenster bleibt dadurch
                    nie leer. */}
                {selectedDetail.note && (
                  <div style={styles.detailSection}>
                    <div style={styles.detailSectionTitle}>Hinweis</div>
                    <div style={styles.detailText}>{selectedDetail.note}</div>
                  </div>
                )}
                {selectedDetail.extra && (
                  <div style={styles.detailSection}>
                    <div style={styles.detailSectionTitle}>Effekt</div>
                    <div className="markdown" style={styles.detailText}>
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{selectedDetail.extra}</ReactMarkdown>
                    </div>
                  </div>
                )}
              </div>
            </aside>
          </>
        )}
        </div>
      )}
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={styles.section}>
      <h3 style={styles.sectionTitle}>{title}</h3>
      {children}
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  loading: { color: 'var(--text-tertiary)', padding: 40 },
  error: { color: 'var(--danger)', padding: 40 },
  // INT-000125: Überschrift, Reiterleiste und Löschen-Button in einer Zeile;
  // die Reiter stehen direkt neben der Überschrift „Charakterbogen".
  sheetHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, marginBottom: 20 },
  sheetTitle: { fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', margin: 0 },
  deleteBtn: {
    background: 'transparent', border: '1px solid var(--danger)',
    color: 'var(--danger)', borderRadius: 6, padding: '6px 14px',
    cursor: 'pointer', fontSize: 13,
  },
  clickable: {
    cursor: 'pointer',
  },
  // INT-000095: Identitätsangaben im Kopffeld (Name/Level/EXP). Klickbare
  // Angaben sind echte Buttons mit dem Zeilentext als accessible name
  // (z. B. „Rasse: Mensch (Größenklasse 3)").
  identityList: { display: 'flex', flexDirection: 'column', gap: 4 },
  identityRow: {
    display: 'flex',
    gap: 8,
    color: 'var(--text-secondary)',
    background: 'transparent',
    border: 'none',
    padding: 0,
    textAlign: 'left',
    minWidth: 0,
    // Review-Finding (INT-000095): kein `font`-Kurzschlusssatz nach `fontSize`
    // – der Shorthand würde die 14px der Identitätszeilen zurücksetzen (React
    // wendet Inline-Styles in Property-Reihenfolge an). Die Button-Neutrali-
    // sierung erfolgt wie bei styles.tag (Review-Finding 8, INT-000089)
    // einzeln in Langform, fontSize zuletzt.
    fontFamily: 'inherit', fontWeight: 'inherit', fontStyle: 'inherit',
    fontSize: 14,
  },
  identityRowClickable: { cursor: 'pointer', color: 'var(--text-primary)' },
  infoLabel: { fontWeight: 600, color: 'var(--text-primary)' },
  // INT-000089: Bereiche im Kartenstil des Punktevergabeschritts.
  section: {
    background: 'var(--bg-primary)',
    border: '1px solid var(--border)',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 15, fontWeight: 600, color: 'var(--accent)',
    borderBottom: '1px solid var(--border)', paddingBottom: 6, margin: '0 0 12px',
  },
  // INT-000095: Beschriftung der Sticky-Balken „Attribute" und
  // „Abgeleitete Werte".
  barLabel: {
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    color: 'var(--text-secondary)',
    marginBottom: 6,
  },
  // INT-000089: Talenttabellen im Tabellenstil des Punktevergabeschritts
  // (nur lesend: ohne Aktionsspalte und ohne Steuerelemente).
  table: { width: '100%', borderCollapse: 'collapse' },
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
  tr: {},
  valueCell: {
    textAlign: 'center',
    fontWeight: 600,
    fontSize: 16,
    whiteSpace: 'nowrap',
  },
  // INT-000088: Attributpaare (Option A) an jedem Talent.
  attributeCell: {
    color: 'var(--text-secondary)',
    fontSize: 13,
    whiteSpace: 'nowrap',
  },
  talentNameBtn: {
    background: 'transparent',
    border: 'none',
    color: 'var(--text-primary)',
    font: 'inherit',
    cursor: 'pointer',
    textAlign: 'left',
    padding: 0,
  },
  tagList: { display: 'flex', flexWrap: 'wrap', gap: 8 },
  tag: {
    background: 'var(--bg-tertiary)', border: '1px solid var(--border)',
    borderRadius: 6, padding: '4px 10px', color: 'var(--text-primary)',
    // Review-Finding 8: kein `font`-Kurzschlusssatz nach `fontSize` – der
    // Shorthand würde die 13px der Chips zurücksetzen. Die Button-Neutrali-
    // sierung erfolgt einzeln, fontSize zuletzt.
    fontFamily: 'inherit', fontWeight: 'inherit', fontStyle: 'inherit',
    fontSize: 13, cursor: 'default',
  },
  modalOverlay: {
    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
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
  spellSchool: {
    marginBottom: 12,
  },
  spellSchoolName: {
    fontSize: 14,
    fontWeight: 600,
    color: 'var(--text-primary)',
    marginBottom: 6,
  },
  spellItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    paddingLeft: 12,
    fontSize: 13,
    color: 'var(--text-secondary)',
  },
  spellGrade: {
    fontSize: 12,
    fontWeight: 600,
    color: 'var(--accent)',
    minWidth: 50,
  },
  detailHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  detailTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: 'var(--text-primary)',
    margin: 0,
    flex: 1,
  },
  detailClose: {
    background: 'transparent',
    border: 'none',
    fontSize: 24,
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    padding: 0,
    width: 24,
    height: 24,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  detailType: {
    fontSize: 12,
    fontWeight: 600,
    color: 'var(--accent)',
    textTransform: 'uppercase',
    marginBottom: 16,
  },
  detailContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  detailSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  detailSectionTitle: {
    fontSize: 13,
    fontWeight: 600,
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
  },
  detailMetaValue: {
    fontSize: 13,
    fontWeight: 600,
    color: 'var(--text-primary)',
  },
  detailText: {
    fontSize: 14,
    color: 'var(--text-primary)',
    lineHeight: 1.6,
    margin: 0,
  },
}
