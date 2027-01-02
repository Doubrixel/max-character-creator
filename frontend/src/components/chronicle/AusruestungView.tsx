import { useEffect, useMemo, useRef, useState } from 'react'
import { useAppContext } from '../../context/AppContext'
import {
  ITEM_WAFFENARTEN,
  KEIN_REGELTEXT_HINWEIS,
  formatLunarenBetrag,
  istAusruestbareKategorie,
  itemKategorieDefinition,
  itemKategorieLabel,
  itemKomplexitaetsStufeLabel,
  itemMerkmale,
  itemParameterFelder,
  itemVerfuegbarkeitLabel,
  itemWaffenartLabel,
  normiereRessourcenBestand,
  normalisiereGeldbeutel,
  normalisiereInventar,
  parseItemPreisInLunaren,
  preisInTelaren,
  readItemAttributeKeysInSpeicherReihenfolge,
  readItemKomplexitaetsStufe,
  readItemKategorie,
  readItemMerkmalAuswahl,
  readItemMerkmalStufenAngezeigt,
  readItemMindestattribute,
  readItemWaffenart,
  vergibStartgeld,
  type Geldbeutel,
  type InventarEintrag,
  type ItemWaffenartDefinition,
} from '@mcc/shared'

const API_BASE = import.meta.env.VITE_API_URL || ''

/**
 * INT-000125 (SF-000035): Ausrüstungs-Reiter der Chronik.
 *
 * Drei Drittel (Auftrag):
 * 1. Geldbeutel (Solare/Lunare/Telare untereinander, editierbar), Shop-Button
 *    darunter, Ressourcen „Vermögen“/„Artefakt“ mit Stufe und Regeltext —
 *    ohne „Zuweisen“-Button (ausdrücklich zurückgestellt).
 * 2. Inventarliste — jedes Item einmal mit Stückzahl; ausrüstbare Items
 *    (Waffen, Rüstungen, Schilde) mit Schieberegler Angelegt/Abgelegt. Ist der
 *    Shop offen, nimmt der Warenkorb dieses Drittel ein und die Inventarliste
 *    kommt nach Kauf oder Schließen zurück (Klärung Antwort „5a“).
 * 3. Beschreibungsbereich für das ausgewählte Inventar- oder Shop-Item,
 *    konsistent zum Detailmuster der Bibliothek (Bibliothek → Items).
 *
 * Alle Änderungen (Geld, Kauf, Verkauf, Anlegen) laufen serverseitig über
 * POST /api/characters/:id/ausruestung; die Aktionen werden clientseitig
 * serialisiert, damit Read-modify-write-Schreibvorgänge sich nicht gegenseitig
 * überholen. Beim Mounten wird der frische Stand gelesen — so zeigt der Reiter
 * nach einem Reiterwechsel die gespeicherten Werte statt veralteter Kopien.
 *
 * Startgeld-Race-Fix (Review INT-000125): beim ersten Öffnen eines
 * Bestandscharakters ohne Startgeld-Flag wird der gewährte Beutel beim
 * Auslösen der startgeld-Anfrage optimistisch übernommen (vergibStartgeld)
 * und der Geldbeutel bis zur Antwort gesperrt; schlägt die Anfrage fehl, wird
 * der Bonus zurückgenommen. Manuelle Geldeinträge können so die einmaligen
 * 10 Lunare nicht mehr überschreiben.
 *
 * INT-000126: Der Beschreibungsbereich (drittes Drittel) ist beim vertikalen
 * Scrollen sticky und klebt unterhalb der ebenfalls sticky Balken; die
 * Beschreibung eines unten in der Shop- oder Inventarliste angeklickten Items
 * ist dadurch ohne Zurückscrollen lesbar. Alles andere Verhalten bleibt
 * unverändert.
 */

interface BibliothekItem {
  itemId: string
  name: string
  kategorie: string
  waffenart: string | null
  /** Eindeutig numerischer Preis in Lunaren (nur solche Items landen im Shop). */
  preis: number
  beschreibung: string
  config: Record<string, unknown>
}

/** Eine Position des Warenkorbs (frontendseitig, bis zum Abschluss-Kauf). */
interface WarenkorbPosition {
  itemId: string
  name: string
  menge: number
  preis: number
}

/** Ausgewähltes Element für den Beschreibungsbereich (drittes Drittel). */
interface Auswahl {
  typ: 'inventar' | 'shop'
  itemId: string
}

interface AusruestungAntwort {
  geldbeutel: Geldbeutel
  inventar: InventarEintrag[]
  startgeldVergeben: boolean
}

interface AktionErgebnis {
  ok: boolean
  fehler?: string
  antwort?: AusruestungAntwort
}

interface AusruestungViewProps {
  characterId: string
}

type KategorieFilter = 'alle' | 'waffe' | 'ruestung' | 'schild' | 'gegenstand'

const GELD_FELD_LABELS: Record<keyof Geldbeutel, string> = {
  solare: 'Solare',
  lunare: 'Lunare',
  telare: 'Telare',
}

const KATEGORIE_FILTER: readonly { key: KategorieFilter; label: string }[] = [
  { key: 'alle', label: 'Alle' },
  { key: 'waffe', label: 'Waffe' },
  { key: 'ruestung', label: 'Rüstung' },
  { key: 'schild', label: 'Schild' },
  { key: 'gegenstand', label: 'Gegenstand' },
]

/** Waffenart-Filteroptionen: Nahkampf- plus Fernkampf-Waffenarten. */
const WAFFENART_OPTIONEN: readonly ItemWaffenartDefinition[] = [
  ...(ITEM_WAFFENARTEN.nahkampfwaffe ?? []),
  ...(ITEM_WAFFENARTEN.fernkampfwaffe ?? []),
]

export default function AusruestungView({ characterId }: AusruestungViewProps) {
  const { reportApiError } = useAppContext()

  // --- Geldbeutel & Inventar: lokale Kopie, aktualisiert aus den Antworten ---
  const [geldbeutel, setGeldbeutel] = useState<Geldbeutel>(() => normalisiereGeldbeutel(null))
  const [inventar, setInventar] = useState<InventarEintrag[]>(() => normalisiereInventar(null))
  const [ressourcenBestand, setRessourcenBestand] = useState<Record<string, number>>({})

  // --- Shop & Warenkorb ---
  const [shopOffen, setShopOffen] = useState(false)
  const [bibliothekItems, setBibliothekItems] = useState<BibliothekItem[]>([])
  const [shopGeladen, setShopGeladen] = useState(false)
  const [kategorieFilter, setKategorieFilter] = useState<KategorieFilter>('alle')
  const [waffenartFilter, setWaffenartFilter] = useState<string>('alle')
  const [namensSuche, setNamensSuche] = useState('')
  const [shopMengen, setShopMengen] = useState<Record<string, number>>({})
  const [warenkorb, setWarenkorb] = useState<WarenkorbPosition[]>([])
  const [kaufFehler, setKaufFehler] = useState<string | null>(null)

  // --- Auswahl & Verkauf ---
  const [auswahl, setAuswahl] = useState<Auswahl | null>(null)
  const [verkaufOffen, setVerkaufOffen] = useState(false)
  const [verkaufAnzahl, setVerkaufAnzahl] = useState('1')

  const [busy, setBusy] = useState(false)
  // Startgeld-Race-Fix (Review INT-000125): Solange der Frisch-Stand lädt bzw.
  // die einmalige startgeld-Anfrage läuft, ist der Geldbeutel gesperrt. Ein
  // manueller Eintrag in diesem Fenster baut sonst auf dem alten Stand auf und
  // würde als ganzer Beutel zurückgeschrieben — die 10 Lunare gingen verloren.
  // Initial gesperrt, bis der Mount-Effekt den gespeicherten Stand geladen hat.
  const [beutelGesperrt, setBeutelGesperrt] = useState(true)
  // Aktionen werden serialisiert: jede Anfrage wartet auf die vorherige, damit
  // die serverseitigen Read-modify-write-Schreibvorgänge in Reihenfolge bleiben.
  // Antwort-Übernahme erfolgt bedingungslos (wie im etablierten Muster von
  // XpPanel.tsx): setState nach einem echten Unmount ist ab React 18 harmlos —
  // ein Unmount-Ref wäre mit dem aktiven StrictMode (Doppelmount im Dev-Modus)
  // unvereinbar und hat Aktionen nach dem Mount sonst dauerhaft blockiert.
  const aktionsWarteschlange = useRef<Promise<AktionErgebnis>>(Promise.resolve({ ok: true }))
  const [ressourcenRegeltexteMap, setRessourcenRegeltexteMap] = useState<Record<string, string>>({})

  const sendeAktion = (body: Record<string, unknown>): Promise<AktionErgebnis> => {
    const anfrage = aktionsWarteschlange.current.then(async (): Promise<AktionErgebnis> => {
      try {
        const res = await fetch(`${API_BASE}/api/characters/${characterId}/ausruestung`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        })
        const data = await res.json().catch(() => null) as (AusruestungAntwort & { error?: string }) | null
        if (!res.ok) {
          return { ok: false, fehler: data?.error || `Ausrüstungs-Aktion fehlgeschlagen (HTTP ${res.status})` }
        }
        if (!data || !data.geldbeutel || !Array.isArray(data.inventar)) {
          return { ok: false, fehler: 'Ausrüstungs-Aktion lieferte keine gültigen Daten' }
        }
        return {
          ok: true,
          antwort: {
            geldbeutel: normalisiereGeldbeutel(data.geldbeutel),
            inventar: normalisiereInventar(data.inventar),
            startgeldVergeben: data.startgeldVergeben === true,
          },
        }
      } catch (err) {
        return { ok: false, fehler: `Ausrüstungs-Aktion fehlgeschlagen: ${err instanceof Error ? err.message : err}` }
      }
    })
    aktionsWarteschlange.current = anfrage
    return anfrage
  }

  /** Übernimmt Geldbeutel und Inventar aus einer erfolgreichen Aktion. */
  const uebernehmeAntwort = (antwort: AusruestungAntwort) => {
    setGeldbeutel(antwort.geldbeutel)
    setInventar(antwort.inventar)
  }

  // --- Frischer Stand beim Mounten (Reiterwechsel zeigt keine veralteten Kopien) ---
  useEffect(() => {
    let abgebrochen = false
    // Geldbeutel sperren, bis der gespeicherte Stand geladen ist (und ggf. das
    // Startgeld vergeben wurde) — siehe beutelGesperrt oben.
    setBeutelGesperrt(true)
    fetch(`${API_BASE}/api/characters/${characterId}/state`)
      .then(async r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json() as Promise<{ state: Record<string, unknown> }>
      })
      .then((data) => {
        if (abgebrochen) return
        const frisch = (data.state ?? {}) as Record<string, unknown>
        const frischerBeutel = normalisiereGeldbeutel(frisch.geldbeutel)
        setGeldbeutel(frischerBeutel)
        setInventar(normalisiereInventar(frisch.inventar))
        setRessourcenBestand(normiereRessourcenBestand((frisch.ressourcen ?? {}) as Record<string, number>))
        // Startgeld (Antwort „3a“): genau einmalig 10 Lunare. Neu erstellte
        // Charaktere haben das Flag bereits; Bestandscharaktere erhalten das
        // Startgeld beim ersten Öffnen dieses Reiters — danach nie wieder.
        if (frisch.startgeldVergeben !== true) {
          // Race-Fix (Review INT-000125): der gewährte Beutel wird beim
          // Auslösen optimistisch übernommen (dieselbe Rechnung wie server-
          // seitig, vergibStartgeld). Bis zur Antwort bleibt der Beutel
          // gesperrt — spätere manuelle Einträge bauen damit garantiert auf
          // dem gewährten Stand auf und überschreiben die 10 Lunare nicht.
          setGeldbeutel(vergibStartgeld(frischerBeutel))
          void sendeAktion({ aktion: 'startgeld' }).then((ergebnis) => {
            if (abgebrochen) return
            if (ergebnis.ok && ergebnis.antwort) {
              uebernehmeAntwort(ergebnis.antwort)
            } else {
              // Fehlgeschlagen: den optimistischen Bonus zurücknehmen, damit
              // die Anzeige dem Serverstand entspricht; das Flag bleibt
              // unvergeben und der nächste Mount versucht es erneut.
              setGeldbeutel(frischerBeutel)
              if (ergebnis.fehler) reportApiError(ergebnis.fehler)
            }
            setBeutelGesperrt(false)
          })
        } else {
          setBeutelGesperrt(false)
        }
      })
      .catch(() => {
        if (abgebrochen) return
        reportApiError('Ausrüstungsstand konnte nicht geladen werden')
        setBeutelGesperrt(false)
      })

    // Shop: Bibliothek → Items; nur Items mit eindeutig numerischem Preis sind
    // kaufbar und erscheinen in der Shop-Liste (Klärung Antwort „4a“).
    fetch(`${API_BASE}/api/library/items`)
      .then(async r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json() as Promise<{ id: string; name: string; description: string | null; config: string | null }[]>
      })
      .then((rows) => {
        if (abgebrochen) return
        const items: BibliothekItem[] = []
        for (const row of rows) {
          let cfg: Record<string, unknown> = {}
          try { cfg = row.config ? JSON.parse(row.config) : {} } catch { cfg = {} }
          const preis = parseItemPreisInLunaren(cfg.preis)
          if (preis === null) continue
          const kategorie = readItemKategorie(row.config)
          items.push({
            itemId: row.id,
            name: row.name,
            kategorie,
            waffenart: readItemWaffenart(kategorie, cfg.waffenart),
            preis,
            beschreibung: row.description ?? '',
            config: cfg,
          })
        }
        setBibliothekItems(items)
        setShopGeladen(true)
      })
      .catch(() => {
        if (!abgebrochen) reportApiError('Shop konnte nicht geladen werden')
      })

    // Regeltexte der Ressourcen für „Vermögen“/„Artefakt“.
    fetch(`${API_BASE}/api/library/resources`)
      .then(async r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json() as Promise<{ name: string; description: string | null }[]>
      })
      .then((rows) => {
        if (abgebrochen) return
        const map: Record<string, string> = {}
        for (const r of rows) {
          if (!r.description) continue
          map[r.name] = r.description
          map[r.name.toLowerCase()] = r.description
        }
        setRessourcenRegeltexteMap(map)
      })
      .catch(() => {
        if (!abgebrochen) reportApiError('Ressourcen-Regeltexte konnten nicht geladen werden')
      })

    return () => { abgebrochen = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [characterId])

  // --- Geldbeutel ---
  const geldAenderung = (feld: keyof Geldbeutel, roh: string) => {
    // Während Laden/Startgeld ist der Beutel gesperrt (Race-Fix, siehe oben);
    // die frühe Rückkehr verhindert zusätzlich jeden Schreibzugriff.
    if (beutelGesperrt) return
    // Negative und nicht numerische Eingaben werden abgewiesen (TC-AUSR-03):
    // das Feld behält seinen bisherigen Wert und es wird nichts gespeichert.
    if (!/^\d*$/.test(roh)) return
    const zahl = roh === '' ? 0 : Number.parseInt(roh, 10)
    if (!Number.isFinite(zahl) || zahl < 0) return
    const neu: Geldbeutel = feld === 'solare'
      ? { ...geldbeutel, solare: zahl }
      : feld === 'lunare'
        ? { ...geldbeutel, lunare: zahl }
        : { ...geldbeutel, telare: zahl }
    setGeldbeutel(neu)
    // Der manuelle Eintrag bleibt gespeichert (TC-AUSR-02); bei Erfolg wird die
    // Antwort NICHT übernommen — während der Anfrage kann weiter getippt
    // worden sein, der lokale Stand ist führend.
    void sendeAktion({ aktion: 'geld', ...neu }).then((ergebnis) => {
      if (!ergebnis.ok && ergebnis.fehler) reportApiError(ergebnis.fehler)
    })
  }

  // --- Shop-Filter ---
  const waehleKategorieFilter = (key: KategorieFilter) => {
    setKategorieFilter(key)
    setWaffenartFilter('alle')
  }

  const gefilterteShopItems = useMemo(() => {
    const suche = namensSuche.trim().toLowerCase()
    return bibliothekItems.filter((item) => {
      if (kategorieFilter === 'waffe' && item.kategorie !== 'nahkampfwaffe' && item.kategorie !== 'fernkampfwaffe') return false
      if (kategorieFilter === 'ruestung' && item.kategorie !== 'ruestung') return false
      if (kategorieFilter === 'schild' && item.kategorie !== 'schild') return false
      if (kategorieFilter === 'gegenstand' && item.kategorie !== 'gegenstand') return false
      // Der Waffenart-Filter erscheint erst hinter dem „Waffe“-Filter (Auftrag).
      if (kategorieFilter === 'waffe' && waffenartFilter !== 'alle' && item.waffenart !== waffenartFilter) return false
      if (suche !== '' && !item.name.toLowerCase().includes(suche)) return false
      return true
    })
  }, [bibliothekItems, kategorieFilter, waffenartFilter, namensSuche])

  // --- Shop-Mengen (Pfeil über/unter der Zahl) ---
  const shopMenge = (itemId: string) => shopMengen[itemId] ?? 1
  const aendereShopMenge = (itemId: string, delta: number) => {
    setShopMengen(prev => ({ ...prev, [itemId]: Math.max(1, (prev[itemId] ?? 1) + delta) }))
  }

  // --- Warenkorb ---
  const inWarenkorb = (item: BibliothekItem) => {
    const menge = shopMenge(item.itemId)
    setWarenkorb(prev => {
      const vorhanden = prev.find(p => p.itemId === item.itemId)
      if (vorhanden) {
        return prev.map(p => (p.itemId === item.itemId ? { ...p, menge: p.menge + menge } : p))
      }
      return [...prev, { itemId: item.itemId, name: item.name, menge, preis: item.preis }]
    })
    setKaufFehler(null)
  }

  const aendereWarenkorbMenge = (itemId: string, delta: number) => {
    setWarenkorb(prev => prev.map(p => (p.itemId === itemId ? { ...p, menge: Math.max(1, p.menge + delta) } : p)))
  }

  const entferneWarenkorbPosition = (itemId: string) => {
    setWarenkorb(prev => prev.filter(p => p.itemId !== itemId))
  }

  const warenkorbGesamtTelaren = useMemo(
    () => warenkorb.reduce((summe, p) => summe + preisInTelaren(p.preis) * p.menge, 0),
    [warenkorb],
  )

  /**
   * Shop-Button: öffnet/schließt das Shop-Fenster. Beim Schließen bleibt der
   * Warenkorb-Inhalt erhalten und steht beim erneuten Öffnen wieder bereit
   * (Zusatzregel des Auftraggebers); erst ein erfolgreicher Kauf leert ihn.
   */
  const shopUmschalten = () => {
    setShopOffen(offen => !offen)
    setKaufFehler(null)
  }

  const warenkorbKaufen = async () => {
    if (warenkorb.length === 0 || busy) return
    setBusy(true)
    try {
      const ergebnis = await sendeAktion({
        aktion: 'kaufen',
        positionen: warenkorb.map(p => ({ itemId: p.itemId, menge: p.menge })),
      })
      if (ergebnis.ok && ergebnis.antwort) {
        // Erfolgreicher Kauf: Items in den Charakter, Preis abgezogen, Shop
        // und Warenkorb geschlossen, Inventarliste wieder sichtbar.
        uebernehmeAntwort(ergebnis.antwort)
        setWarenkorb([])
        setShopOffen(false)
        setKaufFehler(null)
      } else if (ergebnis.fehler) {
        // Klare Fehlermeldung ohne Abbuchung (TC-AUSR-08) — der Server hat
        // nichts geändert; der Warenkorb bleibt zum Nachbessern bestehen.
        setKaufFehler(ergebnis.fehler)
      }
    } finally {
      setBusy(false)
    }
  }

  // --- Anlegen/Ablegen (Schieberegler, reine Markierung) ---
  const umschaltenAngelegt = (eintrag: InventarEintrag) => {
    void sendeAktion({ aktion: 'anlegen', itemId: eintrag.itemId, angelegt: !eintrag.angelegt }).then((ergebnis) => {
      if (ergebnis.ok && ergebnis.antwort) uebernehmeAntwort(ergebnis.antwort)
      else if (ergebnis.fehler) reportApiError(ergebnis.fehler)
    })
  }

  // --- Auswahl & Verkaufen ---
  const ausgewaehlterInventarEintrag = auswahl?.typ === 'inventar'
    ? inventar.find(e => e.itemId === auswahl.itemId) ?? null
    : null
  const ausgewaehltesShopItem = auswahl?.typ === 'shop'
    ? bibliothekItems.find(i => i.itemId === auswahl.itemId) ?? null
    : null

  // Angelegte Items können erst nach dem Ablegen verkauft werden (Annahme der Klärung).
  const verkaufMoeglich = ausgewaehlterInventarEintrag !== null && !ausgewaehlterInventarEintrag.angelegt

  const oeffneVerkauf = () => {
    if (!verkaufMoeglich || busy) return
    setVerkaufAnzahl('1')
    setVerkaufOffen(true)
  }

  const verkaufAnzahlWert = (() => {
    const geparst = Number.parseInt(verkaufAnzahl, 10)
    if (!Number.isFinite(geparst)) return 1
    const max = ausgewaehlterInventarEintrag?.menge ?? 1
    return Math.min(max, Math.max(1, geparst))
  })()

  const aendereVerkaufAnzahl = (roh: string) => {
    const max = ausgewaehlterInventarEintrag?.menge ?? 1
    const geparst = Number.parseInt(roh, 10)
    if (!Number.isFinite(geparst)) {
      setVerkaufAnzahl('1')
      return
    }
    setVerkaufAnzahl(String(Math.min(max, Math.max(1, geparst))))
  }

  const bestaetigeVerkauf = async () => {
    const eintrag = ausgewaehlterInventarEintrag
    if (!eintrag || busy) return
    setBusy(true)
    try {
      const ergebnis = await sendeAktion({ aktion: 'verkaufen', itemId: eintrag.itemId, menge: verkaufAnzahlWert })
      if (ergebnis.ok && ergebnis.antwort) {
        uebernehmeAntwort(ergebnis.antwort)
        setVerkaufOffen(false)
        // Ist der Eintrag dadurch ganz verschwunden, endet auch die Auswahl.
        if (!ergebnis.antwort.inventar.some(e => e.itemId === eintrag.itemId)) {
          setAuswahl(null)
        }
      } else if (ergebnis.fehler) {
        reportApiError(ergebnis.fehler)
      }
    } finally {
      setBusy(false)
    }
  }

  // Abbrechen mit Escape — wie beim Info-/Detailfenster des Bogens.
  useEffect(() => {
    if (!verkaufOffen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVerkaufOffen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [verkaufOffen])

  // --- Ressourcen „Vermögen“/„Artefakt“ mit Stufe und Regeltext ---
  const ressourcenZeilen = useMemo(() => {
    const regeltext = (name: string) =>
      ressourcenRegeltexteMap[name] ?? ressourcenRegeltexteMap[name.toLowerCase()] ?? KEIN_REGELTEXT_HINWEIS
    return (['Vermögen', 'Artefakt'] as const)
      .filter(name => name in ressourcenBestand)
      .map(name => ({ name, wert: ressourcenBestand[name], regeltext: regeltext(name) }))
  }, [ressourcenBestand, ressourcenRegeltexteMap])

  // --- Beschreibungsbereich (drittes Drittel) ---
  const beschreibungsInhalt = (() => {
    const eintrag = ausgewaehlterInventarEintrag
    if (eintrag) {
      return (
        <div style={styles.detailContent}>
          <ItemDetailAnzeige
            name={eintrag.name}
            kategorie={eintrag.kategorie}
            config={eintrag.config}
            beschreibung={eintrag.beschreibung}
          />
          <div style={styles.detailDaten}>
            <div style={styles.detailZeile}><span style={styles.detailZeileLabel}>Anzahl:</span> {eintrag.menge}</div>
            {istAusruestbareKategorie(eintrag.kategorie) && (
              <div style={styles.detailZeile}>
                <span style={styles.detailZeileLabel}>Angelegt:</span> {eintrag.angelegt ? 'Ja' : 'Nein'}
              </div>
            )}
            {eintrag.preis !== null && (
              <div style={styles.detailZeile}>
                <span style={styles.detailZeileLabel}>Einzelpreis:</span> {formatLunarenBetrag(preisInTelaren(eintrag.preis))}
              </div>
            )}
          </div>
        </div>
      )
    }
    const shopItem = ausgewaehltesShopItem
    if (shopItem) {
      return (
        <div style={styles.detailContent}>
          <ItemDetailAnzeige
            name={shopItem.name}
            kategorie={shopItem.kategorie}
            config={shopItem.config}
            beschreibung={shopItem.beschreibung}
          />
          <div style={styles.detailDaten}>
            <div style={styles.detailZeile}>
              <span style={styles.detailZeileLabel}>Preis:</span> {formatLunarenBetrag(preisInTelaren(shopItem.preis))}
            </div>
          </div>
        </div>
      )
    }
    return <div style={styles.detailPlaceholder}>Klicke ein Item an, um die Details zu lesen.</div>
  })()

  return (
    <div className="ausruestung-layout">
      {/* ---------------------------------------------------------------
          Erstes Drittel: Geldbeutel, Shop-Zugang (mit Verkaufen), Ressourcen.
          --------------------------------------------------------------- */}
      <div className="ausruestung-drittel">
        <section style={styles.karte} aria-label="Geldbeutel">
          <h3 style={styles.kartenTitel}>Geldbeutel</h3>
          <div style={styles.geldZeilen}>
            {(['solare', 'lunare', 'telare'] as const).map(feld => (
              <div key={feld} style={styles.geldZeile}>
                {/* Solare oben, dann Lunare, Telare unten (Auftrag) — je Feld
                    ein editierbares Zahlenfeld mit Label-Verknüpfung. */}
                <label htmlFor={`geldbeutel-${feld}`} style={styles.geldLabel}>{GELD_FELD_LABELS[feld]}</label>
                <input
                  id={`geldbeutel-${feld}`}
                  type="text"
                  inputMode="numeric"
                  style={styles.geldEingabe}
                  value={String(geldbeutel[feld])}
                  disabled={beutelGesperrt}
                  onChange={e => geldAenderung(feld, e.target.value)}
                />
              </div>
            ))}
          </div>
          {/* Umrechnung rein informativ (Antwort „2c“). */}
          <p style={styles.umrechnung}>1 Solare = 10 Lunare · 1 Lunare = 10 Telare</p>
        </section>

        <div style={styles.aktionZeile}>
          <button
            type="button"
            style={styles.shopBtn}
            aria-expanded={shopOffen}
            aria-controls="ausruestung-shop"
            onClick={shopUmschalten}
          >
            {shopOffen ? 'Shop schließen' : 'Shop öffnen'}
          </button>
          <button
            type="button"
            style={{ ...styles.verkaufBtn, ...(verkaufMoeglich ? {} : styles.btnAus) }}
            disabled={!verkaufMoeglich}
            onClick={oeffneVerkauf}
          >
            Verkaufen
          </button>
        </div>
        {/* Angelegte Items müssen erst abgelegt werden, bevor sie verkauft
            werden können (festgehaltene Annahme der Klärung). */}
        {ausgewaehlterInventarEintrag?.angelegt && (
          <p style={styles.hinweis}>
            „{ausgewaehlterInventarEintrag.name}“ ist angelegt und muss erst abgelegt werden, bevor es verkauft werden kann.
          </p>
        )}

        {/* Shop-Fenster: öffnet sich unter dem Shop-Button (Auftrag) und listet
            nur kaufbare Bibliotheks-Items mit Preis in Lunaren. */}
        {shopOffen && (
          <section id="ausruestung-shop" style={styles.karte} aria-label="Shop">
            <h3 style={styles.kartenTitel}>Shop</h3>
            <div role="group" aria-label="Kategorie-Filter" style={styles.filterZeile}>
              {KATEGORIE_FILTER.map(f => (
                <button
                  key={f.key}
                  type="button"
                  style={{ ...styles.filterBtn, ...(kategorieFilter === f.key ? styles.filterBtnAktiv : {}) }}
                  aria-pressed={kategorieFilter === f.key}
                  onClick={() => waehleKategorieFilter(f.key)}
                >
                  {f.label}
                </button>
              ))}
            </div>
            {kategorieFilter === 'waffe' && (
              <div role="group" aria-label="Waffenart-Filter" style={styles.filterZeile}>
                <button
                  type="button"
                  style={{ ...styles.filterBtn, ...(waffenartFilter === 'alle' ? styles.filterBtnAktiv : {}) }}
                  aria-pressed={waffenartFilter === 'alle'}
                  onClick={() => setWaffenartFilter('alle')}
                >
                  Alle Waffenarten
                </button>
                {WAFFENART_OPTIONEN.map(w => (
                  <button
                    key={w.key}
                    type="button"
                    style={{ ...styles.filterBtn, ...(waffenartFilter === w.key ? styles.filterBtnAktiv : {}) }}
                    aria-pressed={waffenartFilter === w.key}
                    onClick={() => setWaffenartFilter(w.key)}
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            )}
            <div style={styles.sucheZeile}>
              <label htmlFor="shop-suche" style={styles.geldLabel}>Namenssuche</label>
              <input
                id="shop-suche"
                type="search"
                style={styles.sucheEingabe}
                value={namensSuche}
                placeholder="Item suchen"
                onChange={e => setNamensSuche(e.target.value)}
              />
            </div>
            <ul style={styles.itemListe}>
              {gefilterteShopItems.map(item => (
                <li key={item.itemId} style={styles.itemZeile}>
                  <button
                    type="button"
                    style={styles.itemNameBtn}
                    onClick={() => setAuswahl({ typ: 'shop', itemId: item.itemId })}
                  >
                    {item.name}
                  </button>
                  <span style={styles.itemMeta}>{itemKategorieLabel(item.kategorie)}</span>
                  {/* Kosten immer in Lunaren angegeben (Auftrag). */}
                  <span style={styles.itemPreis}>{item.preis} L</span>
                  <div role="group" aria-label={`Anzahl für ${item.name}`} style={styles.mengenSteuerung}>
                    <button
                      type="button"
                      style={styles.mengenPfeil}
                      aria-label={`Anzahl für ${item.name} erhöhen`}
                      onClick={() => aendereShopMenge(item.itemId, 1)}
                    >
                      ▲
                    </button>
                    <span style={styles.mengenZahl}>{shopMenge(item.itemId)}</span>
                    <button
                      type="button"
                      style={styles.mengenPfeil}
                      aria-label={`Anzahl für ${item.name} verringern`}
                      onClick={() => aendereShopMenge(item.itemId, -1)}
                    >
                      ▼
                    </button>
                  </div>
                  <button
                    type="button"
                    style={styles.kaufenBtn}
                    aria-label={`Kaufen: ${item.name}`}
                    onClick={() => inWarenkorb(item)}
                  >
                    Kaufen
                  </button>
                </li>
              ))}
            </ul>
            {!shopGeladen && <p style={styles.hinweis}>Shop wird geladen…</p>}
            {shopGeladen && bibliothekItems.length === 0 && (
              <p style={styles.hinweis}>
                Es gibt aktuell keine kaufbaren Items in der Bibliothek — nur Items mit eindeutig numerischem Preis sind kaufbar.
              </p>
            )}
            {shopGeladen && bibliothekItems.length > 0 && gefilterteShopItems.length === 0 && (
              <p style={styles.hinweis}>Keine Items passen zu den gewählten Filtern.</p>
            )}
          </section>
        )}

        {/* Ressourcen „Vermögen“ und „Artefakt“ mit Stufe und Regeltext —
            ohne „Zuweisen“-Button und ohne Stufenänderung (A11). */}
        <section style={styles.karte} aria-label="Ressourcen">
          <h3 style={styles.kartenTitel}>Ressourcen</h3>
          {ressourcenZeilen.length === 0 && (
            <p style={styles.hinweis}>Der Charakter besitzt keine Ressourcen „Vermögen“ oder „Artefakt“.</p>
          )}
          {ressourcenZeilen.map(r => (
            <div key={r.name} style={styles.ressource}>
              <div style={styles.ressourceKopf}>
                <span style={styles.ressourceName}>{r.name}</span>
                <span style={styles.ressourceStufe}>Stufe {r.wert}</span>
              </div>
              <p style={styles.ressourceText}>{r.regeltext}</p>
            </div>
          ))}
        </section>
      </div>

      {/* ---------------------------------------------------------------
          Zweites Drittel: Inventarliste — oder der Warenkorb, solange der
          Shop offen ist (die Inventarliste kommt nach Kauf oder Schließen
          zurück, Antwort „5a“).
          --------------------------------------------------------------- */}
      <div className="ausruestung-drittel">
        {shopOffen ? (
          <section style={styles.karte} aria-label="Warenkorb">
            <h3 style={styles.kartenTitel}>Warenkorb</h3>
            <div style={styles.warenkorbGesamt}>
              Gesamtwert: <strong>{formatLunarenBetrag(warenkorbGesamtTelaren)}</strong>
            </div>
            {warenkorb.length === 0 && (
              <p style={styles.hinweis}>Der Warenkorb ist leer. Nutze im Shop den „Kaufen“-Button eines Items.</p>
            )}
            <ul style={styles.itemListe}>
              {warenkorb.map(p => (
                <li key={p.itemId} style={styles.itemZeile}>
                  <button
                    type="button"
                    style={styles.itemNameBtn}
                    onClick={() => setAuswahl({ typ: 'shop', itemId: p.itemId })}
                  >
                    {p.name}
                  </button>
                  <span style={styles.itemMeta}>{p.menge} × {p.preis} L</span>
                  <div role="group" aria-label={`Warenkorb-Anzahl für ${p.name}`} style={styles.mengenSteuerung}>
                    <button
                      type="button"
                      style={styles.mengenPfeil}
                      aria-label={`Warenkorb-Anzahl für ${p.name} erhöhen`}
                      onClick={() => aendereWarenkorbMenge(p.itemId, 1)}
                    >
                      ▲
                    </button>
                    <span style={styles.mengenZahl}>{p.menge}</span>
                    <button
                      type="button"
                      style={styles.mengenPfeil}
                      aria-label={`Warenkorb-Anzahl für ${p.name} verringern`}
                      onClick={() => aendereWarenkorbMenge(p.itemId, -1)}
                    >
                      ▼
                    </button>
                  </div>
                  <span style={styles.itemPreis}>{formatLunarenBetrag(preisInTelaren(p.preis) * p.menge)}</span>
                  <button
                    type="button"
                    style={styles.entfernenBtn}
                    aria-label={`Position entfernen: ${p.name}`}
                    onClick={() => entferneWarenkorbPosition(p.itemId)}
                  >
                    Entfernen
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              style={{ ...styles.kaufenBtnGross, ...(warenkorb.length === 0 || busy ? styles.btnAus : {}) }}
              disabled={warenkorb.length === 0 || busy}
              onClick={() => void warenkorbKaufen()}
            >
              Kaufen
            </button>
            {kaufFehler && (
              <p style={styles.fehlerMeldung} role="alert">{kaufFehler}</p>
            )}
          </section>
        ) : (
          <section style={styles.karte} aria-label="Inventar">
            <h3 style={styles.kartenTitel}>Inventar</h3>
            {inventar.length === 0 && (
              <p style={styles.hinweis}>Der Charakter besitzt noch keine Items. Öffne den Shop, um Items zu kaufen.</p>
            )}
            <ul style={styles.itemListe}>
              {inventar.map(e => (
                <li
                  key={e.itemId}
                  style={{
                    ...styles.itemZeile,
                    ...(auswahl?.typ === 'inventar' && auswahl.itemId === e.itemId ? styles.itemZeileAktiv : {}),
                  }}
                >
                  {/* Anwählen für Beschreibung (drittes Drittel) und Verkauf. */}
                  <button
                    type="button"
                    style={styles.itemNameBtn}
                    onClick={() => setAuswahl({ typ: 'inventar', itemId: e.itemId })}
                  >
                    {e.name} ×{e.menge}
                  </button>
                  <span style={styles.itemMeta}>{itemKategorieLabel(e.kategorie)}</span>
                  {istAusruestbareKategorie(e.kategorie) ? (
                    // Schieberegler Angelegt/Abgelegt — reine Markierung ohne
                    // Werteffekt und ohne Begrenzung (Antwort „6a“); der Regler
                    // gilt für das Item gesamt (Antwort „7a“).
                    <button
                      type="button"
                      role="switch"
                      aria-checked={e.angelegt}
                      aria-label={`Angelegt-Schalter: ${e.name}`}
                      style={{ ...styles.schieberegler, ...(e.angelegt ? styles.schiebereglerAn : {}) }}
                      onClick={() => umschaltenAngelegt(e)}
                    >
                      <span style={styles.schiebereglerText}>{e.angelegt ? 'Angelegt' : 'Abgelegt'}</span>
                      <span style={styles.schiebereglerKnopf} aria-hidden="true" />
                    </button>
                  ) : (
                    <span style={styles.itemMetaOhne}>—</span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* ---------------------------------------------------------------
          Drittes Drittel: Beschreibung des ausgewählten Inventar- oder
          Shop-Items, konsistent zum Detailmuster der Bibliothek (A10).
          INT-000126: Die Spalte klebt beim vertikalen Scrollen sticky
          unterhalb der Balken (CSS-Klasse .ausruestung-detail-slot), damit
          die Beschreibung eines unten angeklickten Items ohne Zurück-
          scrollen lesbar bleibt.
          --------------------------------------------------------------- */}
      <div className="ausruestung-drittel ausruestung-detail-slot">
        {/* .ausruestung-beschreibung-karte begrenzt die Kartenhöhe auf den
            Viewport (Innen-Scroll bei sehr langen Beschreibungen), damit die
            Karte beim Sticky vollständig sichtbar bleibt. */}
        <section
          style={styles.karte}
          className="ausruestung-beschreibung-karte"
          aria-label="Beschreibung"
        >
          <h3 style={styles.kartenTitel}>Beschreibung</h3>
          {beschreibungsInhalt}
        </section>
      </div>

      {/* Verkaufs-Abfrage: Stückzahl (max. Besitzstand) vor dem Verkauf (A9). */}
      {verkaufOffen && ausgewaehlterInventarEintrag && (
        <div style={styles.modalOverlay} onClick={() => setVerkaufOffen(false)}>
          <div
            style={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-label={`Verkaufen: ${ausgewaehlterInventarEintrag.name}`}
            onClick={e => e.stopPropagation()}
          >
            <h3 style={styles.modalTitel}>Verkaufen: {ausgewaehlterInventarEintrag.name}</h3>
            <p style={styles.modalText}>
              Wie viele Stück von „{ausgewaehlterInventarEintrag.name}“ (×{ausgewaehlterInventarEintrag.menge}) sollen verkauft werden?
            </p>
            <div style={styles.verkaufZeile}>
              <label htmlFor="verkauf-anzahl" style={styles.geldLabel}>Anzahl</label>
              <input
                id="verkauf-anzahl"
                type="number"
                min={1}
                max={ausgewaehlterInventarEintrag.menge}
                step={1}
                style={styles.geldEingabe}
                value={verkaufAnzahl}
                onChange={e => aendereVerkaufAnzahl(e.target.value)}
              />
            </div>
            <p style={styles.hinweis}>
              {ausgewaehlterInventarEintrag.preis !== null ? (
                <>
                  Erlös: {ausgewaehlterInventarEintrag.preis} L pro Stück · gesamt{' '}
                  {formatLunarenBetrag(preisInTelaren(ausgewaehlterInventarEintrag.preis) * verkaufAnzahlWert)} (gebucht in Lunaren)
                </>
              ) : (
                'Für dieses Item ist kein Kaufpreis hinterlegt.'
              )}
            </p>
            <div style={styles.modalAktionen}>
              <button type="button" style={styles.modalAbbrechen} onClick={() => setVerkaufOffen(false)}>
                Abbrechen
              </button>
              <button type="button" style={styles.verkaufBtn} disabled={busy} onClick={() => void bestaetigeVerkauf()}>
                Verkaufen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/**
 * Detailanzeige eines Items im Stil des Bibliothek-Detailbereichs
 * (Bibliothek → Items) — für den Beschreibungsbereich des Ausrüstungs-
 * Reiters. Grundlage ist der config-Schnappschuss des Items.
 */
function ItemDetailAnzeige({
  name,
  kategorie,
  config,
  beschreibung,
}: {
  name: string
  kategorie: string
  config: Record<string, unknown>
  beschreibung: string
}) {
  const kategorieDef = itemKategorieDefinition(kategorie)
  const attribute = readItemAttributeKeysInSpeicherReihenfolge(config.attribute)
  const mindestattribute = readItemMindestattribute(config.mindestattribute)
  const komplexitaetsStufe = readItemKomplexitaetsStufe(config.komplexitaet)
  const komplexitaetAnleitung = config.komplexitaetAnleitung === true
  const merkmalAuswahl = readItemMerkmalAuswahl(config.merkmale)
  const merkmalStufen = readItemMerkmalStufenAngezeigt(config.merkmalStufen, config.merkmalTexte)
  const merkmalDefs = itemMerkmale(kategorie)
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
  const waffenartAnzeige = itemWaffenartLabel(kategorie, config.waffenart)

  return (
    <div>
      <h4 style={styles.detailName}>{name}</h4>
      <div style={styles.detailMeta}>
        {kategorieDef.label}
        {typeof config.verfuegbarkeit === 'string' && config.verfuegbarkeit !== '' &&
          ` · Verfügbarkeit: ${itemVerfuegbarkeitLabel(config.verfuegbarkeit)}`}
      </div>
      {itemParameterFelder(kategorie).map(feld => {
        // Komplexität aus dem Stufen-Panel anzeigen (Stufe und ggf. „+ Anleitung“).
        if (feld.stufenPanel) {
          return komplexitaetAnzeige ? (
            <div key={feld.key} style={styles.detailZeile}>
              <span style={styles.detailZeileLabel}>{feld.label}:</span> {komplexitaetAnzeige}
            </div>
          ) : null
        }
        const value = config[feld.key]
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
          <span style={styles.detailZeileLabel}>Merkmale:</span> {merkmaleAnzeige.join(', ')}
        </div>
      )}
      <div style={styles.detailDesc}>{beschreibung || 'Keine Beschreibung vorhanden.'}</div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  // Kartenstil wie die Sections des Bogens.
  karte: {
    background: 'var(--bg-primary)',
    border: '1px solid var(--border)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  kartenTitel: {
    fontSize: 14,
    fontWeight: 600,
    color: 'var(--accent)',
    borderBottom: '1px solid var(--border)',
    paddingBottom: 6,
    marginTop: 0,
    marginBottom: 10,
  },
  // Geldbeutel: Felder untereinander (Solare oben, Lunare, Telare unten).
  geldZeilen: { display: 'flex', flexDirection: 'column', gap: 8 },
  geldZeile: { display: 'flex', alignItems: 'center', gap: 10 },
  geldLabel: {
    fontSize: 14,
    fontWeight: 600,
    color: 'var(--text-primary)',
    flex: '0 0 72px',
  },
  geldEingabe: {
    width: 96,
    padding: '6px 10px',
    fontSize: 14,
    background: 'var(--bg-secondary)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border)',
    borderRadius: 6,
  },
  umrechnung: {
    fontSize: 12,
    color: 'var(--text-secondary)',
    margin: '10px 0 0',
  },
  aktionZeile: { display: 'flex', gap: 10, marginBottom: 12 },
  shopBtn: {
    flex: 1,
    padding: '8px 14px',
    fontSize: 13,
    fontWeight: 600,
    background: 'var(--accent)',
    color: 'var(--text-on-accent)',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
  },
  verkaufBtn: {
    flex: 1,
    padding: '8px 14px',
    fontSize: 13,
    fontWeight: 600,
    background: 'var(--success)',
    color: 'var(--text-on-success)',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
  },
  btnAus: { opacity: 0.4, cursor: 'not-allowed' },
  hinweis: { fontSize: 12, color: 'var(--text-secondary)', margin: '0 0 12px' },
  // Shop-Filter (Panel-Auswahl im Stil der Bibliotheksmasken).
  filterZeile: { display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 },
  filterBtn: {
    padding: '4px 10px',
    fontSize: 12,
    fontWeight: 600,
    background: 'var(--bg-secondary)',
    color: 'var(--text-secondary)',
    border: '1px solid var(--border)',
    borderRadius: 6,
    cursor: 'pointer',
  },
  filterBtnAktiv: {
    background: 'var(--accent)',
    color: 'var(--text-on-accent)',
    borderColor: 'var(--accent)',
  },
  sucheZeile: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 },
  sucheEingabe: {
    flex: 1,
    padding: '6px 10px',
    fontSize: 13,
    background: 'var(--bg-secondary)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border)',
    borderRadius: 6,
  },
  itemListe: { listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 6 },
  itemZeile: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
    padding: '6px 8px',
    border: '1px solid var(--border)',
    borderRadius: 8,
    background: 'var(--bg-secondary)',
  },
  itemZeileAktiv: { borderColor: 'var(--accent)', borderWidth: 2 },
  itemNameBtn: {
    background: 'transparent',
    border: 'none',
    color: 'var(--text-primary)',
    fontWeight: 600,
    fontSize: 14,
    cursor: 'pointer',
    padding: 0,
    textAlign: 'left',
  },
  itemMeta: { fontSize: 12, color: 'var(--text-secondary)', marginLeft: 'auto' },
  itemMetaOhne: { fontSize: 12, color: 'var(--text-tertiary)', marginLeft: 'auto', marginRight: 12 },
  itemPreis: { fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', whiteSpace: 'nowrap' },
  mengenSteuerung: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 1,
  },
  mengenPfeil: {
    background: 'var(--bg-primary)',
    border: '1px solid var(--border)',
    borderRadius: 4,
    color: 'var(--text-primary)',
    fontSize: 10,
    lineHeight: '14px',
    width: 24,
    cursor: 'pointer',
    padding: 0,
  },
  mengenZahl: {
    fontSize: 14,
    fontWeight: 700,
    color: 'var(--text-primary)',
    minWidth: 24,
    textAlign: 'center',
  },
  kaufenBtn: {
    padding: '6px 12px',
    fontSize: 12,
    fontWeight: 600,
    background: 'var(--accent)',
    color: 'var(--text-on-accent)',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  },
  kaufenBtnGross: {
    padding: '8px 14px',
    fontSize: 13,
    fontWeight: 600,
    background: 'var(--accent)',
    color: 'var(--text-on-accent)',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    marginTop: 10,
  },
  entfernenBtn: {
    padding: '4px 10px',
    fontSize: 12,
    background: 'transparent',
    color: 'var(--danger)',
    border: '1px solid var(--danger)',
    borderRadius: 6,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  },
  warenkorbGesamt: {
    fontSize: 14,
    color: 'var(--text-primary)',
    background: 'var(--bg-secondary)',
    border: '1px solid var(--border)',
    borderRadius: 6,
    padding: '8px 12px',
    marginBottom: 10,
  },
  fehlerMeldung: {
    fontSize: 13,
    color: 'var(--danger)',
    background: 'var(--bg-error)',
    border: '1px solid var(--danger)',
    borderRadius: 6,
    padding: '8px 12px',
    marginTop: 10,
    margin: '10px 0 0',
  },
  // Schieberegler Angelegt/Abgelegt (Rolle switch).
  schieberegler: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '3px 8px 3px 4px',
    fontSize: 11,
    fontWeight: 600,
    background: 'var(--bg-primary)',
    color: 'var(--text-secondary)',
    border: '1px solid var(--border)',
    borderRadius: 999,
    cursor: 'pointer',
    marginLeft: 'auto',
    whiteSpace: 'nowrap',
  },
  schiebereglerAn: {
    background: 'var(--accent)',
    color: 'var(--text-on-accent)',
    borderColor: 'var(--accent)',
  },
  schiebereglerText: { fontSize: 11 },
  schiebereglerKnopf: {
    width: 12,
    height: 12,
    borderRadius: 999,
    background: 'var(--bg-primary)',
    border: '1px solid var(--border)',
    flexShrink: 0,
  },
  // Ressourcen (Vermögen/Artefakt) mit Stufe und Regeltext.
  ressource: {
    borderTop: '1px solid var(--border)',
    paddingTop: 8,
    marginTop: 8,
  },
  ressourceKopf: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 },
  ressourceName: { fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' },
  ressourceStufe: { fontSize: 13, fontWeight: 700, color: 'var(--accent)', whiteSpace: 'nowrap' },
  ressourceText: { fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5, margin: '4px 0 0' },
  // Beschreibungsbereich (drittes Drittel) — Muster wie Bibliothek → Items.
  detailContent: { display: 'flex', flexDirection: 'column', gap: 8 },
  detailName: { fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', margin: 0 },
  detailMeta: { fontSize: 12, color: 'var(--text-secondary)', fontWeight: 500 },
  detailZeile: { fontSize: 13, color: 'var(--text-primary)', lineHeight: 1.6 },
  detailZeileLabel: { fontWeight: 600, color: 'var(--text-secondary)' },
  detailDesc: {
    fontSize: 13,
    color: 'var(--text-primary)',
    lineHeight: 1.6,
    whiteSpace: 'pre-wrap',
  },
  detailDaten: {
    borderTop: '1px dashed var(--border)',
    paddingTop: 8,
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  detailPlaceholder: {
    color: 'var(--text-tertiary)',
    fontSize: 13,
    fontStyle: 'italic',
    textAlign: 'center',
    padding: 24,
  },
  // Verkaufs-Abfrage (Dialog) — Muster wie die Löschen-Bestätigung.
  modalOverlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  modal: {
    background: 'var(--bg-primary)',
    border: '1px solid var(--border)',
    borderRadius: 12,
    padding: 24,
    maxWidth: 420,
    width: '90%',
  },
  modalTitel: { fontSize: 16, fontWeight: 600, color: 'var(--text-primary)', margin: '0 0 8px' },
  modalText: { fontSize: 13, color: 'var(--text-secondary)', margin: '0 0 14px' },
  verkaufZeile: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 },
  modalAktionen: { display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 14 },
  modalAbbrechen: {
    background: 'transparent',
    border: '1px solid var(--border)',
    color: 'var(--text-primary)',
    borderRadius: 6,
    padding: '8px 16px',
    cursor: 'pointer',
    fontSize: 13,
  },
}
