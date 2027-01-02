import { parseChoiceKey, GENERIC_SKILL_NAMES } from './herkunft'
import { attributeModifier, normalizeAttributeKey } from './attributes'
import { normiereRessourcenBestand } from './resources'
import { gewaehrteStaerken } from './cultures'
import { startGeldbeutel } from './ausruestung'
import { CharacterState, FinalCharacter, DerivedValues, FINAL_CHARACTER_VERSION, geschwindigkeit } from './character'
import {
  StepKey,
  STEP_ORDER,
  StepDeltas,
  AnyStepDelta,
  SchicksalDelta,
  RasseDelta,
  AbstammungDelta,
  KulturDelta,
} from './steps'

type Reducer = (currentStats: CharacterState, delta: AnyStepDelta) => CharacterState

function skillNameToId(name: string): string {
  return name.toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function mergeSkills(
  current: Record<string, number>,
  incoming: Record<string, number>,
): Record<string, number> {
  const merged = { ...current };
  for (const [key, value] of Object.entries(incoming)) {
    merged[key] = (merged[key] ?? 0) + value;
  }
  return merged;
}

function concatArrays<T>(current: T[] | undefined, incoming: T[] | undefined): T[] {
  return [...(current ?? []), ...(incoming ?? [])];
}

const schicksalReducer: Reducer = (stats, delta) => ({
  ...stats,
  schicksal: delta as SchicksalDelta,
})

const rasseReducer: Reducer = (stats, delta) => ({
  ...stats,
  rasse: delta as RasseDelta,
})

const abstammungReducer: Reducer = (stats, delta) => {
  const { rowSelections, specializations = {} } = delta as {
    rowSelections: Record<number, string>
    specializations?: Record<number, string>
  }
  const herkunftSkills: Record<string, number> = {}
  const herkunftResources: Record<string, number> = {}

  for (const [rowIdxStr, choiceStr] of Object.entries(rowSelections)) {
    const rowIdx = Number(rowIdxStr)
    const items = parseChoiceKey(choiceStr)
    for (const item of items) {
      if (item.type === 'skill') {
        const generic = (GENERIC_SKILL_NAMES as readonly string[]).includes(item.name)
        const id = generic ? (specializations[rowIdx] ?? skillNameToId(item.name)) : skillNameToId(item.name)
        herkunftSkills[id] = (herkunftSkills[id] ?? 0) + item.value
      } else {
        herkunftResources[item.name] = (herkunftResources[item.name] ?? 0) + item.value
      }
    }
  }

  return {
    ...stats,
    abstammung: delta as AbstammungDelta,
    skills: mergeSkills((stats.skills ?? {}) as Record<string, number>, herkunftSkills),
    ressourcen: mergeSkills((stats.ressourcen ?? {}) as Record<string, number>, herkunftResources),
  }
}

const kulturReducer: Reducer = (stats, delta) => {
  const kulturDelta = delta as KulturDelta
  const kulturConfig = kulturDelta.kulturConfig as Record<string, string> | undefined
  const currentSkills = (stats.skills ?? {}) as Record<string, number>
  const currentStaerken = (stats.staerken ?? []) as string[]
  
  const kulturSkills: Record<string, number> = {}
  const kulturStaerken: string[] = []
  
  if (kulturConfig) {
    // Skills aus talente, waffenTalente, magieSchulen
    for (const key of ['talente', 'waffenTalente', 'magieSchulen']) {
      try {
        const arr = JSON.parse(kulturConfig[key] || '[]') as Array<{ id: string; name?: string; punkte: number }>
        for (const item of arr) {
          // Fund 4 (Runde 6): Die Gewährung hängt an der id – ein Eintrag mit
          // gesetzter id gewährt seine Punkte, auch wenn `name` fehlt
          // (Altbestand verliert keinen Wert stillschweigend). Phantomzeilen
          // ohne Auswahl (leere id) gewähren nichts – ihre Punkte würden an
          // eine leere id vergeben. Die Anzeige im Schritt „Kultur" verlangt
          // zusätzlich den `name` (Mangel-3-Standard).
          if (item.punkte > 0 && (item.id ?? '') !== '') {
            kulturSkills[item.id] = (kulturSkills[item.id] ?? 0) + item.punkte
          }
        }
      } catch (error) {
        console.error(`Fehler beim Parsen von kulturConfig.${key}:`, error)
      }
    }
    
    // Stärken mit anzahl – R1: Eine Kultur gewährt höchstens eine Stärke,
    // Einträge mit Anzahl 0 gewähren nichts (PO INT-000015).
    try {
      const staerkenArr = JSON.parse(kulturConfig.staerken || '[]') as Array<{ id: string; anzahl: number }>
      for (const item of gewaehrteStaerken(staerkenArr)) {
        for (let i = 0; i < item.anzahl; i++) {
          kulturStaerken.push(item.id)
        }
      }
    } catch (error) {
      console.error('Fehler beim Parsen von kulturConfig.staerken:', error)
    }
  }
  
  return {
    ...stats,
    kultur: kulturDelta,
    skills: mergeSkills(currentSkills, kulturSkills),
    staerken: concatArrays(currentStaerken, kulturStaerken),
  }
}

const kindheitReducer: Reducer = (stats, delta) => {
  const { skills: deltaSkills = {}, staerke } = delta as {
    skills: Record<string, number>
    staerke: string
  }
  const currentSkills = (stats.skills ?? {}) as Record<string, number>;
  return {
    ...stats,
    skills: mergeSkills(currentSkills, deltaSkills),
    staerke,
  };
};

const ausbildungReducer: Reducer = (stats, delta) => {
  const { skills: deltaSkills = {}, staerken = [], ressourcen = {} } = delta as {
    skills: Record<string, number>
    staerken: string[]
    ressourcen: Record<string, number>
  }
  const currentSkills = (stats.skills ?? {}) as Record<string, number>;
  const currentStaerken = (stats.staerken ?? []) as string[];
  const currentRessourcen = (stats.ressourcen ?? {}) as Record<string, number>;
  return {
    ...stats,
    skills: mergeSkills(currentSkills, deltaSkills),
    staerken: concatArrays(currentStaerken, staerken),
    // INT-000117 (SF-000034): Altbestand-Deltas können Ressourcenwerte noch
    // unter den alten Bezeichnungen (Geld, Ruf, Organisation, Lehrmeister)
    // tragen; sie werden beim Verarbeiten wert-erhaltend auf die neuen Namen
    // abgebildet. Die Roheingaben im gespeicherten Schritt bleiben unverändert.
    ressourcen: mergeSkills(normiereRessourcenBestand(currentRessourcen), normiereRessourcenBestand(ressourcen)),
  };
};

const attributeReducer: Reducer = (stats, delta) => {
  const { attribute = {} } = delta as { attribute: Record<string, number> }
  // INT-000087: Altdeltas (zwischengespeicherte Erstellungen) können noch das
  // Altkürzel FF tragen. Die Schlüssel werden beim Verarbeiten auf das
  // kanonische 10-Attribute-Schema abgebildet; die Roheingaben selbst bleiben
  // in den gespeicherten Schritten unverändert.
  const attr: Record<string, number> = {}
  for (const [key, value] of Object.entries(attribute)) {
    attr[normalizeAttributeKey(key)] = value
  }
  const mod = (k: string) => attributeModifier(attr[k] ?? 0);
  const rasseData = (stats.rasse ?? {}) as Record<string, unknown>;
  const gk = (rasseData.groessenklasse as number) ?? 3;
  const derived = {
    LP: (gk + mod('KON')) * 5,
    FK: (mod('MYS') + mod('MYS')) * 3,
    SP: (mod('HIN') + mod('HIN')) * 3,
    VTD: 12 + mod('GEW') + mod('INT') + (5 - gk) * 2,
    KW: 12 + mod('KRA') + mod('KON'),
    GW: 12 + mod('MUT') + mod('KON'),
    SS: gk - 3 + mod('KON'),
    INI: 20 - mod('INT') - mod('GEW'),
    // INT-000019 (SF-000011): GES = GK + GE — zentral über `geschwindigkeit`
    // berechnet, damit Erstellung, Chronik und Bibliothek denselben Wert liefern.
    GES: geschwindigkeit(gk, attr.GEW),
  };
  return {
    ...stats,
    attribute: attr,
    derived,
  };
};

const HobbybedarfReducer: Reducer = (stats, delta) => {
  const { skills: deltaSkills = {}, staerken = [], ressourcen = {} } = delta as {
    skills: Record<string, number>
    staerken: string[]
    ressourcen: Record<string, number>
  }
  const currentSkills = (stats.skills ?? {}) as Record<string, number>;
  const currentStaerken = (stats.staerken ?? []) as string[];
  const currentRessourcen = (stats.ressourcen ?? {}) as Record<string, number>;
  return {
    ...stats,
    skills: mergeSkills(currentSkills, deltaSkills),
    staerken: concatArrays(currentStaerken, staerken),
    // INT-000117 (SF-000034): Altbestand-Deltas wert-erhaltend auf die neuen
    // Ressourcennamen abbilden (siehe ausbildungReducer).
    ressourcen: mergeSkills(normiereRessourcenBestand(currentRessourcen), normiereRessourcenBestand(ressourcen)),
  };
};

const zauberReducer: Reducer = (stats, delta) => {
  const { pflicht = [], spells = [] } = delta as {
    pflicht: { skillId: string; meisterschaft: { id: string; name: string } }[]
    spells: { spellId: string; spellName: string; schoolId: string; schoolName: string; grade: number }[]
  }
  return {
    ...stats,
    meisterschaften: pflicht.map((p) => p.meisterschaft),
    spells,
  };
};

const nameReducer: Reducer = (stats, delta) => ({
  ...stats,
  name: (delta as { name: string }).name,
})

export const reducers: Record<StepKey, Reducer> = {
  schicksal: schicksalReducer,
  rasse: rasseReducer,
  abstammung: abstammungReducer,
  kultur: kulturReducer,
  kindheit: kindheitReducer,
  ausbildung: ausbildungReducer,
  attribute: attributeReducer,
  Hobbybedarf: HobbybedarfReducer,
  Zauber: zauberReducer,
  Name: nameReducer,
};

export function recalculateStats(deltas: StepDeltas): CharacterState {
  let stats: CharacterState = {};
  for (const step of STEP_ORDER) {
    const delta = deltas[step];
    if (delta) {
      stats = reducers[step](stats, delta);
    }
  }
  return stats;
}

export function recalculateStatsUpTo(
  deltas: StepDeltas,
  upToStep: StepKey,
): CharacterState {
  let stats: CharacterState = {};
  for (const step of STEP_ORDER) {
    if (step === upToStep) break;
    const delta = deltas[step];
    if (delta) {
      stats = reducers[step](stats, delta);
    }
  }
  return stats;
}

/**
 * INT-000023: Die Kindheit kann eine mehrfach wählbare Stärke mehrfach
 * vergeben. `staerke` bleibt für Altbestand erhalten, `staerken` enthält
 * alle Auswahlen (und hat Vorrang, wenn vorhanden).
 *
 * INT-000030: Dieselbe Zusammenstellung wird von `alleCreationStaerkenAuswahlen`
 * für die charaktersweite Obergrenzenprüfung während der Erstellung genutzt.
 * Beide Wege müssen identisch zählen, sonst weicht die Verfügbarkeit im Wizard
 * vom späteren Charakterbogen ab.
 */
function staerkenAusDeltas(deltas: StepDeltas, state: CharacterState): string[] {
  const kindheitStaerken = deltas.kindheit?.staerken?.length
    ? deltas.kindheit.staerken
    : deltas.kindheit?.staerke
      ? [deltas.kindheit.staerke]
      : []
  return [
    ...kindheitStaerken,
    ...(state.staerken ?? []),
  ]
}

/**
 * INT-000030 (SF-000014): Alle Stärken-Auswahlen des gerade erstellten
 * Charakters über alle Creation-Schritte hinweg – charaktersweit, nicht pro
 * Schritt. Enthalten sind Kultur-Gewährungen, „5. Kindheit“ (inkl.
 * Altbestand `staerke`), „6. Ausbildung“ und „8. Hobbybedarf“.
 *
 * Die Liste ist die Grundlage dafür, ob eine mehrfach wählbare Stärke in einem
 * (auch späteren) Schritt noch angeboten und akzeptiert werden darf. Sie
 * spiegelt exakt `buildFinalCharacter` wider: `recalculateStats` liefert
 * Kultur-, Ausbildungs- und Hobbybedarf-Auswahlen, die Kindheit wird darüber
 * hinaus ergänzt (ihr Reducer schreibt nur das Altbestandsfeld `staerke`).
 */
export function alleCreationStaerkenAuswahlen(deltas: StepDeltas): string[] {
  return staerkenAusDeltas(deltas, recalculateStats(deltas))
}

const ZERO_DERIVED: DerivedValues = { LP: 0, FK: 0, SP: 0, VTD: 0, KW: 0, GW: 0, SS: 0, INI: 0, GES: 0 }

export function buildFinalCharacter(name: string, steps: StepDeltas): FinalCharacter {
  const state = recalculateStats(steps)

  const rassenVorteile = steps.rasse?.statblock.vorteile ?? []
  const rassenNachteile = steps.rasse?.statblock.nachteile ?? []

  const staerken = staerkenAusDeltas(steps, state)

  return {
    version: FINAL_CHARACTER_VERSION,
    name,
    schicksal: steps.schicksal ?? null,
    rasse: steps.rasse ?? null,
    groessenklasse: steps.rasse?.groessenklasse ?? 3,
    kultur: steps.kultur ?? null,
    attribute: (state.attribute ?? {}) as FinalCharacter['attribute'],
    derived: (state.derived ?? ZERO_DERIVED) as DerivedValues,
    skills: (state.skills ?? {}) as Record<string, number>,
    rassenVorteile,
    rassenNachteile,
    staerken,
    // INT-000117 (SF-000034): Der gespeicherte Ressourcen-Bestand erscheint in
    // der kanonischen Reihenfolge (ALL_RESOURCES); Alt-Schlüssel aus
    // Bestandsdeltas sind bis hierhin wert-erhaltend auf die neuen Namen
    // abgebildet.
    ressourcen: normiereRessourcenBestand((state.ressourcen ?? {}) as Record<string, number>),
    meisterschaften: steps.Zauber?.pflicht?.map((p) => p.meisterschaft) ?? [],
    spells: steps.Zauber?.spells ?? [],
    xp: 15,
    // INT-000125 (SF-000035): Neu erstellte Charaktere erhalten ab Erstellung
    // einmalig 10 Lunare Startgeld (Antwort „3a"); Bestandscharaktere ohne
    // Geldbeutel werden beim ersten Öffnen des Ausrüstungs-Reiters bedacht.
    geldbeutel: startGeldbeutel(),
    startgeldVergeben: true,
    inventar: [],
  };
}
