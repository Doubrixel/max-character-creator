# Technische Dokumentation

Diese Datei bündelt die technische Dokumentation der Charaktererstellung von
„Max Character Creator" und beschreibt ausschließlich implementiertes und
geprüftes Verhalten. Anwendersicht: [`anwenderhandbuch.md`](anwenderhandbuch.md).
Kurzeinstieg: [`../README.md`](../README.md).

Inhalt:

- Entweder/Oder-Wahl der Kulturalternativen (INT-000016 / SF-000009)
- Testmodus „Zufällig ausfüllen" (INT-000018 / SF-000010)
- Geschwindigkeit (GES = GK + GE) als abgeleiteter Wert (INT-000019 / SF-000011)
- Passive Attribut-/Wert-Boni für Meisterschaften und Vorteile (INT-000020 / SF-000012)
- Bonus-Eingabefelder nur mit Kürzeln beschriften (INT-000021)
- Passive Boni bereits im Attribut-Schritt sichtbar (INT-000022)
- Mehrfach wählbare Vorteile und Meisterschaften (INT-000023 / SF-000014)
- Kostenabzug bei wiederholter Auswahl mehrfach wählbare Stärken im Creation-Punkteschritt (INT-000027 / SF-000014)
- 1-Punkt-Budget für Stärken in „5. Kindheit" (INT-000028 / SF-000014)
- Charakterweite, über alle Creation-Schritte kumulierte Auswahl-Obergrenze für mehrfach wählbare Stärken (INT-000030 / SF-000014)
- Charakterweite Sperre nicht mehrfach wählbare Stärken: nur einmal pro Charakter, in Folge-Schritten nicht mehr angeboten (INT-000031 / SF-000014)
- Anordnung der Bonus-Eingabefelder im Passiv-Bonus-Editor (INT-000032 / SF-000014)
- Attributschema: 10 Attribute, Wert + Modifikator, HIN = Hingabe (INT-000087 / SF-000027)
- Talentanzeige mit Attributpaaren (Option A) und Korrektur der Bibliotheks-Zuordnung aller Nicht-Kampftalente (INT-000088 / SF-000027)
- Einheitlicher Chronik-Charakterbogen mit Talenten ab Wert 0 und Klick-Info-Fenster (INT-000089 / SF-000027)
- Chronik-Bogen im 3-Spalten-Layout: Identität im Kopffeld, Sticky-Balken für Attribute/abgeleitete Werte, balancierte Talentverteilung (INT-000095 / SF-000027)
- Chronik-Bogen: festes rechtes Drittel für das Infofenster, Rassen-Vorteile/-Nachteile über den Stärken, alle Bogenelemente anklickbar (INT-000096 / SF-000027)
- Kampffertigkeiten ohne Attributpaare in Chronik-Bogen, Erstellung und Bibliothek (INT-000097 / SF-000027)
- Chronik-Bogen in voller Breite: Info-/Detailfenster im rechten Bildschirmdrittel (INT-000101 / SF-000027)
- Genau eine Meisterschaft je Fertigkeit im Schritt „9. Meisterschaften" (INT-000090 / SF-000028)
- Schritt „9. Meisterschaften": Auswahl bleibt im Auswahlfeld — Umwählen per erneutem Öffnen statt Chip mit Entfernen-Kreuz (INT-000102 / SF-000028)
- Bibliotheksreiter „Statblöcke“ → „Bestiarium“: reine Label-Umbenennung, interne Keys unverändert (INT-000103 / SF-000032)
- Bibliotheksreiter „Regeln“: Nachschlagewerk mit Panelansicht, Suchfeld und Einträgen aus Titel + Regeltext (INT-000104 / SF-000032)
- Bibliotheksreiter „Items“: Anlegen nach 5 Kategorien mit kategoriespezifischen Parametern, Merkmale-/Attribut-Panels und Bestandsmigration auf „Gegenstand“ (INT-000105 / SF-000032)
- Bibliothek → Items: „Attribute“ als reine Ankreuzfelder (ohne Textfelder), „Komplexität“ als Stufen-Panel mit unabhängigem „Anleitung“-Zusatz und Merkmale-Raster (etwa 5 pro Zeile) mit Instanz-Textfeldern bei *-Merkmalen (INT-000106 / SF-000032)
- Bibliothek → Items: „Attribute“ mit demselben Panel-Raster wie „Mindestattribute“, *-Merkmale als normale Checkbox mit Stufenfeld hinter der Checkbox statt Instanz-Chips, Speicherformat `merkmale`-Array + `merkmalStufen` (INT-000107 / SF-000032)
- Bibliothek → Items: 5er-Raster für die Attribut-Panels, fixer Zeilenabstand im Merkmale-Raster (reservierter Stufenfeld-Platz, keine Layout-Verschiebung), Kategorie-Karten als echte Buttons — alleinige Kategorie-Einträge sind klickbar (INT-000108 / SF-000032)
- Bibliothek → Items: Stufenfeld der *-Merkmale rechts neben dem Merkmal, Eingabe auf die Ziffern 1–5 beschränkt, Umwandlung in eine römische Ziffer (INT-000109 / SF-000032)
- Bibliothek → Items: Pflicht-Panel „Waffenart“ unter der Kategorie für Nah- und Fernkampfwaffen (reine Zusatzangabe), Anzeige in Listenkarte und Detailbereich, Speicherformat `waffenart` (INT-000110 / SF-000032)
- Bibliothek → Items: optionales, mehrzeiliges Beschreibungsfeld als letztes Formularfeld, Anzeige nur im Detailbereich (INT-000111 / SF-000032)
- Bibliothek → Items: Import aus Datei mit Block-Parser, Feldzuordnung je Kategorie und Ergebnismeldungen (INT-000112 / SF-000033)
- Bibliothek → Items: Markierung unvollständiger Einträge mit Haken „Nachbearbeitet“ (INT-000113 / SF-000033)
- Bibliothek → Items: Import toleriert Markdown-Fettformatierung (`**`-Stripping vor Block-Erkennung und Feldzuordnung), „–“/“-“ als keine Angabe in wörtlichen Parameterfeldern (INT-000115 / SF-000033)
- Bibliothek → Items: Haken „Nachbearbeitet“ prüft beim Setzen erneut die Vollständigkeit; weiterhin unvollständige Einträge bleiben markiert, bestehende Markierungen überstehen Formular-Speichern (INT-000116 / SF-000033)
- Ressourcen: Umbenennung (Vermögen, Ansehen, Zuflucht, Mentor), neue Ressource „Stand" und acht Bibliothekseinträge (INT-000117 / SF-000034)
- Ausrüstungs-Reiter in der Chronik: Geldbeutel, Shop/Warenkorb, Inventar mit Anlegen/Ablegen und Verkauf (INT-000125 / SF-000035)

---

## Entweder/Oder-Wahl der Kulturalternativen (INT-000016 / SF-000009)

Ziel-Ticket INT-000016 (SF-000009): Im Schritt „Kultur" der Charaktererstellung wählt
man je Entweder/Oder-Gruppe genau eine der beiden gleichwertigen Seiten; der Charakter
erhält genau die Einträge der gewählten Seite.
Stand: 25.11.2026. Dokumentiert ist ausschließlich das implementierte und QA-geprüfte
Verhalten (PR #4, gemergt 25.11.2026; automatisierte Tests grün seit 25.11.2026
14:59 UTC; QA-Testfälle TC-KULT-ALT-01 bis TC-KULT-ALT-09 bestanden).
Datenmodell und Gruppen stammen aus dem Vorgänger INT-000015:
[`KULTUREDITOR-REGELN.md`](KULTUREDITOR-REGELN.md). Anwendersicht:
[`anwenderhandbuch.md`](anwenderhandbuch.md).

### Zweck und Geltungsbereich

| Regel | Umsetzung im Schritt „Kultur" |
|---|---|
| R1 | Für die gewählte Kultur werden alle Entweder/Oder-Gruppen angezeigt; je Gruppe stehen beide Seiten inkl. aller Einträge und Werte zur Auswahl (AK2.1). |
| R2 | Je Gruppe wird genau eine Seite gewählt; die Einträge der gewählten Seite werden dem Charakter zugewiesen, die der Alternativseite nicht (AK2.2). Mehrere Gruppen sind unabhängig wählbar (AK2.3). |
| R3 | Die Wahl ist wertneutral: Die Gleichwertigkeit ist beim Speichern der Kultur geprüft worden (R4 des Vorgängertickets); die Erstellung führt keine zusätzliche Werteberechnung durch. |
| R4 | Kulturen ohne Alternativgruppen verhalten sich unverändert: keine Auswahlelemente, keine neuen Pflichtfelder (AK2.5). |

Nicht im Umfang: Editor-Änderungen (Vorgängerticket INT-000015), Migration bestehender
Charaktere (Annahme A3: fertig erstellte Charaktere bleiben unverändert).

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `shared/src/kulturWahl.ts` | Reine Funktionslogik der Wahl (siehe unten). |
| `frontend/src/components/creation/KulturSelectStep.tsx` | UI: Kulturkarten, Detailbereich mit Abschnitten, Entweder/Oder-Gruppen mit Seiten-Buttons, Wahlpflicht-Gating des „Weiter"-Buttons. |
| `shared/src/steps.ts` | `KulturDelta` mit neuem optionalem Feld `alternativWahl`. |
| `shared/src/reducers.ts` (`kulturReducer`) | Unverändert; weist die Einträge der wirksamen Config wie feste Einträge zu (AK2.4: keine zweite Zuweisungslogik). |
| `backend/src/cultures/kultur-wahl.test.ts` | Funktionale Tests (siehe „Prüfungen"). |

#### Reine Funktionen (`shared/src/kulturWahl.ts`)

- `AlternativWahl = Partial<Record<number, 0 | 1>>` – gewählte Seite je Gruppenindex
  (0 = „Seite 1", 1 = „Seite 2"); Gruppen ohne Eintrag sind ungewählt.
- `leseAlternativWahl(wert)` – tolerantes Lesen aus Step-Daten: String-Schlüssel nach
  einem JSON-Round-Trip werden akzeptiert, unbekannte Schlüssel/Werte verworfen.
  Wirft nie – unlesbare Daten bedeuten „keine Wahl getroffen".
- `istWahlVollstaendig(regeln, wahl)` – Wahlpflicht (Annahme A1): jede Gruppe hat
  Seite 0 oder 1 gewählt; Kulturen ohne Gruppen sind ohne Wahl vollständig (AK2.5).
- `wirksameKulturConfig(config, wahl)` – materialisiert die Wahl in die Config:
  Die Einträge der gewählten Seiten werden als normale Abschnittseinträge
  (Speicherformat des Editors: `punkte` für Talente, `anzahl` für Stärken) hinter die
  festen Einträge geschrieben; `alternativen` entfällt; übrige Config-Felder (z. B.
  `gaengigFuer`) bleiben unverändert. Kultur ohne Gruppen: unveränderte, geparste
  Config. Unlesbare Config (defektes JSON): `null` – der Schritt speichert dann wie
  bisher `kulturConfig: null`.

#### UI (`KulturSelectStep.tsx`)

- Gruppen werden mit `parseKulturRegeln` gelesen – dieselbe tolerante Parsung wie im
  Bibliotheks-Editor; nur sichtbar bei `alternativen.length > 0`.
- Je Gruppe ein `fieldset` mit zwei nativen Buttons („Seite 1"/„Seite 2"); die Buttons
  listen alle Einträge mit Werten, tragen `aria-pressed`, die ✓-Markierung und eine
  Akzent-Hervorhebung der gewählten Seite – per Tastatur (Tab/Leertaste/Eingabe)
  bedienbar (AK2.6).
- Kulturwechsel setzt die Wahl ohne Vorbelegung zurück; erneuter Klick auf die
  bereits gewählte Karte ist ein No-Op und erhält die getroffene Wahl.
- Beim erneuten Betreten des Schritts wird die Wahl aus dem Step-Delta
  (`alternativWahl`) wiederhergestellt.
- „Weiter" ist aktiv, sobald eine Kultur gewählt ist **und** `istWahlVollstaendig`
  gilt (`onValid(selectedId !== null && wahlVollstaendig)`).

### Datenfluss

1. `GET /api/library/cultures` liefert die Kulturen (Config als JSON-String); gefiltert
   wird nach `gaengigFuer` der im Schritt „Rasse" gewählten Rasse.
2. Wahl einer Seite: `seiteWaehlen` aktualisiert `wahl` und schreibt über
   `schreibeKulturDelta` das Step-Delta `kultur` mit
   `kulturConfig = wirksameKulturConfig(config, wahl)` und `alternativWahl = wahl`.
3. Der `kulturReducer` (innerhalb `recalculateStats`) liest die wirksame Config und
   weist die Einträge der gewählten Seiten über denselben Codepfad zu wie feste
   Einträge: Talentpunkte je gesetzter `id` (`punkte > 0`), höchstens eine Stärke über
   `gewaehrteStaerken` (`anzahl > 0`). Die Anzeige ab Schritt „5. Kindheit" und der
   Charakterbogen beruhen darauf.
4. Abschluss: `POST /api/characters` → `buildFinalCharacter` berechnet den Endzustand;
   `characters.state` speichert ihn als JSON, die Step-Deltas (inkl. `alternativWahl`)
   landen je Schritt in `characterSteps.delta`.

### Validierung

- **Kulturseitig (Bibliothek):** `validateKultur` beim Speichern (Backend
  `backend/src/routes/library.ts`): Limits R1/R2, Gleichwertigkeit R4,
  Ergebnis-Stabilität R5 – jede vollständige Seitenwahl ergibt eine gültige Kultur.
  Die Erstellung verlässt sich darauf und prüft keine Werte nach (R3).
- **Erstellungsseitig:** Nur die Vollständigkeit der Wahl (`istWahlVollstaendig`) als
  Gültigkeitsurteil des Schritts für den „Weiter"-Button.

### Fehlerverhalten

- Tolerantes Parsen wirft nie: Defekte Config → `wirksameKulturConfig` = `null`
  (Delta speichert `kulturConfig: null` wie bisher); defekte Wahl-Daten → `{}`.
- Unvollständige Wahl: Die wirksame Config gewährt keine Einträge ungewählter Gruppen;
  der „Weiter"-Button bleibt in diesem Zustand gesperrt (A1), der Schritt kann also
  nicht verlassen werden.
- Seitenwechsel ersetzt die Entscheidung je Gruppe – beide Seiten derselben Gruppe
  werden nie gleichzeitig zugewiesen (R2, QA TC-KULT-ALT-07).

### Persistenz

- Step-Delta `kultur`: `kulturId`, `kulturName`, `kulturDescription`, `kulturConfig`
  (wirksame Config) und `alternativWahl` (optional).
- `alternativWahl` ist optional und damit rückwärtskompatibel: Step-Deltas ohne das
  Feld bleiben lesbar („keine Wahl" ist nur bei Kulturen mit Gruppen relevant, und
  solche Kulturen blockieren den Schritt bis zur vollständigen Wahl).
- Bereits fertig erstellte Charaktere werden nicht verändert (Annahme A3).

### Sicherheitsgrenzen

- Keine neuen Endpunkte; die Wahl läuft über die bestehenden Bibliotheks- und
  Charakter-Routen.
- Die Gleichwertigkeit der Seiten wird serverseitig beim Speichern der Kultur erzwungen
  (`validateKultur` in `POST`/`PATCH /api/library/cultures`) – auch umgangene
  UI-Pfade können keine ungleichwertige Kultur ablegen.
- Tolerantes, niemals werfendes Parsing (`leseAlternativWahl`,
  `wirksameKulturConfig`) verhindert Crashes durch defekte oder manipulierte Daten;
  unbekannte Schlüssel/Werte werden verworfen statt angewendet.
- Keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- Funktionale Tests: `backend/src/cultures/kultur-wahl.test.ts` – deckt TC-KULT-ALT-01
  bis -09 auf Funktionsebene ab, inkl. Reducer-Integration (AK2.2/AK2.4),
  Altbestandstoleranz (echte Arrays statt JSON-Strings), bereichsübergreifender Gruppen
  (K2b) und R5-Ergebnisstabilität.
- Projektprüfungen: `npm test`, `npm run typecheck --workspace=backend`,
  `npm run build --workspace=frontend` – grün (automatisierte Tests seit
  25.11.2026 14:59 UTC).
- Manuelle QA: TC-KULT-ALT-01 bis -09 am 25.11.2026 vollständig bestanden (Anzeige und
  Zuweisung beider Seiten inkl. Wechsel, zwei unabhängige Gruppen gleichzeitig, fester
  Eintrag zusätzlich zur Gruppe, Tastaturbedienbarkeit, Negativprüfungen „nur eine
  Seite je Gruppe" und „Weiter erst nach vollständiger Wahl").
- Das Frontend besitzt keine Unit-Test-Infrastruktur; die UI-Abnahme erfolgt über die
  manuellen Testfälle.

---

## Testmodus „Zufällig ausfüllen" (INT-000018 / SF-000010)

Ziel: Das Durchklicken der Charaktererstellung für Tests beschleunigen. Auf jedem
Schritt des Wizards kann der Button „Zufällig ausfüllen" alle Felder **des aktuellen
Schritts** mit zufälligen, gültigen Werten (synthetische Daten) belegen, sodass nur
noch „Weiter" geklickt werden muss. Der Testmodus ist ausschließlich aktiv, wenn die
Umgebungsvariable `SYSTEM=TEST` im laufenden System gesetzt ist. Ohne die Variable
verhält sich die Anwendung unverändert; es gibt bewusst keinen clientseitigen Schalter.

Nicht im Umfang: Änderungen an Validierungsregeln, automatisches Durchlaufen aller
Schritte mit einem Klick, Persistenz von Testdaten über den normalen Flow hinaus,
weitere Test-Hilfsmittel über den Button hinaus.

### Gate und Datenfluss

1. Das Backend liest den Flag **serverseitig zum Request-Zeitpunkt** in
   `GET /api/config` (`backend/src/index.ts`): `{"testMode":true}` genau dann, wenn
   `process.env.SYSTEM === 'TEST'`. Abweichende Werte und eine fehlende Variable
   ergeben `{"testMode":false}`. Query-Parameter, Header und Client-Zustand können
   den Wert nicht beeinflussen.
2. `TestModeProvider` (`frontend/src/context/TestModeContext.tsx`) ruft `/api/config`
   einmal beim Start ab und setzt `testMode` ausschließlich aus der Antwort
   (`data.testMode === true`); bei Ladefehlern bleibt der Wert `false`. Der Flag ist
   Frontend-Status, aber nicht clientseitig umschaltbar.
3. `CreationView` rendert den Button nur bei `testMode` – in der Nav-Leiste links
   neben „Zurück", mit gestricheltem Rahmen und eigenem Tooltip, klar getrennt vom
   „Weiter"-Button. Der Klick ruft die in `stepFillRef` registrierte Füllfunktion des
   **aktuell sichtbaren** Schritts auf.
4. Jeder der zehn Schritte registriert seine Füllfunktion über `useStepFill`. Die
   Registrierung wird bei jedem Render aktualisiert, damit sie die aktuellen
   Komponenten-Werte und geladenen Bibliotheksdaten sieht; bei `testMode === false`
   bleibt sie wirkungslos (`stepFillRef.current = null`). Ist `ready === false`
   (Daten laden noch), wird ein Klick vorgemerkt und nach dem Laden nachgeholt.
5. Die Füllfunktion schreibt die Werte über `updateStepDelta` in die Step-Deltas –
   denselben Weg wie eine manuelle Eingabe. Die bestehende Schrittvalidierung
   (`onValid`) entscheidet unverändert, ob „Weiter" aktiv ist.

**Deployment des Gates:**

- Docker Compose reicht die Host-Variable als `SYSTEM=${SYSTEM:-}` an den Container
  weiter (`docker-compose.yml`); ohne Angabe bleibt sie leer → `testMode:false`.
- Native systemd-Installation: `ops/mcc-release-env.sh` schreibt die release-lokale
  `.release.env` ausschließlich aus der Aufruf-Umgebung – die Zeile `SYSTEM=TEST` nur
  beim exakten Wert `TEST` – mit Modus `0640` und `root:<APP_GROUP>`. Der Dienst liest
  die Datei per `EnvironmentFile` (`ops/systemd/max-character-creator.service`).
- Beim Re-Deploy desselben Commits verwendet `ops/deploy-commit.sh` die Aktion
  `refresh`: Sie schreibt `.release.env` neu und führt `systemctl restart` aus. Ein
  reines `start` wäre bei bereits aktivem Dienst ein No-op und ließe den alten Wert
  im laufenden Node-Prozess; erst der Neustart macht die geänderte Variable wirksam.
  Ein Timer-Update ohne `SYSTEM` entfernt die Zeile und setzt das Flag damit auch im
  laufenden Prozess zurück. Der Health-Check prüft zusätzlich `/api/config`.

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `backend/src/index.ts` | `GET /api/config` liefert `testMode` aus `process.env.SYSTEM === 'TEST'`; `/api/health` bleibt unverändert. |
| `frontend/src/context/TestModeContext.tsx` | `TestModeProvider` (Flag-Fetch), `useTestMode`, `useStepFill` (Registrierung der Füllfunktion des aktuellen Schritts inkl. `ready`/Pending-Logik). |
| `frontend/src/components/CreationView.tsx` | Button „Zufällig ausfüllen" nur bei `testMode`; ruft `stepFillRef.current()`; Navigation „Zurück"/„Weiter" unverändert. |
| `frontend/src/testmode/random.ts` | `pickRandom`, `shuffled`, `distributePoints` (Punkte exakt, mit Obergrenzen und Sicherheitsgrenze) und `pickExactCostSubset` (Stärken mit exakten Kosten, deterministischer Fallback). |
| `frontend/src/components/creation/*.tsx` | Je Schritt eine `fillRandomly`-Funktion via `useStepFill`; schreibt Step-Deltas wie manuelle Eingaben. |
| `backend/src/config.test.ts` | Automatisierte Prüfung von Gate, Client-Unschaltbarkeit, Compose-Weitergabe und Re-Deploy (Aktivieren/Zurücksetzen). |
| `docker-compose.yml`, `ops/mcc-release-env.sh`, `ops/deploy-commit.sh`, `ops/systemd/max-character-creator.service` | Weitergabe und Persistenz von `SYSTEM` sowie Neustart des Dienstes bei Änderung. |

### Zufallsfüllung je Schritt

Die Reihenfolge entspricht `STEP_ORDER` in `shared/src/steps.ts`. Jede Füllung setzt
ausschließlich den aktuellen Schritt; spätere Schritte bleiben ungesetzt, bis ihr
eigener Button betätigt wird.

| Schritt | Zufallsfüllung | Gültigkeitsurteil des Schritts |
|---|---|---|
| 1. Schicksal (`SchicksalStep`) | Zufällige Schicksalskarte. | Eine Karte gewählt. |
| 2. Rasse (`RasseStep`) | Zufällige geladene Rasse. | Eine Rasse gewählt. |
| 3. Abstammung (`AbstammungStep`) | Zufällige Klasse und Herkunft, alle Zeilen und nötigen Spezialisierungen; Magie-Spezialisierungen zeilenübergreifend eindeutig. Die Option „Magie" wird bewusst ausgelassen, damit der Zauber-Schritt keine fehlenden Einträge erzwingt. | Alle Zeilen entschieden, Spezialisierungen gesetzt, Magie eindeutig. |
| 4. Kultur (`KulturSelectStep`) | Zufällige, für die gewählte Rasse verfügbare Kultur; je Entweder/Oder-Gruppe zufällig genau eine Seite. | Kultur gewählt und alle Gruppen vollständig (bestehende Wahlpflicht). |
| 5. Kindheit (`KindheitStep`) | 20 Fertigkeitspunkte zufällig auf Fertigkeiten/Kampffertigkeiten (Magieschulen ausgelassen) und eine zulässige 1-Punkt-Stärke. | Punkte aufgebraucht, Stärke gewählt. |
| 6. Ausbildung (`AusbildungStep` / `PointDistributionStep`) | 30 Fertigkeitspunkte, 2 Stärken mit exakt zulässigen Kosten (≤ 2), 2 Ressourcenpunkte; Magieschulen ausgelassen. | Alle drei Zähler auf 0. |
| 7. Attribute (`AttributeStep`) | Neuer 4d6-Wurf (niedrigster Würfel entfällt) und Permutation der zehn Werte auf die zehn Attribute (eindeutige Slot-Zuordnung). | Alle Werte gesetzt und eindeutig zugeordnet. |
| 8. Hobbybedarf (`HobbybedarfStep` / `PointDistributionStep`) | 5 Talentpunkte, 3 Stärken mit exakt zulässigen Kosten (≤ 3), 1 Ressourcenpunkt; Magieschulen ausgelassen. | Alle drei Zähler auf 0. |
| 9. Meisterschaften (`ZauberStep`) | Für jede qualifizierende Fertigkeit (Wert ≥ 6) eine verfügbare Meisterschaft mit Schwelle 1; für jede Magieschule mit Wert ≥ 1 und jeden verfügbaren Grad einen verfügbaren, nicht doppelt verwendeten Zauber. | Alle Pflicht-Meisterschaften und Zaubergrade belegt. |
| 10. Name (`NameStep`) | Synthetischer Name aus festen Basen plus vierstelligem Zufallssuffix. | Namensfeld nicht leer. |

Magieschulen werden in den Punkteschritten bewusst nicht gefüllt: Andernfalls würde
der spätere Zauber-Schritt Zauberauswahlen erzwingen, für die die Bibliothek keine
passenden Einträge bereithält.

### Validierung

- Die Zufallsfüllung ersetzt keine Validierungsregel. Jede Füllung erfüllt das
  bestehende `onValid` ihres Schritts (siehe Tabelle); „Weiter" wird über genau
  diesen bestehenden Mechanismus aktiviert.
- Sind benötigte Bibliotheksdaten noch nicht geladen (`ready === false`), wird der
  Klick vorgemerkt und die Füllung nach dem Laden ausgeführt; eine Füllung mit
  unvollständigen Daten findet nicht statt.
- Die Füllung von Schritt 4 respektiert die Entweder/Oder-Wahlpflicht aus
  INT-000016: `wirksameKulturConfig` materialisiert die zufällig gewählten Seiten.

### Fehlerverhalten

- Ohne `SYSTEM=TEST` ist `stepFillRef.current` dauerhaft `null`; der Button existiert
  nicht, und es gibt kein Bedienelement, das den Testmodus clientseitig aktiviert.
- `/api/config` ist immer serverseitig: ein umgeleiteter oder manipulierter Request
  mit `?testMode=true` oder entsprechenden Headern ändert den Flag nicht; ein
  Fetch-Fehler führt zu `testMode:false`.
- Nach manueller Invalidierung eines Feldes greift die Bestandsvalidierung unverändert
  („Weiter" bleibt gesperrt); ein erneuter Klick auf „Zufällig ausfüllen" stellt die
  Gültigkeit des Schritts wieder her.
- Fehlen Bibliotheksdaten (z. B. keine passenden Stärken), bricht die jeweilige
  Füllfunktion ab, ohne ungültige Step-Deltas zu schreiben; der Pending-Mechanismus
  verarbeitet nur das Laden, nicht fehlende Daten.

### Persistenz

- Die Zufallswerte landen ausschließlich in den gewöhnlichen Step-Deltas und
  durchlaufen den normalen Flow. Beim Abschluss (`POST /api/characters`) werden sie
  wie manuell eingegebene Werte im Charakter gespeichert.
- Es gibt keine gesonderte Testmodus-Persistenz und keine eigenen Datenbankfelder;
  Datenmodell, Migrationen und `character_steps.delta` bleiben unverändert.
- Ohne Abschluss bleibt der Erstellvorgang mit den gesetzten Werten bestehen; ein
  Neustart der Erstellung setzt ihn wie bisher zurück.

### Sicherheitsgrenzen

- Der Gate ist serverseitig: `SYSTEM=TEST` wird beim Start bzw. zum Request-Zeitpunkt
  gelesen; der Flag enthält keine Geheimnisse und keine vertraulichen Daten.
- Keine neuen Endpunkte, keine neuen Berechtigungswege. `/api/config` liefert nur den
  booleschen Testmodus-Status; `/api/health` unverändert.
- Die `.release.env` wird mit `0640` und `root:<APP_GROUP>` geschrieben und vom
  Dienst als `EnvironmentFile` gelesen; sie enthält nur `APP_GIT_SHA` und optional
  `SYSTEM=TEST`.
- Ohne die Variable ist das Verhalten identisch zum Ist-Zustand (keine Regression).

### Prüfungen

- `backend/src/config.test.ts` prüft `TEST` → `true`, abweichenden Wert und fehlende
  Variable → `false`, die Unschaltbarkeit per Query/Header, die Weitergabe von
  `SYSTEM` in `docker-compose.yml` sowie den Re-Deploy desselben Commits mit
  Aktivierung, Zurücksetzen und tatsächlichem `systemctl restart`.
- Projektprüfungen laut Profil: `npm test` und
  `npm run typecheck --workspace=backend` (sowie `npm run build --workspace=frontend`).
- Das Frontend besitzt keine Unit-Test-Infrastruktur; die Bedienung des Buttons wird
  über manuelle QA-Fälle abgedeckt (Sichtbarkeit je Schritt, Zufälligkeit,
  Schrittisolierung, Kontrollinstanz ohne Variable, Bestandsvalidierung).

---

## Geschwindigkeit (GES = GK + GE) als abgeleiteter Wert (INT-000019 / SF-000011)

Ziel-Ticket INT-000019 (SF-000011): Charaktere erhalten den abgeleiteten Wert
„Geschwindigkeit" (GES) mit der verbindlichen Formel **GES = GK + GE** —
Größenklasse plus Modifikator des Attributs Gewandtheit (GEW). Er wird in der
Charaktererstellung (Schritt „7. Attribute"), in der Chronik (Charakterbogen) und
in der Bibliothek (Tab „Abgeleitete Werte") angezeigt.
Stand: 27.11.2026. Dokumentiert ist ausschließlich das implementierte und
QA-geprüfte Verhalten (PR #11, gemergt 27.11.2026; automatisierte Tests grün seit
27.11.2026 09:33 UTC; QA-Testfälle TC-GES-01 bis TC-GES-08 bestanden).
Anwendersicht: [`anwenderhandbuch.md`](anwenderhandbuch.md).

Nicht im Umfang: eine manuell pflegbare GES-Eingabe, eine eigene Datenbankspalte
bzw. Datenmigration und Änderungen an bestehenden abgeleiteten Werten oder deren
Formeln.

### Zweck und Geltungsbereich

| Bereich | Verhalten |
|---|---|
| Erstellung | Schritt „7. Attribute", Abschnitt „Abgeleitete Werte": Kachel „Geschwindigkeit" mit Formel „GK + GE" und berechnetem Wert. |
| Chronik | Charakterbogen, Abschnitt „Abgeleitete Werte": Eintrag „GES" mit dem Wert — auch für Bestandscharaktere. |
| Bibliothek | Tab „Abgeleitete Werte": Eintrag „Geschwindigkeit" mit der Formel „GK + GE" in der Zusammenfassungszeile. |
| Ableitung | GES = GK + GE-Modifikator; `GE` bedeutet den Modifikator von `GEW`, nicht den Rohwert. Rein abgeleitet, nicht manuell editierbar, aktualisiert sich automatisch bei Änderung von GK oder GE. |

Beispiele: Mensch (GK 3) mit GEW 18 (Modifikator +4) → GES 7; mit GEW 14 (+2) →
GES 5; Elf (GK 2) mit GEW 14 → GES 4. Der Modifikator folgt
`Math.floor((Wert − 10) / 2)` (18→+4, 14→+2, 12→+1, 10/11→0, 9/8→−1).
Die Formel wird dort angezeigt, wo auch die übrigen abgeleiteten Werte ihre
Formel zeigen (Erstellungskachel und Bibliothekszeile); der Charakterbogen zeigt
den Wert unter dem Kürzel „GES".

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `shared/src/character.ts` | `geschwindigkeit(gk, gewandheit)` — zentrale Berechnung `GK + attributeModifier(GEW)`; `DerivedValues`-Interface und `ZERO_DERIVED` um `GES` ergänzt. Fehlt `gewandheit`, wird der Durchschnittswert 10 (Modifikator 0) angenommen. |
| `shared/src/attributes.ts` | `attributeModifier(value)` = `Math.floor((value − 10) / 2)` — dieselbe Modifikatorregel wie bei allen anderen Formeln. |
| `shared/src/formula.ts` | `evaluateFormula` wertet die Kachelformel „GK + GE" aus; `GE` ist über `ATTRIBUTE_ALIASES` auf `GEW` abgebildet. Fehlt der Wert, liefert sie `{ value: null, display: '—' }`. |
| `shared/src/reducers.ts` | `attributeReducer` setzt `derived.GES = geschwindigkeit(gk, attr.GEW)`; `buildFinalCharacter` übernimmt `derived` in den Endzustand. |
| `backend/src/routes/characters.ts` | `POST /api/characters` persistiert `derived` inkl. GES; `GET /api/characters/:id/state` berechnet `derived.GES` beim Lesen aus GK/GEW neu, ohne den gespeicherten Zustand zu verändern. |
| `backend/src/db/seed.ts` | `DERIVED_VALUE_SEED` mit „Geschwindigkeit" / „GK + GE"; `syncDerivedValues` ergänzt fehlende Einträge bei jedem Start. |
| `frontend/src/components/creation/AttributeStep.tsx` | Lädt `/api/library/derived-values`, zeigt die Kachel mit Name, Formel und Wert; reiner Anzeigetext ohne Eingabeelement. |
| `frontend/src/components/chronicle/CharacterSheet.tsx` | Gibt `derived` generisch im Abschnitt „Abgeleitete Werte" aus. |
| `backend/src/routes/characters-ges.test.ts`, `characters-ges-test-child.ts` | Automatisierte Prüfung von Seed, Formelbeispielen, Persistenz und Legacy-Fall (siehe „Prüfungen"). |

### Datenfluss

1. **Bibliothek/Seed:** `seedIfNeeded` ruft bei jedem Serverstart `syncDerivedValues`. Fehlt der Eintrag „Geschwindigkeit", wird er mit `config = {"formel":"GK + GE"}` und der Beschreibung „Bewegungsrate eines Charakters im Kampf" angelegt; vorhandene Einträge bleiben unberührt.
2. **Erstellung:** `AttributeStep` lädt die abgeleiteten Werte aus der Bibliothek und zeigt die Kachel „Geschwindigkeit" mit Formel „GK + GE". Die Größenklasse stammt aus dem Schritt „Rasse" (`groessenklasse`, sonst 3), `GE` aus dem Modifikator des zugeordneten GEW-Werts. `evaluateFormula` liefert z. B. 3 + 4 = 7. Ohne GEW-Zuordnung bleibt der Wert `null` und die Anzeige „—". Jede Änderung an GEW oder an der Rasse löst eine Neuberechnung aus — ohne Neuladen der Seite.
3. **Abschluss:** `POST /api/characters` → `buildFinalCharacter` → `attributeReducer` schreibt `derived.GES = geschwindigkeit(GK, GEW)` in den gespeicherten Zustand des Charakters.
4. **Chronik:** `GET /api/characters/:id/state` liest den Zustand und setzt `derived.GES` aus `groessenklasse` (bzw. `rasse.groessenklasse`, sonst 3) und `attribute.GEW` neu. Neue und Bestandscharaktere liefern damit denselben Wert; der gespeicherte Zustand wird nicht überschrieben. `CharacterSheet` stellt den Eintrag „GES" im Abschnitt „Abgeleitete Werte" dar.

### Validierung

- Es gibt keine eigene Eingabe- oder Grenzwertvalidierung für GES: der Wert ist ausschließlich aus GK und GEW abgeleitet und nirgends manuell setzbar.
- In der Erstellung gilt ein Wert nur als auswertbar, wenn GEW zugeordnet ist; andernfalls zeigt `evaluateFormula` den Platzhalter „—" statt einer Zahl (TC-GES-08).
- Die Bibliotheksdefinition wird nur ergänzt, nie überschrieben; die Formeln und Werte der übrigen abgeleiteten Werte bleiben unverändert (TC-GES-01, TC-GES-05).

### Fehlerverhalten

- **Ohne GEW in der Erstellung:** Die Kachel zeigt „—", weder „0" noch die Größenklasse allein. Ein im Werte-Pool liegender, aber nicht zugeordneter Wert zählt nicht als GEW (TC-GES-08).
- **Ohne GEW im gespeicherten Zustand:** `geschwindigkeit` fällt auf den Attributwert 10 (Modifikator 0) zurück, d. h. GES = GK; es entsteht kein Fehler und kein leerer Wert.
- **Unvollständige/defekte gespeicherte Daten:** `GET /api/characters/:id/state` prüft die Typen von `derived`, `groessenklasse` und `attribute.GEW`; fehlende oder falsche Typen führen zum Default (GK 3 bzw. `undefined`), nicht zu einem Absturz.
- **Manipulationsversuche:** Die Kachel und der Charakterbogen sind reiner Text ohne `textbox`, `spinbutton` oder `combobox`; Direkteingaben ändern den Wert nicht (TC-GES-07). Änderungen entstehen ausschließlich über GK oder GE.

### Persistenz

- **Neue Charaktere:** GES wird als Teil von `derived` im JSON-Zustand (`characters.state`) gespeichert (`buildFinalCharacter`).
- **Bestandscharaktere:** Kein gespeichertes GES, keine eigene Spalte, keine Datenmigration. Der Wert wird bei jedem Lesen über `/api/characters/:id/state` aus den vorhandenen Daten GK/GEW berechnet und nur in der Antwort ergänzt; der Datenbankzustand bleibt unverändert (automatisiert geprüft).
- **Bibliothek:** Der Eintrag liegt in `derived_values` mit `config.formel = "GK + GE"` und wird durch `syncDerivedValues` auch in bestehenden Datenbanken beim Serverstart nachgetragen.

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; GES wird über die bestehenden Bibliotheks- und Charakter-Routen ausgeliefert.
- Der Wert ist rein abgeleitet: Es gibt kein clientseitiges Setzen von `derived.GES` und keine editierbare UI-Fläche.
- Bestandsdaten werden nicht umgeschrieben; die Ergänzung erfolgt ausschließlich in der Leseantwort (keine destruktive Migration).
- Keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- `backend/src/routes/characters-ges.test.ts` (in `backend/package.json` registriert und damit über `npm test` lauffähig): prüft den Seed und die Formel „GK + GE", die Beispiele 3+4=7, 3+2=5, 2+2=4 und 3+1=4, den Platzhalter „—" ohne GEW, die Persistenz (GES 7), den Legacy-Fall (GES 4 zur Laufzeit, übrige Werte unverändert, gespeicherter Zustand ohne GES) sowie die Unverändertheit von LP/VTD/INI und der Verteidigungsformel.
- Projektprüfungen laut Profil: `npm test`, `npm run typecheck --workspace=backend` und `npm run build --workspace=frontend` — grün (automatisierte Tests seit 27.11.2026 09:33 UTC).
- Das Frontend besitzt keine Unit-Test-Infrastruktur; die UI-Abnahme erfolgt über TC-GES-01 bis TC-GES-08 (Anzeige und Formel in Erstellung/Bibliothek, sofortige Aktualisierung bei GE/GK, Chronik neu und Bestand, Nicht-Editierbarkeit, Platzhalter). Alle Fälle am 27.11.2026 bestanden.

---

## Passive Attribut-/Wert-Boni für Meisterschaften und Vorteile (INT-000020 / SF-000012)

Ziel-Ticket INT-000020 (SF-000012): Meisterschaften sowie Vorteile/Stärken —
sowohl reguläre als auch rassenspezifische — können im Bibliotheksformular einen
passiven Bonus auf Attribute oder abgeleitete Werte definieren. Bei Wahl bzw.
Vergabe des Eintrags in der Charaktererstellung oder in der Chronik wird der
Bonus additiv angerechnet: auf Attribute direkt auf ihren Wert, auf abgeleitete
Werte nach deren regulärer Berechnung obendrauf. Die Anzeige dieser Boni bereits
im Attribut-Schritt der Erstellung beschreibt INT-000022 (siehe unten); die
Anrechnungslogik selbst bleibt unverändert. Anwendersicht:
[`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg:
[`../README.md`](../README.md).

Nicht im Umfang: neue Attribute oder abgeleitete Werte, Änderungen an bestehenden
Formeln, passive Boni per Dateiimport und eine nachträgliche Änderung bereits
fertig erstellter Charaktere.

**Stand INT-000087 (23.12.2026):** Mit dem zentralen 10-Attribute-Schema heißt das
Kürzel der Fingerfertigkeit jetzt **FIN** (nicht mehr FF) und die Reihenfolge der
Attributkürzel ist MUT, KLU, INT, CHA, MYS, HIN, FIN, GEW, KON, KRA. Die unten
genannte Liste zeigt den Stand vor INT-000087; die Kürzel→Wert-Zuordnung und die
Bonuslogik sind unverändert.

### Zweck und Geltungsbereich

| Bereich | Verhalten |
|---|---|
| Bibliothek | Im Erstellungs-/Bearbeitungsformular von Meisterschaften und Stärken/Vorteilen (Kategorie „Stärke" und „Rassenvorteil/-nachteil" mit Unterkategorie „Vorteil") aktiviert die Checkbox „Passiver Bonus" die Werte-Ansicht „Passive Boni". |
| Werte-Ansicht | Zehn Attribute (MUT, KLU, INT, CHA, MYS, HIN, FIN, GEW, KON, KRA) und zehn abgeleitete Werte (Lebenspunkte/LP, Focus/FK, Spirit/SP, Verteidigung/VTD, Körperlicher Widerstand/KW, Geistiger Widerstand/GW, Schadensschwelle/SS, Initiative/INI, GK, Geschwindigkeit/GES), je mit einem Eingabefeld. Die Felder sind ausschließlich mit den Kürzeln beschriftet (INT-000021, siehe unten). |
| Eingabe | Nur ganze Zahlen (auch negative); ein leeres Feld oder 0 bedeutet keinen Bonus. |
| Erstellung | Bei Wahl der Stärke/des Vorteils, des Rassenvorteils oder der Meisterschaft werden die gespeicherten Boni einmalig auf den fertigen Charakter angewendet. |
| Chronik | Beim XP-Erlernen einer Stärke werden deren passive Boni auf den gespeicherten Zustand angewendet. |
| Meisterschaftswahl | Im Schritt „9. Meisterschaften" erhält jede Talent-, Kampf- oder Magie-Fertigkeit ab Wert 6, für die eine passende Pflicht-Meisterschaft (Schwelle 1) verfügbar ist, ein Auswahlfeld. |

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `shared/src/passiveBonus.ts` | Zentrale Definition der 20 Stat-Keys, `isIntegerInput`/`sanitizeIntegerInput`, `readPassiveBonusConfig`, `buildBonusCatalog`, `collectPassiveBonuses` und `applyPassiveBonuses` — die einzige Stelle mit Lese-/Anwendungslogik, damit Bibliothek, Erstellung und Chronik dieselbe Semantik haben. `passiveStatFieldLabel()` liefert als Feldbezeichnung ausschließlich den Stat-Key (Kürzel). |
| `frontend/src/components/library/PassiveBonusFields.tsx` | Checkbox „Passiver Bonus" und Werte-Ansicht; `IntegerField` hält den Zwischenzustand „-" im Entwurf, sodass bestehende Werte negativ gemacht werden können. Verwendet `passiveStatFieldLabel()` für den `label`-Prop; `IntegerField` setzt ihn als sichtbares `<label>` und als `aria-label`. |
| `frontend/src/components/library/MasteriesView.tsx` | Schreibt bei aktivem Bonus `passive_bonus_aktiv` und `passive_bonus` in das Meisterschafts-`config`; liest die Werte beim „Bearbeiten" über `readPassiveBonusConfig` zurück. |
| `frontend/src/components/library/StrengthsView.tsx` | Dasselbe für Stärken und Rassenvorteile. |
| `shared/src/meisterschaftWahl.ts` | Zentrale Matching-Logik des Schritts „9. Meisterschaften" (`masteryMatchesSkill`, `MEISTERSCHAFTS_SKILL_SCHWELLE = 6`), inkl. grenzwertiger skill-basierter Voraussetzungen. |
| `frontend/src/components/creation/ZauberStep.tsx` | Bietet je qualifizierender Fertigkeit ein Auswahlfeld mit `aria-label` „Meisterschaft für {Fertigkeit}" an und schreibt die Wahl in das Step-Delta `Zauber`. |
| `shared/src/reducers.ts` | `attributeReducer` berechnet die abgeleiteten Werte aus den Rohattributen; `buildFinalCharacter` übernimmt sie in den Endzustand. |
| `backend/src/routes/characters.ts` | `POST /api/characters` und `POST /api/characters/:id/xp/spend` (Aktion `learn_strength`) wenden die Boni serverseitig an; `GET /api/characters/:id/state` liefert den gespeicherten Zustand. |
| `backend/src/routes/library.ts`, `backend/src/db/schema.ts` | Speicherung der Boni im bestehenden `config`-JSON der Tabellen `masteries` und `strengths`; keine neuen Spalten. |
| `backend/src/bonus/passive-bonus.test.ts`, `passive-bonus-test-child.ts`, `backend/src/meisterschaft/meisterschaft-wahl.test.ts` | Automatisierte Prüfungen (siehe „Prüfungen"). |

### Datenfluss

1. **Bibliothek:** Ist die Checkbox aktiv, speichert `buildConfig`/`handleSubmit` das `config` mit `passive_bonus_aktiv: 'true'` und `passive_bonus: { KEY: ganze Zahl }`. Nicht gesetzte Felder und der Wert 0 erscheinen nicht im Objekt. Beim „Bearbeiten" werden Aktivierung und Werte über `readPassiveBonusConfig` wieder in das Formular geladen.
2. **Katalog:** `loadBonusCatalog` baut aus allen `strengths`- und `masteries`-Zeilen einen Katalog mit Id- und Namensindex. `collectPassiveBonuses` summiert die Boni der Referenzen; Id- und Namensverweise auf denselben Eintrag zählen nur einmal (Deduplizierung über `nameById`).
3. **Erstellung:** `POST /api/characters` berechnet mit `buildFinalCharacter` den Rohzustand, sammelt die Boni der gewählten Stärken, Rassenvorteile und Meisterschaften und wendet sie mit `applyPassiveBonuses` an. Der verbonuste Endzustand wird in `characters.state` gespeichert; die Step-Deltas bleiben die Roheingaben.
4. **Chronik:** Bei `learn_strength` in `/api/characters/:id/xp/spend` wird der Katalog geladen, der Bonus des Ziels (Id, sonst normalisierter Name) gesammelt und auf den gespeicherten Zustand angewendet. Das erneute Lesen zeigt die erhöhten Werte.
5. **Meisterschaftswahl:** `ZauberStep` filtert Fertigkeiten mit `istMeisterschaftsRelevanteKategorie` und Wert ≥ 6 und bietet für jede Fertigkeit mit passendem `masteryMatchesSkill`-Pool ein Auswahlfeld an. Die Auswahl landet in `steps.Zauber.pflicht` und wird als `meisterschaften` in den Endzustand übernommen.
6. **Lesen:** `GET /api/characters/:id/state` gibt den gespeicherten (bereits verbonusten) Zustand zurück. `derived.GES` wird nur nachgeholt, wenn kein GES gespeichert ist (Bestandscharaktere); bei neuen Charakteren bleibt der bei der Erstellung berechnete Wert maßgeblich.

### Validierung

- **Eingabe:** `isIntegerInput` erlaubt nur optionale Minus-Zeichen und Ziffern; `sanitizeIntegerInput` und `toInteger` akzeptieren ausschließlich sichere ganze Zahlen. Dezimal- und sonstige Nicht-Ganzzahl-Eingaben werden verworfen; der Zwischenzustand „-" bleibt im Eingabefeld erhalten, wird aber nicht gespeichert.
- **Config:** `readPassiveBonusConfig` aktiviert Boni nur bei `passive_bonus_aktiv === true` bzw. `'true'`, übernimmt ausschließlich bekannte Stat-Keys und ganze Zahlen und ignoriert den Wert 0. Defekte oder unlesbare Configs werden tolerant als „kein Bonus" behandelt.
- **Katalog:** Nur aktive Einträge mit mindestens einem Wert fließen ein. Die Sammlung verhindert Doppelzählung bei Id- und Namensverweisen.
- **Anwendung:** `applyPassiveBonuses` klont `attribute` und `derived` vor dem Anwenden, prüft sichere ganze Zahlen und bekannte Keys und lässt die vom Request stammenden Step-Deltas unverändert. Ein Bonus auf `GK` wirkt zusätzlich auf `groessenklasse` und die daraus abgeleitete Geschwindigkeit.
- **Meisterschaftswahl:** Wählbar sind nur Meisterschaften mit Schwelle `'1'`. Skill-basierte Voraussetzungen (`skill >= wert` / `magie >= wert`) werden grenzwertig geprüft (`skillValue >= minWert`, Zuordnung über Skill-Id oder -Name). Andere Voraussetzungstypen blockieren die Auswahl; der Hinweistext „keine Fertigkeit erreicht den Wert" erscheint nur, wenn tatsächlich keine Schwellenfertigkeit vorhanden ist.

### Fehlerverhalten

- **Nicht-Ganzzahl-Eingaben:** Eine Dezimaleingabe wie „1,5" wird nicht als Dezimalbonus übernommen; gespeichert wird kein Dezimalwert. Ein bestehender positiver Wert lässt sich durch Markieren und Eingabe von „-" negativ machen, ohne dass das Minus durch den Wert-Reset verloren geht.
- **Defekte Daten:** Unlesbares `config` oder unbekannte/ungültige Werte führen zu „kein Bonus", nicht zu einem Fehler oder Absturz.
- **Inaktive oder leere Einträge:** Eintrag ohne Aktivierung oder ohne Werte bleibt wirkungslos; die übrigen Werte des Charakters sind unverändert.
- **Keine wählbare Meisterschaft:** Fehlt für eine Fertigkeit eine qualifizierende Meisterschaft, zeigt der Schritt einen zutreffenden Hinweis; „Weiter" bleibt nur gesperrt, solange eine Pflicht-Meisterschaft tatsächlich fehlt.
- **Konsistenz Erstellung/Chronik:** Ein GEW-Attributbonus erhöht den GEW-Wert, wirkt aber nicht erneut auf die bereits berechnete Geschwindigkeit; Erstellung und Chronik zeigen denselben GES-Wert. Ebenso verändert ein KON-Bonus die aus dem Rohwert berechneten Lebenspunkte nicht.

### Persistenz

- Es gibt keine neuen Datenbankspalten: Die Boni liegen im `config`-JSON der bestehenden Einträge in `masteries` und `strengths`.
- Die angewendeten Boni sind Teil des gespeicherten Endzustands in `characters.state`; zusätzlich hält der Zustand die Summe der angewandten Boni in `passiveBonusStats` fest.
- Die persistierten `character_steps.delta` enthalten die Roheingaben. `applyPassiveBonuses` mutiert diese Referenzen nicht, sodass eine spätere Neuberechnung nicht doppelt zählt.
- Bereits fertig erstellte Charaktere werden nicht nachträglich geändert; ein Bonus wirkt nur bei Wahl (Erstellung) oder XP-Vergabe (Chronik).

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; die Boni laufen über bestehende Bibliotheks- und Charakter-Routen.
- Die Anwendung erfolgt serverseitig beim Erstellen und bei der XP-Ausgabe. Clientseitig gibt es keine Möglichkeit, abgeleitete Werte oder Bonuswerte direkt zu setzen.
- Das Lesen der Config ist tolerant und whitelist-basiert (bekannte Stat-Keys, sichere ganze Zahlen); manipulierte oder defekte Configs können keine ungültigen Werte anwenden.
- Keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- `backend/src/bonus/passive-bonus.test.ts` (mit `passive-bonus-test-child.ts`, isolierte SQLite-DB, in `backend/package.json` registriert): prüft Ganzzahl-Validierung und Config-Lesen, Deduplizierung von Id-/Namensverweisen, Nicht-Mutation der Eingabewerte, Bonusanwendung für Vorteil/Rassenvorteil/Meisterschaft in der Erstellung und bei Chronik-Vergabe, Bestehenbleiben des GES-Bonus beim Lesen, GEW/GES-Konsistenz sowie die Wirkungslosigkeit inaktiver Boni.
- `backend/src/meisterschaft/meisterschaft-wahl.test.ts`: prüft die Sichtbarkeits-/Schwellenlogik — Fertigkeit exakt auf Schwellenwert, formularerstellte Meisterschaft ohne Voraussetzung, skill-basierte Voraussetzungen, blockierende Voraussetzungstypen, Schwelle ungleich 1, Kampf-/Magie-Gruppenlogik inkl. Schuss-/Wurfwaffen-Ausnahme und Hilfsfunktionen.
- Projektprüfungen laut Profil: `npm test`, `npm run typecheck --workspace=backend` und `npm run build --workspace=frontend`.
- Das Frontend besitzt keine Unit-Test-Infrastruktur; die UI-Abnahme erfolgt über manuelle Testfälle für Anlegen und Bearbeiten von Boni in Meisterschaften, Stärken und Rassenvorteilen, die Nur-Ganzzahl-Eingabe sowie die Anwendung in Erstellung und Chronik.

---

## Bonus-Eingabefelder nur mit Kürzeln beschriften (INT-000021)

Ziel-Ticket INT-000021: In der Bibliothek zeigt die Bonus-Ansicht („Passive Boni")
beim Erstellen und Bearbeiten von Meisterschaften und Vorteilen (regulär und
rassenspezifisch) die Eingabefelder ausschließlich mit den im System etablierten
Kürzeln beschriftet — nie mit den vollständigen Langnamen. Stand: 27.11.2026.
Dokumentiert ist ausschließlich das implementierte und QA-geprüfte Verhalten
(PR #16, gemergt 27.11.2026 22:14 UTC; automatisierte Tests grün seit
27.11.2026 22:13 UTC; QA-Testfälle INT21-TC-01 bis -08 bestanden). Baut auf
INT-000020 auf; die Bonilogik selbst ist unverändert. Anwendersicht:
[`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg:
[`../README.md`](../README.md).

Nicht im Umfang: neue oder geänderte Kürzel, Änderungen an Eingabe, Speicherung
oder Anrechnung der Boni sowie Änderungen an Anzeigen außerhalb der Bonus-Ansicht.

**Stand INT-000032 (29.11.2026):** Die Anordnung der Paare im Passiv-Bonus-Editor
wurde geändert (Textfeld direkt hinter dem zugehörigen Kürzel, größere Lücke
zwischen den Paaren). Die zugänglichen Namen bleiben die Kürzel; jedes Paar ist
zusätzlich eine eigene benannte Gruppe. Siehe Abschnitt „Anordnung der
Bonus-Eingabefelder im Passiv-Bonus-Editor (INT-000032)" am Ende dieses Dokuments.

**Stand INT-000087 (23.12.2026):** Das Attributkürzel der Fingerfertigkeit heißt
jetzt **FIN** (nicht FF) und die Reihenfolge der Attributkürzel ist
MUT, KLU, INT, CHA, MYS, HIN, FIN, GEW, KON, KRA. Die Feldbeschriftung bleibt
ausschließlich Kürzel; Eingabe, Speicherung und Anrechnung der Boni sind unverändert.

### Zweck und Geltungsbereich

| Bereich | Verhalten |
|---|---|
| Bonus-Ansicht | Die 20 Eingabefelder der Gruppe „Passive Boni" tragen als sichtbare Beschriftung und als zugänglichen Namen ausschließlich das Kürzel: MUT, KLU, INT, CHA, MYS, HIN, FIN, GEW, KON, KRA, LP, FK, SP, VTD, KW, GW, SS, INI, GK, GES. |
| Geltung | Meisterschaften sowie reguläre und rassenspezifische Vorteile/Stärken, jeweils im Erstellungs- und Bearbeitungsformular der Bibliothek (dieselbe geteilte Komponente). |
| Zuordnung | Jedes Kürzel steht bei demselben Wert wie zuvor; `key` bleibt zugleich der Schlüssel im `config`-JSON. |

Die Langnamen (z. B. „Lebenspunkte", „Körperlicher Widerstand", „Schadensschwelle")
bleiben in den Stat-Definitionen als `label` hinterlegt und erscheinen dort, wo
Werte mit Namen ausgewiesen werden (z. B. Bibliothek-Tab „Abgeleitete Werte");
sie sind nur nicht mehr Feldbezeichnung der Bonus-Eingabe.

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `shared/src/passiveBonus.ts` | `passiveStatFieldLabel(stat)` gibt `stat.key` (das Kürzel) zurück; exportiert über `shared/src/index.ts`. Das `label` der Stat-Definitionen bleibt als Langname erhalten, wird aber für die Bonus-Felder nicht verwendet. |
| `frontend/src/components/library/PassiveBonusFields.tsx` | Nutzt `passiveStatFieldLabel()` für den `label`-Prop von `IntegerField`. Die geteilte Komponente wird von `MasteriesView` und `StrengthsView` für Meisterschaften sowie reguläre und rassenspezifische Vorteile verwendet. |
| `IntegerField` (in derselben Datei) | Setzt den übergebenen Wert sowohl als sichtbares `<label htmlFor>` als auch als `aria-label` des `<input>` — damit Langnamen weder als Beschriftung noch als zugänglicher Name auftreten. |

### Datenfluss

1. `PassiveBonusFields` iteriert über `[...PASSIVE_ATTRIBUTE_STATS, ...PASSIVE_DERIVED_STATS]` (20 Einträge in fester Reihenfolge) und berechnet je Stat `label = passiveStatFieldLabel(stat)` = `stat.key`.
2. Der Wert geht als `label` an `IntegerField`, der ihn in `<label>` und `aria-label` schreibt; die `id` bleibt `${idPrefix}-passive-${stat.key}`.
3. Die Eingabe läuft unverändert über `setValue(stat.key, …)` in das `werte`-Objekt; der gespeicherte Schlüssel ist weiterhin der Stat-Key, unabhängig von der Anzeige.

### Validierung

- Die Anzeige ändert keine Validierung: `isIntegerInput`, `sanitizeIntegerInput`, `readPassiveBonusConfig` und `applyPassiveBonuses` bleiben unverändert (Nur-Ganzzahl-Eingabe, Whitelist bekannter Keys, sichere ganze Zahlen).
- Die Beschriftung ist rein aus `stat.key` abgeleitet; es gibt keine separate pflegbare Label-Eingabe und keine neuen Kürzel.

### Fehlerverhalten

- Es gibt keine unbekannten oder manipulierbaren Labels: Die Liste stammt ausschließlich aus den 20 festen Stat-Definitionen. Defekte `config`-Werte werden wie zuvor tolerant als „kein Bonus" behandelt; die Anzeige bleibt eingabebereit, ohne Fehlermeldung.
- Leeres Feld, Wert 0 und Nicht-Ganzzahl-Eingaben verhalten sich unverändert (siehe Abschnitt „Passive Attribut-/Wert-Boni" oben).

### Persistenz

- Keine Änderung: Die Boni liegen weiter im `config`-JSON von `masteries`/`strengths`; gespeichert wird Stat-Key → ganze Zahl. Die Umstellung betrifft nur die Beschriftung, nicht das Format — bestehende Einträge und fertig erstellte Charaktere bleiben unverändert.

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; keine clientseitige Möglichkeit, Bonuswerte oder abgeleitete Werte direkt zu setzen.
- Die Anzeige verwendet ausschließlich fest definierte Kürzel ohne externe Daten; keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- `backend/src/bonus/passive-bonus.test.ts` (in `backend/package.json` registriert): prüft Reihenfolge und Kürzelliste der 20 Felder, die Whitespace-freie Beschriftung (`passiveStatFieldLabel(stat) === stat.key`) sowie, dass kein Langname als Feldbezeichnung erscheint.
- Projektprüfungen laut Profil: `npm test`, `npm run typecheck --workspace=backend` und `npm run build --workspace=frontend` — grün (automatisierte Tests seit 27.11.2026 22:13 UTC).
- Das Frontend besitzt keine Unit-Test-Infrastruktur; die UI-Abnahme erfolgt über INT21-TC-01 bis -08 (Erstellen und Bearbeiten von Meisterschaften sowie regulären und rassenspezifischen Vorteilen, Kürzel als zugänglicher Name und sichtbares Label, Negativprüfung auf Langnamen, Ganzzahl-Eingabe, Zuordnung/Persistenz). Alle Fälle am 27.11.2026 auf Commit `f987acf` bestanden.

---

## Passive Boni bereits im Attribut-Schritt sichtbar (INT-000022)

Ziel-Ticket INT-000022: Passive Boni aus Vorteilen/Stärken (regulär und
rassenspezifisch) und Meisterschaften, die zu diesem Zeitpunkt bereits
ausgewählt wurden, werden bereits im Schritt „7. Attribute" in den angezeigten
Attribut- und abgeleiteten Werten berücksichtigt — nicht erst im fertigen
Charakterbogen. Dadurch kann die Punkteverteilung in Kenntnis der tatsächlichen
Endwerte geplant werden. Stand: 27.11.2026. Baut fachlich auf INT-000020 auf;
Datenmodell, Bonus-Config und Anrechnungslogik bleiben unverändert. Dokumentiert
ist ausschließlich das implementierte und QA-geprüfte Verhalten (PR #18, gemergt
27.11.2026; automatisierte Tests grün seit 27.11.2026 22:38 UTC; QA-Testfälle
INT22-TC-01 bis -07 bestanden). Anwendersicht:
[`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg:
[`../README.md`](../README.md).

Nicht im Umfang: neue Bonusquellen oder -werte, eine Änderung der Anrechnung
und eine nachträgliche Veränderung bereits fertiger Charaktere. Bonusquellen,
die erst nach dem Attribut-Schritt gewählt werden (z. B. Meisterschaften in
„9. Meisterschaften"), können naturgemäß noch nicht in der Vorschau erscheinen;
sie werden bei ihrer Wahl wie gewohnt auf den Endzustand angerechnet.

### Zweck und Geltungsbereich

| Bereich | Verhalten |
|---|---|
| Schritt „7. Attribute" | Angezeigte Attributwerte und abgeleitete Werte enthalten die passiven Boni aller bis dahin bereits ausgewählten Bonusquellen. |
| Attribute | Bonus additiv auf den angezeigten Attributwert (Grundwert + Bonus), z. B. KON 14 + 2 = 16. |
| Abgeleitete Werte | Bonus nach der regulären Berechnung obendrauf (konsistent mit INT-000020), z. B. Lebenspunkte 25 + 5 = 30. |
| Bonusquellen | Reguläre Stärken/Vorteile, über die Rasse gewährte Rassenvorteile und Meisterschaften, soweit sie in den Step-Deltas bereits vorhanden sind. |
| Konsistenz | Vorschau im Attribut-Schritt und fertiger Charakterbogen verwenden dieselbe Bonusermittlung und -anwendung; keine Abweichung. |
| Roheingaben | Werte-Pool, Slot-Zuordnung und `steps.attribute.attribute` bleiben unverändert; die Vorschau ist eine reine Anzeige. |

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `shared/src/passiveBonus.ts` | Neu: `collectCreationPassiveBonuses(catalog, steps)` ermittelt die Bonusmenge über `buildFinalCharacter` und dieselbe Referenzauflösung wie beim Fertigstellen (Ids und Namen, inkl. Rassenvorteile und Meisterschaften, mit Deduplizierung). `previewStatsWithBonuses(stats, bonuses)` klont die Anzeigewerte und wendet `applyPassiveBonuses` unverändert an. `CreationPreviewStats` bündelt `attribute`, `derived` und `groessenklasse`. Exportiert über `shared/src/index.ts`. |
| `backend/src/routes/characters.ts` | Neuer read-only-Endpoint `POST /api/characters/preview-bonuses` liefert `{ bonuses }` aus den Step-Deltas; `bonusesForSteps(steps)` bündelt Katalog und Sammlung und wird auch von `POST /api/characters` verwendet — Vorschau und Fertigstellung teilen damit dieselbe Bonusermittlung. |
| `frontend/src/components/creation/AttributeStep.tsx` | Lädt die Boni beim Betreten des Schritts über `preview-bonuses`, berechnet die `preview` mit `previewStatsWithBonuses` aus Rohattributen und Kachelwerten und zeigt `preview.attribute` / `preview.derived` an. Der `bonusSourceKey` aus den Bonusquellen der Step-Deltas verhindert Refetches bei Attribut-Eingaben. |
| `backend/src/bonus/creation-preview.test.ts`, `creation-preview-test-child.ts` | Automatisierte Prüfung der Vorschau und ihrer Übereinstimmung mit dem fertigen Charakter (siehe „Prüfungen"). |

### Datenfluss

1. Beim Rendern von „7. Attribute" bildet `AttributeStep` den `bonusSourceKey` aus
   `rasse.statblock.vorteile`, `kultur.kulturConfig`, `kindheit.staerke`,
   `ausbildung.staerken`, `Hobbybedarf.staerken` und `Zauber.pflicht`. Änderungen
   an Werte-Pool oder Slot-Zuordnung verändern den Schlüssel nicht, sodass pro
   Attribut-Eingabe kein Refetch stattfindet.
2. `POST /api/characters/preview-bonuses` erhält `{ steps: stepDeltas }`. Das
   Backend lädt den Bibliothekskatalog aus `strengths` und `masteries`, ermittelt
   über `buildFinalCharacter('', steps)` die Referenzen (Ids und Namen,
   einschließlich Rassenvorteile und Meisterschaften) und liefert die summierte
   Bonusmenge. Der Endpoint schreibt nichts.
3. Das Frontend berechnet aus den zugeordneten Rohattributen die Modifikatoren
   und die Kachelwerte der abgeleiteten Werte aus den Bibliotheksformeln (z. B.
   „( GK + KON ) * 5"), bildet daraus `CreationPreviewStats` und ruft
   `previewStatsWithBonuses` auf. Diese Funktion klont `attribute` und `derived`
   und wendet `applyPassiveBonuses` an — dieselbe Funktion wie beim Fertigstellen
   des Charakters.
4. Anzeige: Bei zugeordneten Attributen zeigt der Block den verbonusten Wert
   (KON 16), bei abgeleiteten Werten wird der berechnete Kachelwert um den Bonus
   ersetzt (Lebenspunkte 30). Ohne Bonus bleibt die Anzeige unverändert.
5. Abschluss: `POST /api/characters` nutzt `bonusesForSteps(steps)` — exakt
   dieselbe Bonusermittlung — und wendet sie auf den Endzustand an. Daher
   stimmen Vorschau und Charakterbogen überein (INT22-TC-04, INT22-TC-07).

### Validierung

- Die Bonusmenge durchläuft `readPassiveBonusConfig` / `collectPassiveBonuses`:
  nur aktive Einträge mit Werten, Whitelist bekannter Stat-Keys, sichere ganze
  Zahlen und Deduplizierung von Id- und Namensverweisen. Ungültige oder
  inaktive Einträge liefern keinen Bonus (INT22-TC-03).
- `previewStatsWithBonuses` verändert die Eingabe nicht: `attribute` und
  `derived` werden geklont; die Step-Deltas behalten die Roheingaben, sodass eine
  spätere Neuberechnung nicht doppelt zählt.
- Die Anrechnung entspricht INT-000020: Attribute additiv, abgeleitete Werte
  nach regulärer Berechnung, GK-Sonderfall unverändert. Ein GEW-Attributbonus
  wirkt nicht erneut auf die bereits berechnete Geschwindigkeit, ein KON-Bonus
  nicht auf die Lebenspunkte (INT22-TC-05).

### Fehlerverhalten

- Schlägt der Fetch von `/api/characters/preview-bonuses` fehl, bleibt die
  Bonusmenge leer; `reportApiError('Passive Boni konnten nicht geladen werden')`
  meldet den Fehler, und die Anzeige zeigt die unveränderten Rohwerte — kein
  Absturz und kein erfundener Bonus.
- Fehlen Bonusquellen oder sind ihre Boni inaktiv beziehungsweise ungültig,
  zeigt der Attribut-Schritt dieselben Werte wie ohne Bonus (INT22-TC-03);
  keine Regression.
- Erst nach dem Attribut-Schritt gewählte Bonusquellen (z. B. Meisterschaften
  in Schritt 9) sind in der bereits durchlaufenen Vorschau nicht enthalten; der
  finale Charakter erhält ihren Bonus dennoch bei Wahl.

### Persistenz

- Die Vorschau ist read-only: `POST /api/characters/preview-bonuses` speichert
  nichts; es gibt keine neuen Datenbankspalten oder Step-Deltas.
- Die angezeigten verbonusten Werte werden nicht in `character_steps.delta`
  geschrieben. Dort bleiben Werte-Pool, Slot-Zuordnung und der Rohwert
  `steps.attribute.attribute` erhalten.
- Erst mit „Charakter fertigstellen" werden die Boni wie unter INT-000020
  beschrieben in `characters.state` (und `passiveBonusStats`) persistiert;
  bereits fertig erstellte Charaktere bleiben unverändert.

### Sicherheitsgrenzen

- Keine neuen Berechtigungswege: Der neue Endpoint ist read-only, nutzt die
  vorhandenen Bibliotheksdaten und liefert ausschließlich die Bonusmenge;
  Client-Eingaben (`steps`) werden über die bestehende Whitelist-Logik
  ausgewertet.
- Die Anzeige im Attribut-Schritt ist rein lesend; es gibt keine Eingabefläche
  für Bonuswerte und keine clientseitige Möglichkeit, abgeleitete Werte direkt
  zu setzen.
- Keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- `backend/src/bonus/creation-preview.test.ts` (mit
  `creation-preview-test-child.ts`, isolierte SQLite-DB, in
  `backend/package.json` registriert): prüft den Vorschau-Endpoint und die
  Übereinstimmung von Vorschau und fertigem Charakter für KON +2 (TC-01/04),
  LP +5 (TC-02/07), den inaktiven Neutralfall (TC-03), GEW/GES (TC-05), den
  namensbasierten Rassenvorteil (TC-06), eine Meisterschaft sowie die
  Nicht-Mutation der Roheingaben.
- Projektprüfungen laut Profil: `npm test`, `npm run typecheck --workspace=backend`
  und `npm run build --workspace=frontend` — grün (automatisierte Tests seit
  27.11.2026 22:38 UTC).
- Das Frontend besitzt keine Unit-Test-Infrastruktur; die UI-Abnahme erfolgt
  über INT22-TC-01 bis -07 (Anzeige von Attribut- und abgeleiteten Boni im
  Attribut-Schritt, Negativfall ohne Bonus, Übereinstimmung mit dem Charakterbogen,
  GEW/GES, Rassenvorteil). Alle Fälle am 27.11.2026 auf dem QA-Commit bestanden.

---

## Mehrfach wählbare Vorteile und Meisterschaften (INT-000023 / SF-000014)

Ziel-Ticket INT-000023 (SF-000014): Vorteile/Stärken und Meisterschaften lassen
sich in der Bibliothek als mehrfach wählbar markieren und mit einer positiven
Obergrenze versehen. In Chronik und Charaktererstellung bleiben sie bis zu dieser
Grenze wiederholt zum regulären Preis erwerbbar; die Anzeige nutzt römische
Zählung statt doppelter Einträge, passive Boni werden je Auswahl summiert.
Stand: 28.11.2026. Dokumentiert ist ausschließlich das implementierte und
QA-geprüfte Verhalten (Rework-PR #21, gemergt 28.11.2026; automatisierte Tests
grün; manuelle QA MCC-001 bis MCC-010 bestanden). Anwendersicht:
[`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg:
[`../README.md`](../README.md).

Nicht im Umfang: neue Datenbankspalten oder Migration, Änderung der
Kosten-/Preislogik, nachträgliche Bearbeitung fertiger Charaktere und der
Dateiimport der Mehrfach-Konfiguration.

### Zweck und Geltungsbereich

| Bereich | Verhalten |
|---|---|
| Bibliothek | Im Erstellungs-/Bearbeitungsformular von Stärken/Vorteilen und Meisterschaften aktiviert die Checkbox „mehrfach wählbar" das Textfeld „maximale Auswahl-Obergrenze". |
| Obergrenze | Nur ganze positive Zahlen (1, 2, 3, …); 0, negative, dezimale und Texteingaben werden abgewiesen. Ohne Checkbox bleibt das Feld verborgen und wirkungslos. |
| Chronik | „Neu erlernen: Stärke" bietet einen mehrfach wählbaren Eintrag bis zur Obergrenze erneut zum regulären Preis an; danach verschwindet er aus „— Ziel wählen —". |
| Creation | „5. Kindheit" (Stärken, zusätzlich auf das 1-Punkt-Budget begrenzt — INT-000028) und „9. Meisterschaften" (Meisterschaften) bieten den Eintrag bis zur Obergrenze erneut an; danach nicht mehr. **Stand INT-000090 (24.12.2026):** In „9. Meisterschaften" gilt zusätzlich je Fertigkeit genau eine Meisterschaft — eine erneute Wahl ersetzt die bisherige Auswahl dieser Fertigkeit, eine mehrfach wählbare Meisterschaft bleibt aber für andere Fertigkeiten bis zur characterweiten Obergrenze wählbar (siehe Abschnitt „Genau eine Meisterschaft je Fertigkeit im Schritt ‚9. Meisterschaften' (INT-000090 / SF-000028)" am Ende dieses Dokuments). |
| Darstellung | Wiederholte Auswahlen erscheinen als ein Eintrag mit römischem Suffix („Flink" → „Flink II"), nicht als mehrere gleichnamige Einträge. |
| Passive Boni | Pro Auswahl wird genau ein Bonus addiert („Flink" KON +1 → „Flink II" KON +2), ohne Id-/Namens-Doppelzählung. |
| Bestand/Regression | Einträge ohne „mehrfach wählbar" verhalten sich wie zuvor (nach einem Kauf nicht erneut wählbar); Altbestand mit nur `staerke` bleibt erhalten. |

Hinweis: In den Creation-Schritten mit Stärken-Punktbudget begrenzt zusätzlich das Punktbudget die wiederholte Auswahl — in „5. Kindheit" mit 1 Punkt (INT-000028), in „6. Ausbildung" mit 2 und in „8. Hobbybedarf" mit 3 Punkten (INT-000027); siehe die beiden Abschnitte unten.

**Stand INT-000030 (28.11.2026):** Die Auswahl-Obergrenze für mehrfach wählbare **Stärken** ist nicht mehr schrittbezogen, sondern gilt charaktersweit über alle Creation-Schritte hinweg (siehe Abschnitt „Charakterweite Auswahl-Obergrenze über alle Creation-Schritte (INT-000030)" am Ende dieses Dokuments). Eine in einem früheren Schritt erreichte Obergrenze blockiert die Stärke auch in späteren Schritten, in denen noch Punktbudget verfügbar ist. Die bereits characterweite Meisterschaftsobergrenze in Schritt 9 bleibt unverändert.

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `shared/src/mehrfachAuswahl.ts` | Zentrale Logik: `parsePositiveInteger`/`isPositiveIntegerInput` (Obergrenze), `readMehrfachConfig`/`istMehrfachWaehlbar`/`maxAuswahlVon` (Lesen), `validateMehrfachConfig` (Speicherprüfung), `zaehleAuswahlen`/`zaehleMeisterschaftAuswahlen`/`istMeisterschaftNochWaehlbar`/`filterVerfuegbareMeisterschaften` (Zählung und Verfügbarkeit), `toRoman`/`displayNameWithCount` (römische Anzeige). Über `shared/src/index.ts` exportiert. |
| `frontend/src/components/library/StrengthsView.tsx`, `MasteriesView.tsx` | Checkbox „mehrfach wählbar" und Textfeld „maximale Auswahl-Obergrenze" (Hinweis „Nur ganze positive Zahlen (1, 2, 3, …)."), Vorvalidierung mit `isPositiveIntegerInput`, Anzeige „mehrfach wählbar (max N)", Wiederherstellung beim „Bearbeiten". |
| `backend/src/routes/library.ts` | `mehrfachSpeicherFehler` ruft `validateMehrfachConfig` für POST und PATCH auf `/api/library/strengths` und `/api/library/masteries` auf; ungültige Konfiguration → HTTP 400. |
| `backend/src/routes/characters.ts` | `xp/spend` (`learn_strength`) liest `readMehrfachConfig`, zählt mit `zaehleAuswahlen` und sperrt je nach Flag entweder nach einem Kauf oder beim Erreichen von `max`; `collectPassiveBonusesForSelections` addiert den Bonus je neuem Kauf. |
| `frontend/src/components/chronicle/CharacterSheet.tsx` | Nutzt `readMehrfachConfig`, `zaehleAuswahlen` und `displayNameWithCount`: blendet Einträge nach Erreichen der Obergrenze aus und zeigt die zusammengefasste Bezeichnung. |
| `frontend/src/components/creation/ZauberStep.tsx` | Schritt „9. Meisterschaften": `poolForSkill`/`availablePool` auf Basis von `filterVerfuegbareMeisterschaften`; characterweite Obergrenze für mehrfach wählbare Meisterschaften, je Fertigkeit höchstens eine Auswahl für alle übrigen. **Seit INT-000090** setzt `setPflichtForSkill` die Auswahl einer Fertigkeit auf genau einen Eintrag (Ersetzen statt Aufstocken). `fillRandomly` prüft gegen den gefüllten Zwischenstand. |
| `backend/src/mehrfach/mehrfach-auswahl.test.ts`, `mehrfach-auswahl-test-child.ts` | Automatisierte Prüfung (isolierte SQLite-DB im Kindprozess), siehe „Prüfungen". |

### Datenfluss

1. **Bibliothek:** Ist die Checkbox aktiv, speichert `buildConfig`/`handleSubmit` im `config`-JSON `mehrfach_waehlbar: 'true'` und `max_auswahl: <Zeichenkette>`; ohne Checkbox werden beide Schlüssel nicht geschrieben. „Bearbeiten" liest Flag und Wert über `readMehrfachConfig` zurück. Die Liste zeigt „mehrfach wählbar (max N)".
2. **Speicherprüfung:** POST/PATCH der Tabellen `strengths` und `masteries` weisen eine gesetzte Checkbox ohne gültige positive Obergrenze mit HTTP 400 zurück; bei „mehrfach wählbar" muss die maximale Auswahl-Obergrenze eine positive ganze Zahl sein. Das Frontend meldet vorab „Maximale Auswahl-Obergrenze: bitte eine positive ganze Zahl eingeben (z. B. 3)." und lässt das Formular offen.
3. **Chronik:** `POST /api/characters/:id/xp/spend` mit `kind: 'learn_strength'` lädt die Bibliothekskonfiguration, zählt vorhandene Auswahlen (Id oder normalisierter Name) und erlaubt den Kauf zum regulären, unveränderten Preis (`kosten`), solange `anzahl < max` gilt. Bei jedem Kauf wird genau ein passiver Bonus auf den gespeicherten Zustand angewendet; der XP-Verlauf protokolliert jede Ausgabe einzeln.
4. **Creation Stärken:** In „5. Kindheit" bleibt die Stärke auswählbar, solange die Auswahlzahl unter `max` liegt (Anzeige „Auswahl n / N") **und** das Budget den regulären Preis deckt. Seit INT-000028 beträgt dieses Budget 1 Punkt, womit bei Kosten 1 trotz Obergrenze ≥ 2 nur eine Auswahl möglich ist; danach ist die Karte deaktiviert. Beim Abschluss übernimmt `buildFinalCharacter` alle Auswahlen (inkl. Altbestand-Fallback von `staerke`), und die Boni werden einmal pro Auswahl angewendet.
5. **Creation Meisterschaften:** In „9. Meisterschaften" filtert `filterVerfuegbareMeisterschaften` den Pool je Auswahlfeld. Für mehrfach wählbare Meisterschaften zählt `zaehleMeisterschaftAuswahlen` characterweit über alle Fertigkeiten — die Obergrenze gilt pro Eintrag, nicht pro Fertigkeit. Nach Erreichen der Obergrenze verschwindet die Option aus allen Auswahlfeldern und wird vom `onChange` (`pool.find`) nicht mehr akzeptiert. Alle übrigen Einträge behalten das je-Fertigkeit-Verhalten.
6. **Darstellung:** `displayNameWithCount` hängt ab der zweiten Auswahl das römische Suffix an (2 → II, 3 → III, …). Der Charakterbogen fasst wiederholte Auswahlen zu genau einem Eintrag zusammen; Vorschau und Bonusanrechnung verwenden dieselbe Zählsemantik.

### Validierung

- **Obergrenze:** `isPositiveIntegerInput` erlaubt nur `^[1-9]\d*$`; `parsePositiveInteger` akzeptiert ausschließlich sichere ganze Zahlen ≥ 1. `0`, negative und dezimale Werte sowie Text werden verworfen (`null`).
- **Konfiguration:** `readMehrfachConfig` ist tolerant (JSON-String oder Objekt, boolean oder `'true'`; unlesbare Werte → `flag:false`/`max:null`). `aktiv` ist nur wahr, wenn Checkbox **und** gültige positive Obergrenze vorliegen. `validateMehrfachConfig` verlangt bei gesetzter Checkbox eine gültige Obergrenze; ohne Checkbox bleibt der Wert der Obergrenze unerheblich.
- **Kauf (Chronik):** Nicht mehrfach wählbare Einträge werden nach dem ersten Kauf gesperrt; mehrfach wählbare beim Erreichen von `max` (Antwort „Maximale Auswahl-Obergrenze (N) erreicht"). Pro Kauf wird genau ein Bonus gezählt, Id- und Namensverweise auf denselben Eintrag zählen nicht doppelt.
- **Meisterschaften (Creation):** Die Obergrenze wird characterweit durchgesetzt; bereits getroffene Auswahlen für andere Fertigkeiten zählen mit. Verweise in Altbeständen mit Namen statt Id werden normalisiert mitgezählt.

### Fehlerverhalten

- **Ungültige Obergrenze:** Das Formular bleibt offen, zeigt den Alert „Maximale Auswahl-Obergrenze: bitte eine positive ganze Zahl eingeben (z. B. 3)." und speichert nichts. Eine umgangene UI wird serverseitig mit HTTP 400 abgewiesen.
- **Obergrenze erreicht:** Der Eintrag wird nicht mehr in der Auswahl angeboten (Chronik „— Ziel wählen —", Creation „Stärke wählen"/Meisterschafts-Comboboxen). Ein direkter Kaufversuch in der Chronik wird mit der Obergrenzen-Meldung abgelehnt.
- **Defekte/unlesbare Konfiguration:** Wird tolerant als „nicht mehrfach wählbar" behandelt; es entsteht kein Fehler und kein ungültiger Bonus.
- **Altbestand:** Einträge mit nur `staerke` (alte Step-Deltas) bleiben erhalten; nicht mehrfach wählbare Einträge verhalten sich unverändert. Namen statt Id werden normalisiert, sodass Bestandsauswahlen korrekt mitgezählt werden.
- **Mehrfachauswahl-Meisterschaft:** Der zuvor gemeldete Fall, dass „Meisterflink" nach zwei Auswahlen in Schritt 9 weiter angeboten und eine dritte Auswahl akzeptiert wurde, ist behoben (MCC-010).

### Persistenz

- Die Konfiguration liegt im bestehenden `config`-JSON der Tabellen `strengths` und `masteries`; keine neuen Spalten und keine Migration.
- Wiederholte Auswahlen werden als mehrere Verweise (Id oder Name) in den bestehenden Strukturen gespeichert (`state.staerken`, Step-Delta `kindheit.staerken` mit Altbestand-Fallback auf `staerke`, `steps.Zauber.pflicht` für Meisterschaften). Die Zusammenfassung zu „Flink II" ist eine Anzeige; die Rohauswahlen bleiben erhalten.
- Der XP-Verlauf in `characterXpLog` enthält pro Kauf einen eigenen Eintrag zum regulären Preis; die passiven Boni werden mit `characters.state` gespeichert.
- Bereits fertig erstellte Charaktere werden nicht nachträglich verändert; eine neue Konfiguration wirkt erst bei erneutem Kauf/Erlernen.

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; Bibliotheks- und Charakterrouten bleiben unverändert.
- Die Speicherprüfung `validateMehrfachConfig` läuft serverseitig für POST und PATCH, auch wenn das Frontend umgangen wird; nur sichere ganze Zahlen und bekannte Konfigurationsschlüssel werden übernommen.
- Die Filter-/Zähllogik ist rein clientseitig bzw. liegt in `@mcc/shared`; sie ändert keine Preise und führt keine privilegierten Operationen aus. Keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- `backend/src/mehrfach/mehrfach-auswahl.test.ts` (mit Kindprozess und isolierter SQLite-DB, in `backend/package.json` registriert): prüft Nur-positive-Ganzzahl-Validierung und Config-Lesen, römische Zählung und Auswahlzählung, die characterweite Meisterschafts-Obergrenze (MCC-010) inkl. Altbestand/Namensverweise und Nicht-Mehrfach-Fälle sowie Bibliothek-/Chronik-/Erstellungs-Integration.
- Projektprüfungen laut Profil: `npm test`, `npm run typecheck --workspace=backend` und `npm run build --workspace=frontend` — grün.
- Das Frontend besitzt keine Unit-Test-Infrastruktur; die UI-Abnahme erfolgt über die manuellen Testfälle MCC-001 bis MCC-010 (Konfiguration und ungültige Obergrenzen, Kauf bis Obergrenze in Chronik und Creation, römische Zählung, summierte Boni, Meisterschaftsobergrenze in Schritt 9) — am 28.11.2026 alle bestanden.

---

## Kostenabzug bei wiederholter Auswahl mehrfach wählbare Stärken im Creation-Punkteschritt (INT-000027 / SF-000014)

Ziel-Ticket INT-000027 (SF-000014): In Creation-Schritten mit einem Stärken-Punktbudget kostet auch die zweite und jede weitere Auswahl einer mehrfach wählbaren Stärke den in der Bibliothek konfigurierten regulären Preis. Punktbudget und maximale Auswahl-Obergrenze wirken gemeinsam als Begrenzung. Stand: 28.11.2026. Dokumentiert ist ausschließlich das implementierte und QA-geprüfte Verhalten (PR #23, gemergt 28.11.2026; automatisierte Tests grün seit 28.11.2026 08:27 UTC; manuelle QA MCC-027-01 bis -11 bestanden). Baut auf INT-000023 auf; Konfiguration, römische Zählung, summierte Boni und Chronik-Kauflogik bleiben unverändert. Anwendersicht: [`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg: [`../README.md`](../README.md).

Nicht im Umfang: neue Konfigurationsfelder oder Datenbankspalten, eine Änderung der Preise selbst und eine nachträgliche Änderung fertiger Charaktere. Der Kostenabzug in „5. Kindheit" mit 1 Punkt ist Gegenstand von INT-000028 (nächster Abschnitt); er verwendet dieselben geteilten Helper.

**Stand INT-000029 (28.11.2026):** Die fachliche Kosten-, Budget- und Obergrenzenlogik dieses Abschnitts bleibt unverändert. Die im Folgenden beschriebene UI-Sondermechanik (Eintrag mit römischem Suffix und Entfernen-Schaltfläche über dem Auswahlbereich) wurde im Creation-Auswahlbereich durch das Toggle-Muster identischer, per erneutem Klick abwählbarer Karten ersetzt (siehe Abschnitt „Toggle-Auswahl mehrfach wählbaren Stärken … (INT-000029)" am Ende dieses Dokuments).

**Stand INT-000030 (28.11.2026):** Zusätzlich zur schrittbezogenen Zählung wird die Auswahlzahl einer mehrfach wählbaren Stärke nun über alle Creation-Schritte hinweg kumuliert (siehe Abschnitt „Charakterweite Auswahl-Obergrenze … (INT-000030)" am Ende dieses Dokuments). Die Obergrenze blockiert die Stärke damit auch in späteren Schritten, in denen noch Punktbudget verfügbar ist; die Kostenlogik und das Punktbudget je Schritt bleiben unverändert.

### Zweck und Geltungsbereich

| Bereich | Verhalten |
|---|---|
| Punkteschritte | „6. Ausbildung" („Stärken-Punkte: 2") und „8. Hobbybedarf" („Stärken-Punkte: 3") rendern über `PointDistributionStep`; die Änderung wirkt damit generisch in beiden Schritten. |
| Kosten | Jede Auswahl — auch die zweite und jede weitere derselben mehrfach wählbaren Stärke — zieht den regulären Kostenwert vom verfügbaren Punktbudget ab. |
| Begrenzung | Eine weitere Auswahl wird nur angeboten und akzeptiert, wenn die Obergrenze noch nicht erreicht ist **und** das Restbudget für den Preis reicht. |
| Zähler | „Stärken-Punkte" sinkt nach jeder Auswahl um den Kostenwert; das Entfernen einer Auswahl erstattet ihn. |
| „5. Kindheit" | Zum Zeitpunkt von INT-000027 ohne Punktbudget; seit INT-000028 zeigt auch dieser Schritt „Stärken Punkte: 1" mit Kostenabzug, sodass bei Kosten 1 nur eine Auswahl möglich ist (MCC-028-01 bis -06). Die geteilten Helper bleiben identisch; der frühere Fall MCC-027-10 (zwei Auswahlen in Schritt 5) ist damit nicht mehr erreichbar. |
| Chronik / Boni | Chronik-XP-Käufe zum regulären Preis, römische Zählung („Flink II") und summierte passive Boni aus INT-000023 bleiben unverändert (MCC-027-11). |

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `shared/src/mehrfachAuswahl.ts` | Neu: `staerkenPunkteVerbrauch(auswahlen, kostenVon)` summiert den Preis über **alle** Auswahlen (Fallback 1 bei unbekanntem/ungültigem Wert), `zaehleStaerkenAuswahlen`, `maxAuswahlVonEintrag` (1 bei nicht mehrfach wählbar) und `istStaerkeNochWaehlbar(eintrag, auswahlen, verfuegbarePunkte)` — die gemeinsame Bedingung „Obergrenze **und** Budget". `StaerkenWahlEintrag` bündelt `id`, `kosten`, `mehrfach`, `max`. Über `shared/src/index.ts` exportiert. |
| `frontend/src/components/creation/PointDistributionStep.tsx` | Lädt Stärken inkl. `kosten`, `mehrfach`, `max`; berechnet `staerkenUsed` und `staerkenAvailable`; steuert Zähler, `onValid`, Button-Deaktivierung, `handleStaerke` und `fillRandomly`. |
| `frontend/src/components/creation/AusbildungStep.tsx`, `HobbybedarfStep.tsx` | Nutzen `PointDistributionStep` für „6. Ausbildung" bzw. „8. Hobbybedarf"; unverändert. |
| `backend/src/mehrfach/mehrfach-auswahl.test.ts` | Neue Unit-Tests der Helper-Logik (siehe „Prüfungen"). |

### Datenfluss

1. **Laden:** `PointDistributionStep` liest `/api/library/strengths` und übernimmt je Stärke `kosten` (aus `config`, Fallback 1), `mehrfach` und `max` aus `readMehrfachConfig`. `eligibleStaerken` enthält Stärken innerhalb der Kosten-Grenze; mehrfach wählbare mit erreichter Obergrenze fallen heraus.
2. **Verbrauch:** `staerkenUsed = staerkenPunkteVerbrauch(staerken, kostenVon)` zählt jeden Eintrag der Auswahlliste, also auch Wiederholungen derselben Stärke; `staerkenAvailable = staerkenPoints − staerkenUsed`. Der Zähler „Stärken-Punkte" zeigt `staerkenAvailable`; `onValid` verlangt `staerkenAvailable === 0` (neben Fertigkeits- und Ressourcenpunkten).
3. **Auswahl:** `handleStaerke` akzeptiert eine weitere Auswahl nur bei `istStaerkeNochWaehlbar` (Obergrenze nicht erreicht **und** `verfuegbarePunkte >= kosten`) und speichert die Id in `steps.<Schritt>.staerken`; nicht mehrfach wählbare Stärken bleiben per Toggle abwählbar.
4. **Anzeige/Sperre:** Der Stärken-Button ist deaktiviert, sobald `istStaerkeNochWaehlbar` false ist — also bei erreichter Obergrenze **oder** fehlendem Budget. Mehrfach gewählte Stärken erscheinen als ein Eintrag mit römischem Suffix („Flink II") und einer Schaltfläche zum Entfernen einer einzelnen Auswahl. *(Stand INT-000029: im Creation-Auswahlbereich durch identische, per Klick abwählbare Karten ohne Entfernen-Schaltfläche ersetzt; „Flink II" bleibt ausschließlich die Ergebnisdarstellung.)*
5. **Entfernen:** `removeOneStaerke` entfernt genau eine Auswahl; der Verbrauch wird neu berechnet und die Punkte werden erstattet (MCC-027-06). *(Stand INT-000029: ausgelöst durch erneuten Klick auf die betreffende Karte, nicht mehr durch eine Entfernen-Schaltfläche.)*
6. **Zufällig ausfüllen:** `fillRandomly` erlaubt Wiederholungen bis zur Obergrenze, wählt mit `pickExactCostSubset` gegen das verbleibende Budget und hängt an bestehende Auswahlen an.

### Validierung

- `istStaerkeNochWaehlbar` verlangt gleichzeitig `zaehleStaerkenAuswahlen < maxAuswahlVonEintrag` und `verfuegbarePunkte >= kosten`. `maxAuswahlVonEintrag` liefert 1, wenn die Stärke nicht mehrfach wählbar ist.
- Kosten sind der konfigurierte Bibliothekswert; bei fehlenden, nicht finiten oder ungültigen Werten greift Fallback 1 (Altbestand). Nur `kosten > 0` zählt.
- `onValid` des Schritts bleibt unverändert: „Weiter" ist erst aktiv, wenn alle drei Budgets (Fertigkeiten, Ressourcen, Stärken) auf 0 sind.

### Fehlerverhalten

- **Budget aufgebraucht vor Obergrenze:** z. B. Obergrenze 3, Kosten 1, 2 Punkte → genau zwei Auswahlen, danach „Auswahl 2 / 3" und deaktivierter Button; kein „FlinkDrei III", keine Fehlermeldung (MCC-027-07).
- **Obergrenze erreicht vor Budget:** Obergrenze 2, Kosten 1, 3 Punkte → zwei Auswahlen, 1 Punkt verbleibend; die Stärke wird nicht mehr angeboten, der Restpunkt kann für eine andere Stärke ausgegeben werden (MCC-027-08).
- **Beide Grenzen erreicht:** Bei „Stärken-Punkte: 0" werden auch andere Stärken nicht angeboten (MCC-027-05).
- **Entfernen:** Jede Entfernung erstattet den Preis und macht die Option wieder verfügbar, solange Budget und Obergrenze es erlauben (MCC-027-06).
- **Regression:** Nicht mehrfach wählbare Stärken bleiben abwählbar (MCC-027-09); der frühere Fall MCC-027-10 (zwei Auswahlen einer Kosten-1-Stärke in „5. Kindheit") ist durch INT-000028 ersetzt — dort ist nur noch eine Auswahl möglich. Chronik-Käufe, römische Zählung und summierte Boni bleiben erhalten (MCC-027-11).

### Persistenz

- Keine neuen Datenbankspalten und keine Migration. Die wiederholten Auswahlen liegen als mehrere Ids im bestehenden Step-Delta `staerken` (bzw. `staerke`-Fallback in „5. Kindheit"); die Zusammenfassung zu „Flink II" ist eine Anzeige.
- Der Verbrauch wird nicht separat gespeichert, sondern bei jedem Render aus den Auswahlen und den Bibliothekskosten neu berechnet; `updateStepDelta` schreibt nur die Auswahlliste.
- Fertig erstellte Charaktere und der XP-Verlauf der Chronik werden nicht verändert.

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; die Bibliotheks- und Charakterrouten bleiben unverändert.
- Die Begrenzung ist reine Client-/`@mcc/shared`-Logik; sie ändert keine Preise serverseitig und führt keine privilegierten Operationen aus. Ungültige Kostenwerte fallen tolerant auf 1 zurück; es entsteht kein Fehler und kein negativer Verbrauch.
- Keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- `backend/src/mehrfach/mehrfach-auswahl.test.ts` (in `backend/package.json` registriert): neue INT-000027-Tests — „jede Auswahl … kostet den regulären Preis" (2 Punkte/Kosten 1/Obergrenze 2 ⇒ genau zwei Auswahlen, danach 0; Fallback 1), „Punktbudget und Obergrenze wirken gemeinsam" (Budget blockiert vor Obergrenze, Obergrenze lässt 1 Punkt für eine andere Stärke) sowie „höherer Preis, Entfernen und nicht mehrfach wählbare Stärken bleiben unverändert".
- Projektprüfungen laut Profil: `npm test`, `npm run typecheck --workspace=backend` und `npm run build --workspace=frontend` — grün (automatisierte Tests seit 28.11.2026 08:27 UTC).
- Das Frontend besitzt keine Unit-Test-Infrastruktur; die UI-Abnahme erfolgt über die manuellen Testfälle MCC-027-01 bis -11 (Konfiguration und Kosten in Bibliothek, Kostenabzug und Zähler in „6. Ausbildung" und „8. Hobbybedarf", Budget- und Obergrenzen-Grenzen, Entfernen/Erstattung, Nicht-Mehrfach-Regression, „5. Kindheit", Chronik) — am 28.11.2026 auf Commit `9b3c1ed` alle bestanden.

---

## 1-Punkt-Budget für Stärken in „5. Kindheit" (INT-000028 / SF-000014)

Ziel-Ticket INT-000028 (SF-000014): Der Creation-Schritt „5. Kindheit" erhält
für Stärken ein Punktbudget von genau 1 Punkt. Die Überschrift heißt jetzt
**„Stärken Punkte: 1"** (statt „Stärken gewählt"), und jede Auswahl — auch einer
mehrfach wählbaren Stärke — kostet ihren regulären Preis vom Budget. Bei Kosten 1
ist damit genau eine Auswahl möglich, selbst wenn die Obergrenze ≥ 2 wäre.
Stand: 28.11.2026. Dokumentiert ist ausschließlich das implementierte und
QA-geprüfte Verhalten (PR #25, gemergt 28.11.2026; automatisierte Tests grün seit
28.11.2026 12:15 UTC; manuelle QA MCC-028-01 bis -08 bestanden). Baut auf
INT-000027 auf und verwendet dessen geteilte Helper; die Punkteschritte
„6. Ausbildung" und „8. Hobbybedarf" bleiben unverändert. Anwendersicht:
[`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg:
[`../README.md`](../README.md).

Nicht im Umfang: Änderungen an Konfiguration, Preisen, römischer Zählung,
summierten Boni, Chronik-Kauflogik oder den Punkteschritten 6 und 8; keine
neuen Datenbankspalten und keine nachträgliche Änderung fertiger Charaktere.

**Stand INT-000030 (28.11.2026):** Die charaktersweite Kumulation der Auswahl-Obergrenze (eigener Abschnitt am Ende dieses Dokuments) ergänzt das 1-Punkt-Budget dieses Schritts: Sowohl eine hier als auch eine in einem späteren Schritt getroffene Auswahl zählt in das globale Limit, und eine dort erreichte Obergrenze sperrt die Karte beim erneuten Öffnen von Schritt 5. Am 1-Punkt-Budget selbst ändert sich nichts.

### Zweck und Geltungsbereich

| Bereich | Verhalten |
|---|---|
| Schritt „5. Kindheit" | Zähler **„Stärken Punkte: N"** mit Startwert 1; der Text „Stärken gewählt" kommt nicht mehr vor. |
| Kosten | Jede Auswahl zieht den in der Bibliothek konfigurierten Kostenwert vom 1-Punkt-Budget ab (Fallback 1 bei unbekanntem Wert). |
| Begrenzung | Eine weitere Auswahl wird nur angeboten und akzeptiert, wenn Obergrenze **und** Restbudget den Preis zulassen. |
| Kosten 1 | Genau eine Auswahl — auch bei mehrfach wählbarer Stärke mit Obergrenze ≥ 2 und auch einer anderen Stärke. Danach „Stärken Punkte: 0" und keine weitere Auswahl. |
| Entfernen | Stand INT-000029: Eine Auswahl lässt sich durch erneuten Klick auf die betreffende Karte zurücknehmen; der Punkt wird vollständig erstattet. Die frühere Schaltfläche „<Name> entfernen" gibt es nicht mehr. |
| Fertigkeitspunkte | Der zweite Zähler „Fertigkeits-Punkte: 20" und die 20-Punkte-Verteilung bleiben unverändert. |
| Regression | „6. Ausbildung" (2 Punkte) und „8. Hobbybedarf" (3 Punkte), Chronik, römische Zählung („Flink II") und summierte Boni bleiben wie in INT-000023/INT-000027. |

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `frontend/src/components/creation/KindheitStep.tsx` | `STAERKEN_PUNKTE = 1`; Zähler „Stärken Punkte: {staerkenAvailable}"; `eligibleStaerken` (Preis ≤ Budget), `staerkenVerbrauch`/`staerkenAvailable`, `handleStaerke`, `removeOneStaerke`, Button-Deaktivierung und `onValid`. Stand INT-000029: übernimmt zugänglichen Namen und Toggle-Muster aus Schritt 6/8 (ohne Entfernen-Muster). |
| `shared/src/mehrfachAuswahl.ts` | Unverändert wiederverwendet: `staerkenPunkteVerbrauch`, `zaehleStaerkenAuswahlen`, `maxAuswahlVonEintrag`, `istStaerkeNochWaehlbar` (Obergrenze **und** Budget) sowie `displayNameWithCount`. |
| `backend/src/mehrfach/mehrfach-auswahl.test.ts` | Neuer automatisierter Test der 1-Punkt-Fälle (siehe „Prüfungen"). |

### Datenfluss

1. **Laden:** `KindheitStep` liest `/api/library/skills` und `/api/library/strengths`; je Stärke werden `kosten` (Fallback 1), `mehrfach` und `max` aus `readMehrfachConfig` übernommen. Wiederhergestellt werden gespeicherte `staerken` (bzw. Altbestand `staerke`).
2. **Verbrauch:** `staerkenAvailable = 1 − staerkenPunkteVerbrauch(staerken, kostenVon)`; der Zähler zeigt diesen Wert. Nur Stärken mit `kosten ≤ 1` sind überhaupt wählbar.
3. **Auswahl:** `handleStaerke` akzeptiert eine weitere Auswahl nur bei `istStaerkeNochWaehlbar` (Obergrenze nicht erreicht **und** `verfuegbarePunkte ≥ kosten`); nicht mehrfach wählbare Stärken bleiben per Toggle abwählbar.
4. **Anzeige/Sperre:** Ist das Budget aufgebraucht (oder die Obergrenze erreicht), wird keine weitere Karte angeboten und eine weitere Auswahl wird nicht akzeptiert. Stand INT-000029: Mehrfach gewählte Stärken erscheinen als identische, per Klick abwählbare Karten im Auswahlbereich; die frühere Darstellung als ein Eintrag mit römischem Suffix und „<Name> entfernen" ist entfernt.
5. **Gültigkeit:** `onValid` verlangt `staerkenAvailable ≤ 0` **und** `availablePoints ≤ 0`; „Weiter" ist erst aktiv, wenn beide Budgets auf 0 sind.
6. **Entfernen:** `removeOneStaerke` entfernt genau eine Auswahl; der Verbrauch wird neu berechnet und der Punkt erstattet. Stand INT-000029: ausgelöst durch erneuten Klick auf die betreffende Karte.

### Validierung

- `istStaerkeNochWaehlbar` verlangt gleichzeitig `zaehleStaerkenAuswahlen < maxAuswahlVonEintrag` und `verfuegbarePunkte ≥ kosten`. Bei einer Kosten-1-Stärke ist nach der ersten Auswahl `verfuegbarePunkte = 0`, damit ist die Bedingung für jede weitere Auswahl false.
- Kosten sind der konfigurierte Bibliothekswert; ungültige, nicht finite oder nicht positive Werte fallen auf 1 zurück. Es entsteht kein negativer Verbrauch.
- Die Bezeichnung „Stärken Punkte:" wird aus dem laufenden UI übernommen (Accessibility Tree), entsprechend dem Muster aus Schritt 6; es wird kein eigenes Etikett erfunden.

### Fehlerverhalten

- **Zweite Auswahl trotz Obergrenze:** Bei Obergrenze 2 und Kosten 1 bleibt die Karte nach der ersten Auswahl deaktiviert („Auswahl 1 / 2", „Stärken Punkte: 0"); „Auswahl 2 / 2" erscheint nicht und ein Klick wird nicht angenommen (MCC-028-03/-04). Wie in Schritt 6/8 bleibt die Karte als deaktivierter Button im DOM, ist aber nicht auswählbar.
- **Andere Stärke nach Verbrauch:** Auch andere Bibliotheksstärken sind bei „Stärken Punkte: 0" deaktiviert; es bleibt bei genau einer ausgewählten Stärke (MCC-028-05).
- **Abwählen:** Stand INT-000029: Ein erneuter Klick auf die gewählte Karte gibt den Punkt vollständig zurück; die Karte ist erneut ungewählt und mit „Auswahl 0 / 2" auswählbar (MCC-028-06). Eine Schaltfläche „<Name> entfernen" gibt es nicht mehr.
- **Regression:** Schritt 6 zeigt weiter zwei, Schritt 8 drei Auswahlen zu je 1 Punkt inkl. „Flink II" (MCC-028-07/-08); Chronik-Käufe und Boni bleiben unverändert. Defekte Bibliotheksdaten werden wie zuvor über `reportApiError('Bibliotheksdaten konnten nicht geladen werden')` gemeldet.

### Persistenz

- Keine neuen Datenbankspalten und keine Migration. Das 1-Punkt-Budget wird nicht gespeichert, sondern bei jedem Render aus der Auswahlliste und den Bibliothekskosten neu berechnet.
- Das Step-Delta `kindheit` enthält weiterhin `skills`, `staerke` (Altbestand-Fallback) und `staerken` als Liste; `saveDelta` schreibt ausschließlich diese Auswahlliste.
- Fertig erstellte Charaktere und der XP-Verlauf der Chronik werden nicht verändert; die Zusammenfassung zu „Flink II" bleibt eine Anzeige.

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; die Bibliotheks- und Charakterrouten bleiben unverändert.
- Die Begrenzung ist reine Client-/`@mcc/shared`-Logik; sie ändert keine Preise serverseitig und führt keine privilegierten Operationen aus. Ungültige Kostenwerte fallen tolerant auf 1 zurück; es entsteht kein negativer Verbrauch.
- Keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- `backend/src/mehrfach/mehrfach-auswahl.test.ts` (in `backend/package.json` registriert): neuer INT-000028-Test — 1 Punkt, Kosten 1, Obergrenze 2 ⇒ genau eine Auswahl; nach dieser ist `istStaerkeNochWaehlbar` für dieselbe **und** eine andere Stärke false; Entfernen gibt den Punkt zurück; eine nicht mehrfach wählbare Stärke verbraucht ebenfalls den einen Punkt.
- Projektprüfungen laut Profil: `npm test`, `npm run typecheck --workspace=backend` und `npm run build --workspace=frontend` — grün (automatisierte Tests seit 28.11.2026 12:15 UTC).
- Das Frontend besitzt keine Unit-Test-Infrastruktur; die UI-Abnahme erfolgt über die manuellen Testfälle MCC-028-01 bis -08 (Anzeige „Stärken Punkte: 1/0" ohne „Stärken gewählt", eine Auswahl bei Kosten 1 trotz Obergrenze 2, Ablehnung der zweiten Auswahl und anderer Stärken, Erstattung beim Entfernen, unveränderte Schritte 6 und 8) — am 28.11.2026 auf Commit `447f7a9a` alle bestanden.

---

## Toggle-Auswahl mehrfach wählbaren Stärken im Creation-Auswahlbereich (INT-000029 / SF-000014)

Ziel-Ticket INT-000029 (SF-000014): Die Auswahl mehrfach wählbaren Stärken in den Creation-Punkteschritten folgt demselben Toggle-Muster wie bei allen anderen Stärken — einmal anklicken = auswählen, erneut anklicken = genau eine Auswahl abwählen. Die bisherige Sondermechanik (rote Hervorhebung, gesonderter Bereich „über dem Fenster", Kreuz bzw. Schaltfläche „<Name> entfernen") ist entfernt. Die fachliche Kosten-, Budget- und Obergrenzenlogik aus INT-000027/INT-000028 sowie die Ergebnisdarstellung mit römischer Zählung und summierten Boni aus INT-000023 bleiben unverändert. Anwendersicht: [`anwenderhandbuch.md`](anwenderhandbuch.md).

**Stand INT-000030 (28.11.2026):** Das Toggle-Muster bleibt unverändert; lediglich die Frage, ob eine weitere Karte angeboten wird und welchen Wert die Anzeige „Auswahl N / M" zeigt, folgt nun der charaktersweiten Obergrenze aus INT-000030. Die im aktuellen Schritt abwählbaren Karten (`ausgewaehlt`) bleiben schrittbezogen (siehe Abschnitt „Charakterweite Auswahl-Obergrenze über alle Creation-Schritte (INT-000030)" am Ende dieses Dokuments).

### Geltungsbereich

| Bereich | Verhalten |
|---|---|
| Punkteschritte | „5. Kindheit" (`KindheitStep`, 1 Punkt), „6. Ausbildung" und „8. Hobbybedarf" (`PointDistributionStep`, 2 bzw. 3 Punkte). |
| Toggle | Jede Karte ist eine Schaltfläche mit `aria-pressed`: gewählte Karte anklicken ⇒ eine Auswahl weniger, ungewählte Karte anklicken ⇒ eine Auswahl mehr. |
| Identische Karten | Je getroffener Auswahl steht eine Karte mit dem einfachen Namen („Flink") im Auswahlbereich; solange Obergrenze **und** Restbudget eine weitere Auswahl erlauben, folgt eine weitere identische Karte darunter. |
| Begrenzung | Keine Karte über die Obergrenze hinaus und keine Auswahl ohne ausreichendes Restbudget (`istStaerkeNochWaehlbar`). Die Zähler „Stärken Punkte:"/„Stärken-Punkte:" bleiben nach Auswahl und Abwahl korrekt. |
| Ergebnis | „Flink II" und summierte passive Boni erscheinen weiterhin nur im Charakterbogen; Meisterschaften und Chronik-XP-Käufe bleiben unverändert. |

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `shared/src/mehrfachAuswahl.ts` | Neu: `anzahlStaerkenKarten(eintrag, auswahlen, verfuegbarePunkte)` liefert die Anzahl der Karten: eine je Auswahl plus eine weitere, solange `istStaerkeNochWaehlbar` wahr ist; nicht mehrfach wählbare Stärken haben unverändert eine Karte. Über `shared/src/index.ts` exportiert. |
| `frontend/src/components/creation/PointDistributionStep.tsx` | `eligibleStaerken` filtert nur noch nach Kosten; `handleStaerke(s, isSelected)` wählt ab bzw. fügt hinzu; der Grid rendert je Stärke `anzahlStaerkenKarten` Karten mit `aria-pressed` und deaktiviert nur ungewählte Karten bei fehlendem Budget/Obergrenze. Sonderbereich und Entfernen-Schaltfläche entfernt, pressed-Zustand neutral statt rot. |
| `frontend/src/components/creation/KindheitStep.tsx` | Entsprechende Umstellung für den 1-Punkt-Schritt; `saveDelta` schreibt weiterhin `skills`, `staerke` und `staerken`. |
| `backend/src/mehrfach/mehrfach-auswahl.test.ts` | Neuer Test „identische, auswählbare Karten je Auswahl plus eine weitere Karte" (Obergrenze 2 und 3, Budget-Grenze, 1-Punkt-Schritt, nicht mehrfach wählbare Stärke). |

### Prüfungen

- `npm test`, `npm run typecheck --workspace=backend` und `npm run build --workspace=frontend` laut Projektprofil grün.
- Manuelle UI-Abnahme über MCC-029-01 bis -10: identische Karten, Toggle-Abwahl mit Erstattung und Zähler, keine Entfernen-Schaltfläche, kein „Flink II" und keine rote Hervorhebung im Auswahlbereich, Obergrenze/Budget gemeinsam, Schritt 5 mit 1 Punkt, nicht mehrfach wählbare Regression sowie Chronik-Ergebnis mit „Flink II" und KON 16.

---

## Charakterweite Auswahl-Obergrenze über alle Creation-Schritte (INT-000030 / SF-000014)

Ziel-Ticket INT-000030 (SF-000014): Die „maximale Auswahl-Obergrenze" einer mehrfach wählbaren Stärke gilt als globales, **charaktersweites Limit**. Auswahlen werden über alle Creation-Schritte hinweg kumuliert, nicht je Schritt neu gezählt. Ist die Obergrenze in einem Schritt erreicht, wird die Stärke in allen weiteren Schritten mit Stärkenwahl nicht mehr als auswählbare Option angeboten und eine weitere Auswahl nicht akzeptiert — auch wenn dort noch Punktbudget verfügbar ist. Das Punktbudget je Schritt (INT-000027/INT-000028) bleibt zusätzlich wirksam. Stand: 28.11.2026. Dokumentiert ist ausschließlich das implementierte und QA-geprüfte Verhalten (PR #29, gemergt 28.11.2026; automatisierte Tests grün; manuelle QA MCC-030-01 bis -05 bestanden). Anwendersicht: [`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg: [`../README.md`](../README.md).

Nicht im Umfang: Änderungen an Konfiguration, Preisen, römischer Zählung, summierten Boni, Meisterschafts- und Chroniklogik oder den Punktbudgets selbst; keine neuen Datenbankspalten und keine nachträgliche Änderung fertiger Charaktere.

**Stand INT-000031 (29.11.2026):** Die charaktersweite Zählung gilt inzwischen für **alle** Stärken. Nicht mehrfach wählbare Stärken sind dadurch charaktersweit genau einmal wählbar und werden in Folge-Schritten nicht mehr angeboten (siehe Abschnitt „Charakterweite Sperre nicht mehrfach wählbare Stärken (INT-000031)" am Ende dieses Dokuments). Die hier für mehrfach wählbare Stärken beschriebene Obergrenzenlogik bleibt unverändert.

### Zweck und Geltungsbereich

| Bereich | Verhalten |
|---|---|
| Kumulation | Die Auswahlzahl einer mehrfach wählbaren Stärke wird über „5. Kindheit" (inkl. Altbestand `staerke`), „6. Ausbildung", „8. Hobbybedarf" und Kultur-Gewährungen hinweg gezählt — charaktersweit, nicht pro Schritt. |
| Obergrenze | Eine weitere Auswahl wird nur angeboten und akzeptiert, wenn die charaktersweite Auswahlzahl die Obergrenze noch nicht erreicht hat **und** im aktuellen Schritt noch Punktbudget für den regulären Preis verfügbar ist. |
| Folgeschritte | Nach Erreichen der charaktersweiten Obergrenze in einem Schritt wird die Stärke in allen weiteren Schritten mit Stärkenwahl nicht mehr als auswählbare Karte angeboten — auch bei verbleibendem Punktbudget. Sie bleibt als deaktivierte Karte sichtbar. |
| Abwählen | Ein Toggle in einem Schritt senkt die charaktersweite Auswahlzahl; die Stärke wird in späteren oder erneut geöffneten früheren Schritten wieder angeboten, sofern Obergrenze und Punktbudget es zulassen. |
| Anzeige | „Auswahl N / M" zeigt die charaktersweite Zahl N; die im aktuellen Schritt abwählbaren Karten bleiben schrittbezogen. |
| Keine Regression | Punktbudgets (1/2/3), Kostenabzug, römische Zählung („Flink II"), summierte Boni, das Toggle-Muster identischer Karten, die characterweite Meisterschaftsobergrenze und die Chronik-XP-Kauflogik bleiben unverändert. |

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `shared/src/reducers.ts` | Neu: `alleCreationStaerkenAuswahlen(deltas)` fasst alle Stärken-Auswahlen des erstellten Charakters über alle Schritte zusammen (Kultur-Gewährungen über `recalculateStats`, Kindheit inkl. Altbestand `staerke` über `staerkenAusDeltas`, Ausbildung/Hobbybedarf). Nutzt exakt denselben Zusammenstellungsweg wie `buildFinalCharacter`, sodass Wizard-Verfügbarkeit und Charakterbogen identisch zählen. |
| `shared/src/mehrfachAuswahl.ts` | `istStaerkeNochWaehlbar` und `anzahlStaerkenKarten` erhalten einen optionalen charaktersweiten Zähler, der bei Obergrenzenprüfung und Kartenangebot die schrittbezogene Zählung ersetzt; `ausgewaehlt` (abwählbare Karten) bleibt schrittbezogen. Seit INT-000031 gilt der Zähler für **alle** Stärken, auch für nicht mehrfach wählbare; ohne Angabe bleibt das bisherige schrittbezogene Verhalten (Rückwärtskompatibilität). |
| `shared/src/index.ts` | Exportiert `alleCreationStaerkenAuswahlen` (über `export * from './reducers'`) sowie die geänderten Helper aus `@mcc/shared`. |
| `frontend/src/components/creation/KindheitStep.tsx`, `PointDistributionStep.tsx` | Berechnen `characterWeiteAuswahlen = alleCreationStaerkenAuswahlen(stepDeltas)` und `characterWeiteZahl(id)`. Übergeben den Wert an `istStaerkeNochWaehlbar` (Angebot, Akzeptieren der Auswahl, Anzeige „Auswahl N / M") und `anzahlStaerkenKarten`; `fillRandomly` begrenzt Wiederholungen auf `max − characterWeiteZahl`. `ausgewaehlt` und das Punktbudget bleiben schrittbezogen. |
| `backend/src/mehrfach/mehrfach-auswahl.test.ts` | Neue Unit-Tests (siehe „Prüfungen"). |

### Datenfluss

1. **Sammlung:** `alleCreationStaerkenAuswahlen(stepDeltas)` ruft `recalculateStats` (Kultur-, Ausbildungs- und Hobbybedarf-Auswahlen) auf und ergänzt die Kindheit über `staerkenAusDeltas` (Liste `staerken`, sonst Altbestand `staerke`). Der `kindheitReducer` schreibt nur das Altbestandsfeld `staerke`, daher gibt es keine Doppelzählung.
2. **Angebot:** Beim Rendern von Schritt 5 bzw. 6/8 zählt `characterWeiteZahl(id)` die charaktersweiten Auswahlen. `anzahlStaerkenKarten` liefert eine Karte je im Schritt abwählbarer Auswahl plus eine weitere, solange `istStaerkeNochWaehlbar(…, characterWeiteZahl)` wahr ist; bei erreichter Obergrenze bleibt nur die bereits gewählte Karte (bzw. eine deaktivierte Karte, wenn im Schritt noch keine gewählt wurde).
3. **Akzeptieren:** `handleStaerke` ruft `istStaerkeNochWaehlbar` mit dem charaktersweiten Zähler auf; eine Auswahl wird nur bei nicht erreichter Obergrenze **und** ausreichendem Restbudget in die Step-Delta-Liste aufgenommen. Andernfalls bleibt die Karte deaktiviert und ein Klick wird nicht angenommen.
4. **Zufallsmodus:** `fillRandomly` berechnet die verbleibenden Wiederholungen als `max − characterWeiteZahl` und verhindert so, dass der Zufallsmodus eine in einem früheren Schritt bereits erreichte Obergrenze überschreitet.
5. **Abwählen:** Ein erneuter Klick auf eine gewählte Karte entfernt genau eine Auswahl aus dem Step-Delta und erstattet den Punkt. Damit sinkt auch die charaktersweite Zahl; beim erneuten Öffnen des Schritts (Schrittanzeige) wird die Stärke wieder angeboten (MCC-030-03).
6. **Konsistenz:** Dieselbe `staerkenAusDeltas`-Logik speist `buildFinalCharacter`. Verfügbarkeit im Wizard und Zusammensetzung des Charakterbogens stimmen damit überein — einschließlich Kultur-Gewährungen und Altbestand.

### Validierung

- `istStaerkeNochWaehlbar` verlangt weiterhin gleichzeitig `anzahl < maxAuswahlVonEintrag` und `verfuegbarePunkte >= kosten`. Seit INT-000031 ist `anzahl` für **alle** Stärken die charaktersweite Auswahlzahl (sofern übergeben); bei nicht mehrfach wählbaren Stärken ist `maxAuswahlVonEintrag` 1, sodass eine einzige Auswahl genügt. Ohne optionalen Zähler greift unverändert die schrittbezogene Logik.
- Die charaktersweite Zählung erfolgt über Ids und — im Altbestand — normalisierte Namen (dieselbe Normalisierung wie in `zaehleAuswahlen`), sodass Bestandsauswahlen korrekt mitzählen.
- Das Punktbudget je Schritt bleibt eine zweite, unabhängige Bedingung: Eine Auswahl wird nur bei ausreichendem Restbudget **und** nicht erreichter charaktersweiter Obergrenze angeboten bzw. akzeptiert.
- `onValid` der Punkteschritte ist unverändert („Weiter" erst bei aufgebrauchten Budgets).

### Fehlerverhalten

- **Obergrenze in späterem Schritt erreicht:** Die Stärke wird nicht als aktivierbare Karte angeboten, selbst wenn der Zähler „Stärken-Punkte" noch Punkte zeigt; sie kann als deaktivierte Karte mit „Auswahl N / M" sichtbar bleiben. Ein Klick wird nicht angenommen, eine Fehlermeldung erscheint nicht (MCC-030-01).
- **Auswahl aus früherem Schritt zählt mit:** War die Stärke bereits in „5. Kindheit" gewählt, ist in „6. Ausbildung" nur noch eine weitere Auswahl bis zur Obergrenze möglich (MCC-030-02).
- **Abwählen:** Senkt die charaktersweite Zahl, erhöht den Punktzähler und stellt die auswählbare Karte wieder her — auch nach erneutem Öffnen eines früheren Schritts über die Schrittanzeige (MCC-030-03).
- **Budget aufgebraucht vor Obergrenze:** Verhindert jede weitere Auswahl oder aktivierbare Karte, unabhängig von der charaktersweiten Zahl (MCC-030-04).
- **Regression:** Toggle-Abwahl und Zähler laufen nach jeder Auswahl/Abwahl korrekt (MCC-030-05); zur charaktersweiten Sperre nicht mehrfach wählbare Stärken siehe INT-000031.

### Persistenz

- Keine neuen Datenbankspalten und keine Migration. Die charaktersweite Zahl wird nicht gespeichert, sondern bei jedem Render aus den Step-Deltas aller Creation-Schritte neu berechnet (`alleCreationStaerkenAuswahlen`).
- Die Step-Deltas bleiben unverändert: `kindheit` mit `staerke`/`staerken`, `ausbildung`/`Hobbybedarf` mit `staerken`; `saveDelta`/`updateStepDelta` schreiben ausschließlich die Auswahllisten des jeweiligen Schritts.
- Die Zusammenfassung zu „Flink II" bleibt eine Anzeige; die Rohauswahlen und die daraus summierten passiven Boni werden wie zuvor mit „Charakter fertigstellen" persistiert. Fertig erstellte Charaktere und der Chronik-XP-Verlauf werden nicht verändert.

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; Bibliotheks- und Charakterrouten bleiben unverändert.
- Kumulation und Begrenzung sind reine Client-/`@mcc/shared`-Logik; sie ändern keine Preise serverseitig und führen keine privilegierten Operationen aus. Die Zählung ist tolerant gegenüber Altbestand (Ids und normalisierte Namen) und erzeugt keinen Fehler.
- Keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- `backend/src/mehrfach/mehrfach-auswahl.test.ts` (in `backend/package.json` registriert): drei neue INT-000030-Tests — Kumulation über alle Schritte inkl. Übereinstimmung mit `buildFinalCharacter`, Kindheits-Auswahl zählt mit und Abwählen gibt die charaktersweite Auswahl frei, Altbestand (`staerke`) und Kultur-Gewährungen zählen charaktersweit mit; jeweils inkl. Negativprüfung, dass ohne charaktersweiten Zähler die alte schrittbezogene Logik greift (Stand INT-000030). Die Ausweitung der charaktersweiten Zählung auf nicht mehrfach wählbare Stärken ist Gegenstand von INT-000031 (siehe nächster Abschnitt).
- Projektprüfungen laut Profil: `npm test`, `npm run typecheck --workspace=backend` und `npm run build --workspace=frontend` — grün (automatisierte Tests grün seit 28.11.2026 22:12 UTC).
- Das Frontend besitzt keine Unit-Test-Infrastruktur; die UI-Abnahme erfolgt über MCC-030-01 bis -05 (Obergrenze in Schritt 6 erreicht und in Schritt 8 trotz 3 Punkten gesperrt; Kindheits-Auswahl zählt mit; Abwählen und erneutes Öffnen über die Schrittanzeige; Budget blockiert vor Obergrenze; Toggle-Muster und Zähler korrekt) — am 28.11.2026 auf QA-Commit `e425ccba` alle bestanden.

---

## Charakterweite Sperre nicht mehrfach wählbare Stärken (INT-000031 / SF-000014)

Ziel-Ticket INT-000031 (SF-000014): Stärken/Vorteile ohne aktivierte Checkbox
„mehrfach wählbar" sind pro Charakter genau einmal wählbar. Wurde eine solche
Stärke in einem Creation-Schritt gewählt, wird sie in allen folgenden Schritten
mit Stärkenwahl nicht mehr als aktivierbare Option angeboten und eine erneute
Auswahl nicht akzeptiert — auch wenn dort noch Punktbudget verfügbar ist.
Stand: 29.11.2026. Dokumentiert ist ausschließlich das implementierte und
QA-geprüfte Verhalten (PR #31, Review ohne Findings; 98/98 automatisierte Tests
grün, Typecheck und Build erfolgreich; manuelle QA MCC-031-01 bis -06 bestanden).
Anwendersicht: [`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg:
[`../README.md`](../README.md).

Nicht im Umfang: Änderungen an Konfiguration, Preisen, römischer Zählung,
summierten Boni, Meisterschafts- und Chroniklogik oder den Punktbudgets; keine
neuen Datenbankspalten und keine nachträgliche Änderung fertiger Charaktere.
Die charaktersweite Obergrenze mehrfach wählbare Stärken (INT-000030) bleibt
unverändert; INT-000031 wendet dieselbe charaktersweite Zählung zusätzlich auf
nicht mehrfach wählbare Stärken an.

### Zweck und Geltungsbereich

| Bereich | Verhalten |
|---|---|
| Nicht mehrfach wählbar | Pro Charakter höchstens eine Auswahl, über alle Creation-Schritte hinweg („5. Kindheit", „6. Ausbildung", „8. Hobbybedarf" sowie Kultur-Gewährungen). |
| Folgeschritte | Nach einer Auswahl wird die Stärke in allen späteren Schritten mit Stärkenwahl nicht mehr als aktivierbare Karte angeboten (höchstens als deaktivierte Karte sichtbar), auch bei verbleibendem Punktbudget. |
| Angebot und Akzeptanz | Kartenanzeige, `handleStaerke` und Zufallsbefüllung verwenden dieselbe charaktersweite Auswahlzahl; ein Klick auf die deaktivierte Karte bleibt ohne Wirkung. |
| Abwählen | Ein Toggle im Ursprungsschritt entfernt die Auswahl, senkt die charaktersweite Zahl und macht die Stärke in späteren oder erneut geöffneten Schritten wieder anbietbar, sofern das Punktbudget reicht. |
| Budgets und Zähler | Punktbudget je Schritt (1/2/3), Kostenabzug und „Stärken Punkte:"/„Stärken-Punkte:" bleiben unverändert und korrekt. |
| Keine Regression | Mehrfach wählbare Stärken mit charaktersweiter Obergrenze (INT-000030), „Flink II", summierte passive Boni, Toggle-Muster mit identischen Karten, Meisterschaften und Chronik-XP-Käufe (MCC-007) bleiben unverändert. |

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `shared/src/mehrfachAuswahl.ts` | `istStaerkeNochWaehlbar(eintrag, auswahlen, verfuegbarePunkte, characterWeiteAnzahl?)` wendet die charaktersweite Zahl jetzt auf **alle** Stärken an (Entfernung der `eintrag.mehrfach &&`-Bedingung). Da `maxAuswahlVonEintrag` für nicht mehrfach wählbare Einträge 1 liefert, blockiert eine charaktersweite Auswahl (≥ 1) jede weitere. Der Parameter bleibt optional — Alt-Aufrufer behalten die schrittbezogene Zählung (Rückwärtskompatibilität). `anzahlStaerkenKarten` nutzt denselben Helper. |
| `frontend/src/components/creation/PointDistributionStep.tsx` | `fillRandomly` berechnet `verbleibend = maxOf(s) − characterWeiteZahl(s.id)` jetzt für alle Stärken; bereits im aktuellen oder einem früheren Schritt gewählte nicht mehrfach wählbare Stärken fallen damit aus dem Zufallspool. `countOf` bleibt für das Toggle-Rendering schrittbezogen. |
| `frontend/src/components/creation/KindheitStep.tsx`, `PointDistributionStep.tsx` | Übergeben die charaktersweite Zahl an `handleStaerke`, `anzahlStaerkenKarten` und `istStaerkeNochWaehlbar` (Angebot und Akzeptanz). `alleCreationStaerkenAuswahlen` aggregiert Kindheit (inkl. Altbestand `staerke`), Kultur-Gewährungen, Ausbildung und Hobbybedarf und stimmt mit `buildFinalCharacter` überein. |
| `backend/src/mehrfach/mehrfach-auswahl.test.ts` | Neue automatisierte Tests (siehe „Prüfungen"). |

### Datenfluss

1. **Sammlung:** `alleCreationStaerkenAuswahlen(stepDeltas)` zählt jede Stärke über alle Creation-Schritte (Kultur-Gewährungen, Kindheit inkl. Altbestand `staerke`, Ausbildung, Hobbybedarf). Für nicht mehrfach wählbare Stärken ist die wirksame Obergrenze 1.
2. **Angebot:** Beim Rendern von „5. Kindheit" bzw. „6. Ausbildung"/„8. Hobbybedarf" erhält `istStaerkeNochWaehlbar` / `anzahlStaerkenKarten` die charaktersweite Zahl. Bei ≥ 1 wird keine weitere Karte angeboten; eine im aktuellen Schritt bereits gewählte Karte bleibt zum Abwählen sichtbar, eine ungewählte erscheint als deaktivierte Karte.
3. **Akzeptanz:** `handleStaerke` prüft vor dem Hinzufügen `istStaerkeNochWaehlbar` mit charaktersweitem Zähler; eine zweite Auswahl wird nicht in das Step-Delta aufgenommen. `onValid` ist unverändert („Weiter" erst bei aufgebrauchten Budgets).
4. **Zufallsbefüllung:** Der Kandidatenpool nutzt `maxOf(s) − characterWeiteZahl(s.id)` für alle Stärken, sodass eine bereits getroffene Auswahl nicht erneut gezogen wird.
5. **Abwählen:** Ein Klick auf die gewählte Karte entfernt genau eine Auswahl aus dem Step-Delta und erstattet den Punkt. Die charaktersweite Zahl sinkt; beim erneuten Öffnen eines Schritts wird die Stärke wieder angeboten.

### Validierung

- `istStaerkeNochWaehlbar` verlangt weiterhin gleichzeitig `anzahl < maxAuswahlVonEintrag` und `verfuegbarePunkte >= kosten`. Ist die charaktersweite Zahl übergeben, ersetzt sie die schrittbezogene Zählung — für alle Stärken. Bei nicht mehrfach wählbaren Stärken ist `maxAuswahlVonEintrag` 1, daher genügt eine einzige charaktersweite Auswahl zur Sperre.
- Ohne optionalen Zähler greift unverändert die schrittbezogene Logik (Rückwärtskompatibilität für Alt-Aufrufer).
- Die charaktersweite Zählung verwendet dieselben Ids und — im Altbestand — normalisierten Namen wie `buildFinalCharacter`; Wizard-Verfügbarkeit und Charakterbogen zählen identisch.

### Fehlerverhalten

- **Folgeschritt trotz Budget:** Die bereits gewählte Stärke ist dort nicht aktivierbar (deaktivierte Karte); der Zähler „Stärken-Punkte:" bleibt bei 2 bzw. 3, eine zweite Auswahl entsteht nicht (MCC-031-01, MCC-031-05).
- **Umgekehrte Reihenfolge:** Zuerst in „6. Ausbildung" gewählt, ist die Stärke in „8. Hobbybedarf" ebenfalls gesperrt (MCC-031-02).
- **Abwahl:** Nach dem Toggle im Ursprungsschritt ist die Stärke im Folge-Schritt wieder aktivierbar; der Zähler steigt um den regulären Preis und es bleibt genau eine Auswahl (MCC-031-03).
- **Erneutes Öffnen:** Auswahlzustand und Zähler bleiben stabil; es entstehen keine zusätzlichen Auswahlen (MCC-031-04).
- **Bonus-Darstellung:** Passive Boni werden unverändert numerisch auf Attribut-/abgeleitete Werte angerechnet („Flink II" mit GES/KON-Bonus erhöht den Wert entsprechend); eine Textanzeige wie „GES +2" gibt es im System nicht. Die Bonuslogik wurde von INT-000031 nicht berührt; ein vorübergehender Ladefehler („Passive Boni konnten nicht geladen werden") zeigt die Rohwerte und korrigiert sich beim erneuten Aufruf des Schritts.

### Persistenz

- Keine neuen Datenbankspalten und keine Migration. Die charaktersweite Zahl wird nicht gespeichert, sondern bei jedem Render aus den Step-Deltas aller Creation-Schritte neu berechnet.
- Die Step-Deltas bleiben unverändert: `kindheit` mit `staerke`/`staerken`, `ausbildung`/`Hobbybedarf` mit `staerken`; `handleStaerke` schreibt ausschließlich die Auswahlliste des jeweiligen Schritts.
- Die Zusammenfassung zu „Flink II" bleibt eine Anzeige; Rohauswahlen und daraus summierte passive Boni werden wie zuvor mit „Charakter fertigstellen" persistiert. Fertig erstellte Charaktere und der Chronik-XP-Verlauf werden nicht verändert.

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; Bibliotheks- und Charakterrouten bleiben unverändert.
- Die Sperre ist reine Client-/`@mcc/shared`-Logik; sie ändert keine Preise serverseitig und führt keine privilegierten Operationen aus. Der optionale Zähler bewahrt die Rückwärtskompatibilität; unlesbare Daten führen zu keinem Absturz.
- Keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- `backend/src/mehrfach/mehrfach-auswahl.test.ts` (in `backend/package.json` registriert): neue INT-000031-Tests zur charaktersweiten Sperre nicht mehrfach wählbare Stärken, zur Freigabe nach Toggle, zu Budget/Kosten/Zähler sowie zur Rückwärtskompatibilität ohne charaktersweiten Zähler; mehrfach wählbare Stärken bleiben unverändert.
- Projektprüfungen laut Profil: `npm test`, `npm run typecheck --workspace=backend` und `npm run build --workspace=frontend` — grün (98/98 automatisierte Tests).
- Das Frontend besitzt keine Unit-Test-Infrastruktur; die UI-Abnahme erfolgt über MCC-031-01 bis -06 (Sperre in Folge-Schritten, umgekehrte Reihenfolge, Toggle-Freigabe, Budgets/Zähler, Negativfall trotz verfügbarem Budget, unveränderte „Flink II"-Darstellung mit numerischer Bonus-Anrechnung) — am 29.11.2026 auf QA-Commit `046b563` alle bestanden.

---

## Anordnung der Bonus-Eingabefelder im Passiv-Bonus-Editor (INT-000032 / SF-000014)

Ziel-Ticket INT-000032 (SF-000014): Im Bibliotheksformular von Stärken/Vorteilen
und Meisterschaften steht im Fenster für passive Boni jedes Wert-Textfeld
unmittelbar hinter dem zugehörigen Kürzel; zwischen den Paaren bleibt eine
größere Lücke („Kürzel, Textfeld, große Lücke, nächstes Kürzel" statt
„Kürzel, große Lücke, Textfeld"). Stand: 29.11.2026. Dokumentiert ist
ausschließlich das implementierte und QA-geprüfte Verhalten (PR #33, Review ohne
Findings, gemergt 29.11.2026; automatisierte Tests grün, Typecheck und Build
erfolgreich; manuelle QA MCC-032-01 bis -08 bestanden). Anwendersicht:
[`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg:
[`../README.md`](../README.md).

Nicht im Umfang: neue oder geänderte Kürzel, Änderungen an Beschriftung,
Eingabe, Speicherung, Validierung oder Anrechnung der Boni sowie Änderungen an
Creation-, Chronik- oder Mehrfachauswahl-Logik (INT-000023 bis INT-000031).
Die exakte CSS-Ausprägung der „großen Lücke" ist Gestaltungsentscheidung und
nicht verbindliche Abnahmegröße.

**Stand INT-000087 (23.12.2026):** Das Attributkürzel der Fingerfertigkeit heißt
jetzt **FIN** (nicht FF) und die Reihenfolge der Attributkürzel ist
MUT, KLU, INT, CHA, MYS, HIN, FIN, GEW, KON, KRA. Die Paar-Liste unten zeigt den
Stand vor INT-000087; Struktur, Anordnung und Speicherung der Paare sind unverändert.

### Zweck und Geltungsbereich

| Bereich | Verhalten |
|---|---|
| Stärken/Vorteile | Bibliothek → Stärken, Erstellen und Bearbeiten: Im Abschnitt „Passive Boni" steht jedes Textfeld direkt hinter dem Label seines Kürzels. |
| Meisterschaften | Bibliothek → Meisterschaften nutzt dieselbe Komponente und zeigt dieselbe Anordnung. |
| Paare | Alle 20 Kürzel-Feld-Paare sind konsistent aufgebaut: MUT, KLU, INT, CHA, MYS, HIN, FIN, GEW, KON, KRA, LP, FK, SP, VTD, KW, GW, SS, INI, GK, GES — in dieser Lesereihenfolge. |
| Struktur | Innerhalb der Gruppe „Passive Boni" ist jedes Paar eine eigene benannte Gruppe (zugänglicher Name = Kürzel) mit genau einem Textfeld (zugänglicher Name = Kürzel). |
| Unverändert | Zugängliche Namen der Felder, Kürzel→Wert-Zuordnung, Konfiguration „mehrfach wählbar"/„maximale Auswahl-Obergrenze", Speichern/Laden der Boni und Bonusauswertung in Creation/Chronik. |

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `frontend/src/components/library/PassiveBonusFields.tsx` | Geteilte Komponente für Stärken und Meisterschaften. Checkbox „Passiver Bonus" blendet die Gruppe „Passive Boni" ein; `STATS` liefert die 20 Kürzel in fester Reihenfolge; `IntegerField` rendert je Paar. |
| `IntegerField` (in derselben Datei) | Neu: `<div role="group" aria-label={label}>` je Paar mit genau einem `<input>`; `<label htmlFor>` und `aria-label` des Eingabefelds bleiben das Kürzel. Der Entwurfszustand „-" bleibt erhalten. |
| Styles in `PassiveBonusFields.tsx` | `grid`: `display:flex`, `flexWrap:wrap`, `columnGap:24`, `rowGap:10` — Abstand zwischen den Paaren. `statRow`: `gap:8` — Abstand zwischen Kürzel und Textfeld. `statLabel` ohne `flex:1`, `whiteSpace:nowrap`; `statInput` `width:80`. |
| `shared/src/passiveBonus.ts` | Unverändert: `passiveStatFieldLabel()` liefert weiterhin den Stat-Key als Bezeichnung; Lese-/Anwendungslogik der Boni bleibt dieselbe. |
| `frontend/src/components/library/StrengthsView.tsx`, `MasteriesView.tsx` | Unverändert; sie verwenden die geteilte Komponente und damit die neue Anordnung in beiden Ansichten. |

### Datenfluss

1. Beim Aktivieren von „Passiver Bonus" rendert `PassiveBonusFields` die Gruppe „Passive Boni" (`role="group"`, `aria-label="Passive Boni"`) und darin die 20 `IntegerField`-Paare in der Reihenfolge der `STATS`-Liste.
2. Je Paar erzeugt `IntegerField` eine benannte Gruppe mit dem Kürzel als zugänglichem Namen; das enthaltene Textfeld trägt denselben zugänglichen Namen. Der neue Gruppenrahmen ist rein strukturell und visuell; er speichert nichts.
3. Die Eingabe läuft unverändert über `setValue(stat.key, …)` in das `werte`-Objekt; gespeichert wird Stat-Key → ganze Zahl. Die Anordnung verändert weder Schlüssel noch Wert.
4. Beim „Bearbeiten" lädt `readPassiveBonusConfig` Aktivierung und Werte wie zuvor; die Paar-Gruppen und ihre Lesereihenfolge sind im Erstellungs- und Bearbeitungsformular identisch (MCC-032-01/-02/-03).
5. Die Bonusauswertung in Creation und Chronik verwendet weiterhin `collectPassiveBonuses`/`applyPassiveBonuses` aus `shared/src/passiveBonus.ts`; die Layout-Änderung hat keinen Einfluss auf die zusammengefassten Boni (MCC-032-05).

### Validierung

- Die Anordnung ändert keine Validierung: `isIntegerInput`, `sanitizeIntegerInput`, `readPassiveBonusConfig` und `validateMehrfachConfig` bleiben unverändert (Nur-Ganzzahl-Eingabe, Whitelist bekannter Stat-Keys, positive ganze Zahl für die Obergrenze).
- Der Strukturvertrag ist baum-verifizierbar: genau 20 Untergruppen je Kürzel mit genau einem Textfeld; zugängliche Namen und Lesereihenfolge bleiben erhalten (PO-Klärung 29.11.2026). Es gibt keine unbenannte zusätzliche Kürzel-Feld-Kombination.
- Die Checkbox „Passiver Bonus" ist weiterhin die Bedingung für das Bonusfenster: ohne Haken ist die Gruppe samt Feldern nicht im Accessibility Tree (MCC-032-06).

### Fehlerverhalten

- Keine vertauschte Zuordnung: Wird ein Wert in das Textfeld eines Kürzels eingetragen, steht genau dort der Wert und in keinem Nachbarfeld — auch in der Bearbeitung (MCC-032-08). Die Eins-zu-eins-Zuordnung von benannter Gruppe und Textfeld bleibt erhalten.
- Defekte oder unlesbare Bonus-Configs werden wie zuvor tolerant als „kein Bonus" behandelt; die Anzeige bleibt eingabebereit, ohne Fehlermeldung durch das Layout.
- Die Validierung der „maximalen Auswahl-Obergrenze" ist unverändert: Bei `0` oder `2a` erscheint weiterhin der Alert „Maximale Auswahl-Obergrenze: bitte eine positive ganze Zahl eingeben (z. B. 3)." und nichts wird gespeichert (MCC-032-07).
- Die Konfiguration „mehrfach wählbar" erscheint unverändert erst nach Aktivierung der Checkbox; das Bonusfenster zeigt dieselben 20 Paar-Gruppen (MCC-032-05).

### Persistenz

- Keine Änderung: Boni liegen weiter im `config`-JSON von `masteries`/`strengths` als Stat-Key → ganze Zahl; die Struktur der benannten Gruppen ist eine reine Darstellungs- und Zugänglichkeitsmaßnahme und wird nicht gespeichert.
- Die gespeicherten Werte werden beim „Bearbeiten" in denselben Feldern wiederhergestellt (MCC-032-02/-03); bereits fertig erstellte Charaktere werden nicht verändert.
- Keine neuen Datenbankspalten, keine Migration, keine Änderung an `character_steps.delta`.

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; die Bibliotheks- und Charakterrouten bleiben unverändert.
- Die Anordnung verwendet ausschließlich fest definierte Kürzel ohne externe Daten; es gibt keine clientseitige Möglichkeit, Bonuswerte oder abgeleitete Werte direkt zu setzen.
- Keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- Das Frontend besitzt keine Unit-Test-Infrastruktur. Die UI-Abnahme erfolgt über die a11y-basierten Testfälle MCC-032-01 bis -08 (Strukturvertrag im Accessibility Tree beim Erstellen und Bearbeiten von Stärken, gleiche Struktur im Meisterschafts-Formular, unveränderte Werte-Zuordnung, Checkbox-Sichtbarkeit, unveränderte Obergrenzen-Validierung und „mehrfach wählbar"-Konfiguration) — am 29.11.2026 auf QA-Commit `c1929c43` alle bestanden.
- Projektprüfungen laut Profil: `npm test`, `npm run typecheck --workspace=backend` und `npm run build --workspace=frontend` — grün (automatisierte Tests seit 29.11.2026 06:27 UTC; PR #33 ohne Review-Findings gemergt 29.11.2026 06:29 UTC).
- Der Arbeitsauftrag verlangt, dass die früheren Fälle MCC-001 bis -010, MCC-027-01 bis -11, MCC-028-01 bis -08, MCC-029-01 bis -10, MCC-030-01 bis -05 und MCC-031-01 bis -06 grün bleiben; Review und QA dieses Tickets meldeten keine Regression.

---

## Attributschema: 10 Attribute, Wert + Modifikator, HIN = Hingabe (INT-000087 / SF-000027)

Ziel-Ticket INT-000087 (SF-000027, Paket 1 von 3): Das System nutzt appweit genau
zehn Attribute mit einheitlichen Kürzeln und Vollnamen; überall, wo in
Charaktererstellung oder Chronik ein Attributwert **oder** ein Attributmodifikator
angezeigt wird, sind beide gleichzeitig sichtbar (Format „12 (+1)"). HIN steht
überall für „Hingabe", niemals für „Hinterhalt"; das Altkürzel FF
(Fingerfertigkeit) ist appweit durch FIN ersetzt und wird beim Lesen von
Altbeständen wert-erhaltend normiert. Stand: 23.12.2026. Dokumentiert ist
ausschließlich das implementierte und QA-geprüfte Verhalten (PR #36, gemergt
23.12.2026 07:37 UTC; automatisierte Tests grün seit 23.12.2026 07:31 UTC;
manuelle QA TC-01 bis TC-10 bestanden). Die Folgepakete 2
(Talentattribut-Anzeige/Bibliothekskorrektur) und 3 (Chronik-Charakterbogen)
bauen auf diesem Schema auf. Anwendersicht:
[`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg:
[`../README.md`](../README.md).

Nicht im Umfang: Änderungen an gespeicherten Charakterwerten oder
Spielbalance-Daten (nur Anzeige, Beschriftung und interne Kürzel-Konstanten),
eine Datenmigration und neue oder entfernte Attribute.

**Stand INT-000088 (23.12.2026):** Mit Paket 2 wurden die Attributpaare aller 46
Nicht-Kampftalente in der Bibliothek auf die verbindliche Zuordnungstabelle
gesetzt (z. B. Alchemie jetzt „FIN · KLU"); die Talentanzeigen in Erstellung und
Bibliothek zeigen die Paare im Format „GEW · KRA" ohne Modifikatorwerte. Die
Kampffertigkeiten sind ausgenommen. Siehe Abschnitt „Talentanzeige mit
Attributpaaren (Option A) und Bibliothekskorrektur der Nicht-Kampftalente
(INT-000088 / SF-000027)" am Ende dieses Dokuments; das Beispiel „Alchemie
INT/FIN" in der Tabelle unten zeigt den Stand vor INT-000088.

### Zweck und Geltungsbereich

| Bereich | Verhalten |
|---|---|
| Attributschema | Genau 10 Attribute; Kürzel = die ersten 3 Buchstaben in Caps (Nutzerentscheidung 23.12.2026): MUT, KLU, INT, CHA, MYS, HIN, FIN, GEW, KON, KRA. Vollnamen: Mut, Klugheit, Intuition, Charisma, Mystik, Hingabe, Fingerfertigkeit, Gewandtheit, Konstitution, Kraft. Informelle Schreibweisen werden abgebildet: Bew = GEW, Stä/KK = KRA, FF = FIN, Klu = KLU, Kon = KON. |
| Wert + Modifikator | In der Erstellung (Schritt „7. Attribute") und im Chronik-Charakterbogen stehen Wert und Modifikator gemeinsam im Format „wert (mod)", z. B. „12 (+1)". Modifikator = `Math.floor((Wert − 10) / 2)`, positiv mit „+", negativ mit „-" (z. B. Kraft 7 (-2)). Unzugewiesene Attribute zeigen „—" ohne Wert und ohne Modifikator. |
| Beschriftung HIN | HIN ist überall „Hingabe"; der Begriff „Hinterhalt" erscheint in UI-Texten und Datenbeschriftungen nicht mehr. GEW heißt „Gewandtheit", KRA „Kraft". |
| Bibliothek | Die Attributangaben der Fertigkeiten und Magieschulen sowie die Bearbeiten-Dropdowns „Attribut 1"/„Attribut 2" zeigen ausschließlich Kürzel des 10er-Schemas (Option „Keines" plus die zehn Kürzel mit Vollnamen); die Attributpaare der Einträge bleiben inhaltlich unverändert (z. B. Alchemie „INT/FIN"). |
| Bestandskompatibilität | Altbestände mit FF werden beim Lesen wert-erhaltend auf FIN normiert; unbekannte Schlüssel und nicht-numerische Einträge bleiben erhalten — auch über die Rückschreibung bei `POST /xp/spend`. |
| Datenkeys | Ein interner Statblock-Schlüssel bleibt `attr_FF` mit Beschriftung „FIN" — dokumentierter, in der UI nicht sichtbarer Kompromiss (keine Datenänderung). |

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `shared/src/attributes.ts` | Source of Truth: `ATTRIBUTE_KEYS`, `ATTRIBUTE_FULL_NAMES`, `normalizeAttributeKey` (Legacy-Mapping FF→FIN; unbekannte Schlüssel werden unverändert zurückgegeben), `attributeModifier`, `formatAttributeModifier`. |
| `frontend/src/components/creation/AttributeStep.tsx` | Schritt „7. Attribute": 10 Attributkarten mit Kürzel und Vollname aus `@mcc/shared`; zugeordnete Karten zeigen Wert und Modifikator gemeinsam. |
| `frontend/src/components/chronicle/CharacterSheet.tsx` | Charakterbogen rendert jedes der 10 Attribute als „wert (mod)"; Kürzel/Vollnamen zentral, Lesen über `normalizeAttributeKey`. |
| `frontend/src/components/library/SkillsView.tsx` | Fähigkeiten-Ansicht: Attributangaben der Einträge und die Dropdown-Optionen aus dem zentralen Schema („Keines" plus `KÜRZEL (Vollname)`). |
| `shared/src/passiveBonus.ts` | `PASSIVE_ATTRIBUTE_STATS` mit FIN statt FF (Reihenfolge wie `ATTRIBUTE_KEYS`). |
| `shared/src/formula.ts` | Attribut-Alias bildet gespeicherte FF-Formeln auf FIN ab. |
| `shared/src/reducers.ts` | `attributeReducer`/`recalculateStats` normieren Attribute und slotAssignments beim Lesen; ein FF-Delta wirkt auf FIN. |
| `backend/src/routes/characters.ts` | `normalizeStateAttributeKeys` bei `GET /state` und `POST /xp/spend` — dreistufig, wert-erhaltend (siehe Persistenz). |
| `backend/src/db/seed.ts` | Seed setzt die Attributpaare (`a1`/`a2`) der Fertigkeiten und Magieschulen auf FIN. |
| `backend/src/bonus/passive-bonus.test.ts`, `passive-bonus-test-child.ts` | Automatisierte Prüfung der FF→FIN-Normierung (siehe „Prüfungen"). |

### Datenfluss

1. Alle Beschriftungsquellen (Attributkarten, Charakterbogen, Bibliotheks-Optionen)
   lesen Kürzel und Vollnamen ausschließlich aus `@mcc/shared` — die Anzeige ist
   damit appweit einheitlich.
2. **Erstellung:** Die Attributzuordnung ist slot-index-basiert; beim
   Wiederherstellen gespeicherter Zustände werden Attribute über
   `normalizeAttributeKey` auf FIN normiert, sodass Altbestände mit FF korrekt
   dargestellt werden.
3. **Chronik:** `GET /api/characters/:id/state` normiert die Attribut-Schlüssel
   wert-erhaltend, bevor der Charakterbogen rendert; ganzzahlige Strings werden
   für die Anzeige in Zahlen überführt, nicht-numerische Werte roh angezeigt.
4. **XP-Ausgabe:** `POST /xp/spend` schreibt den normalisierten Zustand zurück in
   die DB; die Normierung ist dafür wert-erhaltend ausgebaut (siehe Persistenz).
5. **Bibliothek/Seed:** Beim Serverstart setzt der Seed die Attributpaare auf FIN;
   bestehende Bibliothekseinträge ändern ihre Attributpaare nicht, nur die
   Beschriftung (TC-05).

### Validierung

- `normalizeAttributeKey` gibt unbekannte Schlüssel unverändert zurück — nichts
  wird stillschweigend verworfen.
- `normalizeStateAttributeKeys` übernimmt kanonische numerische Werte unverändert,
  bildet numerische Altkürzel (FF→FIN) ab — der kanonische Wert gewinnt — und
  behält unbekannte Schlüssel sowie nicht-numerische Einträge (z. B. String „14"
  unter FF) unter ihrem Originalschlüssel.
- Es gibt keine Änderung an Werten, Preisen oder Spielbalance; die Umstellung
  betrifft Anzeige, Beschriftung und interne Kürzel-Konstanten. Die
  GES/LP/INI-Regressionstests wurden an FF→FIN angepasst, ohne die
  Berechnungssemantik zu ändern.

### Fehlerverhalten

- **FF-Altbestand:** Nach dem Lesen steht der Wert unter FIN, FF ist nicht mehr im
  Zustand; passive FIN-Boni addieren auf den normierten Wert statt FF und FIN zu
  splitten.
- **Kombinierter Bestand:** Existieren FF und FIN gleichzeitig (nur synthetisch
  herstellbar), gewinnt der kanonische FIN-Wert; ein String-FF-Wert bleibt unter
  FF erhalten und wird roh angezeigt, ohne die Rechnung zu verfälschen. Reale
  Altbestände kannten FIN nie, daher greift der kanonische Wert zuerst.
- **Unbekannte Schlüssel** (z. B. XYZ) überstehen Lesen und XP-Rückschreibung
  unverändert; durch die Kürzel-Umstellung entstehen keine gebrochenen Verweise
  oder Fehlerbanner (TC-07).

### Persistenz

- Keine Datenmigration: Gespeicherte Zustände werden beim Lesen normiert; der
  Datenbankzustand bleibt unverändert.
- `POST /xp/spend` persistiert den Zustand neu; die dreistufige, wert-erhaltende
  Normierung stellt sicher, dass ein Altbestand (z. B. `{FF:"14", MUT:12, XYZ:7}`)
  die Rückschreibung ohne Verlust übersteht — Abnahmekriterium
  „Bestandspeicherstände bleiben kompatibel".
- Der interne Statblock-Schlüssel `attr_FF` bleibt unverändert; er ist in der UI
  nicht sichtbar.

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; die Normierung läuft
  serverseitig in den bestehenden Charakter-Routen und clientseitig in den
  bestehenden Anzeige-Komponenten.
- Die Normierung ist whitelist-basiert (bekannte Kürzel) und toleriert Unbekanntes,
  statt es zu verwerfen; manipulierte oder defekte Zustände erzeugen keinen
  Absturz.
- Keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- `backend/src/bonus/passive-bonus.test.ts` (mit `passive-bonus-test-child.ts`,
  isolierte SQLite-DB): FIN-vs-FF-Assertionen im Erstellungszustand und beim
  Chronik-Lesen (`state.attribute.FIN === 12`, `FF === undefined`), zwei
  Altbestand-Szenarien für `POST /xp/spend` (String-FF + unbekannter Schlüssel
  bzw. numerisches FF) mit Neu-Laden- und Persist-Prüfung,
  `recalculateStats`-Einheitstest FF→FIN und `readPassiveBonusConfig`-FF→FIN-Test.
- Projektprüfungen laut Profil: `npm test`, `npm run typecheck --workspace=backend`
  und `npm run build --workspace=frontend` — grün (automatisierte Tests seit
  23.12.2026 07:31 UTC).
- Das Frontend besitzt keine Unit-Test-Infrastruktur; die UI-Abnahme erfolgt über
  die manuellen Testfälle TC-01 bis TC-10 (Wert+Modifikator in Erstellung und
  Chronik, 10er-Schema in Schritt 7, Chronik-Vollnamen, Bibliothekskürzel,
  Bearbeiten-Dropdowns, Regression der Attributvergabe; Negativprüfungen: kein
  „Hinterhalt", kein FF, kein Wert ohne Modifikator) — am 23.12.2026 auf
  QA-Commit `6881ec04` alle bestanden.

---

## Talentanzeige mit Attributpaaren (Option A) und Bibliothekskorrektur der Nicht-Kampftalente (INT-000088 / SF-000027)

Ziel-Ticket INT-000088 (SF-000027, Paket 2 von 3, Rework): Immer wenn ein Talent
angezeigt wird, sind auch die beiden Attribute sichtbar, die es modifiziert —
als reine Kürzel im Format „GEW · KRA", ohne Modifikatorwerte (Nutzerentscheidung
23.12.2026, Option A). Die Zuordnung aller 46 Nicht-Kampftalente in der
Bibliothek entspricht exakt der verbindlichen Nutzerliste inklusive
Reihenfolge. Kampffertigkeiten sind ausgenommen; ihre waffenspezifische
Zuordnung kommt laut Anfragenden später und bleibt unverändert. Stand:
23.12.2026. Dokumentiert ist ausschließlich das implementierte und QA-geprüfte
Verhalten (PR #38, Rework-Review ohne Findings, gemergt 23.12.2026 08:37 UTC;
automatisierte Tests grün seit 23.12.2026 08:33 UTC; QA-Testfälle
TC-BIB-DETAIL-PAARE, TC-BIB-FERTIGKEITEN-PAARE, TC-BIB-KAMPF-UNVERAENDERT,
TC-BIB-MAGIESCHULEN-PAARE, TC-ERST-SCH5-SCH8-PAARE, TC-KUERZEL-PAKET1-SCHEMA,
TC-NEG-DISKREPANZ-UMMAPPING, TC-NEG-KEIN-MODIFIKATOR,
TC-REG-PUNKTEVERGABE-SCH8 und TC-REG-SPEICHERSTAENDE-CHRONIK bestanden).
Anwendersicht: [`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg:
[`../README.md`](../README.md).

Nicht im Umfang: die waffenspezifische Zuordnung der Kampffertigkeiten, die
Paaranzeige im Chronik-Charakterbogen (Paket 3), eine Umbenennung von
Bibliothekseinträgen und eine Datenmigration der Charakterstände.

**Stand INT-000089 (23.12.2026):** Mit Paket 3 zeigt auch der Chronik-Charakterbogen
das Attributpaar an jeder Talentzeile — die oben genannte Ausnahme entfällt damit
(siehe Abschnitt „Einheitlicher Chronik-Charakterbogen mit Talenten ab Wert 0 und
Klick-Info-Fenster" am Ende dieses Dokuments).

### Zweck und Geltungsbereich

| Bereich | Verhalten |
|---|---|
| Anzeigeform | Jede Talentanzeige trägt die beiden Attributkürzel des Talents im Format „GEW · KRA" — nur Kürzel, kein Modifikator (Option A). Modifikatoranzeigen an den Attributen selbst (Erstellung Schritt 7, Chronik-Bogen, z. B. „Mut 14 (+2)") stammen aus INT-000087 und bleiben unverändert. |
| Bibliotheksdaten | Alle 46 Nicht-Kampftalente (27 Fertigkeiten inkl. „Feinmotorik", 19 Magieschulen) tragen exakt die verbindliche Zuordnung inklusive Reihenfolge (erster/zweiter Wert). Der Seed-Sync setzt sie bei jedem Serverstart durch. |
| Kampffertigkeiten | Ausgenommen und unverändert: Handgemenge, Hiebwaffen, Kettenwaffen, Klingenwaffen, Stangenwaffen GEW/KRA; Schusswaffen, Wurfwaffen FIN/GEW. Der Sync greift durch den Kategorie-Guard „kampf" nicht ein. |
| Anzeigeorte | Bibliothek (Liste und Detailkopf), Erstellung Schritte 5/6/8 (neue Spalte „Attribute" in den drei Tabellen), Abstammung (Chips und Spezialisierungs-Select), Kultur (Abschnitte und Entweder/Oder-Gruppen), Schritt „9. Meisterschaften" (Talentzeilen und Magieschul-Header). Der Chronik-Bogen ist Paket 3. |
| Diskrepanzregel | Die Bibliothek listet „Motorik" (FIN · GEW) statt des Tabellennamens „Feinmotorik" und zusätzlich „Kampfmagie" (MUT · MYS), das nicht in der Tabelle steht. Beides wird nicht stillschweigend gemappt oder erfunden; Anzeigekomponenten zeigen das Tabellenpaar für den Namen „Feinmotorik", ohne Bibliotheksdaten zu verändern. |
| Regression | Punktevergabe und Tabellenlogik sind unverändert; keine Rechenpfade lesen `attribut1`/`attribut2`; Speicherstände bleiben kompatibel. |

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `shared/src/talentAttribute.ts` | `NICHT_KAMPF_TALENT_ATTRIBUTE`: die 46 verbindlichen Zuordnungen (Name → geordnetes Paar) als einzige Quelle in `@mcc/shared`, damit Backend-Seed und alle Frontend-Anzeigen aus derselben Tabelle auflösen statt sie pro Komponente aus der Bibliothek zu rekonstruieren. Dokumentiert die Diskrepanzregel im Code. |
| `shared/src/attributes.ts` | `formatAttributePair(a1, a2)`: normiert Altbestände über `normalizeAttributeKey` (FF → FIN) und liefert nur die Kürzel, mit „ · " verbunden, ohne Modifikator. |
| `backend/src/db/seed.ts` | `syncSkillAttributes` beim Serverstart: für exakt namensgleiche, nicht-kampffertige Einträge mit lesbarer Config wird das Paar auf die Tabelle gesetzt; gepatcht wird nur `{ ...cfg, attribut1, attribut2 }` (Kategorie, maxWert, Beschreibung bleiben erhalten). Configlose und nicht parsebare Configs werden übersprungen; jede Rücksetzung wird per Protokollzeile beobachtbar gemacht. |
| `frontend/src/components/library/SkillsView.tsx` | Liste und Detailkopf zeigen das Paar (z. B. Kopfzeile „Fertigkeit · Max: 18 · INT · KLU"). Im Editor sind „Attribut 1"/„Attribut 2" für Einträge mit Tabellenbezug gesperrt (`tabelleGebunden` via `hasOwnProperty` auf `name.trim()`) mit dem Hinweis „Verbindliche Zuordnung laut SF-000027 – die Attributfelder dieses Talents sind gesperrt." |
| `frontend/src/components/creation/KindheitStep.tsx`, `PointDistributionStep.tsx` | Schritte 5/6/8: neue Spalte „Attribute" in den drei Talenttabellen (Fertigkeiten, Kampffertigkeiten, Magieschulen) über `formatAttributePair` aus der Config. |
| `frontend/src/components/creation/ZauberStep.tsx` | Schritt „9. Meisterschaften": Paar an den Talentzeilen und in den Magieschul-Headern. |
| `frontend/src/components/creation/AbstammungStep.tsx` | Paar-Nachschlag für Herkunfts-Chips und Spezialisierungs-Select: zuerst Bibliothek, dann Tabellen-Fallback aus `NICHT_KAMPF_TALENT_ATTRIBUTE` — ohne Namens-Mapping auf das Bibliotheks-„Motorik". |
| `frontend/src/components/creation/KulturSelectStep.tsx` | `formatEntry`/`formatGruppenEintrag` hängen in den Abschnitten Talente/Waffentalente/Magieschulen das Kürzel-Paar an (gated über `TALENT_FELDER`, Stärken bleiben ohne Paar). Bei Fetch-Fehlern entfällt nur die Paaranzeige. |
| `backend/src/db/seed-attributes.test.ts` (+ `seed-attributes-test-child.ts`) | Automatisierte Prüfung (Kindprozess, isolierte SQLite-DB, in `backend/package.json` registriert); siehe „Prüfungen". |

### Datenfluss

1. **Serverstart:** `seedIfNeeded` ruft `syncSkillAttributes` auf. Für alle 45
   in der Bibliothek vorhandenen Tabellentalente wird `attribut1`/`attribut2`
   auf die Tabelle gesetzt, wenn sie abweichen; Kampffertigkeiten und die
   Diskrepanzeinträge „Motorik"/„Kampfmagie" bleiben unangetastet. Jede
   Rücksetzung erzeugt eine Protokollzeile.
2. **Anzeige:** Die Komponenten lesen `config.attribut1`/`attribut2` (Bibliothek)
   bzw. das Tabellenpaar (Fallback für Tabellennamen, die die Bibliothek nicht
   führt) und rendern über `formatAttributePair` nur die Kürzel — in Listen,
   Detailköpfen, Spalten, Chips und Headern.
3. **Punktevergabe:** Unverändert. Die Reducer mappen Talentnamen per Slug;
   `attribut1`/`attribut2` fließen in keine Berechnung. Die neue
   Attribut-Spalte ist eine reine Anzeige.
4. **Abschluss:** `POST /api/characters` speichert wie bisher; die Step-Deltas
   enthalten die Roheingaben ohne Paar, der Endzustand die unveränderten Werte.

### Validierung

- Die Zuordnungstabelle ist die verbindliche Quelle; die Reihenfolge
  (erster/zweiter Wert) ist verbindlich. Für keinen Eintrag wurden Zuordnungen
  erfunden oder stillschweigend gemappt.
- `formatAttributePair` normiert Altbestände (FF → FIN) und gibt unbekannte
  Schlüssel unverändert weiter; es liefert nie Modifikatorwerte (Option A).
- Der Editor-Sperrmechanismus entscheidet über den exakten Tabellennamen
  (`hasOwnProperty` auf `name.trim()`); Kampffertigkeiten sind nicht
  tabellengebunden und bleiben editierbar.
- Der Seed-Sync greift nur bei lesbarer Config und exakt namensgleichen
  Nicht-Kampf-Einträgen; der Guard `cfg.kategorie === 'kampf'` schützt die
  Kampffertigkeiten zusätzlich.

### Fehlerverhalten

- **Fetch-Fehler der Bibliotheksdaten:** Die Paaranzeige entfällt in den
  betroffenen Anzeigen (z. B. Kultur-Details), ohne dass die Auswahl oder die
  Punktevergabe beeinträchtigt wird.
- **Configlose oder defekte Bibliothekseinträge:** `syncSkillAttributes`
  überspringt sie (`continue`), statt die Config zu überschreiben — Kategorie,
  maxWert und Beschreibung gehen nicht verloren. Beide Pfade sind im Kind-Test
  abgedeckt (Naturkunde config=NULL, Länderkunde kaputtes JSON → unverändert
  nach erneutem Seed).
- **Manuelle Attribut-Änderung an einem tabellengebundenen Talent:** Wird
  sofort in Liste und Detail angezeigt, aber beim nächsten Serverstart auf die
  Tabelle zurückgesetzt — mit sichtbarer Protokollzeile je Eintrag (beobachtbare
  Rücksetzung, kein stiller Verlust). Das Frontend-Editorfeld ist dafür gesperrt;
  der API-Pfad `PATCH /api/library/skills/:id` bleibt offene Grenze (siehe
  Sicherheitsgrenzen).
- **Diskrepanzeinträge:** „Motorik" (FIN · GEW) und „Kampfmagie" (MUT · MYS)
  bleiben unverändert sichtbar; „Feinmotorik" wird nicht in der Bibliothek
  erfunden. Die Namensdiskrepanz ist in den Testfällen
  (TC-NEG-DISKREPANZ-UMMAPPING) und in den Codekommentaren dokumentiert.

### Persistenz

- Keine Migration und keine neuen Datenbankspalten: Der Sync schreibt nur
  `attribut1`/`attribut2` im bestehenden `config`-JSON der Tabelle `skills`.
- Gespeicherte Charakterstände werden nicht verändert; Step-Deltas und
  `characters.state` bleiben kompatibel (Punktevergabe- und
  Speicherstand-Regressionstfälle bestanden).
- Die Zuordnungstabelle liegt im Code (`@mcc/shared`) und ist nicht über die
  UI pflegbar; die tabellengebundenen Bibliothekszeilen werden beim Start
  an sie angeglichen.

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; der Sync läuft
  serverseitig beim Start über die bestehenden Seedpfade.
- Die Paaranzeige ist reine Darstellung ohne Eingabefläche; die Sperrung der
  Attribut-Selects verhindert UI-seitig Konfigurationen, die der Sync ohnehin
  zurücksetzen würde. Die API-seitige PATCH-Möglichkeit bleibt für
  tabellengebundene Talente offen (Frontend-Sperre plus Start-Protokoll
  entsprechen der abgestimmten Variante); die waffenspezifische
  Kampffertigkeitszuordnung und Paket 3 bleiben wie beauftragt ausgenommen.
- Keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- `backend/src/db/seed-attributes.test.ts` (in `backend/package.json`
  registriert, Kindprozessmuster wie `seed.test.ts`): Frischseed-Stichproben,
  alle 45 Bibliothekstreffer inkl. Reihenfolge, Diskrepanz- und
  Kampfeinträge, Sync über Bestands-DB mit Schutz configloser und kaputter
  Configs sowie Erhalt von `beschreibung`/`maxWert`.
- Projektprüfungen laut Profil: `npm test`, `npm run typecheck --workspace=backend`
  und `npm run build --workspace=frontend` — grün (automatisierte Tests seit
  23.12.2026 08:33 UTC).
- Das Frontend besitzt keine Unit-Test-Infrastruktur; die UI-Abnahme erfolgte
  über die zehn QA-Testfälle (PASSED, 23.12.2026, QA-Commit `7c14943a`):
  Paaranzeige in der Bibliothek (Liste, Detailköpfe, alle 26 Tabellen-Fertigkeiten,
  19 Magieschulen), unveränderte 7 Kampffertigkeiten, Attributspalte in
  Schritten 5/8, Kürzelschema aus Paket 1 (HIN = Hingabe, FIN statt FF), keine
  Modifikatorwerte, keine stillschweigende Ummapping, Punktevergabe-Regression
  und Speicherstände.

---

## Einheitlicher Chronik-Charakterbogen mit Talenten ab Wert 0 und Klick-Info-Fenster (INT-000089 / SF-000027)

Ziel-Ticket INT-000089 (SF-000027, Paket 3 von 3): Jeder gespeicherte Charakter
öffnet in der Chronik im selben einheitlichen Bogenlayout, aufgebaut wie der
Punktevergabe-Schritt der Erstellung. Talente mit Wert 0 werden im selben Format
angezeigt wie Talente mit Wert > 0, Bogenelemente öffnen bei gepflegtem Text
rechts das Info-/Detailfenster, der Bogen ist reine Anzeige (XP-Bereich
unverändert) und bleibt inklusive Infofenster auf schmalen Viewports bedienbar.
Stand: 23.12.2026. Dokumentiert ist ausschließlich das implementierte und
QA-geprüfte Verhalten (PR #40, Rework-Zyklus 1, Review freigegeben, gemergt
23.12.2026 09:43 UTC; automatisierte Tests grün seit 23.12.2026 09:38 UTC;
QA-Testfälle P3-TC01 bis P3-TC08 am 23.12.2026 auf QA-Commit
`92231b4b1d4ea6efc7bf47ae921114be2fc8e839` alle bestanden). Baut auf
INT-000087 (Attributschema) und INT-000088 (Attributpaare) auf und übernimmt
beide Anzeigen direkt. Anwendersicht:
[`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg:
[`../README.md`](../README.md).

Nicht im Umfang: jede Bearbeitung des Charakters über den Bogen (Lesestand),
Änderungen an der XP-Logik oder der Chronik-Liste, eine Datenmigration der
Charakterstände und Änderungen an der Bibliothek.

### Zweck und Geltungsbereich

**Stand INT-000096 (23.12.2026):** Das Info-/Detailfenster belegt jetzt das
dauerhaft reservierte rechte Drittel des Bogenbereichs (kein Reflow beim Öffnen
und Schließen), und **alle** Bogenelemente sind anklickbar — auch ohne
hinterlegten Regeltext öffnen sie ein gefülltes Fenster mit neutralem Hinweis.
Die Aussagen dieser Tabelle zu „nur Elemente mit Regeltext sind anklickbar" und
zum Fenster als „Sticky-Spalte neben dem Bogen" gelten entsprechend nur noch für
den Stand vor INT-000096; siehe Abschnitt „Chronik-Bogen: festes rechtes Drittel
für das Infofenster, Rassen-Vorteile/-Nachteile über den Stärken und alle
Bogenelemente anklickbar (INT-000096 / SF-000027)" am Ende dieses Dokuments.

| Bereich | Verhalten |
|---|---|
| Bogenlayout | Jeder gespeicherte Charakter öffnet mit denselben Bereichen in derselben Struktur und Reihenfolge: Kopfzeilen „Schicksal/Rasse/Kultur", Attribute (10), Abgeleitete Werte, die Talent-Tabellen Fertigkeiten/Kampffertigkeiten/Magieschulen (bei Altbestand zusätzlich „Weitere Talente"), Zauber, Ressourcen, Stärken, Meisterschaften, Rassen-Vorteile/-Nachteile sowie der unveränderte XP-Bereich (P3-TC01, P3-TC08). |
| Talente | Die Talentzeilen werden aus der Bibliothek enumeriert: Jedes Bibliothekstalent erscheint mit Name, Attributpaar und Wert — auch mit gespeichertem Wert 0 oder ohne gespeicherten Wert (Anzeige „0"), im selben Zeilenformat (P3-TC02). Talente aus Altbeständen ohne Bibliothekseintrag bleiben als „Weitere Talente" erhalten und werden nie stillschweigend verworfen. |
| Attribute | Übernommen aus INT-000087: zehn Attribute mit Anzeigenamen und Wert plus Modifikator im Format „14 (+2)"; HIN = „Hingabe" (P3-TC05). Die Anzeigereihenfolge folgt der festen `ATTRIBUTE_KEYS`-Reihenfolge statt der Speicherreihenfolge; Altbestands-FF wird auf FIN normiert, unbekannte Restschlüssel werden wert-erhaltend am Ende angehängt. |
| Attributpaare | Übernommen aus INT-000088: jede Talentzeile trägt das Paar als Kürzel im Format „MYS · KLU" (Option A, ohne Modifikator) — jetzt auch im Chronik-Bogen (P3-TC05). |
| Info-/Detailfenster | Klick auf Bogenelemente — Attribute, abgeleitete Werte, Talente mit Regeltext, Zauber, Ressourcen, Stärken, Meisterschaften, Rassen-Vorteile/-Nachteile sowie die Kopfzeilen Schicksal/Rasse/Kultur — öffnet rechts das Fenster mit Name, Typangabe und vorhandenem Text (P3-TC03, P3-TC04). Der Wechsel zwischen Elementen funktioniert, ohne dass das Fenster schließt; geschlossen wird über „×", Escape bzw. — bei schmalem Fenster — Klick auf den Scrim. |
| Lesemodus | In den Bogen-Bereichen gibt es keine Bearbeitungssteuerelemente; Klicks ändern keine Werte (P3-TC06). Der XP-Bereich („+ XP hinzufügen", „XP ausgeben", „XP-Verlauf") bleibt unverändert. |
| Responsiv | Breite Viewports: Fenster als Sticky-Spalte neben dem Bogen. ≤ 1279 px: Overlay/Drawer am rechten Rand mit Scrim (P3-TC07). ≤ 700 px: Navigation als statische Zeile am oberen Rand einer Spalten-Anordnung mit `flex-wrap` — kein überdeckter oder unbedienbarer Bereich. |
| Regression | Chronik-Liste und Bestandscharaktere bleiben unverändert; keine Datenmigration; der XP-Verlauf bleibt abrufbar (P3-TC08, u. a. „Mustercharakter-7229" mit FF-Altbestand). |

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `shared/src/chronicleSheet.ts` | Reine Bogenlogik in `@mcc/shared` (damit im Backend-Testlauf geprüft): `baueTalentZeilen` (Klassierung nach Kategorie, 0-Auffüllung aus der Bibliothek, Altbestands-Fallback), `normiereAttribute` (feste Reihenfolge, FF→FIN, wert-erhaltende Anhängung), `talentBeschreibung` (config.beschreibung vor Spalten-Fallback) und `talentTyp` (Fenstertyp nach Kategorie). |
| `frontend/src/components/chronicle/CharacterSheet.tsx` | Bogen-UI: lädt Charakterzustand und Bibliothek (strengths, skills, masteries, spells, races, cultures, derived-values) in einem Sammelfetch, rendert alle Bereiche als Anzeige-Buttons und das Info-/Detailfenster (`role="dialog"`, `aria-label` „Details: …", Schließen über „×", Escape und Scrim). |
| `frontend/src/theme.css` | Layout-Klassen `.chronicle-layout`/`.chronicle-sheet`/`.chronicle-detail`/`.chronicle-detail-scrim` (Sticky-Spalte, ≤ 1279 px Drawer mit Scrim) und das Media-Query ≤ 700 px für die statische Navigationszeile. |
| `frontend/src/components/chronicle/XpPanel.tsx` | Unverändert; der XP-Bereich der Chronik bleibt wie zuvor (P3-TC06). |
| `backend/src/chronicle/chronicle-sheet.test.ts` | Automatisierte Prüfung der reinen Logik (siehe „Prüfungen"). |

### Datenfluss

1. **Öffnen:** `CharacterSheet` holt `GET /api/characters/:id/state` und die
   Bibliothekslisten inklusive `GET /api/library/derived-values` (bestehende,
   generische, read-only Bibliotheksroute). Schlägt einer der Fetches fehl,
   greift der bestehende Lade-Fehlerpfad.
2. **Talentzeilen:** Aus der Skills-Bibliothek entsteht je Eintrag ein
   Bibliothekseintrag (Name, Regeltext über `talentBeschreibung`, Kategorie,
   Attributpaare). `baueTalentZeilen` klassiert nach `kategorie`
   (`kampf` → Kampffertigkeiten, `magie` → Magieschulen, sonst Fertigkeiten)
   und füllt den Wert mit 0 auf (`gespeicherteSkills[id] ?? 0`). Gespeicherte
   Talente ohne Bibliothekseintrag landen in „Weitere Talente"; ihr Anzeigename
   stammt aus dem Seed-Slug-Fallback, sonst aus dem gespeicherten Schlüssel.
3. **Attribute:** `normiereAttribute` liefert die Anzeigeliste; jede Kachel ist
   ein Button mit Vollname und „14 (+2)". Ganzzahlige String-Werte aus
   Altbeständen werden für die Anzeige in Zahlen überführt.
4. **Details:** Klick setzt `selectedDetail`; das Fenster rendert den Text als
   Markdown, bei Zaubern zusätzlich Metadaten (Schwierigkeit, Kosten, Dauer,
   Reichweite) und bei Meisterschaften zusätzlich den Effekt. Der Fenstertyp
   folgt der Bibliothekskategorie („Fertigkeit", „Kampffertigkeit",
   „Magieschule"; Altbestandszeilen: „Talent").
5. **Kein Schreibpfad:** Klicks verändern ausschließlich den Fensterinhalt;
   Schreibaktionen laufen ausschließlich über den unveränderten XpPanel-Fluss
   (XP hinzufügen/ausgeben, Stärken erlernen).

### Validierung

- Der Bogen liest nur; es gibt keine neue Formular- oder Speichervalidierung.
  Die Anzeige übernimmt die toleranten Leseregeln der Vorgänger-Pakete:
  Attributnormierung whitelist-basiert, `talentBeschreibung` akzeptiert nur
  String-Werte als Regeltext.
- `talentTyp` bildet die bekannten Kategorien auf die Typangaben
  „Fertigkeit/Kampffertigkeit/Magieschule" ab; unbekannte Kategorien bleiben
  „Fertigkeit" und erscheinen in der Fertigkeiten-Tabelle.
- Das Talent-Detailfenster öffnet nur bei vorhandenem Regeltext; ohne Text
  bleibt die Zeile reine Anzeige statt eines leeren Dialogs.
- Das Fenster ist mit `role="dialog"` und `aria-label` zugänglich; Escape
  schließt es fensterweit registriert (QA P3-TC07 über den Accessibility Tree).

### Fehlerverhalten

- **Defektes Talent-`config`:** Wird beim Lesen mit try/catch als `{}`
  behandelt — ein einzelner unlesbarer Bibliothekseintrag lässt den Bogen
  nicht ausfallen (Muster wie bei Stärken und der Bibliotheksmaske).
- **Talent ohne Regeltext** (`config.beschreibung` und Spalte `description`
  leer): Die Zeile erscheint mit Name, Paar und Wert, ist aber nicht
  anklickbar.
- **Fetch-Fehler:** Zustand oder Bibliothek laden nicht → bestehende Meldung
  „Charakter konnte nicht geladen werden." statt eines defekten Layouts.
- **Altbestand:** Unbekannte Attributschlüssel und gespeicherte Talente ohne
  Bibliothekseintrag werden wert-erhaltend angehängt bzw. unter „Weitere
  Talente" geführt, nie verworfen.
- **Abweichende Speicherzustände** (verdrehete Attributreihenfolge,
  String-Werte, FF-Altbestand): Anzeige bleibt strukturiert und
  wert-erhaltend — Regression über „Mustercharakter-7229" in P3-TC08 bestanden.

### Persistenz

- Rein lesend: keine Schreibaktion im Bogen, keine Migration und keine neuen
  Datenbankfelder; `characters.state` und `character_steps.delta` bleiben
  unverändert.
- Die XP-Ausgabe läuft unverändert über den XpPanel-Fluss
  (`POST /api/characters/:id/xp/spend`); nach einer XP-Aktion lädt der Bogen
  neu.
- Bestandscharaktere erscheinen ohne Aufbereitung im selben Layout (P3-TC08).

### Sicherheitsgrenzen

- Keine neuen Endpunkte: gelesen werden ausschließlich bestehende GET-Routen
  (Charakterzustand, Bibliothek inklusive derived-values). Der Bogen hat keine
  clientseitige Schreibfläche; Änderungen am Charakter sind nur über den
  XP-Bereich möglich.
- Regeltexte werden über ReactMarkdown ohne Roh-HTML gerendert; Bibliotheks-
  texte können kein HTML einspeisen.
- Das Fenster ist als Dialog beschriftet; Scrim und Escape verhindern, dass
  die Seite bei geöffnetem Drawer blockiert bleibt.
- Keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- `backend/src/chronicle/chronicle-sheet.test.ts` (in `backend/package.json`
  registriert, über `npm test` lauffähig): 0-Wert-Talente im selben
  Zeilenformat, Klassierung je Kategorie mit korrektem Fenstertyp (inkl.
  unbekannter Kategorie), Altbestands-Fallback mit und ohne Anzeigename
  (kein Verwerfen), Attributreihenfolge nach `ATTRIBUTE_KEYS` inkl. FF→FIN und
  wert-erhaltender Anhängung unbekannter Schlüssel sowie die Textquelle
  `config.beschreibung` vor Spalten-Fallback.
- Projektprüfungen laut Profil: `npm test`,
  `npm run typecheck --workspace=backend`, `npm run build --workspace=frontend`
  — grün (automatisierte Tests seit 23.12.2026 09:38 UTC).
- Manuelle QA am 23.12.2026 (QA-Commit
  `92231b4b1d4ea6efc7bf47ae921114be2fc8e839`), P3-TC01 bis P3-TC08 alle
  PASSED: einheitliches Bogenlayout (TC01), 0-Wert-Talente sichtbar (TC02),
  Infofenster Öffnen/Wechseln/Schließen (TC03), Attribute und Ressourcen
  klickbar (TC04), Attributschema und Talentpaare (TC05), reiner Lesemodus mit
  unverändertem XP-Bereich (TC06), schmaler Viewport 375 × 800 (TC07),
  Regression Bestandscharaktere inkl. XP-Verlauf (TC08).
- Das Frontend besitzt keine Unit-Test-Infrastruktur; die UI-Abnahme erfolgt
  über die genannten Testfälle.
- Bekannte, bewusst belassene Kleinigkeiten (Review INT-000089, kein
  Abnahmekriterium betroffen): Der Spaltenkopf aller Talent-Tabellen heißt
  „Fertigkeit" (auch in den Tabellen Kampffertigkeiten/Magieschulen), der
  Klick-Handler einer Talentzeile wird beim Klick auf Zeile und Namens-Button
  zweimal ausgelöst (identischer Effekt), und der Drawer ≤ 1279 px hat keine
  Focus-Falle — „×" und Escape sind immer erreichbar.

---

## Chronik-Bogen im 3-Spalten-Layout: Identität im Kopffeld, Sticky-Balken, balancierte Talentverteilung (INT-000095 / SF-000027)

Ziel-Ticket INT-000095 (SF-000027, Rework-Runde 1): Der Charakterbogen aus
INT-000089 wird neu angeordnet, ohne Inhalte, Werte oder den Lesemodus zu
ändern. Die Gesamtbreite wird in 3 Spalten geteilt: Spalten 1+2 tragen den
Inhalt, die rechte Spalte bleibt das Info-/Detailfenster (≤ 1279 px weiterhin
Drawer mit Scrim). Die Identitätsangaben (Schicksal, Rasse inkl. Größenklasse,
Kultur, ggf. Abstammung) stehen im Kopffeld für Name und EXP; der bisherige
separate Info-Zeilen-Block darunter entfällt. Stärken rücken neben das
EXP-Feld in Spalte 2. Darunter überspannen zwei Balken die Spalten 1+2 —
„Attribute" (10 Kacheln „Wert (+Mod)") und „Abgeleitete Werte" (LP, FK, SP,
VTD, KW, GW, SS, INI, GES) —, die auf breiten Viewports beim Scrollen sticky
am oberen Rand bleiben. Die Talente verteilen sich auf zwei Spalten
(Fertigkeiten + „Weitere Talente" links, Kampffertigkeiten + Magieschulen +
Zauber rechts); danach folgen Meisterschaften, Rassen-Vorteile/-Nachteile und
zuletzt Ressourcen über die volle Breite. Stand: 23.12.2026. Dokumentiert ist
das implementierte und QA-geprüfte Verhalten (PR #42, Rework-Review ohne
Findings, gemergt 23.12.2026 14:40 UTC; automatisierte Tests grün seit
23.12.2026 14:38 UTC; QA am 23.12.2026 auf QA-Commit
`4578d5ebc721d29beece5410ad44f5025dea2291`: 11 von 12 Testfällen bestanden,
1 FAILED-Befund — siehe „Prüfungen"). Baut auf INT-000087/88/89 auf und
übernimmt deren Anzeigen unverändert. Anwendersicht:
[`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg:
[`../README.md`](../README.md).

Nicht im Umfang: jede Bearbeitung des Charakters über den Bogen (Lesestand),
Änderungen an gespeicherten Daten, Formeln oder der Spielbalance, Änderungen
am XP-Panel und an der Chronik-Liste sowie eine Datenmigration.

### Zweck und Geltungsbereich

**Stand INT-000096 (23.12.2026):** Drei Punkte dieser Beschreibung sind
überholt: (a) Das Info-/Detailfenster belegt jetzt das dauerhaft reservierte
rechte Drittel, ohne dass sich die Geometrie des Bogens beim Öffnen und
Schließen ändert (vorher wurde der Bogen zusammengeschoben). (b) Rassen-Vorteile
und Rassen-Nachteile stehen jetzt in der zweiten Spalte des Kopfbereichs
**oberhalb** der Stärken statt am Bogenende. (c) Die Kultur-Zeile ist jetzt
immer anklickbar und öffnet auch ohne hinterlegten Regeltext ein gefülltes
Fenster — der unten dokumentierte FAILED-Befund
`CHRON-95-INFOFENSTER-IDENTITAET-WERTE` ist damit behoben. Siehe Abschnitt
„Chronik-Bogen: festes rechtes Drittel für das Infofenster,
Rassen-Vorteile/-Nachteile über den Stärken und alle Bogenelemente anklickbar
(INT-000096 / SF-000027)" am Ende dieses Dokuments.

| Bereich | Verhalten |
|---|---|
| 3 Spalten | `.chronicle-layout` teilt die Breite: Spalten 1+2 Inhalt, rechts die 360-px-Info-/Detailspalte. ≤ 1279 px unverändert Drawer mit Scrim; z-Index-Kette ohne Konflikte (Sticky-Balken 900 nur ≥ 1280 px, Scrim 1100, Drawer 1200, Inline-Modals 1000). |
| Identität im Kopf | Schicksal, Rasse (inkl. Größenklasse), Kultur und — falls im Charakter vorhanden — Abstammung stehen als Zeilen im XP-Kopffeld (neue optionale `XpPanel`-Props `name`/`identity` → keine Breaking Changes). Die Labels „Schicksal:", „Rasse:", „Kultur:" kommen je genau einmal im Bogen vor (kein Doppelblock); `styles.infoRow` ist vollständig entfernt. |
| Stärken | Die Sektion „Stärken" steht in `.chronicle-head-side` (Spalte 2) neben dem EXP-Feld und oberhalb des Attributbalkens; Rendering inkl. Klick-Infofenster unverändert. |
| Balken | `.chronicle-bars`: Attributbalken (10 klickbare Kacheln mit Vollname und „14 (+2)", Schema INT-000087) über dem Balken „Abgeleitete Werte" (klickbare Kacheln Kürzel + Wert). Beide überspannen die volle Breite der Spalten 1+2 und bleiben ≥ 1280 px sticky am oberen Viewport-Rand (opaker `--body-bg`-Hintergrund, in beiden Themes definiert; Dokument-Scroll ohne Overflow-Primärachse). Unter 1280 px bleiben die Balken im Seitenfluss (Bedienbarkeit vor Klebrigkeit, dieselben Kacheln). |
| Balkenordnung | Die Kacheln des abgeleiteten Balkens folgen `sortiereAbgeleiteteWerte` (`@mcc/shared/chronicleSheet.ts`) der kanonischen Reihenfolge `PASSIVE_DERIVED_STATS` (LP, FK, SP, VTD, KW, GW, SS, INI, GK, GES) statt der Speicherreihenfolge; unbekannte Altbestandsschlüssel bleiben wert-erhaltend am Ende. |
| Talentverteilung | Spalte 1: „Fertigkeiten" (+ „Weitere Talente" bei Altbestand); Spalte 2: „Kampffertigkeiten", „Magieschulen", „Zauber". Zeilenformat unverändert (Name, Attributpaar Option A, Wert inkl. 0er-Zeilen; `baueTalentZeilen` unangetastet). Die Spalten enden nach QA-Beobachtung nahe beieinander, die Gesamtbogenhöhe ist deutlich kürzer als im Einspalten-Layout. |
| Volle Breite darunter | „Meisterschaften", „Rassen-Vorteile" und „Rassen-Nachteile" laufen über die volle Breite der Spalten 1+2; „Ressourcen" ist die letzte Sektion des Bogens. |
| Lesemodus/Infofenster | Reiner Lesemodus unverändert; XP-Panel unverändert („+ XP hinzufügen", „XP ausgeben", „XP-Verlauf"). Klick-Infofenster für Attribute, abgeleitete Werte, Talente, Zauber, Ressourcen, Stärken, Meisterschaften, Rassen-Vorteile/-Nachteile sowie die Identitätsangaben Schicksal und Rasse (QA-bestanden); die Klickbarkeit der Kultur-Zeile ist durch den FAILED-Befund (siehe „Fehlerverhalten" und „Prüfungen") nicht belegt. |
| Responsive | ≥ 1280 px: 3 Spalten mit Sticky-Balken. 1024–1279 px: flex mit `flex-shrink`/`min-width: 0` bedienbar. ≤ 1023 px: Kopfbereich und Talentspalten stapeln sich, die Balkenkacheln brechen um. ≤ 700 px unverändert Navigationszeile (INT-000089). Mobile 375×800 geprüft: alle Sektionen erreichbar, nichts abgeschnitten. |

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `frontend/src/components/chronicle/CharacterSheet.tsx` | Bogen-UI: `.chronicle-head` (XP-Feld mit `identity`-Prop, daneben `.chronicle-head-side` für Stärken), `.chronicle-bars` (Attributbalken über `normiereAttribute`, abgeleiteter Balken über `sortiereAbgeleiteteWerte`), `.chronicle-columns` (Talentverteilung), volle Breite für Meisterschaften/Rassen-Sektionen/Ressourcen. Identitätszeilen sind echte Buttons mit dem Zeilentext als accessible name (z. B. „Rasse: Mensch (Größenklasse 3)"), sofern der zugehörige Bibliothekseintrag einen Text liefert; sonst reine Textzeile. |
| `frontend/src/components/chronicle/XpPanel.tsx` | Neue optionale Props `name` (Charaktername) und `identity` (ReactNode): rendert beides im Kopffeld; ohne die Props bleibt das Verhalten unverändert. |
| `frontend/src/components/chronicle/ChronicleView.tsx` | Übergibt den bereits aus der Chronik-Liste bekannten Namen als `characterName` — kein zusätzlicher Request. |
| `frontend/src/theme.css` | Layout-Klassen `.chronicle-head`/`-main`/`-side`, `.chronicle-bars`/`-tile*` (Sticky ≥ 1280 px mit opakem `--body-bg`; Attributkacheln zweizeilig, desktop 5 je Reihe), `.chronicle-columns`/`-col`; Media-Queries ≤ 1023 px (Stacking) sowie unverändert ≤ 1279 px (Drawer/Scrim) und ≤ 700 px (Navigation). |
| `shared/src/chronicleSheet.ts` | Neu: `sortiereAbgeleiteteWerte(werte, kanonischeSchluessel)` — rein lesend, wert-erhaltend, stabile Ordnung nach kanonischer Liste, Restschlüssel wert-erhaltend hinten. |
| `backend/src/chronicle/chronicle-sheet.test.ts` | Neuer automatisierter Test für `sortiereAbgeleiteteWerte` (verdrehte Speicherreihenfolge, Restschlüssel, Leerstand). |

### Datenfluss

1. **Öffnen:** `ChronicleView` reicht den Listennamen an `CharacterSheet` weiter; die übrigen Fetches (Charakterzustand plus sieben Bibliothekslisten inkl. derived-values) sind unverändert.
2. **Kopfbereich:** `CharacterSheet` baut `identityRows` aus `state.schicksal`, `state.rasse` (Name + Größenklasse), `state.kultur` und — falls vorhanden — `state.abstammung` und rendert sie über die `XpPanel`-Prop `identity` im Kopffeld; die Stärken-Sektion steht daneben in `.chronicle-head-side`.
3. **Balken:** `normiereAttribute` (INT-000089) liefert die 10 Attributkacheln; `sortiereAbgeleiteteWerte(derived, PASSIVE_DERIVED_STATS.map(s => s.key))` ordnet den abgeleiteten Balken kanonisch.
4. **Talente:** `baueTalentZeilen` unverändert; die zwei `.chronicle-col`-Container verteilen Fertigkeiten (+ „Weitere Talente") und Kampffertigkeiten/Magieschulen/Zauber auf die Spalten.
5. **Details:** Klickverhalten und Info-/Detailfenster folgen unverändert INT-000089; nur die Position der Auslöser ändert sich (Kopffeld, Balken, Talentspalten).
6. **Kein Schreibpfad:** Die Layout-Umstellung berührt keinen Endpoint, kein Step-Delta und keinen gespeicherten Zustand.

### Validierung

- Keine neue Formular- oder Speichervalidierung; die toleranten Leseregeln der Vorgänger-Pakete (Attributnormierung whitelist-basiert, Option-A-Paare ohne Modifikator, 0er-Zeilen, try/catch um Config-JSON) gelten unverändert.
- `sortiereAbgeleiteteWerte` filtert und sortiert rein lesend: bekannte Schlüssel in kanonischer Reihenfolge, Werte unverändert (0 bleibt sichtbar), unbekannte Schlüssel hinten.
- Die Sticky-Bedingung ist rein CSS (Media Query ≥ 1280 px) und verändert das Verhalten auf schmalen Viewports nicht.
- Identitätszeilen sind genau dann Buttons, wenn der Charakterstand die zugehörige Bibliotheks-Id liefert und der Eintrag (`raceMap`/`cultureMap`) eine Beschreibung hat; andernfalls erscheinen sie als reine Textzeile.

### Fehlerverhalten

- **Altbestand ohne Abstammungsdaten:** Ältere Bestände ohne `state.abstammung` erscheinen ohne Abstammungszeile; die Zeile wird nur bei vorhandenen Daten gerendert.
- **Verdrehte Speicherzustände:** Die Balkenreihenfolge folgt der kanonischen Liste unabhängig von der Speicherreihenfolge; unbekannte Restschlüssel bleiben wert-erhaltend am Ende (automatisiert geprüft).
- **Identitätszeile ohne Bibliothekstext bzw. ohne auffindbare Id:** Die Zeile ist nicht klickbar und bleibt Anzeige. *Offener QA-Befund (23.12.2026, FAILED `CHRON-95-INFOFENSTER-IDENTITAET-WERTE`): Auf dem geprüften Charakter „QA-Held-T02" blieb die Kultur-Zeile „QA-Kultur-Talentwahl" ohne Button-Role und öffnete kein Dialogfenster, während Schicksal- und Rasse-Zeile korrekt klicken. Der Befund steht zur Bewertung als möglicher Rework-Punkt gegen Abnahmekriterium 8 beim PO aus; die Klickbarkeit der Kultur-Zeile ist hier nicht als bestätigtes Verhalten dargestellt.*
- **Fetch-Fehler:** unveränderte Meldung „Charakter konnte nicht geladen werden." (bestehender Pfad).
- **Sticky-Konflikte:** Keine: Drawer (1200) liegt über Scrim (1100) und Sticky-Balken (900, nur ≥ 1280 px); die Inline-Modals (1000) bleiben über den Balken.

### Persistenz

- Rein lesend und darstellend: keine neuen Datenbankfelder, keine Migration, keine Änderung an `characters.state`, `character_steps.delta` oder Formeln; der Backend-Test bestätigt die Wert-Erhaltung der neuen Sortierlogik.
- XP-Ausgaben laufen unverändert über `POST /api/characters/:id/xp/spend`; nach einer XP-Aktion lädt der Bogen neu.
- Die neuen `XpPanel`-Props sind optional — bestehende Aufrufer verhalten sich unverändert.

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; gelesen werden weiterhin die bestehenden GET-Routen.
- Der Bogen hat keine clientseitige Schreibfläche; Regeltexte werden weiterhin über ReactMarkdown ohne Roh-HTML gerendert.
- Der Scrim fängt Klicks auf den Hintergrund bei offenem Drawer ab (QA-geprüft); „Schließen" und Escape sind jederzeit erreichbar.
- Keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- `backend/src/chronicle/chronicle-sheet.test.ts`: neuer INT-000095-Test — kanonische Balkenreihenfolge trotz verdrehter Speicherreihenfolge, wert-erhaltende Ordnung inkl. sichtbarer 0, Restschlüssel hinten, Leerstand.
- Projektprüfungen laut Profil: `npm test`, `npm run typecheck --workspace=backend`, `npm run build --workspace=frontend` — grün (automatisierte Tests seit 23.12.2026 14:38 UTC; PR #42 gemergt 23.12.2026 14:40 UTC).
- Manuelle QA am 23.12.2026 auf QA-Commit `4578d5ebc721d29beece5410ad44f5025dea2291` — 11 PASSED: Altbestand FIN/„Weitere Talente" unverändert, Balkenaufbau (genau 10 + 9 klickbare Kacheln über volle Spaltenbreite 1+2, Attributbalken oberhalb), Sticky-Verhalten ≥ 1280 px in beide Scrollrichtungen, Drawer ≤ 1279 px mit Scrim und Hintergrund-Sperre, Infofenster für Talente/Ressourcen/Stärken/Meisterschaften/Rassen-V/N, Identität im Kopffeld ohne Doppelblock plus Stärken in Spalte 2, reiner Lesemodus ohne Speichern/Bearbeiten, Reihenfolge Meisterschaften → Rassen-V/N → Ressourcen als letzte Sektion, Mobile 375×800 vollständig bedienbar, 2-Spalten-Talentverteilung inkl. 0er-Zeilen und nahezu gleicher Spaltenhöhen, XP-Sperre bei 0 XP unverändert.
- FAILED: `CHRON-95-INFOFENSTER-IDENTITAET-WERTE` — die Kultur-Zeile auf „QA-Held-T02" war nicht klickbar (kein Button-Role, kein Dialog); Schicksal-, Rasse-, Attribut- und LP-Kachel-Infofenster bestanden. Der Befund ist als offener Punkt beim PO; siehe „Fehlerverhalten".
- Abdeckungsgrenzen laut Testfällen: Kein QA-Charakter besitzt Abstammungs- oder Zauberdaten; die Anzeige beider Anteile ist mit Bestandsdaten nicht belegt (Implementierung vorhanden, Prüfung folgt mit entsprechenden Beständen).
- Review INT-000095 (Rework-Runde 1): ohne Findings; der LOW-Finding der Vorreview (`styles.identityRow`: `font`-Kurzschlusssatz nach `fontSize`) ist behoben — Langform-Eigenschaften mit `fontSize` zuletzt, wie bei `styles.tag` (INT-000089).

---

## Chronik-Bogen: festes rechtes Drittel für das Infofenster, Rassen-Vorteile/-Nachteile über den Stärken und alle Bogenelemente anklickbar (INT-000096 / SF-000027)

Ziel-Ticket INT-000096 (SF-000027): Der Chronik-Charakterbogen behält beim
Öffnen und Schließen des Info-/Detailfensters **exakt dieselbe Geometrie** — das
rechte Drittel des Bogenbereichs ist dauerhaft für das Fenster reserviert und
bleibt bei geschlossenem Fenster leer; es gibt kein Zusammenschieben und
keinen Reflow. Rassen-Vorteile und Rassen-Nachteile stehen in der zweiten
Spalte des Kopfbereichs oberhalb der Stärken (statt am Bogenende), und **alle**
Bogenelemente sind anklickbar: Auch ohne hinterlegten Regeltext öffnen sie ein
gefülltes Fenster mit Name, Typ, vorhandenen Daten und einem neutralen Hinweis.
Der reine Lesemodus, das XP-Panel, das Attributschema (INT-000087) und die
Talentpaare (INT-000088) bleiben unverändert. Stand: 23.12.2026. Dokumentiert ist
ausschließlich das implementierte und QA-geprüfte Verhalten (PR #44, Review ohne
Findings, gemergt 23.12.2026 19:54 UTC; automatisierte Tests grün seit
23.12.2026 19:51 UTC; QA-Testfälle TC01–TC10 am 23.12.2026 auf QA-Commit
`186048f108f05d2bb2d631a7f9b95fb2d398c5b5` alle PASSED). Baut auf INT-000095
auf; Anwendersicht: [`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg:
[`../README.md`](../README.md).

Nicht im Umfang: Attributpaare der Kampffertigkeiten (eigenes Arbeitspaket),
Änderungen an Erstellung oder Bibliothek, Änderungen an gespeicherten Daten,
Formeln oder Spielbalance sowie eine Datenmigration.

**Stand INT-000101 (23.12.2026):** Der Messbezug des reservierten rechten
Drittels hat sich geändert: Der bisherige 1440-px-Deckel an `.chronicle-layout`
ist entfernt, der Bogenbereich füllt die volle, rechts der Navigation verfügbare
Breite, und das rechte Drittel bezieht sich auf die **Bildschirmbreite**
(abzüglich Navigation und Seiten-Padding) statt auf den 1440-px-Container. Die
Mechanik (immer gerenderter Platzhalter, kein Reflow, leerer reservierter
Bereich bei geschlossenem Fenster, Drawer ≤ 1279 px) ist unverändert; siehe
Abschnitt „Chronik-Bogen in voller Breite: Info-/Detailfenster im rechten
Bildschirmdrittel (INT-000101 / SF-000027)" am Ende dieses Dokuments.

### Zweck und Geltungsbereich

| Bereich | Verhalten |
|---|---|
| Reserviertes rechtes Drittel | `.chronicle-layout` bleibt ein Flex-Container; `.chronicle-sheet` (`flex: 2 1 0; min-width: 0`) und der **immer gerenderte** Platzhalter `.chronicle-detail-slot` (`flex: 1 1 0; min-width: 0; position: sticky; top: 20px`) sind Geschwister. Die Breite hängt damit allein am Flex-Algorithmus, nicht am Fensterinhalt (TC07, TC10). |
| Keine Geometrieänderung | Beim Öffnen und Schließen des Fensters bleiben Breite, x-Position sowie Position und Breite der Inhaltsspalten, Kopfbereich und Kacheln identisch; es gibt kein Zusammenschieben und keinen Sprung (TC07: Bogen 675 px breit, x = 224 px, in allen drei Zuständen unverändert). |
| Reservierter Bereich | Bei geschlossenem Fenster ist das rechte Drittel (QA-Messung x = 899–1256) leer: keine Tabelle, keine Sektion, keine Kachel; kein Bogeninhalt wandert dorthin (TC10). Das geöffnete Fenster belegt genau diesen Bereich (TC07: x = 919–1256) und verdrängt keinen Inhalt. |
| Rassenabschnitte | „Rassen-Vorteile" und „Rassen-Nachteile" werden genau einmal gerendert, in `.chronicle-head-side` (Spalte 2) **oberhalb** der Sektion „Stärken"; die bisherigen vollen Breiten-Sektionen am Bogenende sind entfernt (TC03, TC08). Beide Abschnitte erscheinen weiterhin nur, wenn der Charakter Einträge hat, und ihre Einträge bleiben anklickbar. |
| Alles anklickbar | Identitätszeilen (Schicksal, Rasse, Kultur, Abstammung), Talentzeilen, Zauber, Stärken, Meisterschaften, Rassen-Einträge, Attribute, abgeleitete Werte und Ressourcen sind ausnahmslos anklickbar — auch ohne hinterlegten Regeltext (TC04). Der zuvor offene Befund zur nicht anklickbaren Kultur-Zeile (INT-000095, `CHRON-95-INFOFENSTER-IDENTITAET-WERTE`) ist damit behoben. |
| Fensterinhalt ohne Regeltext | Ohne hinterlegten Regeltext zeigt das Fenster Name, Typ, die vorhandenen Daten (z. B. „Wert: 0", „Attribute: FIN · KLU", „Grad: 1", „Magieschule: …", „Klasse: …", „Herkunft: …") und einen neutralen Hinweis; es ist nie leer und nicht abgebrochen (TC04). Elemente **mit** Regeltext zeigen unverändert ihre bisherigen Texte (TC01, TC02, TC03). |
| Bogeninhalt unverändert | Reihenfolge und Inhalt der Bogenabschnitte bleiben wie in INT-000095: Kopfbereich → Balken „Attribute"/„Abgeleitete Werte" → Talentspalten (Fertigkeiten/Kampffertigkeiten/Magieschulen/Zauber) → Meisterschaften → „Ressourcen" als letzte Sektion; Talente mit Wert 0 sichtbar, Attributpaare als Kürzel, Sticky-Verhalten beider Balken erhalten (TC05). |
| Lesemodus und XP | Außerhalb des XP-Panels gibt es keine Bearbeitungssteuerelemente; Attribut- und Talentwerte ändern sich durch das Öffnen von Fenstern oder XP-Aktionen nicht (TC09). |
| Responsive | ≤ 1279 px entfällt das reservierte Drittel (`.chronicle-detail-slot`: `position: static; flex: 0 0 0; width: 0`), das Fenster liegt unverändert als fixierter Drawer mit Scrim am rechten Rand; auf 375 × 800 bleibt der Bogen vollständig bedienbar, nichts ist abgeschnitten (TC06). |

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `frontend/src/theme.css` | `.chronicle-sheet` (`flex: 2 1 0`), neuer `.chronicle-detail-slot` (`flex: 1 1 0`, sticky `top: 20px`), `.chronicle-detail` mit `width: 100%` (Breite aus dem Platzhalter), `max-height: calc(100vh - 40px)`, `overflow-y: auto`; im Media-Query ≤ 1279 px `gap: 0` und der auf 0 gesetzte Platzhalter bei unverändertem Drawer/Scrim. |
| `frontend/src/components/chronicle/CharacterSheet.tsx` | Rendert den Platzhalter immer und das Fenster nur bei Auswahl; Identitätszeilen sind ausnahmslos `<button>`; Rassen-Vorteile/-Nachteile in `.chronicle-head-side`; `detailOhneRegeltext` als Fallback für Schicksal, Rasse, Kultur, Abstammung, Talente, Zauber, Stärken, Meisterschaften und Rassen-Einträge. |
| `shared/src/chronicleSheet.ts` | Neu: `ChronikDetailInfo` (Struktur des Fensterinhalts: `type`, `name`, `description`, `extra`, `meta`, `daten`, `note`), `KEIN_REGELTEXT_HINWEIS` (neutraler Hinweistext) und `detailOhneRegeltext(type, name, daten)` — leere Datenangaben werden gefiltert, damit kein leerer Datenabschnitt entsteht. Export über `shared/src/index.ts`. |
| `frontend/src/components/chronicle/XpPanel.tsx` | Unverändert; das XP-Panel und die XP-Ausgabe bleiben wie bisher. |
| `backend/src/chronicle/chronicle-sheet.test.ts` | Zwei neue automatisierte Tests für den Fall ohne Regeltext (siehe „Prüfungen"). |

### Datenfluss

1. **Öffnen:** Unverändert — ein Sammelfetch lädt Charakterzustand und die
   Bibliothekslisten (Stärken, Fähigkeiten, Meisterschaften, Zauber, Rassen,
   Kulturen, abgeleitete Werte).
2. **Auswahl:** Ein Klick setzt `selectedDetail` (Fensterinhalt) — es entsteht
   kein Schreibvorgang. Ist für das Element ein Regeltext vorhanden, wird er
   unverändert übernommen; andernfalls baut `detailOhneRegeltext` den Inhalt aus
   Typ, Name und vorhandenen Daten plus Hinweis.
3. **Darstellung:** Der Platzhalter `.chronicle-detail-slot` ist immer im DOM;
   nur sein Inhalt ist optional. Da die Breite beider Geschwister über
   `flex-basis: 0` und `min-width: 0` nur vom Flex-Algorithmus bestimmt wird,
   ändert sich die Geometrie beim Öffnen und Schließen nicht.
4. **Rassenabschnitte:** Die Abschnitte werden in `.chronicle-head-side` vor der
   Stärken-Sektion gerendert; `effectiveRassenVorteile`/`effectiveRassenNachteile`
   (Sichtbarkeit nur bei vorhandenen Einträgen, Altbestandslogik unverändert)
   entscheiden über die Anzeige.
5. **Kein Schreibpfad:** Klicks verändern ausschließlich den Fensterinhalt;
   Schreibaktionen laufen unverändert über den XpPanel-Fluss
   (`POST /api/characters/:id/xp/spend`).

### Validierung

- Keine neue Formular- oder Speichervalidierung; die toleranten Leseregeln der
  Vorgänger-Pakete gelten unverändert (Attributnormierung whitelist-basiert,
  Option-A-Paare ohne Modifikator, 0er-Zeilen, try/catch um Config-JSON).
- `detailOhneRegeltext` ist total: fehlende Angaben führen zu leeren Datenlisten
  (kein leerer Abschnitt) und einem gesetzten Hinweis — nie zu einem leeren oder
  abgebrochenen Fenster.
- Die Klickbarkeit ist an das Vorhandensein des Elements gebunden, nicht an
  einen Regeltext; die Anzeige der Sektionen bleibt an die vorhandenen
  Einträge gebunden (`effectiveRassenVorteile`/`effectiveRassenNachteile`).
- Die Layoutänderung ist rein CSS: sie verändert weder die Reihenfolge noch die
  Inhalte des Bogens.

### Fehlerverhalten

- **Element ohne Regeltext:** Kein Fehler und kein Leerfall — das Fenster zeigt
  Typ, Name, vorhandene Daten und den neutralen Hinweis
  „Für dieses Element ist in der Bibliothek kein Regeltext hinterlegt."
- **Element ohne Daten:** Der Datenabschnitt entfällt (leere Liste wird
  gefiltert); Fensterinhalt und Hinweis bleiben.
- **Unlesbare Bibliotheksdaten:** Wie bisher try/catch-abgesichert — ein
  einzelner defekter Eintrag lässt den Bogen nicht ausfallen; der bestehende
  Ladefehlerpfad („Charakter konnte nicht geladen werden.") bleibt.
- **Altbestand:** Bestandscharaktere (auch mit Sektion „Weitere Talente") öffnen
  fehlerfrei; unbekannte Attributschlüssel und Talente ohne Bibliothekseintrag
  bleiben wert-erhaltend erhalten.
- **Fetch-Fehler:** unverändert gemeldet.

### Persistenz

- Rein lesend und darstellend: keine neuen Datenbankspalten, keine Migration,
  keine Änderung an `characters.state`, `character_steps.delta`, Formeln oder
  Spielbalance.
- Die XP-Ausgabe läuft unverändert über `POST /api/characters/:id/xp/spend`;
  nach einer XP-Aktion lädt der Bogen neu.
- Der Fensterinhalt ist reiner UI-Zustand (`selectedDetail`) und wird nicht
  gespeichert.

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; gelesen werden
  weiterhin die bestehenden GET-Routen.
- Der Bogen hat keine clientseitige Schreibfläche; Attribut- und Talentwerte
  sind über die Chronik nicht änderbar (TC09).
- Regeltexte werden weiterhin über ReactMarkdown ohne Roh-HTML gerendert; der
  neue Hinweistext ist reiner Text (keine neue Injection-Fläche).
- Der Drawer (z-Index 1200) liegt über dem Scrim (1100) und den Sticky-Balken
  (900, nur ≥ 1280 px); „Schließen" und Escape sind jederzeit erreichbar.
- Keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- `backend/src/chronicle/chronicle-sheet.test.ts` (in `backend/package.json`
  registriert, über `npm test` lauffähig): zwei neue INT-000096-Tests — der Fall
  „Element ohne Regeltext" (Typ, Name, leere Beschreibung, gesetzter Hinweis,
  Datenliste; leere Datenangaben werden nicht als leerer Abschnitt angezeigt;
  neutraler Hinweistext) sowie eine vollständig befüllte Talentzeile ohne
  Beschreibung (Name, Attributpaar „FIN · KLU", Wert 0, Fenstertyp
  „Fertigkeit").
- Projektprüfungen laut Profil: `npm test`, `npm run typecheck --workspace=backend`
  und `npm run build --workspace=frontend` — grün (automatisierte Tests seit
  23.12.2026 19:51 UTC; PR #44 gemergt 23.12.2026 19:54 UTC).
- Manuelle QA am 23.12.2026 auf QA-Commit
  `186048f108f05d2bb2d631a7f9b95fb2d398c5b5` (Viewport 1280 × 800 bzw.
  375 × 800) — **10 von 10 PASSED**: TC01 Infofenster Attribut, TC02 Infofenster
  Talent/Magieschule, TC03 Rassenabschnitte im Kopfbereich, TC04 Kulturzeile ohne
  Regeltext, TC05 unveränderter Bogeninhalt, TC06 Responsive 375 × 800,
  TC07 kein Reflow beim Öffnen/Schließen, TC08 keine Doppelplatzierung der
  Rassenabschnitte, TC09 Lesemodus und XP unverändert, TC10 rechtes Drittel
  dauerhaft reserviert.
- Review INT-000096 (PR #44): ohne Findings. Die geometrischen Kriterien 1 und 2
  sind bewusst nur manuell prüfbar, da das Projekt keine Frontend-Testinfrastruktur
  besitzt; das Frontend besitzt keine Unit-Test-Infrastruktur, die UI-Abnahme
  erfolgt über die genannten Testfälle.

---

## Kampffertigkeiten ohne Attributpaare in Chronik-Bogen, Erstellung und Bibliothek (INT-000097 / SF-000027)

Ziel-Ticket INT-000097 (SF-000027, zweites Arbeitspaket der Nutzerrunde nach
INT-000095): Der Anfragende hat am 23.12.2026 die Variante (b) gewählt:
„Überall entfernen: Kampffertigkeiten zeigen bis auf Weiteren in keiner Ansicht
Attributpaare, da später die spezifische Waffe vorgibt, welche beiden Attribute
die Probe modifiziert." Grundlage ist die Aussage im Ursprungsticket:
„Kampfferigkeiten sind davon erstmal ausgenommen, da später die spezifische
waffe vorgeben soll welche beiden atribute die probe modifizieren, das kommt
aber später."

Stand: 23.12.2026. Dokumentiert ist ausschließlich das implementierte und
geprüfte Verhalten (PR #46, Rework-Zyklus 1: Vorreview mit zwei LOW-Findings,
beide behoben und testseitig abgedeckt; Re-Review ohne Findings; gemergt
23.12.2026 21:21 UTC; automatisierte Tests grün seit 23.12.2026 21:18 UTC;
QA-Testfälle TC-01 bis TC-14 am 23.12.2026 auf QA-Commit
`9329301636c52861225382286b97158bdac73d24` alle PASSED). Anwendersicht:
[`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg:
[`../README.md`](../README.md).

Nicht im Umfang: die waffenspezifische Attributzuordnung selbst (kommt laut
Anfragendem später), Änderungen an der Zuordnungstabelle der Nicht-Kampftalente
und Änderungen an gespeicherten Daten.

### Zweck und Geltungsbereich

| Bereich | Verhalten |
|---|---|
| Anzeige | Kampffertigkeiten (Kategorie `kampf`) zeigen in keiner Ansicht ein Attributpaar — weder ein Kürzelpaar („GEW · KRA") noch einen Platzhalter („—"). |
| Nicht-Kampftalente | Fertigkeiten und Magieschulen zeigen ihre Attributpaare unverändert gemäß INT-000088 (nur Kürzel, kein Modifikator). |
| Spalte „Attribute" | In den Kampffertigkeits-Tabellen (Chronik-Bogen, Erstellung Schritt 5, 6 und 8) entfällt die Spalte „Attribute" vollständig; die Tabellen bleiben mit Name, Wert (und Aktion in der Erstellung) intakt. |
| Bibliothek | Liste und Detailkopf zeigen für Kampffertigkeiten kein Paar. Das Bearbeitungsformular bietet für die Kategorie „Kampffertigkeit" keine Felder „Attribut 1"/„Attribut 2" an; ein Hinweis erklärt, dass die Zuordnung später über die spezifische Waffe erfolgt. |
| Daten | Die gespeicherten Attributwerte der Kampffertigkeiten bleiben unverändert erhalten — keine Löschung, keine Migration, keine Überschreibung mit leeren Werten. Die Anzeige lässt sich später ohne Datenverlust wieder einspielen. |
| Bestand | Die 7 Kampffertigkeiten bleiben vollständig vorhanden (Namen und Kategorie unverändert); es entfällt ausschließlich die Attributanzeige. |

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `shared/src/talentAttribute.ts` | `istKampffertigkeit(kategorie)`, `formatTalentAttributpaar(kategorie, a1, a2)` (liefert für Kampffertigkeiten `''`, sonst das Kürzelpaar), `baueTalentPaarNachName(entries)` (Paar-Auflösung je Talentname; überspringt Kampffertigkeiten, behält den Tabellen-Fallback aus `NICHT_KAMPF_TALENT_ATTRIBUTE`) und `baueSkillConfig(original, eingabe)` (Config des Bibliothekseintrags; für Kampffertigkeiten bleiben gespeicherte Attributwerte erhalten). |
| `shared/src/chronicleSheet.ts` | `baueTalentZeilen` löst das Paar über `formatTalentAttributpaar` auf; Kampffertigkeitszeilen haben damit ein leeres `paar`. |
| `frontend/src/components/chronicle/CharacterSheet.tsx` | `renderTalentTable` erhält einen Schalter für die Spalte „Attribute"; die Tabelle „Kampffertigkeiten" wird ohne diese Spalte gerendert. Das Info-/Detailfenster einer Kampffertigkeit enthält keine Attributangaben. |
| `frontend/src/components/creation/KindheitStep.tsx`, `PointDistributionStep.tsx` | Schritte 5/6/8: die Tabelle „Kampffertigkeiten" wird ohne Spalte „Attribute" gerendert; `talentZeileVon` nutzt `formatTalentAttributpaar`. |
| `frontend/src/components/creation/ZauberStep.tsx` | Schritt „9. Meisterschaften": Talentpaar über `formatTalentAttributpaar` — Kampffertigkeiten ohne Paar. |
| `frontend/src/components/creation/KulturSelectStep.tsx`, `AbstammungStep.tsx` | Paar-Auflösung je Talentname über `baueTalentPaarNachName`; Kampffertigkeiten werden übergangen (Kulturabschnitte, Herkunfts-Chips, Spezialisierungs-Select). |
| `frontend/src/components/library/SkillsView.tsx` | Liste und Detailkopf ohne Paar für Kampffertigkeiten; das Formular bietet für die Kategorie „Kampffertigkeit" keine Attributfelder an, sondern einen Hinweis; das Speichern läuft über `baueSkillConfig` und erhält damit gespeicherte Attributwerte. |
| `backend/src/chronicle/kampf-attribute.test.ts` (+ Registrierung in `backend/package.json`) | Automatisierte Prüfung der neuen Logik. |

### Datenfluss

1. **Anzeige:** Alle Anzeigen lösen das Paar nicht mehr direkt aus
   `config.attribut1`/`attribut2` auf, sondern über
   `formatTalentAttributpaar(kategorie, …)` bzw. `baueTalentPaarNachName`.
   Für Kategorie `kampf` liefert die Auflösung leer — es entsteht weder ein
   Kürzelpaar noch ein Platzhalter.
2. **Bibliothek-Editor:** Das Formular blendet die Attributfelder für die
   Kategorie „Kampffertigkeit" aus. `baueSkillConfig` übernimmt beim Speichern
   die unveränderte Konfiguration des Eintrags; die Attributwerte der
   Kampffertigkeiten bleiben dadurch erhalten, während bei allen übrigen
   Talenten die Formularfelder die Werte steuern (leeres Feld entfernt ein
   Attribut — unverändertes Verhalten).
3. **Backend/Seed:** unverändert. `syncSkillAttributes` setzt weiterhin nur die
   Paare der Nicht-Kampftalente auf die verbindliche Tabelle; der
   Kategorie-Guard „kampf" greift unverändert. An den Bibliotheksdaten wird
   nichts geändert.
4. **Punktevergabe, Chronik-XP, Charakterstände:** unverändert; `attribut1`/
   `attribut2` fließen in keine Berechnung.

### Validierung

- `istKampffertigkeit` vergleicht bewusst strikt (`kategorie === 'kampf'`,
  Rework-Finding 2, ohne Trim/Normierung): Die Unterdrückung ist damit an
  dieselbe Bedingung gebunden wie Klassierung (`baueTalentZeilen`) und
  Filterung (`KindheitStep`, `PointDistributionStep`, `AbstammungStep`,
  `SkillsView`). Ein Eintrag kann nicht gleichzeitig als Kampffertigkeit
  behandelt werden (Paar unterdrückt) und als Fertigkeit gelistet
  (Platzhalter „—" sichtbar).
- `formatTalentAttributpaar` liefert für Kategorie `kampf` exakt `''` — kein
  Kürzel und kein Platzhalter — und für alle übrigen Kategorien unverändert
  `formatAttributePair` (inkl. FF→FIN-Normierung, ohne Modifikator, Option A).
- `baueTalentPaarNachName` merkt Namen von Kampffertigkeiten in einer eigenen
  Menge und überspringt sie auch im Tabellen-Fallback (Rework-Finding 1):
  Trägt eine Kampffertigkeit einen Namen aus `NICHT_KAMPF_TALENT_ATTRIBUTE`
  (z. B. „Akrobatik"), erscheint in Schritt 3 (Herkunfts-Chips,
  Spezialisierungs-Auswahl) und Schritt 4 (Kulturabschnitte,
  Entweder/Oder-Gruppen) kein Paar.
- `baueSkillConfig` übernimmt für Kampffertigkeiten `attribut1`/`attribut2`
  unverändert aus der gespeicherten Konfiguration des Eintrags; für alle
  übrigen Talente steuern die Formularfelder (leeres Feld entfernt das
  Attribut — unverändertes Verhalten).

### Fehlerverhalten

- **Kampffertigkeit mit Tabellennamen:** Der Tabellen-Fallback setzt kein
  Paar wieder ein — auch nicht in Schritt 3 und 4, die diese Auflösung
  nutzen (eigener automatisierter Test nach Rework-Finding 1).
- **Nicht-kanonische Kategorie** (über die Bibliotheksmaske nicht
  herstellbar, da das Kategorie-Auswahlfeld nur „Fertigkeit",
  „Kampffertigkeit" und „Magieschule" anbietet; denkbar nur bei direkter
  API-Pflege): Der Eintrag wird überall einheitlich als Nicht-Kampftalent
  behandelt — er erscheint in der Fertigkeiten-Tabelle mit Paar bzw. mit dem
  Platzhalter „—" ohne Zuordnung. Ein widersprüchlicher Mischzustand (Paar
  unterdrückt, aber Platzhalter sichtbar) ist ausgeschlossen.
- **Tabellenintegrität:** Der Schalter liegt je Tabelle an einer Stelle
  (`renderTalentTable` im Chronik-Bogen, `renderSkillSection` in Schritt 5,
  dieselbe Tabelle in Schritt 6/8 über `PointDistributionStep`): Kopf- und
  Körperzellen bleiben konsistent; es entsteht weder ein fehlender
  Spaltenkopf noch ein leerer Platzhalter in der Attribut-Spalte.
- **Fetch-Fehler der Bibliotheksdaten:** unverändert — die betroffenen
  Anzeigen entfallen, ohne Auswahl oder Punktevergabe zu beeinträchtigen;
  die Unterdrückung für Kategorie `kampf` hängt nicht von geladenen Daten ab.

### Persistenz

- Keine Migration und keine Datenänderung: Die Unterdrückung ist reine
  Anzeige. Die gespeicherten `attribut1`/`attribut2` der Kampffertigkeiten
  bleiben im `config`-JSON der Tabelle `skills` erhalten (automatisierter
  Test; QA TC-11).
- Der Seed-Sync (`syncSkillAttributes`) bleibt unverändert und überspringt
  Kampffertigkeiten weiterhin über den Kategorie-Guard; an den
  Bibliotheksdaten wird nichts geändert.
- Step-Deltas, `characters.state` und die XP-Flüsse bleiben unverändert;
  `attribut1`/`attribut2` fließen in keine Berechnung. Sobald die
  waffenspezifische Zuordnung kommt, lässt sich die Anzeige ohne
  Datenverlust wieder einspielen.

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; es werden
  weiterhin die bestehenden GET-/PATCH-Routen der Bibliothek genutzt.
- Keine Datenmigration, kein Eingriff in Charakterstände, keine Änderung an
  Formeln oder Spielbalance.
- Keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- `backend/src/chronicle/kampf-attribute.test.ts` (in `backend/package.json`
  registriert, über `npm test` lauffähig): sechs Tests — kein Paar und kein
  Platzhalter für Kampffertigkeiten inkl. strikter Kategorieprüfung
  (Rework-Finding 2), unverändertes Paar für alle übrigen Talente,
  Chronik-Bogen ohne Paar in den Kampffertigkeitszeilen bei vollständigem
  Bestand (0-Wert-Zeilen eingeschlossen), Paar-Auflösung je Talentname ohne
  Kampffertigkeiten (mit Tabellen-Fallback), Tabellen-Fallback fügt
  Kampffertigkeiten mit Tabellennamen kein Paar wieder ein (Rework-Finding 1)
  sowie Erhalt der gespeicherten Attributwerte beim Speichern einer
  Kampffertigkeit gegenüber steuernden Formularfeldern bei Nicht-Kampftalenten.
- Projektprüfungen laut Profil: `npm test`,
  `npm run typecheck --workspace=backend` und
  `npm run build --workspace=frontend` — grün (automatisierte Tests seit
  23.12.2026 21:18 UTC; PR #46 nach Re-Review ohne Findings gemergt
  23.12.2026 21:21 UTC).
- Manuelle QA am 23.12.2026 auf QA-Commit
  `9329301636c52861225382286b97158bdac73d24` — 14 von 14 PASSED (TC-01 bis
  TC-14): Chronik-Bogen und Info-/Detailfenster ohne Paar und Platzhalter,
  Erstellung Schritt 5 und 8 inkl. Punktevergabe, Bibliothek
  Liste/Detail/Bearbeiten sowie Neuanlage und Löschen, unveränderte Paare der
  Nicht-Kampftalente, Speichern ohne Datenverlust, vollständiger
  Erstellungslauf mit unveränderten XP-Funktionen.
- Review INT-000097 (Rework-Zyklus 1): Das Vorreview meldete zwei
  LOW-Findings (Tabellen-Fallback fügte Kampffertigkeiten mit Tabellennamen
  wieder Paare ein; die Kategorieprüfung normalisierte im Widerspruch zu
  Klassierung und Filter). Beide sind behoben und testseitig abgedeckt; das
  Re-Review war ohne Findings.
- Das Frontend besitzt keine Unit-Test-Infrastruktur; die UI-Abnahme erfolgt
  über die QA-Testfälle TC-01 bis TC-14 des Tickets INT-000097.

---

## Chronik-Bogen in voller Breite: Info-/Detailfenster im rechten Bildschirmdrittel (INT-000101 / SF-000027)

Ziel-Ticket INT-000101 (SF-000027, Nachfolgepaket zu INT-000096): Nach INT-000096
meldete der Anfragende, dass das rechte Drittel des **Bildschirms** auf breiten
Viewports ungenutzt blieb: `.chronicle-layout` war auf `max-width: 1440px`
begrenzt (beobachtet bei 2560×1440: Bogenende x=1664, ungenutzte Region
x=1664–2560; bei 1920×1080: Leerraum x=1664–1920), und das Info-/Detailfenster
lag im rechten Drittel des 1440-px-Containers statt des Bildschirms — der Bogen
wirkte gequetscht. Der Anfragende entschied am 23.12.2026 verbindlich (wortlautnah):
„jetzt wird zwar die größe der ersten und zweiten spalte nicht mehr verringert
wenn ein infofenster aufgeht, aber das rechte drittel des bildschirms ist
immernoch ungenutzt … da soll aber der infotext hin damit nicht alles so
gequetscht aussieht".

Stand: 23.12.2026. Dokumentiert ist ausschließlich das implementierte und
QA-geprüfte Verhalten (PR #48, Review ohne Findings, gemergt 23.12.2026
22:25 UTC; automatisierte Tests grün seit 23.12.2026 22:23 UTC; QA-Testfälle
TC-INT101-01 bis TC-INT101-12 am 23.12.2026 auf QA-Commit
`96ee6cbf0cbf22025bf94afca17c68f06f1e2441` alle PASSED). Baut auf
INT-000087/88/89/95/96/97 auf, die inhaltlich unangetastet bleiben — geändert
wird nur die Layoutbreite/Verankerung des rechten Drittels. Anwendersicht:
[`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg:
[`../README.md`](../README.md).

Nicht im Umfang: waffenspezifische Attributzuordnung der Kampffertigkeiten,
Änderungen an Erstellung und Bibliothek, Änderungen am Drawer-Verhalten
≤ 1279 px sowie Änderungen an gespeicherten Daten, Formeln oder der
Spielbalance.

### Zweck und Geltungsbereich

| Bereich | Verhalten |
|---|---|
| Volle Breite | `.chronicle-layout` trägt keinen `max-width`-Deckel mehr; der Bogenbereich (Inhaltsspalten 1+2 plus reserviertes rechtes Drittel) füllt die volle, rechts der fixen 200-px-Navigation verfügbare Breite abzüglich des bestehenden 24-px-Seiten-Paddings (QA: Region „main" [200, 0, 1720, 1080] bei 1920×1080, [200, 0, 2360, 1440] bei 2560×1440). |
| Rechtes Drittel | Das Info-/Detailfenster belegt das rechte Drittel der verfügbaren Breite; seine rechte Kante liegt an der rechten Kante des verfügbaren Bereichs. QA-Messung „Details: Mut": bei 1920×1080 Box [1345, 60, 551, 239] (Breite 551, rechte Kante 1896 = 1920 − 200 − 24); bei 2560×1440 Box [1772, 60, 764, 216] (Breite 764, rechte Kante 2536 = 2560 − 200 − 24). Die bisherigen Ist-Fehlerwerte (Kante 1664, Breite 473) treten nicht auf. |
| Kein Reflow | Beim Öffnen und Schließen des Fensters bleiben Position, Breite und horizontale Lage aller Bogenabschnitte, Inhaltsspalten und Kacheln identisch (QA: Referenzboxen in beiden Zuständen ±0 px); kein Zusammenschieben, kein Sprung. |
| Reservierter Bereich | Bei geschlossenem Fenster bleibt der reservierte Bereich leer und ohne Bogeninhalt: Bei 1920×1080 enden alle Bogeninhalts-Elemente bei maximal x=1326, der Bereich ab x=1360 ist frei; das geöffnete Fenster liegt ausschließlich dort. |
| Sticky-Balken | Die Balken „Attribute" und „Abgeleitete Werte" bleiben ≥ 1280 px sticky am oberen Rand und überspannen weiterhin nur die Inhaltsspalten 1+2 (rechte Kante 1325 < 1360), nicht die volle Bogenbreite. |
| Bogeninhalt unverändert | Inhalte, Reihenfolge und Bedienung des Bogens bleiben unverändert und weiten sich nur mit: Kopfbereich mit Name/EXP und integrierten Identitätsangaben, Rassen-Vorteile/-Nachteile in Spalte 2 oberhalb der Stärken, Sticky-Balken, Talentspalten (Fertigkeiten links; Kampffertigkeiten ohne Attributpaare, Magieschulen und Zauber rechts), Meisterschaften, Ressourcen als letzte Sektion. |
| Fensterinhalt | Unverändert: Attributdialoge zeigen Kategorie, Beschreibung und „Aktueller Wert:" mit „Wert (Modifikator)" (z. B. „14 (+2)", „Hingabe 10 (0)"); Elemente ohne Regeltext öffnen weiterhin das gefüllte Fenster mit dem neutralen Hinweis (INT-000096). |
| Responsive | ≤ 1279 px bleibt das Drawer-Verhalten mit Scrim unverändert (QA bei 1024×800: Drawer [664, 0, 360, 800] — volle Viewporthöhe, rechte Kante an der Viewportkante, kein fix angedocktes Panel neben einem verengten Bogen); auf 375×800 bleibt der Bogen vollständig sichtbar und bedienbar, nichts ist abgeschnitten. |
| Regression | Alle gespeicherten Charaktere — inkl. Altbestand mit „Weitere Talente", XP-Panel und Meisterschaften — öffnen fehlerfrei; keine Änderung an gespeicherten Daten, Formeln oder Spielbalance. |

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `frontend/src/theme.css` | Entfernung des `max-width: 1440px`-Deckels an `.chronicle-layout` — die einzige funktionale Änderung des Pakets. Das bestehende 2:1-Flex-Split (`.chronicle-sheet` `flex: 2 1 0`, `.chronicle-detail-slot` `flex: 1 1 0`, beides `min-width: 0`) bezieht sich damit auf die volle verfügbare Breite; der Drawer/Scrim im Media-Query ≤ 1279 px bleibt unverändert (dort band der Deckel nie, da die verfügbare Breite unter 1440 lag). |
| `frontend/src/components/chronicle/CharacterSheet.tsx` | Nur Kommentarupdate ohne Funktionsänderung: Der reservierte `.chronicle-detail-slot` wird weiterhin immer gerendert, nur sein Inhalt (das Fenster) ist optional — der INT-000096-Mechanismus ist unangetastet. |
| übrige Chronik-Komponenten | Unverändert (`XpPanel`, `ChronicleView`, Bibliotheks-Fetches, `shared/src/chronicleSheet.ts`); keine Daten-, Formel-, Klickpfad- oder Sticky-Änderungen. |

### Datenfluss

1. **Layout:** `.chronicle-layout` ist ein Flex-Container ohne Breitenbegrenzung;
   `.app-main` (Navigation fix 200 px, Seiten-Padding 24 px, `flex: 1`) bestimmt
   die verfügbare Breite. Der bestehende 2:1-Split teilt diese Breite in die
   Inhaltsspalten (zwei Drittel) und den reservierten Detail-Slot (ein Drittel).
2. **Fenster:** Ein Klick setzt wie bisher `selectedDetail`; das Fenster füllt
   mit `width: 100%` den Slot. Da die Breite beider Geschwister allein über den
   Flex-Algorithmus (`flex-basis: 0`, `min-width: 0`) entsteht, ändert sich die
   Geometrie beim Öffnen und Schließen nicht.
3. **Kein Schreibpfad:** Die Änderung ist rein CSS plus Kommentarupdate; sie
   berührt keinen Endpoint, kein Step-Delta und keinen gespeicherten Zustand.

### Validierung

- Keine neue Formular- oder Speichervalidierung; die toleranten Leseregeln der
  Vorgänger-Pakete gelten unverändert.
- Die Layoutänderung ist rein CSS: Reihenfolge, Inhalte, Klickpfade und das
  Sticky-Verhalten beider Balken (≥ 1280 px, innerhalb `.chronicle-sheet`,
  damit links des reservierten Bereichs) bleiben unverändert.
- Der Review-Kommentar bestätigt rechnerisch die QA-Orientierungswerte:
  verfügbare Breite 1672 px bei 1920×1080 (Slot ≈ 551 px, Dialogrechtskante
  ≈ 1896) und 2312 px bei 2560×1440 (Slot ≈ 764 px, Kante ≈ 2536).

### Fehlerverhalten

- **Ungenutzte Leerfläche rechts:** behoben — zwischen Dialogrechtskante und
  Viewportrand verbleibt nur das 24-px-Seiten-Padding; eine ungenutzte
  Leerfläche ≥ 100 px tritt nicht auf (Negativtest gegen den Ist-Fehlerzustand
  bestanden).
- **Kein Funktionsverlust als „Lösung":** Der Dialog zeigt weiterhin „Aktueller
  Wert: …" und ist per „Schließen" schließbar; Öffnen, Wechseln und Schließen
  des Fensters verhalten sich unverändert.
- **Drawer ≤ 1279 px:** unverändert (Negativtest: kein fix angedocktes
  Drittel-Panel neben einem unverändert sichtbaren Bogen; der Slot bleibt auf
  0 gesetzt, der Drawer liegt als Overlay über dem Bogen).
- **Fetch-Fehler:** unveränderte Meldung „Charakter konnte nicht geladen
  werden." (bestehender Pfad).

### Persistenz

- Rein darstellend: keine neuen Datenbankspalten, keine Migration und keine
  Änderung an `characters.state`, `character_steps.delta`, Formeln oder
  Spielbalance.
- Regression inkl. Altbestand bestanden: Bestände mit „Weitere Talente"
  (Attribut „—"), XP-Verlauf und Meisterschaften öffnen fehlerfrei und zeigen
  ihre gespeicherten Werte unverändert an.

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; die Änderung ist
  reine Darstellung.
- Der Bogen hat weiterhin keine clientseitige Schreibfläche; Regeltexte werden
  unverändert über ReactMarkdown ohne Roh-HTML gerendert.
- Keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- Projektprüfungen laut Profil: `npm test`,
  `npm run typecheck --workspace=backend` und
  `npm run build --workspace=frontend` — grün (automatisierte Tests seit
  23.12.2026 22:23 UTC; PR #48 gemergt 23.12.2026 22:25 UTC).
- Review INT-000101 (PR #48): ohne Findings. Die zweite Diff-Stelle
  (`CharacterSheet.tsx`) ist ausschließlich Kommentarupdate; die Prüfung
  bestätigte zudem, dass es keine weiteren chronik-relevanten Breitenbegrenzungen
  gibt (verbleibender `maxWidth: 400` betrifft nur den Lösch-Bestätigungsdialog).
- Manuelle QA am 23.12.2026 auf QA-Commit
  `96ee6cbf0cbf22025bf94afca17c68f06f1e2441` — 12 von 12 PASSED: volle
  Bogenbreite und Dialogkante/Breite bei 1920×1080 (TC-01, TC-02), kein Reflow
  (TC-03), 2560×1440 (TC-04), unveränderte Sektionsreihenfolge inkl.
  „Hingabe"-Dialog und Hinweisfenster ohne Regeltext (TC-05), Sticky-Balken nur
  über Spalten 1+2 (TC-06), Drawer bei 1024×800 (TC-07), Mobile 375×800
  vollständig bedienbar (TC-08), Regression dreier Charaktere inkl. Altbestand
  (TC-09), Negativtest gegen die Ist-Fehlerwerte Kante 1664/Breite 473 (TC-10),
  Negativtest leerer reservierter Bereich ab x=1360 (TC-11), Drawer-Erhalt
  ≤ 1279 px (TC-12). Der in TC-09 aufgetretene transiente Backend-Ausfall wurde
  nach Backend-Wiederkehr bei unverändertem Commit durch erneuten Lauf
  abgedeckt und dokumentiert.
- Das Frontend besitzt keine Unit-Test-Infrastruktur; die UI-Abnahme erfolgt
  über die genannten Testfälle.

---

## Genau eine Meisterschaft je Fertigkeit im Schritt „9. Meisterschaften" (INT-000090 / SF-000028)

Ziel-Ticket INT-000090 (SF-000028): Im Schritt „9. Meisterschaften" des
Erstellungs-Wizards (Schritt-Schlüssel `Zauber`) wird je qualifizierender
Fertigkeit genau eine Meisterschaft gewählt. Vorher konnte das Auswahlfeld
`Meisterschaft für {Fertigkeit}` beliebig viele Auswahlen an eine Fertigkeit
anhängen.

Stand: 24.12.2026. Dokumentiert ist ausschließlich das implementierte und
QA-geprüfte Verhalten (PR #50, Review ohne Findings, gemergt 24.12.2026
07:29 UTC; automatisierte Tests grün seit 24.12.2026 07:26 UTC; QA-Testfälle
MC-01 bis MC-09 am 24.12.2026 auf QA-Commit `fb673897d44db94deef27a8a917e5d377c4fa912`
alle PASSED). Anwendersicht:
[`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg:
[`../README.md`](../README.md).

**Stand INT-000102 (24.12.2026):** Die Bedienung des Auswahlfelds wurde auf
Wunsch des Anfragenden geändert: Die gewählte Meisterschaft bleibt als Wert im
geschlossenen Feld, das Umwählen erfolgt per erneutem Öffnen, und der Chip mit
Entfernen-Kreuz („×") entfällt. Die hier dokumentierten fachlichen Regeln
bleiben unverändert; die Feld-Interaktion und fünf zusätzliche Unit-Tests sind
im INT-000102-Abschnitt unten dokumentiert.

Nicht im Umfang: die Mehrfachauswahl-Strukturen selbst („mehrfach wählbar"
mit Obergrenze), das Aufleveln in der Chronik, die serverseitige
Speicherprüfung und jede rückwirkende Bereinigung von Bestandsdaten.

### Zweck und Geltungsbereich

| Bereich | Verhalten |
|---|---|
| Schritt „9. Meisterschaften" | Je qualifizierender Fertigkeit (Wert ≥ 6) genau eine Meisterschaft; eine erneute Wahl ersetzt die bisherige Auswahl dieser Fertigkeit. |
| Geltungsbereich der Regel | Alle Kategorien mit Auswahlfeld in Schritt 9 — Talent-, Kampf- und Magie-Fertigkeiten (`istMeisterschaftsRelevanteKategorie`). |
| Mehrfach wählbare Meisterschaft | Weiterhin für mehrere VERSCHIEDENE Fertigkeiten wählbar, bis die gespeicherte characterweite Obergrenze erreicht ist; für dieselbe Fertigkeit nicht doppelt wählbar. |
| Nicht mehrfach wählbare Meisterschaft | Je Fertigkeit höchstens eine Auswahl; für andere Fertigkeiten weiterhin verfügbar. |
| Bestand | Keine rückwirkende Bereinigung, keine Sperre: Entwürfe und Charaktere mit mehreren Meisterschaften je Fertigkeit bleiben unverändert öffen- und speicherbar. |
| Chronik | Unverändert — beim Aufleveln können weiterhin mehrere Meisterschaften für dasselbe Talent erworben werden. |

### Ist-Befund und Änderung

- `frontend/src/components/creation/ZauberStep.tsx`: `setPflichtForSkill`
  hängte ungefiltert an `pflicht[skill.id]` an; das dauerhaft leere
  `<select>` (`aria-label={`Meisterschaft für ${skill.name}`}`) appendete damit
  jede weitere Auswahl. Jetzt ersetzt `setPflichtForSkill` die Auswahl der
  Fertigkeit (Ersetzen statt Aufstocken).
- Das Auswahlfeld bleibt sichtbar, auch wenn der Pool leer ist; der bisherige
  Alternativtext „Keine weitere Meisterschaft verfügbar." erscheint nun
  zusätzlich statt als Ersatz für das Feld.
- `shared/src/mehrfachAuswahl.ts`: neue Funktion `setzeMeisterschaftAuswahl`
  (Ersetzen der Auswahl einer Fertigkeit). `filterVerfuegbareMeisterschaften`
  bleibt unverändert und liefert weiterhin den Pool je Auswahlfeld:
  mehrfach wählbare Meisterschaften werden characterweit über alle Fertigkeiten
  gezählt, nicht mehrfach wählbare je Fertigkeit höchstens einmal.
- Unverändert: `shared/src/meisterschaftWahl.ts` (`MEISTERSCHAFTS_SKILL_SCHWELLE
  = 6`, `istMeisterschaftsRelevanteKategorie`, `masteryMatchesSkill`) sowie die
  Aufnahme der Qualifizierenden in `ZauberStep`.

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `shared/src/mehrfachAuswahl.ts` | Neu: `setzeMeisterschaftAuswahl(auswahl, skillId, meisterschaft)` — setzt die Auswahl einer Fertigkeit auf genau einen Eintrag (`{ ...auswahl, [skillId]: [meisterschaft] }`); Auswahlen anderer Fertigkeiten bleiben unverändert. `filterVerfuegbareMeisterschaften` ist unverändert und filtert je Auswahlfeld: mehrfach wählbare Meisterschaften characterweit über alle Fertigkeiten gezählt, nicht mehrfach wählbare je Fertigkeit höchstens einmal. Über `shared/src/index.ts` exportiert. |
| `frontend/src/components/creation/ZauberStep.tsx` | Schritt „9. Meisterschaften": `setPflichtForSkill` nutzt `setzeMeisterschaftAuswahl`; das `<select>` (`aria-label={`Meisterschaft für ${skill.name}`}`) bleibt dauerhaft sichtbar und hält seit INT-000102 die gewählte Meisterschaft als Feldwert statt eines Chips mit Entfernen-Kreuz (siehe INT-000102-Abschnitt unten); `fillRandomly` vergibt je Fertigkeit bereits genau einen Eintrag. |
| `shared/src/meisterschaftWahl.ts` | Unverändert: `MEISTERSCHAFTS_SKILL_SCHWELLE = 6`, `istMeisterschaftsRelevanteKategorie`, `masteryMatchesSkill` — die qualifizierenden Fertigkeiten und der Pool je Fertigkeit bleiben wie bisher. |
| `backend/src/routes/characters.ts` | Unverändert: `POST /api/characters` und `POST /api/characters/:id/steps/:step` prüfen die Meisterschaften je Fertigkeit nicht (bewusst, siehe „Bestandsschutz"). |
| `backend/src/mehrfach/meisterschaft-schritt9.test.ts` | Neu: automatisierte Tests der Ersetzen-/Ein-Auswahl-Logik (synthetische Daten), registriert in `backend/package.json`. |

### Datenfluss

1. **Angebot:** Je qualifizierender Fertigkeit liefert `availablePool` über `filterVerfuegbareMeisterschaften` die Auswahloptionen. Mehrfach wählbare Meisterschaften zählen characterweit über alle Auswahlen (`Object.values(state).flat()`), nicht mehrfach wählbare je Fertigkeit (`state[skill.id]`).
2. **Wahl:** Der `onChange` des Auswahlfelds sucht die Option im aktuellen Pool (`pool.find`) und ruft `setPflichtForSkill` auf. Ist die Option nicht (mehr) im Pool, bleibt der Schritt ohne Änderung (No-op, kein Leerlauf).
3. **Ersetzen:** `setzeMeisterschaftAuswahl` schreibt die Auswahl der Fertigkeit als Liste mit genau einem Eintrag; das Step-Delta `Zauber.pflicht` (`{ skillId, meisterschaft }`) wird über `toPflichtArray` neu aufgebaut und mit `updateStepDelta` gespeichert. Auswahlen anderer Fertigkeiten bleiben im Delta erhalten.
4. **Anzeige:** Seit INT-000102 zeigt das geschlossene Auswahlfeld die gewählte Meisterschaft als eigenen Wert, unter dem Feld steht ihr Effekttext; die Chip-Darstellung mit `displayNameWithCount` und Entfernen-Kreuz wurde entfernt, die römische Zählung („II") erscheint allein im Charakterbogen. Der Bestand wird über `stepData.pflicht` in `Record<skillId, PickedItem[]>` zurückgespielt und dabei unverändert übernommen.
5. **Gültigkeit:** `missingPflichtCount` zählt die qualifizierenden Fertigkeiten ohne Eintrag; `onValid` wird mit `allPflichtCovered && allSpellsCovered` aktualisiert.

### Validierung

- Die Regel „genau eine je Fertigkeit" wird im Wizard erzwungen, nicht serverseitig: `setzeMeisterschaftAuswahl` kann strukturell nur einen Eintrag je Fertigkeit erzeugen, und die Oberfläche bietet keinen Weg, einen zweiten anzuhängen.
- `filterVerfuegbareMeisterschaften` begrenzt weiterhin die Angebote: mehrfach wählbare Meisterschaften characterweit über die gespeicherte Obergrenze, nicht mehrfach wählbare je Fertigkeit höchstens einmal. Da das Angebot auf dem aktuellen Zustand beruht und das Ersetzen die Gesamtzahl für den ersetzten Eintrag nur senkt oder gleich hält, kann die characterweite Obergrenze durch eine Ersetzen-Wahl nicht überschritten werden.
- `readMehrfachConfig`/`parsePositiveInteger` bleiben die einzige Quelle für „mehrfach wählbar" und Obergrenze; ungültige Konfiguration wird weiterhin tolerant als „nicht mehrfach wählbar" behandelt.
- Keine neue Formular- oder Speichervalidierung; die Schwellen- und Kategorielogik (`MEISTERSCHAFTS_SKILL_SCHWELLE = 6`, `istMeisterschaftsRelevanteKategorie`) ist unverändert.

### Fehlerverhalten

- **Erneute Wahl im selben Feld:** Die Auswahl wird ersetzt; es entsteht kein zweiter Eintrag und keine römische Zusatzzahl (MC-01).
- **Doppelwahl derselben Fertigkeit:** Nicht mehr möglich; auch dieselbe mehrfach wählbare Meisterschaft wird nicht doppelt vergeben (MC-02).
- **Umwählen statt Entfernen (seit INT-000102):** Ein Entfernen-Kreuz gibt es nicht mehr; das Feld hält die gewählte Meisterschaft als Wert und wird zur Korrektur erneut geöffnet, eine andere Wahl ersetzt den Eintrag. Der ursprüngliche MC-03-Entfernen-Pfad ist damit obsolet.
- **Leerer Pool:** Das Auswahlfeld bleibt sichtbar; der Hinweis „Keine weitere Meisterschaft verfügbar." erscheint seit INT-000102 nur bei leerem Feld ohne Optionen — mit getroffener Wahl enthält das Feld mindestens die gewählte Option (MC-INT0102-06). Der `onChange` ist in diesem Zustand ein No-op (MC-05).
- **Altbestand mit Überbestand:** Wird nichts bereinigt und nichts blockiert; der Charakter öffnet, zeigt und speichert unverändert (MC-08).

### Persistenz

- Keine neuen Datenbankspalten und keine Migration. Die Auswahl liegt je Fertigkeit im bestehenden Step-Delta `Zauber.pflicht` (`{ skillId, meisterschaft }`); das Delta wird beim Ersetzen neu aufgebaut und enthält anschließend je Fertigkeit genau einen Verweis.
- Beim Abschluss übernimmt `buildFinalCharacter` die Auswahlen wie bisher; passive Boni werden je Auswahl angerechnet, die römische Zählung im Charakterbogen bleibt unverändert.
- Bereits fertig erstellte Charaktere werden nicht nachträglich verändert; die Regel greift nur für neue Auswahlen in Schritt 9.

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; Bibliotheks- und Charakterrouten bleiben unverändert.
- Die Ein-Auswahl-Regel ist reine Client-/`@mcc/shared`-Logik; sie verändert keine Preise und führt keine privilegierten Operationen aus.
- Es werden keine Geheimnisse oder sensiblen Daten verarbeitet.

### Semantik

| Fall | Verhalten |
|---|---|
| Wahl für eine Fertigkeit | Genau ein Eintrag; eine erneute Wahl ersetzt den bisherigen Eintrag. |
| Umwählen (seit INT-000102) | Kein Entfernen-Kreuz mehr: Das Feld behält die Wahl als Wert und listet beim erneuten Öffnen alle Optionen inklusive der eigenen Wahl; eine andere Wahl ersetzt den Eintrag. |
| Mehrfach wählbare Meisterschaft (z. B. Obergrenze 2) | Für mehrere VERSCHIEDENE Fertigkeiten wählbar, bis die characterweite Obergrenze erreicht ist; danach in keinem Auswahlfeld mehr angeboten. Für dieselbe Fertigkeit nicht doppelt wählbar. |
| Nicht mehrfach wählbare Meisterschaft | Je Fertigkeit höchstens eine Auswahl; für andere Fertigkeiten weiterhin verfügbar. |
| Geltungsbereich | Alle Kategorien mit Auswahlfeld in Schritt 9: Talent-, Kampf- und Magie-Fertigkeiten (Wert ≥ 6). |

### Gültigkeit des Schritts

`onValid` und der Hinweis „Noch {n} Fertigkeit(en) ohne Meisterschaft." bleiben
unverändert: Der Schritt ist gültig, wenn jede qualifizierende Fertigkeit
mindestens eine Meisterschaft trägt. Da über die Oberfläche keine zweite
Auswahl je Fertigkeit mehr entsteht, ist der Zustand „zwei oder mehr
Meisterschaften je Fertigkeit" neu nicht mehr erzeugbar.

### Bestandsschutz

- Es erfolgt keine rückwirkende Bereinigung: Bestehende Entwürfe und
  Charaktere mit mehreren Meisterschaften je Fertigkeit werden unverändert
  geladen, angezeigt und gespeichert; es wird nichts blockiert. Der
  Gültigkeitsurteil des Schritts (`onValid`) prüft weiterhin nur, ob jede
  qualifizierende Fertigkeit **mindestens eine** Meisterschaft trägt — ein
  Überbestand im Altbestand sperrt „Weiter" also nicht.
- Wählt der Anwender in einem solchen Altbestand für die betroffene Fertigkeit
  aktiv eine neue Meisterschaft, ersetzt diese die bisherige Auswahl der
  Fertigkeit (Ersetzen statt Aufstocken) — die Auswahl der Fertigkeit ist
  danach wieder genau eine Meisterschaft.
- Das Backend (`POST /api/characters`, `POST /api/characters/:id/steps/:step`)
  legt bewusst **keine** serverseitige Sperre ein: Das Step-Delta führt
  Meisterschaften je Fertigkeit nicht getrennt, eine serverseitige Prüfung auf
  „genau eine je Fertigkeit" würde daher auch das erneute Speichern von
  Altbeständen mit Überbestand blockieren (Entscheidung 4 des Tickets). Die
  Regel wird im Wizard erzwungen.
- Die Chronik ist nicht betroffen: `XpPanel`/`CharacterSheet` und
  `POST /api/characters/:id/xp/spend` verhalten sich unverändert; das
  Aufleveln in der Chronik kann weiterhin mehrere Meisterschaften für dasselbe
  Talent erwerben.

### Betroffene Dateien

| Datei | Änderung |
|---|---|
| `shared/src/mehrfachAuswahl.ts` | Neu: `setzeMeisterschaftAuswahl` (Ersetzen der Auswahl einer Fertigkeit); Kommentar an `filterVerfuegbareMeisterschaften` zur Ein-Auswahl-Regel. |
| `frontend/src/components/creation/ZauberStep.tsx` | `setPflichtForSkill` nutzt `setzeMeisterschaftAuswahl`; Auswahlfeld bleibt sichtbar; Hinweis „Keine weitere Meisterschaft verfügbar." zusätzlich zum Feld. |
| `backend/src/mehrfach/meisterschaft-schritt9.test.ts` | Neu: Unit-Tests für Ersetzen-/Ein-Auswahl-Logik, characterweite Obergrenze und je-Fertigkeit-Einzelauswahl (synthetische Daten). Registriert in `backend/package.json` (Testskript). |
| `docs/anwenderhandbuch.md` | Neuer Abschnitt „Genau eine Meisterschaft je Fertigkeit in Schritt 9" sowie Anpassungen in „Passive Boni …" und „Vorteile und Meisterschaften mehrfach wählen". |
| `docs/technische-dokumentation.md` | Dieser Abschnitt. |

### Prüfungen

- `npm test` (Backend-Testskript inkl. `src/mehrfach/meisterschaft-schritt9.test.ts`): grün (automatisierte Tests seit 24.12.2026 07:26 UTC).
- `npm run typecheck --workspace=backend`: grün.
- `npm run build --workspace=frontend`: grün.
- `backend/src/mehrfach/meisterschaft-schritt9.test.ts`: vier Unit-Tests der neuen Logik — Ersetzen statt Aufstocken (genau ein Eintrag je Fertigkeit, andere Fertigkeiten unverändert), keine Doppelvergabe derselben Meisterschaft an eine Fertigkeit, mehrfach wählbare Meisterschaft für verschiedene Fertigkeiten bis zur characterweiten Obergrenze, nicht mehrfach wählbare Meisterschaft je Fertigkeit einzeln und für andere Fertigkeiten weiterhin verfügbar.
- Manuelle QA am 24.12.2026 auf QA-Commit `fb673897d44db94deef27a8a917e5d377c4fa912` (Instanz `http://100.94.36.2:3000`, synthetische Daten) — **9 von 9 PASSED**: MC-01 Wahl und Ersetzen je Fertigkeit, MC-02 Doppelwahl derselben Fertigkeit unmöglich, MC-03 Entfernen und Neuwahl, MC-04 mehrfach wählbare Meisterschaft für zwei verschiedene Fertigkeiten, MC-05 characterweite Obergrenze erreicht (Option danach in keinem Feld mehr angeboten), MC-06 nicht mehrfach wählbare Meisterschaft je Fertigkeit einzeln, MC-07 „Weiter" erst nach vollständiger Belegung aktiv, MC-08 Altbestand mit mehreren Meisterschaften je Fertigkeit unverändert erhalten (auch nach Reload), MC-09 Regel gilt auch für Kampffertigkeiten.
- Review INT-000090 (PR #50): ohne Findings; die vorhandenen INT-000023-Tests bleiben unverändert gültig, da `filterVerfuegbareMeisterschaften` nicht angepasst wurde.
- Abdeckungsgrenzen laut Testfällen: Die UI-Abnahme erfolgte ohne Magie-Fertigkeit; die Regel gilt laut Implementierung jedoch für alle Kategorien mit Auswahlfeld in Schritt 9 (`istMeisterschaftsRelevanteKategorie` umfasst Talent-, Kampf- und Magie-Fertigkeiten).

---

## Schritt „9. Meisterschaften": Auswahl bleibt im Auswahlfeld — Umwählen per erneutem Öffnen statt Chip mit Entfernen-Kreuz (INT-000102 / SF-000028)

Ziel-Ticket INT-000102 (SF-000028, Präzisierung zu INT-000090): Der Anfragende
meldete am 24.12.2026 (wortlautnah): „besser, ist es möglich die auswahl
einfach im dropdowns zu speichern und bei erneutem anklicken des menüs kommt
wieder das dropdown mit allen möglichen auswahlen damit man sich umentscheiden
kann. und nicht dieses wir schreiben es in klein darüber und man kann es weg
x en." Der bis dahin umgesetzte Chip mit Entfernen-Kreuz über dem Feld und der
Rückfall des Felds auf „— Meisterschaft wählen —" wurden dadurch abgelöst:
Die gewählte Meisterschaft bleibt als Wert im geschlossenen Feld; beim
erneuten Öffnen erscheinen alle aktuell möglichen Optionen inklusive der
eigenen Wahl. Alle fachlichen Regeln aus INT-000090 bleiben unverändert.

Stand: 24.12.2026. Dokumentiert ist ausschließlich das implementierte und
QA-geprüfte Verhalten (PR #52, Review APPROVED ohne Findings, gemergt
24.12.2026 11:00 UTC; automatisierte Tests grün seit 24.12.2026 10:58 UTC;
QA-Testfälle MC-INT0102-01 bis MC-INT0102-07 am 24.12.2026 auf QA-Commit
`368bf1fbd51802de00d389eff912a7a171f77985` alle PASSED). Anwendersicht:
[`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg:
[`../README.md`](../README.md).

Nicht im Umfang: die fachlichen Regeln des Schritts (Ersetzen statt
Aufstocken, Verfügbarkeitsregeln, characterweite Obergrenze, „Weiter"-Gating,
Bestandsschutz, Chronik-Aufleveln) — sie bleiben unverändert; es gibt keine
Datenmigration und keine Rückwirkung auf bestehende Entwürfe oder Charaktere.

### Zweck und Geltungsbereich

| Bereich | Verhalten |
|---|---|
| Feldwert | Das geschlossene Auswahlfeld zeigt die gewählte Meisterschaft als eigenen Wert (`value={selected[0]?.id ?? ''}`); kein Rückfall auf „— Meisterschaft wählen —" (MC-INT0102-01). |
| Optionsliste | Beim erneuten Öffnen erscheinen alle aktuell wählbaren Optionen inklusive der eigenen Wahl — per Id dedupliziert, ohne Dublette, die eigene Wahl als gewählt markiert (MC-INT0102-02). |
| Umwählen | Eine andere Wahl ersetzt die bisherige sofort; je Fertigkeit genau ein Eintrag, kein Anhängen (MC-INT0102-03). |
| Mehrfach wählbare | Bei erreichter characterweiter Obergrenze in anderen Feldern nicht mehr angeboten, im eigenen Feld sichtbar und als Wert erhalten (MC-INT0102-04). |
| Nicht mehrfach wählbare | Für jede andere Fertigkeit weiterhin wählbar; im eigenen Feld als gewählte Option enthalten (MC-INT0102-05). |
| Chip/Entfernen-Kreuz | Entfernt: kein separater Eintrag über/unter dem Feld, kein Button „{Name} entfernen"/„×" in Schritt 9; `removePflichtAt` ist auf dieser Oberfläche beseitigt. |
| Leerer-Pool-Hinweis | „Keine weitere Meisterschaft verfügbar." nur bei leerem Feld ohne Optionen; mit getroffener Wahl enthält das Feld mindestens die gewählte Option (MC-INT0102-06). |
| Gating | Unverändert: „Weiter" erst bei vollständiger Belegung aktiv, Hinweis „Noch {n} Fertigkeit(en) ohne Meisterschaft." zählt korrekt; die Wertbindung ändert daran nichts (MC-INT0102-06). |
| Bestand | Entwürfe und fertige Charaktere (auch Altbestand mit Überbestand) öffnen, zeigen und speichern unverändert; Chronik-Aufleveln erreichbar (MC-INT0102-07). |

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `shared/src/mehrfachAuswahl.ts` | Neu: `meisterschaftsOptionenMitEigenerWahl(pool, eigeneWahl)` — mischt die eigene Wahl per Id dedupliziert vor das `filterVerfuegbareMeisterschaften`-Ergebnis; ohne eigene Wahl entspricht die Liste dem gefilterten Pool. Über `shared/src/index.ts` exportiert. |
| `frontend/src/components/creation/ZauberStep.tsx` | Schritt „9. Meisterschaften": Optionsliste je Feld aus `meisterschaftsOptionenMitEigenerWahl(availablePool(skill), selected[0])`; `<select>` (aria-label „Meisterschaft für {Fertigkeit}") mit Wertbindung `value={selected[0]?.id ?? ''}`; Placeholder-Option nur bei leerem Feld; Hinweis „Keine weitere Meisterschaft verfügbar." nur bei leerem Feld ohne Optionen; Effekttext der Wahl unter dem Feld. Chip-, Entfernen-Kreuz- und `removePflichtAt`-Code sowie der damit unbenutzt gewordene `displayNameWithCount`-Import sind entfernt. |
| `shared/src/mehrfachAuswahl.ts` (unverändert) | `setzeMeisterschaftAuswahl` (Ersetzen je Fertigkeit) und `filterVerfuegbareMeisterschaften` (nicht mehrfach wählbar je Fertigkeit einmal, mehrfach wählbar characterweit gezählt) bleiben unverändert. |
| `shared/src/meisterschaftWahl.ts` | Unverändert (`MEISTERSCHAFTS_SKILL_SCHWELLE = 6`, `istMeisterschaftsRelevanteKategorie`, `masteryMatchesSkill`). |
| `backend/src/routes/characters.ts` | Unverändert: keine serverseitige Prüfung der Ein-Auswahl-Regel (Bestandsschutz, INT-000090). |
| `backend/src/mehrfach/meisterschaft-schritt9.test.ts` | Fünf zusätzliche Unit-Tests zu INT-000102 (siehe „Prüfungen"); die vier INT-000090-Tests bleiben unverändert. |

### Datenfluss

1. **Optionen:** `availablePool` liefert das `filterVerfuegbareMeisterschaften`-Ergebnis; `meisterschaftsOptionenMitEigenerWahl` ergänzt die eigene, aktuelle Wahl (falls dort nicht bereits enthalten) vorne in der Liste. Dadurch bleibt der Feldwert `selected[0]?.id` bei getroffener Wahl immer auflösbar und erscheint beim Öffnen als gewählte Option.
2. **Wahl:** Der `onChange` sucht die gewählte Id in dieser Optionsliste und ruft `setPflichtForSkill` → `setzeMeisterschaftAuswahl`; das Step-Delta `Zauber.pflicht` wird wie bisher über `toPflichtArray`/`updateStepDelta` neu geschrieben. Nicht auflösbare Ids bleiben ohne Änderung (No-op).
3. **Anzeige:** Der geschlossene Feldwert ist die eigene Wahl, darunter steht ihr Effekttext (`skill.pool`-Lookup). Eine Chip-Darstellung gibt es nicht mehr; die römische Zählung („Flink II") bleibt dem Charakterbogen vorbehalten.
4. **Gating/Testmodus:** `missingPflichtCount`/`allPflichtCovered` sind unverändert; `fillRandomly` füllt weiterhin gegen den gefilterten Pool und hält so die characterweite Obergrenze ein — die eigene-Wahl-Spiegelung betrifft nur die Optionsliste des eigenen Felds, nicht das Angebot anderer Felder.

### Validierung

- Keine neue Formular- oder Speichervalidierung; die Wertbindung ändert nichts am Gating (MC-INT0102-06).
- Die characterweite Obergrenze bleibt vollständig wirksam: Die eigene Wahl wird nur im eigenen Feld wieder eingespiegelt, in anderen Feldern nach Erreichen der Obergrenze nicht angeboten (MC-INT0102-04).
- Löst sich ein Bibliothekseintrag zwischenzeitlich auf (z. B. Löschen), bleibt die Wertbindung funktionsfähig und das Feld ohne Treffer bedienbar (Review-Prüfung; kein eigener QA-Fall).
- Die Schwellen- und Kategorielogik (Wert ≥ 6, Talent-/Kampf-/Magie-Fertigkeiten) ist unverändert.

### Fehlerverhalten

- **Erneutes Öffnen:** Liste enthält alle aktuell wählbaren Optionen inklusive der eigenen Wahl ohne Dublette (MC-INT0102-02).
- **Umwählen:** Ersetzt die bisherige Wahl; kein zweiter Eintrag, Effekttext wechselt mit (MC-INT0102-03).
- **Kein Entfernen:** Ein Leeren des Felds nach getroffener Wahl ist auf der Oberfläche nicht vorgesehen und wegen der Pflicht-Regel nicht erforderlich; Korrektur nur durch Umwählen.
- **Leerer Pool ohne Wahl:** Hinweis „Keine weitere Meisterschaft verfügbar." nur in diesem Zustand (MC-INT0102-06).
- **Altbestand mit Überbestand:** Wird nichts bereinigt und nichts blockiert; öffnen, anzeigen und speichern bleiben unverändert (MC-INT0102-07).

### Persistenz

- Unverändert: je qualifizierender Fertigkeit genau ein Eintrag im Step-Delta `Zauber.pflicht` (`{ skillId, meisterschaft }`); keine neuen Datenbankspalten, keine Migration, keine Rückwirkung auf bestehende Entwürfe oder Charaktere; Chronik-Aufleveln unverändert (MC-INT0102-07).

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; die Änderung ist reine Client-/`@mcc/shared`-Darstellungslogik und verändert keine Preise.
- Es werden keine Geheimnisse oder sensiblen Daten verarbeitet.

### Betroffene Dateien

| Datei | Änderung |
|---|---|
| `shared/src/mehrfachAuswahl.ts` | Neu: `meisterschaftsOptionenMitEigenerWahl`. |
| `frontend/src/components/creation/ZauberStep.tsx` | Wertbindung des `<select>`, Optionsliste inkl. eigener Wahl, Placeholder-Option und Leerer-Pool-Hinweis nur bei leerem Feld; Chip-/×-Darstellung und `removePflichtAt` entfernt (inkl. `displayNameWithCount`-Import). |
| `backend/src/mehrfach/meisterschaft-schritt9.test.ts` | Fünf zusätzliche INT-000102-Unit-Tests. |
| `docs/anwenderhandbuch.md` | Neuer Abschnitt „Meisterschaftswahl bleibt im Auswahlfeld von Schritt 9 …" (INT-000102); Schritt-9-Beschreibungen in „Passive Boni …" und „Vorteile und Meisterschaften mehrfach wählen" beschreiben die Feldwert-Bindung. |
| `docs/technische-dokumentation.md` | Dieser Abschnitt; Korrekturen der INT-000090-Stellen mit Entfernen-Kreuz-Bezug. |
| `README.md` | Doku-Kurzreferenz: INT-000102-Interaktion ergänzt, Chip-/×-Formulierung korrigiert. |

### Prüfungen

- Projektprüfungen laut Profil: `npm test` und `npm run typecheck --workspace=backend` — grün (automatisierte Tests grün seit 24.12.2026 10:58 UTC, `automatedTestsGreenAt` des Tickets).
- `backend/src/mehrfach/meisterschaft-schritt9.test.ts`: fünf neue INT-000102-Unit-Tests — eigene Wahl bleibt in der Optionsliste des eigenen Felds (nicht mehrfach wählbar, keine Dublette), mehrfach wählbare bei erreichter Obergrenze im eigenen Feld sichtbar, keine Dublette solange die eigene Wahl im gefilterten Pool enthalten ist, leeres Feld ohne eigene Wahl, Umwählen ersetzt und hält die Liste vollständig. Die vier INT-000090-Tests bleiben unverändert grün.
- Manuelle QA am 24.12.2026 auf QA-Commit `368bf1fbd51802de00d389eff912a7a171f77985` (Instanz `http://100.94.36.2:3000`, synthetische Daten) — **7 von 7 PASSED**: MC-INT0102-01 Feldwert gehalten, kein „×"/„… entfernen", Effekttext vorhanden; MC-INT0102-02 erneutes Öffnen listet alle Optionen inkl. eigener Wahl ([selected], keine Dublette); MC-INT0102-03 Umwählen ersetzt (Effekttext wechselt, keine Doppelanzeige); MC-INT0102-04 „Meisterflink" (Obergrenze 2) für zwei Fertigkeiten, danach in keinem weiteren Feld angeboten, eigene Wahl im eigenen Feld erhalten; MC-INT0102-05 nicht mehrfach wählbare Meisterschaft bleibt für andere Fertigkeiten verfügbar, im eigenen Feld [selected]; MC-INT0102-06 Gating und Offen-Hinweis zählen korrekt, durchgängig kein Chip/„×" und kein Rückfall auf den Placeholder; MC-INT0102-07 Bestandscharakter „QA-Flink-II-Test" („Meisterflink II") unverändert öffen- und anzeigbar, XP-Aufleveln erreichbar.
- Review INT-000102 (PR #52): APPROVED ohne Findings — geprüft wurden Wertbindung, Merge-Hilfsfunktion, Placeholder-/Hinweis-Bedingungen, die vollständige Entfernung von Chip/`removePflichtAt` ohne tote Referenzen sowie die Unverändertheit von Ersetzen-, Gating- und Verfügbarkeitslogik und Regressionsschutz (Testmodus-Fill, Zaubergrade, gelöschter Bibliothekseintrag). Die Doku-Änderungen im Implementierungs-Diff wurden gemäß Rollenteilung nicht im Code-Review geprüft, sondern in dieser Dokumentationsphase finalisiert.

---

## Bibliotheksreiter „Statblöcke" → „Bestiarium": reine Label-Umbenennung (INT-000103 / SF-000032)

Ziel-Ticket INT-000103 (SF-000032, erster Schritt des Vorgangs „Erweiterung Bibliothek"):
Der Bibliotheksreiter „Statblöcke" heißt jetzt „Bestiarium". Geändert werden
ausschließlich sichtbare Beschriftungen; Datenmodell, Tabellen- und Config-Keys
(`'statblocks'`, `attr_MUT` … `attr_KRA` inkl. Legacy-`attr_FF`), gespeicherte
Einträge und API-Routen bleiben unverändert (bewährtes Muster aus INT-000087).
Stand: 25.12.2026. Dokumentiert ist ausschließlich das implementierte und
QA-geprüfte Verhalten (PR #54, Review APPROVED ohne Findings, gemergt 25.12.2026
19:31 UTC; automatisierte Tests grün seit 25.12.2026 19:30 UTC; QA-Testfälle
TC-BEST-001 bis TC-BEST-006 am 25.12.2026 auf QA-Commit
`3054cb8f53ef04aa8a4c7676fe6ea6b02a299a82` alle PASSED). Anwendersicht:
[`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg:
[`../README.md`](../README.md).

Nicht im Umfang: Funktionsänderungen am Reiter selbst sowie der Items-Umbau und
der „Regeln"-Reiter desselben Vorgangs; außerdem jede Änderung an gespeicherten
Daten, Datenbank-Schlüsseln oder API-Routen.

### Zweck und Geltungsbereich

| Bereich | Verhalten |
|---|---|
| Reiter-Button | Die Reiterleiste der Bibliothek (11 Reiter) zeigt an der bisherigen Position des Reiters „Statblöcke" (zwischen „Items" und „Abgeleitete Werte") den zugänglichen Namen „Bestiarium" (TC-BEST-001). |
| Schemalabel | `TYPE_SCHEMAS.statblocks.label` ist „Bestiarium"; Beschriftungen, die aus dem Schema-Label abgeleitet werden, tragen denselben Namen. |
| Negativprüfung | Snapshot-Suche nach „Statblöcke" in der Bibliotheksansicht (Reiterleiste, Liste, Anlege- und Bearbeiten-Formular) liefert 0 Treffer (TC-BEST-002). |
| Unverändert | Tab-Id `'statblocks'`, Schema-Key `TYPE_SCHEMAS.statblocks`, Feld-Keys `attr_MUT` … `attr_KRA` (inkl. Legacy-`attr_FF`), gespeicherte Einträge, die Route `/api/library/statblocks` und alle Formularfelder („Name *", „Beschreibung", zehn Attribute, „Skills (JSON)", „Vorteile", „Nachteile") sowie Anlegen/Bearbeiten/Löschen inkl. Löschdialog (TC-BEST-002 bis TC-BEST-006). |

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `frontend/src/components/library/LibraryView.tsx` | `TABS`-Eintrag `id: 'statblocks'` mit `label: 'Bestiarium'`; Quelle des Reiter-Buttons. |
| `frontend/src/components/library/typeSchemas.ts` | `TYPE_SCHEMAS.statblocks.label = 'Bestiarium'`; Quelle der abgeleiteten Beschriftungen. |
| `LibraryTable` (generisch, unverändert) | Rendert den Tab über `TYPE_SCHEMAS[type]` und ruft weiterhin `/api/library/statblocks` auf. |

Der PR umfasst exakt diese zwei Dateien (Review: Diff-Abdeckung geprüft); weitere
sichtbare „Statblöcke"-Vorkommen gab es im Frontend nicht.

### Datenfluss

Unverändert: `LibraryView` rendert die Reiterleiste aus `TABS`; der Tab-Inhalt
liest Schema und Felder generisch über `TYPE_SCHEMAS[type]` und lädt die Einträge
über die bestehende Route `/api/library/statblocks`. Anlegen, Bearbeiten und
Löschen laufen über die unveränderten Bibliotheks-Routen; geändert sind nur die
anzeigenden Labels.

### Validierung

- Reine Label-Änderung ohne funktionale Anpassung; die bestehenden Feld- und
  Schema-Strukturen (inkl. Legacy-`attr_FF` aus INT-000087) bleiben kompatibel.
- Gespeicherte Werte werden nicht verschoben: Bearbeiten der Bestandseinträge
  „Krieger" und „Magier" zeigte unveränderte Listen und beim erneuten Öffnen die
  gespeicherten Formularwerte (TC-BEST-003, TC-BEST-005).

### Fehlerverhalten

- Kein neues Fehlerverhalten. Der in TC-BEST-004 einmal beobachtete transiente
  Backend-Verbindungsfehler (`net::ERR_CONNECTION_REFUSED`) beim ersten POST des
  Anlegens ist eine QA-Umgebung-Beobachtung: Nach App-Reload wurde verifiziert,
  dass kein Eintrag angelegt worden war, und die Anlage erfolgreich wiederholt
  (das Anlegen selbst ist durch TC-BEST-004 und TC-BEST-005 belegt).
- Der Löschdialog („Eintrag löschen?" / „Kann nicht rückgängig gemacht werden." /
  „Abbrechen"/„Löschen") verhält sich unverändert; „Abbrechen" erhält den Eintrag
  (TC-BEST-006).

### Persistenz

- Keine Migration und keine Datenänderung: Tabellen- und Config-Keys bleiben
  `'statblocks'` bzw. `attr_MUT` … `attr_KRA`; gespeicherte Einträge behalten ihre
  Werte. Altbestand mit Legacy-`attr_FF` bleibt wie in INT-000087 lesbar.

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; geändert sind nur
  zwei Label-Strings im Frontend. Keine Geheimnisse oder sensiblen Daten
  betroffen.

### Prüfungen

- Projektprüfungen laut Profil (`npm test`, `npm run typecheck --workspace=backend`,
  `npm run build --workspace=frontend`): CI grün (automatisierte Tests seit
  25.12.2026 19:30 UTC, `automatedTestsGreenAt` des Tickets, laut Review-Prüfung).
  Die automatisierten Tests sind backendseitig und label-unabhängig; ein
  Test-Update war nicht erforderlich.
- Review PR #54: APPROVED ohne Findings — Diff-Abdeckung (exakt zwei Dateien),
  interne Stabilität der Keys, keine „Statblöcke"-Reste in der Bibliotheksoberfläche
  und keine Funktions- oder Backend-/API-Änderung geprüft.
- Manuelle QA am 25.12.2026 (QA-Commit
  `3054cb8f53ef04aa8a4c7676fe6ea6b02a299a82`, per Accessibility Tree):
  TC-BEST-001 bis TC-BEST-006 alle PASSED — zugänglicher Reitername „Bestiarium"
  an der bisherigen Position, 0 „Statblöcke"-Treffer in der Bibliotheksansicht,
  unveränderte Formularfelder, Bestandseinträge unverändert und vollständig
  bearbeitbar, Anlegen/Bearbeiten/Löschen inkl. Löschdialog und Abbruch-Fall.
  Testdaten wurden vollständig aufgeräumt.
- Die Doku-Änderungen dieses Abschnitts (Anwenderhandbuch, technische Doku,
  README) wurden gemäß Rollenteilung nicht im Code-Review geprüft, sondern in
  dieser Dokumentationsphase finalisiert.

---

## Bibliotheksreiter „Regeln“: Nachschlagewerk mit Panelansicht und Suchfeld (INT-000104 / SF-000032)

Ziel-Ticket INT-000104 (SF-000032, Vorgang „Erweiterung Bibliothek"): Die
Bibliothek erhält den neuen Reiter „Regeln“. Er ist ein reines Nachschlagewerk:
Regeltexte werden als Karten mit Titel angezeigt, lassen sich über ein Suchfeld
filtern und mit genau zwei Feldern (Titel, Regeltext) anlegen und bearbeiten.
Der Reiter nimmt an keiner Charakterberechnung teil. Die Ansicht folgt der
Architektur des Referenz-Reiters „Stärken“ (Kartenraster, Klick auf Karte →
Detailpanel rechts, „+ Neu / Bearbeiten / Löschen“ mit Bestätigungsdialog,
Lade- und Fehlerzustände) statt der generischen Tabellenansicht. Stand:
25.12.2026. Dokumentiert ist ausschließlich das implementierte und QA-geprüfte
Verhalten (PR #56, Review APPROVED ohne Findings, gemergt 25.12.2026 19:58 UTC;
automatisierte Tests grün seit 25.12.2026 19:55 UTC; QA-Testfälle TC-REGEL-01
bis TC-REGEL-09 am 25.12.2026 auf QA-Commit
`848fcf63fa225e065cadbaf677cf8dc79cf75e46` alle PASSED). Anwendersicht:
[`anwenderhandbuch.md`](anwenderhandbuch.md).
Kurzeinstieg: [`../README.md`](../README.md).

Nicht im Umfang: der Items-Umbau desselben Vorgangs (SF-000032) sowie jede
Teilnahme der Regeltexte an Berechnungen; Regeln sind ausschließlich Text.

### Zweck und Geltungsbereich

| Bereich | Verhalten |
|---|---|
| Reiter | Die Reiterleiste der Bibliothek zeigt nach „Bestiarium“ den neuen Reiter „Regeln“ (Position laut Arbeitsauftrag frei wählbar, Vorschlag „nach Bestiarium“ umgesetzt). |
| Eintragsfelder | Das Anlege-/Bearbeiten-Formular enthält genau zwei Felder: „Titel *“ (Pflicht, einzeilig) und „Regeltext“ (mehrzeilig, optional). Weitere Felder gibt es nicht. |
| Panelansicht | Regelkarten zeigen den Titel; der Kopfbereich bietet „+ Neu“, „Bearbeiten“ und „Löschen“ (ohne Auswahl deaktiviert). Klick auf eine Karte zeigt Titel und Regeltext im Detailpanel rechts; ohne Auswahl erscheint ein Platzhalter. |
| Suche | Suchfeld oberhalb der Kartenansicht filtert die sichtbaren Karten. Markierte, reversible Annahme: die Suche trifft auf Titel und Regeltext (Groß-/Kleinschreibung unwichtig). Leeren des Felds zeigt wieder alle Karten; ohne Treffer erscheint „Keine Regeln gefunden.“ |
| Zähler | Kopfbereich: „{n} Regeln“; bei aktiver Suche „{s} von {n} Regeln sichtbar“. Kartengruppe: „Regeln ({s})“. |
| Sortierung | Nach Erstellung (aufsteigend), analog dem Reiter „Stärken“. |

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `frontend/src/components/library/RulesView.tsx` | Neue View (Panelarchitektur): Kartenraster, Detailpanel, Suchfeld, Formular (Titel/Regeltext), Löschdialog (mit `role="dialog"`), Lade-/Fehlerzustände. |
| `frontend/src/components/library/LibraryView.tsx` | `TABS`-Eintrag `{ id: 'rules', label: 'Regeln' }` nach „Bestiarium“; Routing des Tabs auf `RulesView`. |
| `backend/src/db/schema.ts` | Neue Tabelle `rules` (gleiche Spaltenstruktur wie alle Bibliothekstabellen: `id`, `name`, `description`, `config`, `created_at`, `updated_at`). |
| `backend/src/db/migration.ts` | `createRulesTable()` legt die Tabelle auf Bestandsdatenbanken beim nächsten Start an (Muster wie `strengths`/`weaknesses`, idempotent). |
| `backend/src/routes/library.ts` | Registrierung `{ path: 'rules', table: rules }` in `libraryTables`; der generische CRUD-Loop liefert `/api/library/rules` (GET/POST/GET:id/PATCH/DELETE inkl. Referenzschutz). |
| `backend/src/db/seed.ts` | `RULE_SEED`: zwei Beispielregeln („Initiative im Kampf“, „Zauberkreis“) nur in eine leere Tabelle, nach dem Seed-Muster der übrigen Typen. |
| `backend/src/routes/library-rules.test.ts` (+ `-test-child.ts`) | Backend-Test: Seed-Bestückung, Anlegen, Lesen, Bearbeiten, Löschen, 404-Fälle gegen eine synthetische Temp-Datenbank. |

### Datenfluss

`RulesView` lädt `GET /api/library/rules`, sortiert nach `createdAt` und rendert
das Kartenraster. Titel liegt im Bibliotheksfeld `name`; der Regeltext liegt als
JSON-Konfiguration im `config`-Feld (`{ "regeltext": "…" }`) — der Arbeitsauftrag
sieht für den eigenen Typ eine Titel+Text-Konfiguration im config-JSON vor;
`description` bleibt leer. Anlegen (`POST`), Bearbeiten (`PATCH`) und Löschen
(`DELETE`) laufen über die generischen Bibliotheks-Routen; der bestehende
Referenzschutz (Löschen blockiert, solange ein Charakter-Schritt die ID
referenziert) greift dadurch automatisch. Die Suche filtert rein clientseitig
über Titel und `regeltext`.

### Validierung

- Titel ist Pflicht: Speichern ohne Titel wird im Formular mit sichtbarem
  Hinweis („Bitte einen Titel eingeben – nur der Regeltext darf leer bleiben.“,
  `role="alert"`) abgelehnt; der Regeltext darf leer bleiben. Diese Prüfung
  macht das Frontend (wie bei Stärken; dort ohne Hinweistext — für „Regeln“
  ist der sichtbare Hinweis Abnahmekriterium).
- Das Backend übernimmt die generische Bibliotheksvalidierung; der Backend-Test
  belegt zusätzlich CRUD und die 404-Pfade für unbekannte IDs.

### Fehlerverhalten

- Lade- und Fehlerzustand wie in den bestehenden Views: „Lade...“ beim Laden;
  bei API-Ausfall meldet der App-Kontext „Bibliotheksdaten konnten nicht
  geladen werden“. Löschen-Fehler erscheinen als Banner mit Schließen-Kreuz.
- Der Löschdialog („Eintrag löschen?“ / „Kann nicht rückgängig gemacht werden.“ /
  „Abbrechen“/„Löschen“) entspricht dem Referenz-Reiter „Stärken“; „Abbrechen“
  erhält die Regel.
- Leere Zustände: keine Einträge → „Keine Einträge vorhanden.“; Suche ohne
  Treffer → „Keine Regeln gefunden.“

### Persistenz

- Neue Tabelle `rules`: Auf Bestandsdatenbanken legt `runMigration()` die
  Tabelle beim nächsten Serverstart an; bestehende Daten werden nicht berührt.
- Frische Instanzen erhalten die zwei Beispielregeln aus dem Seed nur, wenn die
  Tabelle leer ist; eigene Einträge werden niemals überschrieben.
- Keine Änderung an bestehenden Tabellen, Keys oder Routen anderer Typen.

### Sicherheitsgrenzen

- Ein neuer Endpunkt `/api/library/rules` nach dem bestehenden generischen
  Bibliotheks-Muster (GET/POST/PATCH/DELETE); keine neuen Berechtigungswege und
  keine Änderung an Authentifizierung oder Referenzschutz. Keine Geheimnisse
  oder sensiblen Daten betroffen; der Reiter rechnet nichts und schreibt nur
  in die eigene Tabelle.

### Prüfungen

- Lokal ausgeführt (Umsetzungsstand 25.12.2026): `npm test` (126 Tests inkl.
  neuer Rules-Routen-Tests), `npm run typecheck --workspace=backend` und
  `npm run build --workspace=frontend` — alle grün. Zusätzlich API-Smoke-Test
  (Seed, POST/PATCH/GET/DELETE) gegen eine lokale Temp-Datenbank; Smoke-Daten
  wurden gelöscht.
- Review PR #56: APPROVED ohne Findings — Diff vollständig gegen Arbeitsauftrag
  und Stärken-Referenz geprüft (Reiter „Regeln“ nach „Bestiarium“ mit Routing
  auf die eigene View, RulesView-Panelarchitektur analog StrengthsView, exakt
  zwei Formularfelder „Titel *“/„Regeltext“ mit Pflicht-Hinweis per
  `role="alert"`, Suche über Titel und Regeltext mit trim und case-insensitive,
  Backend-Tabelle/Migration/Route/Seed, keine Teilnahme an der
  Charakterberechnung, Rules-Routen-Tests).
- Merge und CI: PR #56 am 25.12.2026 19:58 UTC gemergt; automatisierte Tests
  (`npm test`, `npm run typecheck --workspace=backend`) grün seit 25.12.2026
  19:55 UTC (`automatedTestsGreenAt` des Tickets).
- Manuelle QA am 25.12.2026 auf der QA-Instanz (QA-Commit
  `848fcf63fa225e065cadbaf677cf8dc79cf75e46`, per `/api/health` verifiziert) —
  TC-REGEL-01 bis TC-REGEL-09 alle PASSED: Reiter „Regeln“ sichtbar und aktiv
  mit Panelansicht, Suchfeld, Aktionen und Detail-Platzhalter (TC-REGEL-01);
  Formular exakt zwei Felder, Anlegen mit nur Titel, Hinweistext für leeren
  Regeltext im Detailbereich (TC-REGEL-02); Speichern ohne Titel abgelehnt,
  Zähler unverändert, Formular bleibt offen (TC-REGEL-03); zweizeiliger
  Regeltext vollständig im Detailbereich (TC-REGEL-04); Suche über den Titel
  inkl. Zurücksetzen (TC-REGEL-05); Suche über den Regeltext (TC-REGEL-06);
  Leerzustand „Keine Regeln gefunden.“ (TC-REGEL-07); Bearbeiten vollständig
  vorausgefüllt (TC-REGEL-08); Löschen mit Bestätigungsdialog, Abbruch-Pfad und
  Fortbestand der Löschung über Reiterwechsel (TC-REGEL-09). Synthetische
  Testdaten („QA-Regel-*“/„QA-Suche-*“) wurden je Fall über den Löschdialog
  entfernt; verbleibend sind nur die Seed-Regeln „Initiative im Kampf“ und
  „Zauberkreis“.

---

## Bibliotheksreiter „Items“: Anlegen nach 5 Kategorien mit kategoriespezifischen Parametern und Merkmalen (INT-000105 / SF-000032)

Ziel-Ticket INT-000105 (SF-000032, dritter Schritt des Vorgangs „Erweiterung
Bibliothek“): Bibliothek → Items zeigt beim Anlegen zuerst die Kategorie als
Panel-Auswahl — genau die 5 Radios Nahkampfwaffe, Fernkampfwaffe, Schild,
Rüstung, Gegenstand, kein Dropdown — und danach genau die im Auftrag gelisteten
Parameter der gewählten Kategorie in deren Reihenfolge, keine Felder fremder
Kategorien. Merkmale, Verfügbarkeit und die Attribut-/Mindestattribute-Panels
sind Panels im Stil des Referenz-Reiters „Stärken“; das alte Typ-Dropdown
(Waffe/Rüstung/Zubehör/Verbrauchsgegenstand/Diverses) ist vollständig entfernt.
Bestandseinträge ohne Kategorie werden als „Gegenstand“ übernommen (Auftraggeber:
„2x ja“). Stand: 25.12.2026. Dokumentiert ist ausschließlich das implementierte
und QA-geprüfte Verhalten (PR #58, Rework-Zyklus 1, Re-Review APPROVED ohne
Findings, gemergt 25.12.2026 20:40 UTC; automatisierte Tests grün seit
25.12.2026 20:38 UTC; QA-Testfälle SF-000032-TC01 bis TC13 am 25.12.2026 auf
QA-Commit `bd8b2a6febad65e230a1044970d7dee20a904776` alle PASSED).
Anwendersicht: [`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg:
[`../README.md`](../README.md).

Nicht im Umfang: Änderungen an anderen Bibliotheksreitern oder an der
Charaktererstellung (Items werden dort laut Quellcode nicht genutzt),
Pflichtfelder über Name und Kategorie hinaus („ausfüllbar“ bedeutet befüllbar,
nicht verpflichtend) und eine Charakter-Datenmigration. Ob ein Parameter als
Zahlen- oder Textfeld umgesetzt wird, ist ein reversibles Implementierungsdetail
(umgesetzt als Textfelder mit Beispiel-Platzhaltern).

**Stand INT-000106/INT-000107 (26.12.2026):** Das Merkmale-Verhalten und die
Attribut-Panels dieses Abschnitts sind in zwei Verfeinerungen überholt —
„Attribute“ ist eine reine Ankreuzauswahl ohne Textfelder und „Komplexität“
ein Stufen-Panel (INT-000106), und die *-Merkmale sind normale Checkboxen
mit Stufenfeld statt Instanzen mit „+“/„×“ (INT-000107). Die Folgeabschnitte
dokumentieren den jeweils aktuellen Stand.

**Stand INT-000109 (26.12.2026):** Das Stufenfeld der *-Merkmale steht jetzt
rechts neben dem Merkmal in derselben Zeile, nimmt ausschließlich die
Ziffern 1–5 entgegen und wird beim Verlassen des Feldes oder mit Enter in
eine römische Ziffer (I–V) umgewandelt, die dem Merkmalsnamen angehängt wird
(INT-000109). Die Folgeabschnitte dokumentieren den jeweils aktuellen Stand.

**Stand INT-000110 (26.12.2026):** Für die beiden Waffenkategorien gibt es
zusätzlich das Pflicht-Panel „Waffenart“ (Position, Optionen, Pflicht und
Anzeige); alle übrigen Angaben dieses Abschnitts bleiben unverändert. Die
Aussage „Pflichtfelder über Name und Kategorie hinaus“ oben gilt damit nur
noch für Schild, Rüstung und Gegenstand. Siehe den Abschnitt „Pflicht-Panel
‚Waffenart‘ bei Waffen (INT-000110)“ am Dateiende.

### Zweck und Geltungsbereich

| Bereich | Verhalten |
|---|---|
| Kategorien-Panel | „+ Neu“ zeigt zuerst das Panel „Kategorie“ mit genau den 5 Radios in Auftragsreihenfolge; vor der Wahl sind nur das Kategorie-Panel und das Name-Feld sichtbar (TC01). |
| Parameter je Kategorie | Nach der Kategorie-Wahl erscheinen exakt die gelisteten Parameter dieser Kategorie in Auftragsreihenfolge — Reichweite direkt nach Waffengeschwindigkeit, Schadensreduktion exakt zwischen Verteidigung und Behinderung; keine Felder fremder Kategorien (TC02–TC05). |
| Verfügbarkeit | Panel mit genau den vier Stufen Dorf, Kleinstadt, Großstadt, Metropole; jede Wahl ersetzt die vorherige; keine freie Text-/Zahleingabe (TC07). |
| Merkmale | Panel nur für die vier Ausrüstungs-Kategorien; nicht-*-Merkmale als Checkbox an-/abwählbar, *-Merkmale mehrfach wählbar über „+“ mit je Instanz ein Entfernen-„×“; „Gegenstand“ bietet keine Merkmale an (TC05, TC06). |
| Attribute/Mindestattribute | Panels über die zehn Attribute des einheitlichen Schemas; Aktivieren zeigt je Attribut ein Modifikator-Textfeld. „Attribute“ nur für Nahkampf- und Fernkampfwaffen; „Mindestattribute“ zusätzlich für Schild und Rüstung (Rework-Zyklus 1); nur „Gegenstand“ bietet kein Panel (TC02–TC05, TC08). |
| Max-2-Grenze | Je Panel maximal 2 gleichzeitig aktive Attribute: weitere Checkboxen sind bei zwei aktiven Attributen deaktiviert; Abwählen leert das zugehörige Textfeld, Werte bereits gewählter Attribute bleiben erhalten (TC08, TC09). |
| Kein Typ-Dropdown | Die alten Typ-Optionen existieren im Items-Reiter in keinem Zustand (Neu vor/nach Kategorie-Wahl, Bearbeiten); `TYPE_SCHEMAS.items` ist gelöscht (TC13). |
| Bestandsmigration | Items ohne `kategorie` im config-JSON werden beim Serverstart als „Gegenstand“ übernommen; Heiltrank, Ration und Seil bleiben sichtbar und bearbeitbar, keine Bestandsdaten gehen verloren (TC12). |
| Liste und Detail | Einträge sind je Kategorie gruppiert („Nahkampfwaffen (n)“ …); Karten zeigen Name und — falls gesetzt — den Preis; Klick öffnet rechts den Detailbereich mit allen gespeicherten Angaben (TC10). |

### Parameter und Merkmale je Kategorie

| Kategorie | Parameter (Reihenfolge nach dem Verfügbarkeits-Panel, vor den Attribut-/Merkmal-Panels) | Attribut-Panels | Merkmale |
|---|---|---|---|
| Nahkampfwaffe | Preis, Last, Härte, Komplexität, Schaden, Waffengeschwindigkeit | Attribute + Mindestattribute | 27 Merkmale, davon 9 mehrfach (*) |
| Fernkampfwaffe | wie Nahkampfwaffe, zusätzlich Reichweite (direkt nach Waffengeschwindigkeit) | Attribute + Mindestattribute | 18 Merkmale, davon 5 mehrfach (*) |
| Schild | Preis, Last, Härte, Komplexität, Verteidigung, Behinderung, Tick-Zuschlag | nur Mindestattribute | Deckung, Defensiv*, Dornen, Gehärtet, Schildwall |
| Rüstung | Preis, Last, Härte, Komplexität, Verteidigung, Schadensreduktion, Behinderung, Tick-Zuschlag | nur Mindestattribute | Gehärtet, Primitiv, Stabil, Standfestigkeit, Wattiert |
| Gegenstand | Preis, Last, Härte, Komplexität | keine | keine |

Mehrfach wählbare *-Merkmale: Nahkampfwaffen Ablenkend, Defensiv, Durchdringung,
Entwaffnend, Entwaffnungsschutz, Exakt, Kritisch, Reiterwaffe, Scharf;
Fernkampfwaffen Durchdringung, Exakt, Kritisch, Reiterwaffe, Scharf; Schilde
Defensiv. Offensichtliche Tippfehler des Auftrags wurden normalisiert
(„Komlexität“→„Komplexität“, „Mindestatribute“→„Mindestattribute“,
„Entwaffnungsimunität“→„Entwaffnungsimmunität“); Inhalt und Reihenfolge der
Listen entsprechen sonst wörtlich dem Auftrag (automatisiert geprüft).

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `shared/src/itemKategorien.ts` | Zentrale Definitionen in `@mcc/shared`: `ITEM_KATEGORIEN` (stabiler Key, Singular-Label, Plural-Gruppentitel), `ITEM_VERFUEGBARKEITSSTUFEN`, `itemParameterFelder(kategorie)` (Parameter je Kategorie in Auftragsreihenfolge), `itemMerkmale(kategorie)` (Name + `mehrfach`-Flag), `itemHatAttributePanel`/`itemHatMindestattributePanel` (Panel-Sichtbarkeit), `ensureItemKategorieInConfig` (Migration), `readItemKategorie` (Whitelist-Lesen mit Fallback „gegenstand“). |
| `frontend/src/components/library/ItemsView.tsx` | Neue View (Architektur analog `StrengthsView`): Kartenlisten je Kategorie mit Zähler, Formular (Kategorien-Panel, Name, Verfügbarkeits-Panel, Parameterfelder, Attribut-/Mindestattribute-Panels mit Max-2-Guard und `disabled`, Merkmale-Panel mit Checkboxen bzw. „+“/„×“-Chips), Detailbereich rechts (sticky), Löschdialog (`role="dialog"`), Lade- und Fehlerzustände. |
| `frontend/src/components/library/LibraryView.tsx` | Routet den Reiter `items` auf `ItemsView` statt auf die generische `LibraryTable`. |
| `frontend/src/components/library/typeSchemas.ts` | `TYPE_SCHEMAS.items` gelöscht — das alte Typ-Dropdown ist damit aus dem System entfernt. |
| `backend/src/db/migration.ts` | `migrateItemsToKategorien()` in `runMigration()`: ergänzt `kategorie: "gegenstand"` per `ensureItemKategorieInConfig` in jedem Item-config ohne Kategorie; idempotent, alle übrigen config-Schlüssel bleiben erhalten; parameterisierte SQL-Updates. |
| `backend/src/db/seed.ts` | Legt die drei Bestandseinträge Heiltrank, Ration und Seil nur in eine leere Items-Tabelle mit `config = {"kategorie":"gegenstand"}` an. |
| `backend/src/routes/library.ts` | Unverändert: `items` bleibt in `libraryTables` registriert; der generische CRUD-Loop liefert `/api/library/items` (GET/POST/GET:id/PATCH/DELETE inkl. Referenzschutz beim Löschen). |
| `backend/src/routes/library-items.test.ts` (+ `-test-child.ts`) | Automatisierte Prüfung gegen eine synthetische Temp-Datenbank (siehe „Prüfungen“). |

### Datenfluss

1. **Lesen:** `ItemsView` lädt `GET /api/library/items`, sortiert nach
   `createdAt` und gruppiert die Einträge über `readItemKategorie(config)` je
   Kategorie. Einträge ohne oder mit unbekannter Kategorie zählen als
   „Gegenstand“ (Whitelist-Fallback).
2. **Anlegen/Bearbeiten:** Das Formular baut aus Name und Auswahlzuständen das
   config-JSON: `kategorie`, optional `verfuegbarkeit` (Stufen-Key), die
   befüllten Parameterfelder der gewählten Kategorie (leere Felder werden nicht
   gespeichert), `attribute`/`mindestattribute` als `Kürzel → Text` nur für
   Kategorien mit Panel und `merkmale` als `Name → Anzahl`. Speichern läuft
   über den unveränderten generischen CRUD (POST bzw. PATCH
   `/api/library/items`); Name und Kategorie werden vorab im Formular geprüft.
3. **Detailbereich:** `ItemDetail` liest dieselbe config tolerant
   (`readStringRecord`, `readMerkmalAnzahlen`: Zahlen ≥ 1 bzw. `true` → 1) und
   zeigt Kategorie, Verfügbarkeitslabel, Parameterwerte, Attribute („KRA +1“),
   Mindestattribute und Merkmale („Defensiv ×2“) sowie die Beschreibung.
4. **Migration:** Bei jedem Serverstart läuft `runMigration()` →
   `migrateItemsToKategorien()`: Items ohne `kategorie` erhalten
   `{ kategorie: "gegenstand", …bestehende Schlüssel }`; Einträge mit bereits
   gesetzter Kategorie und unlesbares JSON werden nicht angetastet.
5. **Löschen:** DELETE über den generischen Loop mit Bestätigungsdialog; solange
   ein Charakter-Schritt die ID referenziert, antwortet die Route mit 409 und
   die View zeigt die Meldung als Banner mit Schließen-Kreuz.
6. **Kein weiterer Schreibpfad:** Items fließen in keine Charakterberechnung;
   andere Reiter und die Charaktererstellung bleiben unverändert.

### Validierung

- **Formular:** Name ist Pflicht („Bitte einen Namen eingeben.“) und die
  Kategorie muss zuerst gewählt sein („Bitte zuerst eine Kategorie wählen.“);
  beide Meldungen erscheinen als `role="alert"`-Banner, das Formular bleibt
  offen. Alle übrigen Parameter sind freiwillig befüllbar; leere Felder werden
  nicht gespeichert.
- **Verfügbarkeit:** ausschließlich Radios über die vier Stufen — keine freie
  Eingabe, eine neue Wahl ersetzt die alte (TC07).
- **Max-2-Attribute:** Die dritte gleichzeitige Aktivierung wird im Code
  verhindert, und weitere Checkboxen sind bei zwei aktiven Attributen
  `disabled` (TC09). Abwählen löscht den zugehörigen Wert; Werte anderer
  Attribute bleiben erhalten (TC08). Beim Laden werden aus Bestandsdaten
  höchstens 2 aktive Attribute je Panel übernommen.
- **Kategorien/Merkmale:** Kategorien, Parameter und Merkmale stammen
  ausschließlich aus den festen Definitionen in `@mcc/shared`; ein unbekannter
  Kategorie-Wert im config wird über `isItemKategorieKey` als „Gegenstand“
  gelesen, nicht als fremde Kategorie angewendet.
- **Backend:** Übernimmt die generische Bibliotheksvalidierung; der
  Backend-Test belegt zusätzlich Migration, CRUD und die geteilten
  Kategorien-Definitionen.

### Fehlerverhalten

- **Altbestand ohne Kategorie:** Wird bei jedem Lesen und in der Liste als
  „Gegenstand“ behandelt; die Migration ergänzt den Schlüssel beim Start
  wert-erhaltend (TC12: Heiltrank, Ration, Seil bearbeitbar, keine Daten
  verloren).
- **Unlesbares config-JSON:** `readItemKategorie`/`parseConfig` behandeln es
  tolerant als „Gegenstand“ bzw. leere Konfiguration; die Migration lässt
  unlesbares JSON unangetastet, statt es zu überschreiben.
- **Kein Typ-Dropdown:** In keinem Zustand des Reiters vorhanden — auch nicht
  beim Bearbeiten von Bestandseinträgen (TC13).
- **Löschen:** Bestätigungsdialog („Eintrag löschen?“ / „Kann nicht rückgängig
  gemacht werden.“); „Abbrechen“ erhält den Eintrag. Referenzschutz → 409 mit
  Fehlerbanner; unbekannte IDs antworten mit 404 statt still zu scheitern.
- **Speichern ohne res.ok-Prüfung:** `handleSubmit` prüft die Antwort nicht —
  exakt wie die vorgeschriebene Referenzarchitektur (StrengthsView); im Review
  ausdrücklich als Non-Finding gegen den Auftrag dokumentiert. Alt-Typ-Schlüssel
  werden bei UI-Neuspeicherung durch den Schemaersatz ersetzt; die Migration
  selbst verliert keine Daten.
- **Lade-/API-Fehler:** „Lade...“ beim Laden; bei API-Ausfall meldet der
  App-Kontext „Bibliotheksdaten konnten nicht geladen werden“.

### Persistenz

- Alle Kategorie-, Parameter-, Merkmals- und Attributdaten liegen im
  bestehenden `config`-JSON der Tabelle `items`; keine neuen Datenbankspalten
  und keine Änderung am Tabellenschema.
- Die Bestandsmigration ist idempotent und läuft bei jedem Serverstart: Nur
  Einträge ohne `kategorie` werden aktualisiert, alle übrigen config-Schlüssel
  (z. B. Alt-Typ-Schema `typ`/`gewicht`/`kosten`) bleiben erhalten
  (automatisiert geprüft).
- Der Seed füllt nur eine leere Items-Tabelle mit Heiltrank, Ration und Seil
  als „Gegenstand“; eigene Einträge werden nie überschrieben.
- Keine Änderung an Charakterdaten, Step-Deltas oder anderen Bibliotheks- und
  Referenztabellen.

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; das Schreiben läuft
  über die bestehende generische Bibliotheksroute `/api/library/items`
  inklusive Referenzschutz beim Löschen.
- Die Migration verwendet parameterisierte SQL-Updates; Panel-Inhalte stammen
  aus festen, im Code gepflegten Definitionen — keine clientseitige
  Möglichkeit, fremde Kategorien oder Merkmale einzuschleusen (Whitelist-Lesen
  mit Fallback „Gegenstand“).
- Keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- `backend/src/routes/library-items.test.ts` (mit
  `library-items-test-child.ts`, isolierte SQLite-Temp-DB, in
  `backend/package.json` registriert): Bestandsmigration von zwei Altbeständen
  (ohne config und mit Alt-Typ-Schema) auf „Gegenstand“ inkl. Erhalt der
  Alt-Schlüssel, die geteilten Definitionen (5 Kategorien in Auftragsreihenfolge,
  Parameter-Reihenfolge inkl. Reichweite nach Waffengeschwindigkeit und
  Schadensreduktion zwischen Verteidigung und Behinderung, Merkmalszahlen
  27/9 · 18/5 · 5/1 · 5/0, Panel-Sichtbarkeit inkl.
  `itemHatMindestattributePanel` für Schild/Rüstung — Rework, vier
  Verfügbarkeitsstufen), CRUD für Nahkampfwaffe (inkl. `Defensiv ×2`), Rüstung
  (inkl. Mindestattribute) und Gegenstand, vollständiges PATCH, DELETE ohne
  Referenz sowie 404-Pfade.
- Projektprüfungen laut Profil: `npm test` und
  `npm run typecheck --workspace=backend` — grün (automatisierte Tests seit
  25.12.2026 20:38 UTC, `automatedTestsGreenAt` des Tickets); Frontend-Build
  grün und Artefakt konsistent aktualisiert.
- Review INT-000105 (PR #58): Rework-Zyklus 1 — das Vorreview meldete das
  HIGH-Finding „Mindestattribute fehlte für Schild und Rüstung“ (das Panel war
  auf die beiden Waffenkategorien beschränkt); behoben durch
  `itemHatMindestattributePanel` (inkl. `schild`/`ruestung`), korrigierte
  Render-/Speicher-Gates in `ItemsView.tsx` und angepasste Backend-Assertions.
  Das Re-Review war APPROVED ohne Findings; Umfang (nur Bibliothek → Items),
  bestandsschonende Migration und Sicherheit wurden geprüft.
- Manuelle QA am 25.12.2026 auf der QA-Instanz (QA-Commit
  `bd8b2a6febad65e230a1044970d7dee20a904776`, per `/api/health` verifiziert) —
  SF-000032-TC01 bis TC13 alle PASSED: Kategorien-Panel statt Dropdown (TC01),
  exakte Parameter je Kategorie inkl. Reihenfolge (TC02–TC05), Merkmale-Panel
  mit Einfach-/Mehrfachregel (TC06), Verfügbarkeits-Panel mit 4 exklusiven
  Stufen (TC07), Attribut-/Mindestattribute-Verhalten inkl. Wert-Erhalt und
  Feld-Reset (TC08) und Max-2-Sperre (TC09), Lifecycle Nahkampfwaffe (TC10) und
  Rüstung (TC11) mit vollständigem Laden beim Bearbeiten und Löschen mit
  Bestätigungsdialog, Migration von Heiltrank/Ration/Seil ohne Datenverlust
  (TC12) und kein Typ-Dropdown in irgendeinem Zustand (TC13). Synthetische
  Testdaten (QA-NK-Waffe-01, QA-Ruestung-01) wurden gelöscht; Bestand
  unverändert (3 Gegenstände).
- Das Frontend besitzt keine Unit-Test-Infrastruktur; die UI-Abnahme erfolgt
  über die genannten QA-Testfälle.

---

## Bibliothek → Items: Ankreuz-Attribute, Komplexitäts-Stufen-Panel und Merkmale-Raster mit Instanz-Textfeldern (INT-000106 / SF-000032)

Ziel-Ticket INT-000106 (SF-000032, Verfeinerung des Items-Formulars nach
Auftraggeber-Rückmeldung vom 25.12.2026): Bibliothek → Items wird an genau
drei Stellen angepasst — 1. das Panel „Attribute" wird zur reinen
Ankreuzauswahl ohne Modifikator-Textfelder, 2. „Komplexität" wird vom freien
Textfeld zum Stufen-Panel im Stil des Verfügbarkeits-Panels (genau eine Stufe
Ungelernt/Geselle/Fachmann/Meister als Radio-Gruppe plus unabhängiger
„Anleitung"-Schalter) und 3. das Merkmale-Panel wird zu einem Raster mit
etwa 5 Elementen pro Zeile, dessen *-Merkmal-Instanzen je ein eigenes,
optionales Textfeld erhalten. Stand: 26.12.2026. Anwendersicht:
[`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg:
[`../README.md`](../README.md).

Nicht im Umfang: Änderungen an anderen Reitern, an der Charaktererstellung
oder am Datenmodell anderer Typen; die Kategorien, Parameter- und
Merkmalslisten je Kategorie sowie die Verfügbarkeit bleiben exakt wie in
INT-000105. Keine neue Pflichtfeld-Validierung (nur der Name bleibt Pflicht;
Stufenwahl und Merkmals-Textfelder sind optional, keine automatische
Vorauswahl). Max-2-Grenze bleibt für beide Attribut-Panels bestehen.

**Stand INT-000107 (26.12.2026):** Punkt 3 und das Speicherformat sind
überholt: Der Instanz-Mechanismus („+“-Buttons, Chips mit „×“,
Instanz-Texte) entfällt; *-Merkmale sind jetzt normale Checkboxen mit
Stufenfeld hinter der Checkbox, gespeichert wird ein `merkmale`-Array plus
`merkmalStufen` (siehe Abschnitt INT-000107 unten). `merkmalTexte` bleibt
nur Altbestands-Fallback.

### Verhalten im Detail

| Bereich | Verhalten |
|---|---|
| Panel „Attribute" | Genau die 10 Checkboxen MUT, KLU, INT, CHA, MYS, HIN, FIN, GEW, KON, KRA; kein Modifikator-Textfeld (weder sichtbar noch im DOM), kein Platzhalter; Max-2-Grenze bleibt (drittes Ankreuzfeld gesperrt, solange zwei aktiv sind). |
| Panel „Mindestattribute" | Unverändert: Checkbox mit Modifikator-Textfeld („Modifikator für X"), Max 2, Abwählen leert das zugehörige Textfeld. |
| Panel „Komplexität" | Bei allen 5 Kategorien an der Auftragsposition (in jeder Kategorieliste direkt nach „Härte", als `stufenPanel`-Flag markiert): genau die Optionen Ungelernt, Geselle, Fachmann, Meister, Anleitung; die vier Stufen als Radio-Gruppe (jede Wahl ersetzt die vorherige), „Anleitung" als unabhängiger, kombinierbarer Schalter; kein freies Text-/Zahlenfeld mehr, keine Vorauswahl. |
| Merkmale-Raster | Panel als Grid mit `repeat(5, minmax(0, 1fr))` auf Desktop (CSS-Klasse `.items-merkmale-grid` in der theme.css, responsiv 3 Spalten ≤ 1023 px und 2 Spalten ≤ 639 px); einfache Merkmale als Checkboxen ohne Textfeld; *-Merkmale über „+" als Instanzen mit Entfernen-„×" und je eigenem, optionalem Textfeld (freier, nicht berechneter Vermerk/Wert). |
| Laden/Speichern | Werte werden vollständig gespeichert und beim Bearbeiten vollständig geladen (beide Instanz-Texte, Stufe + Anleitung-Schalter, angekreuzte Attribute). |

### Datenspeicherung im config-JSON (bestandsschonend)

| Schlüssel | Format |
|---|---|
| `attribute` | Array der aktiven Attribut-Kürzel, z. B. `["MUT", "KRA"]` (INT-000106). Altbestand im INT-000105-Format (Record Kürzel → Modifikator-Text) wird beim Lesen auf die Kürzel abgebildet (`readItemAttributeKeys`), unbekannte Kürzel entfallen, Max 2, kanonische Reihenfolge. Die Anzeige im Detailbereich folgt seit INT-000112 der Speicherreihenfolge (`readItemAttributeKeysInSpeicherReihenfolge`), damit der Import die Reihenfolge der Datei erhält („BEW+INT“ → „GEW, INT“); das Formular liest unverändert kanonisch. |
| `komplexitaet` | Einer der vier Stufen-Keys (`ungelernt`/`geselle`/`fachmann`/`meister`) oder absent. Alt-Freitext (z. B. „3" aus INT-000105) erzeugt keine Vorauswahl (`readItemKomplexitaetsStufe` → null); Seed-Items haben leere Komplexität, es geht kein Bestandswert verloren. |
| `komplexitaetAnleitung` | Boolescher Zusatzschalter: `true` = aktiv, absent = aus; von der Stufe unabhängig. |
| `merkmale` | Unverändert wie INT-000105: Record aus Merkmalname → Instanzzahl. |
| `merkmalTexte` | Neu (INT-000106): Record aus Merkmalname → Array der Instanz-Texte, index-glatt mit der Instanzzahl in `merkmale`; Einträge ohne nicht-leeren Text werden nicht gespeichert. Beim Lesen wird auf die Instanzzahl gestutzt bzw. mit leeren Texten aufgefüllt (`readItemMerkmalTexte`). |

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `shared/src/itemKategorien.ts` | Neu: `ITEM_KOMPLEXITAETSSTUFEN` (vier Stufen), `ITEM_KOMPLEXITAET_ANLEITUNG_KEY`, `isItemKomplexitaetsStufeKey`/`itemKomplexitaetsStufeLabel`/`readItemKomplexitaetsStufe`, `ITEM_MAX_ATTRIBUTE_AKTIV`, `readItemAttributeKeys`, `readItemMindestattribute`, `readItemMerkmalTexte`; `ItemParameterFeld.stufenPanel` markiert den Komplexitäts-Eintrag als Panel-Position (jede Kategorieliste direkt nach „Härte"). |
| `frontend/src/components/library/ItemsView.tsx` | Attribut-Panel ohne Textfelder (eigenes kompaktes Checkbox-Raster), Mindestattribute-Panel unverändert, Komplexitäts-Stufen-Panel (Radio-Gruppe + Anleitung-Checkbox) an der Listenposition des `stufenPanel`-Felds, Merkmale-Raster über `.items-merkmale-grid` mit Instanz-Chips + Textfeldern (Entfernen entfernt Instanz inkl. Text), Attribut-Details als Kürzel-Liste, Komplexitäts-Detail als „Stufe + Anleitung", Merkmals-Detail mit Instanz-Texten. |
| `frontend/src/theme.css` | `.items-merkmale-grid`: 5 Spalten auf Desktop, 3 Spalten ≤ 1023 px, 2 Spalten ≤ 639 px. |
| `backend/src/routes/library.ts` | Unverändert: generischer CRUD-Loop ohne config-Validierung für Items; die neuen Formate laufen unverändert über `/api/library/items`. |

### Prüfungen

- `backend/src/routes/library-items.test.ts` (mit `library-items-test-child.ts`,
  isolierte SQLite-Temp-DB): INT-000106-Erweiterungen — Stufen-Definitionen
  und `stufenPanel`-Positionsmarke in allen 5 Kategorielisten (jeweils nach
  „Härte"), `readItemKomplexitaetsStufe` inkl. Alt-Freitext-Verwerfen,
  `readItemAttributeKeys` für Array- und Altbestandsformat inkl.
  Max-2-Begrenzung beim Lesen (Negativfall: drittes Attribut wird verworfen),
  `readItemMindestattribute` unverändert mit Werten, `readItemMerkmalTexte`
  mit Stutzen/Auffüllen und Verwerfen leerer Einträge sowie CRUD-Round-Trips
  im INT-000106-Format (POST/PATCH inkl. Stufenwechsel mit erhaltenem
  Anleitung-Schalter, Instanzabbau mit index-glatten Texten). Die
  INT-000105-Assertions (Kategorielisten, Migration, Alt-Typ-Schema) bleiben
  unverändert bestehen.
- Die UI-Verhaltensweisen (drittes Attribut gesperrt, Stufenwahl ersetzt die
  vorherige Stufe, DOM ohne „Modifikator für …"-Felder im Attribut-Panel,
  5-Elemente-Raster, Instanz-Textfelder) werden über die QA-Testfälle
  TC-ITEM-01 bis TC-ITEM-12 am QA-System abgenommen; das Frontend besitzt
  keine Unit-Test-Infrastruktur.
- Projektprüfungen laut Profil: `npm test` und
  `npm run typecheck --workspace=backend` grün; Frontend-Build
  (`npm run build --workspace=frontend`) grün.

---

## Bibliothek → Items: einheitliches Attribut-Panel-Raster, *-Merkmale als Checkbox mit Stufenfeld (INT-000107 / SF-000032)

> **Hinweis (Stand INT-000109):** Der in diesem Abschnitt beschriebene
> Platz des Stufenfeldes (unterhalb der Checkbox in derselben Zelle) und der
> freie Stufentext sind durch INT-000109 überholt: Das Feld steht jetzt rechts
> neben dem Merkmal in derselben Zeile, nimmt nur die Ziffern 1–5 entgegen
> und wird in eine römische Ziffer umgewandelt. Siehe den Abschnitt
> „Stufenfeld rechts neben dem Merkmal mit römischer Ziffer (INT-000109)“.

Ziel-Ticket INT-000107 (SF-000032, Verfeinerung des Items-Formulars nach
Auftraggeber-Rückmeldung vom 26.12.2026): Bibliothek → Items wird an genau
drei Stellen angepasst — 1. das Panel „Attribute" übernimmt das Layout des
Mindestattribute-Panels (gleiche Zellgrößen und gleiche Anordnung der 10
Checkboxen; es bleibt reine Ankreuzauswahl ohne Textfelder), 2. *-Merkmale
sind im Merkmale-Raster normale Checkboxen wie alle übrigen (der
Instanz-Mechanismus mit „+ hinzufügen"-Buttons, Chips mit „×" und
„Vermerk (Instanz n)“-Textfeldern entfällt vollständig) und 3. beim
Ankreuzen eines *-Merkmals erscheint dahinter in derselben Raster-Zelle ein
Textfeld für die gewünschte Stufe (freier, optionaler Text ohne
Validierung/Berechnung; Abwählen leert es). Auf breiten Viewports (z. B.
1920×1080) liegt das Feld in derselben Zeile rechts der Checkbox; am
QA-Standard-Viewport 1280×720 umbricht es innerhalb der Zelle unterhalb der
Checkbox (offener QA-Befund TC-INT107-04, PO-Entscheid ausstehend; siehe
„Prüfungen“). Stand: 26.12.2026. Anwendersicht:
[`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg:
[`../README.md`](../README.md).

Nicht im Umfang: Änderungen an anderen Reitern (auch „Bestiarium" und
„Regeln"), an der Charaktererstellung oder am Datenmodell anderer Typen.
Die Kategorien, Parameter- und Merkmalslisten je Kategorie sowie
Verfügbarkeit, Komplexität und die Mindestattribute-Panels bleiben exakt
wie in INT-000105/INT-000106. Max-2 gilt weiterhin nur für
Attribute/Mindestattribute, nicht für Merkmale.

### Verhalten im Detail

| Bereich | Verhalten |
|---|---|
| Panel „Attribute" | Identisches Zellraster wie „Mindestattribute": derselbe Grid-Container (`attributeGrid`, `repeat(auto-fill, minmax(220px, 1fr))`) und dieselbe Zeilenstruktur (`attributeRow`) — die Checkboxen in beiden Panels haben gleiche x-Position, gleiche Breite und gleiche Reihenanordnung (verifizierbar per Bounding-Box-Vergleich ohne aktive Auswahl). Weiterhin kein Textfeld, Max-2-Sperre, Hinweis „Maximal 2 Attribute gleichzeitig.". |
| Panel „Mindestattribute" | Unverändert (Referenzpanel): Checkbox mit Modifikator-Textfeld, Max 2, Abwählen leert das Feld. |
| Merkmale-Raster | Raster unverändert (`.items-merkmale-grid`, ca. 5 Zellen pro Zeile auf Desktop, responsiv 3/2 Spalten). Alle Merkmale — auch *-Merkmale — sind Checkboxen (anklicken = wählen, erneut anklicken = abwählen); kein „+ … hinzufügen"-Button, kein Chip mit „×", kein „Vermerk (Instanz n)"-Textfeld im DOM. |
| Stufenfeld | Nur *-Merkmale: beim Ankreuzen erscheint in derselben Raster-Zelle hinter der Checkbox ein Textfeld „Stufe für <Merkmal>“ (freier, optionaler Text; Speichern ohne Stufe möglich). Die Zellenzeile ist eine Flex-Zeile mit Umbruch (`flexWrap`): auf breiten Viewports (1920×1080) liegt das Feld in derselben Zeile rechts der Checkbox mit gemeinsamer y-Position, am Desktop-Standard-Viewport 1280×720 umbricht es innerhalb derselben Zelle unterhalb der Checkbox — offener QA-Befund TC-INT107-04 (PO-Entscheid über Platzierung oder Kriterium ausstehend; mit INT-000108 erledigt, siehe „Prüfungen“ und den INT-000108-Abschnitt am Dateiende). Abwählen entfernt das Feld samt Wert; erneutes Ankreuzen startet leer. Einfache Merkmale haben kein Textfeld. |
| Hinweistext | Merkmale-Panel: „Merkmale mit * zeigen beim Ankreuzen ein Stufenfeld in derselben Zeile; Abwählen leert es. Übrige Merkmale einfach an-/abwählbar.“ (alter Text „… sind mehrfach wählbar (mit optionalem Textfeld) …“ entfällt). Hinweis: Die Formulierung „in derselben Zeile“ war der umgesetzte Text des INT-000107-Stands; die tatsächliche Platzierung hing von der Fensterbreite ab — am QA-Standard-Viewport 1280×720 umbrach das Stufenfeld innerhalb der Zelle unterhalb der Checkbox (TC-INT107-04). Mit INT-000108 ist der Text korrigiert: Der Hinweistext nennt nun die Platzierung „unterhalb der Checkbox in derselben Zelle“ (siehe den INT-000108-Abschnitt am Dateiende). |
| Detailbereich | Merkmale als Namensliste in Kategorien-Reihenfolge, mit Stufe (z. B. „Defensiv 2, Kritisch 3, Zweihändig"); ohne Stufe nur der Name. Unbekannte Namen (Altbestand) bleiben sichtbar. |

### Datenspeicherung im config-JSON (bestandsschonend)

| Schlüssel | Format |
|---|---|
| `merkmale` | Neu (INT-000107): Array der gewählten Merkmalsnamen in Kategorien-Reihenfolge, je Name höchstens einmal (z. B. `["Defensiv", "Zweihändig"]`) — `readItemMerkmalAuswahl`. Altbestand im INT-000105/INT-000106-Format (Record Name → Instanzzahl ≥ 1 bzw. `true`) wird defensiv gelesen: jedes genannte Merkmal gilt als einmal angekreuzt, mehrere Instanzen kollabieren zu einer Auswahl (Negativfall: „Defensiv" nie doppelt), Garbage-Werte ergeben keine Auswahl und keinen Fehler. |
| `merkmalStufen` | Neu (INT-000107): Record Name → freier Stufen-Text, nur nicht-leere Einträge werden gespeichert (z. B. `{ "Defensiv": "2" }`) — `readItemMerkmalStufen`. Altbestand `merkmalTexte` (Record Name → Array der Instanz-Texte) wird als Fallback gelesen: der erste nicht-leere Text gilt als Stufe („erstes Vorkommen als angekreuzt mit Stufe übernehmen"); das neue Format hat Vorrang. Keine Validierung, keine Berechnung. |
| `merkmalTexte` | Altbestand (INT-000106): wird beim Lesen nur noch als Fallback für Stufen herangezogen und beim nächsten Speichern des Items durch das neue Format ersetzt; der Helfer `readItemMerkmalTexte` bleibt für den Altbestand erhalten. |
| `attribute`, `mindestattribute`, `komplexitaet`, `komplexitaetAnleitung` | Unverändert wie INT-000106. |

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `shared/src/itemKategorien.ts` | Neu: `readItemMerkmalAuswahl` (Array-/Altbestand-Lese) und `readItemMerkmalStufen` (neues Format + `merkmalTexte`-Fallback); `readItemMerkmalTexte` bleibt für Altbestand. Kategorien-, Parameter- und Merkmalsdefinitionen inkl. `mehrfach`-Flags unverändert. |
| `frontend/src/components/library/ItemsView.tsx` | Attribut-Panel auf das Mindestattribute-Raster umgestellt (`attributeGrid` + `attributeRow`, ohne Textfelder); Merkmale-Panel ohne Instanz-Mechanismus: je Merkmal eine Checkbox in einer flex-Zeile (`.merkmalZeile`, `flexWrap`), *-Merkmale zusätzlich mit Stufenfeld („Stufe für <Merkmal>“) in derselben Zelle (auf breiten Viewports rechts der Checkbox, bei schmaler Zelle umgebrochen unterhalb — TC-INT107-04); Abwählen entfernt Name und Stufe; Speichern schreibt `merkmale`-Array + `merkmalStufen` (nur nicht-leere Stufen); Laden filtert defensiv auf die Kategorie-Merkmale; Detailbereich mit Stufen-Anzeige. |
| `frontend/src/theme.css` | Nur Kommentar-Pflege an `.items-merkmale-grid`; Spaltenlayout unverändert (5/3/2). Neue Inline-Styles `merkmalZeile`/`merkmalStufenfeld` in der View; Instanz-Styles (Chip, „+", „×") entfernt. |
| `backend/src/routes/library.ts` | Unverändert: generischer CRUD-Loop ohne config-Validierung; das neue Format läuft unverändert über `/api/library/items`. |

### Fehlerverhalten und offene QA-Befunde

Beide im Folgenden dokumentierten Befunde sind mit INT-000108 gelöst
und am 26.12.2026 durch QA bestätigt (siehe den INT-000108-Abschnitt am
Dateiende; TC-INT108-04 bzw. TC-INT108-07); die Originalbeobachtungen
bleiben hier als Beleg stehen.

Die QA vom 26.12.2026 auf Commit `2afc567d717e57e51f6ac42f635605e32bb22091`
meldete zwei FAILED-Befunde; sie sind hier dokumentiert und nicht als
bestätigtes Verhalten dargestellt (Bewertung beim PO ausstehend):

- **TC-INT107-04 — Stufenfeld-Platzierung:** Am QA-Standard-Viewport
  1280×720 liegt das Stufenfeld nicht in derselben Zeile neben der Checkbox,
  sondern umbricht innerhalb derselben Zelle unterhalb der Checkbox
  (gemessen: Checkbox „Defensiv *“ y=354–367, Textfeld y=377–405;
  Zellenbreite 132 px, Checkbox-Zeile 84 px + Feld 110 px passen dort nicht
  nebeneinander). Bei 1920×1080 liegt das Feld korrekt rechts der Checkbox
  mit gemeinsamer y-Position. Die Abgrenzung zum Ticket-Hinweis „bei
  schmalen Viewports darf responsiv umbrochen werden“ ist eine
  PO-Entscheidung: Codeanpassung der Platzierung oder Anpassung von
  Kriterium/Viewport-Definition.
- **TC-INT107-06 — alleiniger Eintrag einer Kategorie-Gruppe:** Ein neu
  angelegtes Item ohne gefüllten Preis und ohne Verfügbarkeit erscheint als
  alleiniger Eintrag seiner Gruppe als nicht-interaktive Textzeile (ohne
  `cursor=pointer`, Klick ohne Reaktion, reload-stabil, mit einem zweiten
  unabhängigen Item reproduziert); Detailbereich, Bearbeiten und Löschen
  sind dann über die UI nicht erreichbar. Erst nach Anlegen eines zweiten
  Items in derselben Gruppe wurden beide Einträge als klickbare Karten
  gerendert; Items mit gefülltem Preis/Verfügbarkeit blieben auch als
  alleiniger Eintrag klickbar. Der Befund betrifft den Lifecycle des
  Abnahmekriteriums 8 für diesen Zustand; die Ursache ist noch nicht
  lokalisiert.

### Prüfungen

- Neu: `backend/src/items/item-kategorien.test.ts` (Unit-Tests gegen
  `@mcc/shared`, in die Projekt-Testsuite aufgenommen): neues Array-Format
  inkl. Deduplizierung, Altbestands-Instanzformat (Kollaps mehrerer Instanzen
  zu einer Auswahl — Negativfall „Defensiv" nie doppelt), Garbage-Resistenz
  (kein Lesefehler), `merkmalStufen` inkl. `merkmalTexte`-Fallback und
  Vorrang, Altbestands-Roundtrip (Anwahl + erste Stufe), Speicherformat-
  Roundtrip der View, Regression der Merkmalslisten je Kategorie (27/18/5/5
  inkl. `mehrfach`-Flags, „Gegenstand" leer) und der Attribut-Helfer (Max 2,
  kanonische Reihenfolge).
- Erweitert: `backend/src/routes/library-items-test-child.ts` —
  CRUD-Round-Trips im INT-000107-Format (POST mit `merkmale`-Array +
  `merkmalStufen`, PATCH mit Stufenwechsel und Abwählen), gespeicherte
  Formate exakt geprüft (kein `merkmalTexte` mehr) sowie Altbestand im
  Instanz-Format fehlerfrei lesbar (erste Stufe, einmalige Anwahl) und
  Aufräumen der synthetischen Testdaten.
- Manuelle QA am 26.12.2026 auf der QA-Instanz (QA-Commit
  `2afc567d717e57e51f6ac42f635605e32bb22091`, per `/api/health` verifiziert;
  Accessibility Tree inkl. Bounding-Boxen; nur synthetische Daten, alle
  Test-Items danach entfernt) — 8 von 10 PASSED: TC-INT107-01 identisches
  Checkbox-Raster beider Attribut-Panels (1280×720: identische
  x-Positionen, Zellen 64×18 px, Reihenfolge MUT…KRA; „Attribute“
  ausschließlich Checkbox-Rollen mit Hinweistext), TC-02 Max-2-Sperre im
  Attribut-Panel (übrige Checkboxen disabled, keine textbox-Rolle, keine
  Fehlermeldung), TC-03 Mindestattribute-Panel unverändert mit inline
  „Modifikator für X“ und Feld-Reset beim Abwählen, TC-05 kein
  Instanz-Control im DOM (1920×1080; neuer Panel-Hinweistext), TC-07
  vollständiger Lifecycle inkl. vollständigem Laden (Stufe „2“,
  „Modifikator für KRA“ = „1“) und Löschdialog mit Abbruch-Pfad, TC-08
  Schild mit Checkbox+Stufenfeld und ohne Attribut-Panel, TC-09 Rüstung
  (nur einfache Merkmale) und Gegenstand (ohne Merkmale-/Attribut-Panels),
  TC-10 Bestand Heiltrank/Ration/Seil fehlerfrei. Das Frontend besitzt
  keine Unit-Test-Infrastruktur; die UI-Abnahme erfolgt über die genannten
  Testfälle.
- FAILED (damals offene Befunde, mit INT-000108 erledigt und durch QA
  bestätigt — siehe „Fehlerverhalten und offene QA-Befunde“ und den
  INT-000108-Abschnitt):
  TC-INT107-04 (Stufenfeld-Platzierung am 1280×720-Viewport) und
  TC-INT107-06 (alleiniger Eintrag einer Kategorie-Gruppe ohne
  Preis/Verfügbarkeit nicht anklickbar). Die funktionalen Anteile beider
  Fälle sind bestätigt: Stufenfeld übernehmen/leeren funktioniert, und das
  gespeicherte Format ist korrekt (z. B. `merkmale` = [„Defensiv“,
  „Kritisch“], `merkmalStufen` = {„Defensiv“: „2“}).
- Projektprüfungen laut Profil: `npm test` und
  `npm run typecheck --workspace=backend` grün (automatisierte Tests seit
  26.12.2026 00:26 UTC, `automatedTestsGreenAt` des Tickets); Frontend-Build
  (`npm run build --workspace=frontend`) grün. PR #61 wurde am 26.12.2026
  00:28 UTC nach freigegebenem Review gemergt.

## Bibliothek → Items: 5er-Raster für die Attribut-Panels, fixer Zeilenabstand im Merkmale-Raster, klickbare Kategorie-Karten (INT-000108 / SF-000032)

> **Hinweis (Stand INT-000109):** Der hier beschriebene Platz des
> Stufenfeldes (unterhalb der Checkbox in der Zelle, absolut positioniert)
> und der freie Stufentext sind durch INT-000109 überholt: Das Feld steht
> jetzt rechts neben dem Merkmal in derselben Zeile, nimmt nur die Ziffern
> 1–5 entgegen und wird in eine römische Ziffer umgewandelt. Die reservierte
> Zellenhöhe (62 px) und das Raster (5 Merkmale pro Zeile) bleiben erhalten.
> Siehe den Abschnitt „Stufenfeld rechts neben dem Merkmal mit römischer
> Ziffer (INT-000109)“.

Ziel-Ticket INT-000108 (SF-000032, Auftraggeber-Rückmeldung vom 26.12.2026
plus die beiden offenen QA-Befunde aus INT-000107). Umfang: ausschließlich
`frontend/src/components/library/ItemsView.tsx` — keine Änderungen an
Datenformaten, Backend, anderen Reitern oder der Charaktererstellung.
Stand: 26.12.2026. Dokumentiert ist ausschließlich das implementierte und
QA-geprüfte Verhalten (PR #63, Review ohne Findings, gemergt 26.12.2026
03:50 UTC; automatisierte Tests grün seit 26.12.2026 03:47 UTC; QA-Testfälle
TC-INT108-01 bis TC-INT108-11 am 26.12.2026 auf QA-Commit
`e04b7ce164e51fee49c0e5af5b8d1d73449ed54c` alle PASSED). Anwendersicht:
[`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg:
[`../README.md`](../README.md).

### Verhalten

| Bereich | Umsetzung |
|---|---|
| Panel „Attribute" und „Mindestattribute" | Beide Panels teilen weiterhin `attributeGrid` + `attributeRow`. `attributeGrid` nutzt jetzt `repeat(auto-fill, minmax(120px, 1fr))` statt `minmax(220px, 1fr)`: bei der Panel-Innenbreite von ~696 px (Viewport 1280×720, gemessen an 3×227 px + 2×6 px gap im INT-000107-Stand) ergeben sich genau 5 Spalten (5er-Richtbereich 624–749 px), 10 Attribute → 2 Zeilen à 5 in unveränderter Reihenfolge MUT, KLU, INT, CHA, MYS, HIN, FIN, GEW, KON, KRA. `alignItems: 'flex-start'` hält alle Checkboxen einer Reihe auf gemeinsamer y-Position, auch wenn eine Zelle durch das Modifikatorfeld höher wird. Auf schmaleren Viewports bricht das Grid responsiv um (weiterhin `auto-fill`). |
| Modifikatorfeld im „Mindestattribute"-Panel | In der schmalen 5er-Zelle (~134 px) passt das Feld (110 px) nicht mehr neben Checkbox + Label; `attributeRow` hat daher `flexWrap: 'wrap'` erhalten — das Feld erscheint innerhalb derselben Zelle unterhalb der Checkbox (zugänglicher Name „Modifikator für <Attribut>" unverändert). Überlauf in die Nachbarzelle ist ausgeschlossen; Max-2-Sperre, Feld-Reset beim Abwählen und Hinweistexte bleiben unverändert. |
| Merkmale-Raster: fixer Zeilenabstand | Jede Merkmal-Zelle (`merkmalZeile`) hat von Anfang an feste, einheitliche `height: 62` (2 Beschriftungszeilen à 18 px für lange Merkmalsnamen + 2 px Abstand + 24 px reservierter Stufenfeld-Bereich). Das Stufenfeld eines *-Merkmals (`merkmalStufenfeld`) ist `position: absolute` (top 38, height 24, volle Zellbreite) innerhalb der eigenen Zelle unterhalb der Checkbox positioniert — sein Erscheinen ändert keine Zellen-/Zeilenhöhe, keine y-Position anderer Zellen und nicht die Rastergesamthöhe (löst TC-INT107-04). Neue Styles `merkmalLabel`/`merkmalLabelAktiv` (statt der Previously geteilten `attributeLabel`-Styles, jetzt `flex: 1`, `alignItems: 'flex-start'`) und `merkmalLabelText` (`lineHeight: '18px'`, `overflowWrap: 'anywhere'` als Fallback für sehr lange Einzelwörter wie „Entwaffnungsimunität" in der ~132-px-Zelle). `.items-merkmale-grid` in der theme.css bleibt unverändert (5/3/2 Spalten). |
| Panel-Hinweistext Merkmale | „Merkmale mit * zeigen beim Ankreuzen ein Stufenfeld unterhalb der Checkbox in derselben Zelle; Abwählen leert es. Übrige Merkmale einfach an-/abwählbar." — beschreibt die tatsächliche Platzierung (keine falsche „in derselben Zeile"-Aussage mehr; Kriterium aus TC-INT108-06). |
| Kategorie-Karten als Buttons | Karten in `renderGrid` sind jetzt `<button type="button">` statt `<div tabIndex={-1}>` mit `onClick`. Damit ist jeder Eintrag — ausdrücklich auch der alleinige einer Kategorie-Gruppe und auch ohne Preis/Verfügbarkeit — im Accessibility-Tree zuverlässig als `button`-Rolle mit `cursor=pointer` und zugänglichem Namen (Name + Preis-Zeile) erkennbar, per Maus und Tastatur bedienbar, und rendert unabhängig von der Gruppengröße identisch (löst TC-INT107-06; Ursache dort: ohne Preis bestand die Karte aus einem einzigen Textknoten, der Chromium im Accessibility-Tree „glättet" und den Klick-Handler dabei nicht mehr exponiert). Auswahl-/Toggle-Logik, `cardSelected`, Detailbereich, Bearbeiten/Löschen mit Bestätigungsdialog („Eintrag löschen?" / „Kann nicht rückgängig gemacht werden.") sind unverändert; Karten-Style ergänzt um `textAlign: 'left'` und `width: '100%'` (Button-Resets), Kartenkopf ist ein `<span>` mit `display: flex` statt `<div>` (Button-Inhalt muss Phrasing-Content bleiben). |

### Datenformate

Unverändert gegenüber INT-000107: `merkmale` als Array der Namen,
`merkmalStufen` als Record Name → Stufe; Altbestand wird weiterhin defensiv
gelesen. Keine Migration, keine Backend-Änderung.

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `frontend/src/components/library/ItemsView.tsx` | Einzige geänderte Datei: `attributeGrid` auf 5er-Raster (minmax 120 px) + `alignItems`, `attributeRow` mit `flexWrap`, Merkmale-Zellen mit fixer Höhe 62 px und absolut positioniertem Stufenfeld (`merkmalZeile`/`merkmalLabel`/`merkmalLabelAktiv`/`merkmalLabelText`/`merkmalStufenfeld`), aktualisierter Panel-Hinweistext, Karten als echte `<button>`-Elemente, INT-000108-Kommentarblock im Dateikopf. |
| `frontend/src/theme.css`, `shared/`, `backend/` | Unverändert. |

### Datenfluss

1. Kategorie wählen → die Formularfelder der Kategorie werden gerendert; die
   Attribut-Panels (nur Nahkampf-/Fernkampfwaffe), das Merkmale-Raster (nicht
   beim Gegenstand) und das Komplexitäts-Panel erscheinen unverändert nach
   INT-000105/INT-000106.
2. Attributauswahl → `attributeGrid`/`attributeRow` rendern die Checkboxen in
   fünf Spalten; die Auswahl wird in `attribute`/`mindestattribute` (Keys der
   Attribute) gehalten. Das Modifikatorfeld je gewähltem Mindestattribut
   schreibt in `mindestattributeModifikator` (unverändertes Format aus
   INT-000106/INT-000107).
3. Merkmaleauswahl → beim Ankreuzen eines *-Merkmals wird das absolut
   positionierte Stufenfeld in der eigenen Zelle sichtbar; der Wert fließt in
   `merkmalStufen` (Record Name → Stufe). Die Zellenhöhe ist fix, daher
   entstehen keine Layout-Umbrüche.
4. Speichern → unverändert über `/api/library/items` (POST/PATCH) mit dem
   `config`-JSON (`merkmale`-Array + `merkmalStufen`-Record).
5. Listenansicht → `renderGrid` rendert je Eintrag einen `<button>`; Klick
   setzt die Auswahl und füllt den Detailbereich; „Bearbeiten" lädt die
   Werte in das Formular, „Löschen" fragt im Bestätigungsdialog nach.

### Validierung

- Die Änderungen sind rein darstellerisch: Es gibt keine neue Eingabe-,
  Speicher- oder Geschäftsregel. Die bestehenden Regeln bleiben maßgeblich —
  Max-2-Sperre je Attribut-Panel, genau eine Komplexitätsstufe plus
  unabhängiger „Anleitung"-Schalter, Stufe als freier optionaler Text ohne
  Validierung oder Berechnung.
- Der Panel-Hinweistext ist selbst ein geprüfter Bestandteil: Er muss die
  tatsächliche Platzierung beschreiben (TC-INT108-06).
- Die Kategorie-Karten sind `<button type="button">` — damit ist die
  Klickbarkeit strukturell und nicht von Gruppengröße oder Preisangabe
  abhängig (TC-INT108-07).

### Fehlerverhalten

- Kein Fehlerfall durch die Änderung selbst: Das Grid bricht bei schmalen
  Viewports responsiv um (weiterhin `auto-fill`); das Modifikatorfeld
  umbricht innerhalb seiner eigenen Zelle und läuft nicht in die Nachbarzelle.
- Abwählen eines Mindestattributs leert weiterhin das zugehörige
  Modifikatorfeld; Abwählen eines *-Merkmals entfernt Stufenfeld und Stufe
  (INT-000107-Verhalten, in INT-000108 unverändert).
- Die beiden offenen QA-Befunde aus INT-000107 sind erledigt: die
  Verschiebung im Merkmale-Raster (TC-INT107-04) und der nicht klickbare
  alleinige Kategorie-Eintrag (TC-INT107-06) — beide am 26.12.2026 durch
  QA bestätigt (TC-INT108-04 bzw. TC-INT108-07, siehe „Prüfungen").
- Unverändert bleiben die bestehenden Lade- und Speicherfehlerpfade
  („Bibliothekseinträge konnten nicht geladen werden.", Pflichtfeld
  „Bitte einen Namen eingeben.").

### Persistenz

- Keine Änderung an Datenformaten: `merkmale` (Array der Namen) und
  `merkmalStufen` (Record Name → Stufe) bleiben wie in INT-000107; keine
  Migration, keine Backend-Änderung, keine neuen Datenbankfelder.
- Bestandseinträge (Heiltrank, Ration, Seil) bleiben vollständig les- und
  bearbeitbar; die Kategorie-Zuordnung „Gegenstand" bleibt erhalten.

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; die Items-Pflege
  läuft unverändert über die bestehenden Bibliotheksrouten.
- Keine neuen Datenfelder, keine Migration, kein Eingriff in Charaktere,
  Formeln oder andere Bibliotheksreiter.
- Die Karten sind Schaltflächen ohne Formular-Submit (explizit
  `type="button"`) — die Item-Erstellung läuft weiterhin ausschließlich über
  das Formular mit „Erstellen"/„Speichern".
- Keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- Projektprüfungen laut Profil lokal ausgeführt (Stand INT-000108,
  26.12.2026): `npm test` (136 Tests, 0 Fehler),
  `npm run typecheck --workspace=backend` grün und
  `npm run build --workspace=frontend` grün (tsc -b + vite build);
  `automatedTestsGreenAt` 26.12.2026 03:47 UTC.
- Backend-Tests betreffen die unveränderten Datenformate und laufen ohne
  Anpassungen weiter; eine Frontend-Unit-Test-Infrastruktur existiert im
  Projekt nicht — die UI-Abnahme erfolgt über die Ticket-Testfälle
  TC-INT108-01 bis TC-INT108-11.
- Manuelle QA am 26.12.2026 auf der QA-Instanz
  http://100.94.36.2:3000 (QA-Commit
  `e04b7ce164e51fee49c0e5af5b8d1d73449ed54c`, per `/api/health` verifiziert;
  Viewport 1280×720; Accessibility Tree inkl. Bounding-Boxen; nur synthetische
  Daten mit Präfix „QA-", alle Test-Items danach über die UI entfernt) —
  **11 von 11 PASSED**: TC-INT108-01 5er-Raster in beiden Panels (je 2 Zeilen
  à 5 Checkboxen, identische x-Positionen und Box-Breiten, Attribut-Panel ohne
  Textfeld), TC-INT108-02 Max-2-Sperre in beiden Panels (dritte Checkbox
  disabled, Klick wirkungslos), TC-INT108-03 Modifikatorfeld (Wertübernahme,
  Verschwinden beim Abwählen, leeres Feld bei erneuter Wahl), TC-INT108-04
  Negativfall „keine Positionsverschiebung" (alle y-Differenzen konstant,
  Rastergesamthöhe unverändert, Stufenfeld in der eigenen Zelle),
  TC-INT108-05 unabhängige Stufenfelder („Defensiv" 2, „Kritisch" 3), einfache
  Merkmale ohne Feld, Abwählen entfernt Wert, Speichern ohne Stufe möglich,
  TC-INT108-06 Hinweistext konsistent zur beobachteten Platzierung,
  TC-INT108-07 alleiniger Kategorie-Eintrag klickbar (früherer Defekt
  TC-INT107-06 nicht mehr reproduzierbar) inkl. Auswahl-Toggle und aktivierten
  „Bearbeiten"/„Löschen"-Buttons, TC-INT108-08 Löschdialog (Abbrechen löscht
  nicht, Bestätigen entfernt), TC-INT108-09 vollständiger Lifecycle ohne
  Datenverlust, TC-INT108-10 Zwei-Einträge-Gruppe klickbar und Detailwechsel
  korrekt, TC-INT108-11 Kategorie „Gegenstand" ohne Merkmale-/Attribut-Panels
  und unverändertem Komplexitäts-Panel. Bestand nach dem Aufräumen wieder
  exakt Heiltrank, Ration, Seil („3 Items").
- Review: freigegeben ohne Findings (Commit `b40e89e57c5464db3ab04f93824efb103be9069d`);
  PR #63 gemergt am 26.12.2026 03:50 UTC.
- Laufzeit-Smoketest lokal (PORT≠3000): `/api/health` und
  `GET /api/library/items` antworten korrekt mit Baseline-Bestand.

---

## Bibliothek → Items: Stufenfeld rechts neben dem Merkmal mit römischer Ziffer (INT-000109 / SF-000032)

Ziel-Ticket INT-000109 (SF-000032, Auftraggeber-Rückmeldung vom 26.12.2026
zum Items-Formular). Umfang: ausschließlich der Reiter „Items“ der
Bibliothek — `shared/src/itemKategorien.ts` (neue Stufen-Helfer),
`frontend/src/components/library/ItemsView.tsx` (Merkmale-Panel) und die
Dokumentation; keine Änderungen an anderen Reitern, an der
Charaktererstellung, an Datenbank-Schemata oder an fremden Datenmodellen.
Stand: 26.12.2026. Dokumentiert ist ausschließlich das implementierte und
QA-geprüfte Verhalten (PR #65, Review APPROVED ohne Findings, gemergt
26.12.2026 05:08 UTC; automatisierte Tests grün seit 26.12.2026 05:02 UTC
(`automatedTestsGreenAt` des Tickets); QA-Testfälle TC-INT109-01 bis
TC-INT109-13 am 26.12.2026 auf QA-Commit
`2c81191016ee87b64afa90ca247014e864ef0966`: **12 von 13 PASSED**, ein Fall
als FAILED erfasst — siehe „Offener QA-Befund TC-INT109-09“ unten).
Anwendersicht:
[`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg:
[`../README.md`](../README.md).

### Verhalten

| Bereich | Umsetzung |
|---|---|
| Platz des Stufenfeldes | Das Stufenfeld eines *-Merkmals steht **rechts neben dem Merkmal in derselben Zeile** (nicht darunter). Umsetzung in `ItemsView.tsx`: die Zelle `merkmalZeile` ist ein Flex-Container (`display: flex`, `alignItems: 'flex-start'`, feste `height: 62`), die Beschriftung (`merkmalLabel`/`merkmalLabelAktiv`) ist `flex: '0 1 auto'` mit `minWidth: 0` (darf schrumpfen, der Text bricht über `merkmalLabelText` mit `overflowWrap: 'anywhere'` um), das Stufenfeld (`merkmalStufenfeld`, `flex: '0 0 38px'`, `height: 24`) ist der DOM-Nachbar der Checkbox in derselben Zelle. Der absolute Platz (INT-000108) entfällt; die fixe Zellenhöhe und das 5er-Raster (`.items-merkmale-grid`, 5/3/2 Spalten) bleiben unverändert, damit das Erscheinen oder Verschwinden des Feldes keine Zelle, Zeile, den Panel-Hinweistext oder die Formular-Schaltflächen verschiebt. |
| Eingabebeschränkung | Es ist ausschließlich eine einzelne Ziffer 1–5 eintragbar. `itemMerkmalStufeEingabeWert(value)` in `@mcc/shared` entscheidet die Annahme: eine einzelne Ziffer 1–5 wird übernommen, Buchstaben, „0“, „6“–„9“ und sonstige Zeichen werden **abgewiesen** (Feldinhalt bleibt unverändert, keine Fehlermeldung), eine mehrstellige Zahl (z. B. „12“) **leert das Feld** (im Feld steht nie eine mehrstellige Zahl), ein leeres Feld (Löschen) ist zulässig. Zusätzlich `onPaste` blockiert das Einfügen, sofern nicht genau eine Ziffer 1–5 kopiert wurde, sowie `inputMode="numeric"`. Es entsteht keine Fehlermeldung, weil ungültige Eingaben gar nicht erst entstehen. |
| Umwandlung | Die Umwandlung erfolgt **beim Verlassen des Feldes (`onBlur`) oder mit Enter (`onKeyDown`)** — nicht schon beim Tippen. `merkmalStufeUebernehmen(name)` wandelt die Ziffer über `itemMerkmalStufeRoemisch` (1→I, 2→II, 3→III, 4→IV, 5→V) um, legt sie in `merkmalStufen` ab und leert die offene Eingabe; danach ist das Stufenfeld nicht mehr im DOM und der Merkmalsname trägt die Ziffer (z. B. „Defensiv II *“). Die Umwandlung ist idempotent (ein zweiter Aufruf ist wirkungslos). Ohne Eingabe wird nichts umgewandelt — das Merkmal wird ohne Stufe gespeichert (Speichern ohne Stufe bleibt möglich). |
| Abwählen | `toggleMerkmal(name, false)` entfernt den Namen aus `merkmalAktiv` **und** löscht den gespeicherten Wert aus `merkmalStufen` sowie die offene Eingabe aus `merkmalStufeEingabe` — Name und Eingabe sind damit vollständig zurückgesetzt. Erneutes Ankreuzen zeigt wieder den Namen ohne Ziffer und ein leeres Stufenfeld. |
| Speicherung und Anzeige | Gespeichert wird die umgewandelte römische Ziffer im Record `merkmalStufen` (Name → Wert, nur nicht-leere Einträge) — das Format aus INT-000107 bleibt, der gespeicherte Wert ist jetzt die römische Ziffer. Anzeige und Bearbeiten lesen über `readItemMerkmalStufenAngezeigt(cfg.merkmalStufen, cfg.merkmalTexte)`, das die Werte in die Darstellungsform überführt: eine Ziffer 1–5 wird zur römischen Ziffer („2“ → „II“), alle anderen Werte (z. B. „abc“, „12“ aus INT-000107/108) bleiben unverändert erhalten — es geht kein Bestandswert verloren. Listen- und Detailanzeige bleiben konsistent (Detailzeile „Merkmale: Defensiv II, Zweihändig“). Die Umwandlung einer Ziffern-Stufe („2“ → „II“) ist implementiert und automatisiert geprüft, in der QA aber nicht in der Oberfläche bestätigt (siehe „QA-Abnahme und offener Befund TC-INT109-09“). |
| Panel-Hinweistext | „Merkmale mit * zeigen beim Ankreuzen ein Stufenfeld rechts neben dem Merkmal in derselben Zeile; eintragbar sind nur die Ziffern 1–5, die beim Verlassen des Feldes oder mit Enter in eine römische Ziffer (I–V) umgewandelt und dem Merkmal angehängt werden. Abwählen setzt Name und Stufe zurück. Übrige Merkmale einfach an-/abwählbar." — der alte Hinweis „unterhalb der Checkbox“ ist entfernt. |

### Datenformate

- `merkmale` (Array der Merkmalsnamen) unverändert gegenüber INT-000107.
- `merkmalStufen` bleibt ein Record Name → Wert; der Wert ist jetzt die
  römische Ziffer (I–V) statt eines freien Textes. Das Format ist ein
  Implementierungsdetail — maßgeblich sind Anzeige, Erhalt der Altwerte und
  die Abnahmekriterien.
- `merkmalTexte` (Altbestand aus INT-000105/106) wird weiterhin defensiv
  mitgelesen; die Migration bleibt aus (kein Datenverlust, kein Eingriff in
  Bestandsdaten).

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `shared/src/itemKategorien.ts` | Neue Helfer: `ITEM_MERKMAL_STUFEN_ZIFFERN` (1–5), `ITEM_MERKMAL_STUFEN_ROEMISCH` (I–V), `isItemMerkmalStufeZiffer(value)`, `itemMerkmalStufeRoemisch(ziffer)`, `itemMerkmalStufeEingabeWert(value)` (Annahme/Abweisung der Eingabe) und `readItemMerkmalStufeAnzeige(value)` / `readItemMerkmalStufenAngezeigt(...)` (Darstellungsform mit Umwandlung der Ziffern-Stufen). `readItemMerkmalStufen` bleibt unverändert der rohe Lese-Helfer (Rückwärtskompatibilität der bestehenden Backend-Tests). |
| `frontend/src/components/library/ItemsView.tsx` | Merkmale-Panel: zusätzlicher State `merkmalStufeEingabe` (laufende Eingabe) neben `merkmalStufen` (umgewandelte Stufe); `setMerkmalStufeEingabeWert`, `merkmalStufeUebernehmen`; Rendering des Feldes nur bei angekreuztem *-Merkmal ohne Stufe; Beschriftung mit angehängter Ziffer; Styles `merkmalZeile`/`merkmalLabel`/`merkmalLabelAktiv`/`merkmalLabelText`/`merkmalStufenfeld`; aktualisierter Panel-Hinweistext; Detailanzeige und `startEdit` über `readItemMerkmalStufenAngezeigt`. |
| `backend/src/items/item-merkmal-stufe.test.ts` | Neue Unit-Tests für die Eingabebeschränkung, die Umwandlung in römische Ziffern und die Umwandlung des Altbestands (negativ und positiv). |
| `frontend/src/theme.css`, `backend/src/routes/*`, Datenbank | Unverändert. |

### Datenfluss

1. Kategorie wählen → das Merkmale-Panel rendert je Merkmal eine Checkbox;
   *-Merkmale erhalten zusätzlich ein Stufenfeld, sobald sie angekreuzt sind
   und noch keine Stufe tragen.
2. Eingabe ins Stufenfeld → `itemMerkmalStufeEingabeWert` entscheidet über
   Annahme (einzelne Ziffer 1–5), Abweisung (Buchstaben, „0“, „6“–„9“:
   Inhalt unverändert) oder Leeren (mehrstellige Zahl); der erlaubte Wert
   liegt in `merkmalStufeEingabe`.
3. Verlassen des Feldes oder Enter → `merkmalStufeUebernehmen` wandelt in
   die römische Ziffer, legt sie in `merkmalStufen` ab und schließt das
   Feld; der Merkmalsname trägt die Ziffer.
4. Abwählen → Name, gespeicherter Wert und Eingabe werden zurückgesetzt.
5. Speichern → `merkmale` (Array der Namen) und `merkmalStufen` (Record mit
   römischen Ziffern) gehen in das `config`-JSON (POST/PATCH über
   `/api/library/items`).
6. Öffnen/Bearbeiten → `readItemMerkmalStufenAngezeigt` liefert die
   Darstellungsform (Ziffer → römische Ziffer, sonst unverändert); das
   Bearbeiten lädt die Auswahl mit angehängter Ziffer und ohne offenes
   Stufenfeld.

### Validierung

- Die Eingabeprüfung liegt in `@mcc/shared`
  (`itemMerkmalStufeEingabeWert`) und ist damit automatisiert testbar;
  die View wendet sie auf `onChange` an und blockiert ungültige Pastes
  zusätzlich (`onPaste`).
- Umwandelt wird ausschließlich beim Verlassen des Feldes oder mit Enter —
  nicht beim Tippen.
- Erlaubt sind ausschließlich die Ziffern 1 bis 5; die Stufe ist damit
  eine Größe von 1 bis 5 (kein freier Text mehr).
- Der Panel-Hinweistext ist selbst ein geprüfter Bestandteil: Er muss die
  tatsächliche Platzierung und die erlaubten Ziffern beschreiben.

### Fehlerbehalten

- Unzulässige Eingaben erzeugen keinen Fehlerfall: Sie werden abgewiesen,
  der Feldinhalt bleibt unverändert, und es erscheint **keine** Fehlermeldung
  (kein Element mit Rolle „alert“).
- Eine mehrstellige Zahl leert das Feld (im Feld steht nie eine mehrstellige
  Zahl).
- Fehlende Stufe ist weiterhin kein Fehler: Ein angekreuztes *-Merkmal ohne
  Eingabe wird ohne Stufe gespeichert (Merkmalsname ohne Ziffer).
- Altwerte außerhalb von 1–5 (z. B. „abc“, „12“) gehen nicht verloren: Sie
  werden unverändert angezeigt und beim erneuten Bearbeiten nicht
  stillschweigend überschrieben. Für Altwerte **mit** Ziffern-Stufe („2“)
  gilt dieselbe Logik; dieser Legacy-Pfad ließ sich in der QA jedoch nicht in
  der Oberfläche beobachten (kein entsprechender Eintrag in der QA-Datenbank
  und über die UI nicht anlegbar) — siehe „QA-Abnahme und offener Befund
  TC-INT109-09“.
- Unverändert bleiben die bestehenden Lade- und Speicherfehlerpfade
  („Bibliotheksdaten konnten nicht geladen werden“, „Bitte einen Namen
  eingeben.“).

### Persistenz

- Keine Änderung an Datenbank-Schemata, keine Migration, keine neuen
  Endpunkte. `merkmale` bleibt ein Array der Namen, `merkmalStufen` ein
  Record Name → Wert; der gespeicherte Wert ist nun die römische Ziffer.
- Bestandseinträge (Heiltrank, Ration, Seil) bleiben vollständig les- und
  bearbeitbar; die Kategorie-Zuordnung „Gegenstand“ bleibt erhalten.

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; die Items-Pflege
  läuft unverändert über die bestehenden Bibliotheksrouten.
- Keine Geheimnisse oder sensiblen Daten betroffen; die Eingabe-
  Einschränkung ist reine Eingabevalidierung der Oberfläche.

### Prüfungen

- Projektprüfungen laut Profil lokal ausgeführt (Stand INT-000109,
  26.12.2026): `npm test` (142 Tests, 0 Fehler — davon 6 neue Tests in
  `backend/src/items/item-merkmal-stufe.test.ts`),
  `npm run typecheck --workspace=backend` grün und
  `npm run build --workspace=frontend` grün (tsc -b + vite build).
- Eine Frontend-Unit-Test-Infrastruktur existiert im Projekt nicht — die
  UI-Abnahme erfolgt über die Ticket-Testfälle TC-INT109-01 bis
  TC-INT109-13.
- Lokale Browserprüfung (Chromium, Viewport 1280×720, gegen eine lokale
  Instanz mit eigenem Test-Datenbank): 5 Merkmale pro Zeile unverändert;
  Stufenfeld rechts neben dem Merkmal in gleicher y-Position (Feld x=484,8 /
  Beschriftung x=394,4 mit Breite 84,4 → Feld rechts davon, y identisch);
  keine Verschiebung anderer Merkmale, des Hinweistextes oder der
  Formular-Schaltflächen vor und nach dem Ankreuzen; Eingabe „a“, „a9“,
  „0“, „12“, „7“ lässt das Feld unverändert (leer), „5“ wird übernommen;
  Enter blendet das Feld aus und der Name lautet „Defensiv V *“; Abwählen
  setzt zurück („Defensiv *“, kein Feld), erneutes Ankreuzen zeigt ein
  leeres Feld; zwei *-Merkmale („Defensiv II“, „Kritisch III“) unabhängig,
  einfache Merkmale ohne Feld; Detail „Merkmale: Defensiv II, Zweihändig“;
  „Bearbeiten“ lädt die Ziffer ohne offenes Feld; „Speichern“ erhält sie;
  Altbestand „Defensiv 2“ wird als „Defensiv II“ angezeigt (lokale
  Browserprüfung; in der QA war dieser Pfad nicht beobachtbar — siehe „QA-Abnahme
  und offener Befund TC-INT109-09“). Nur synthetische
  Daten mit Präfix „QA-“; die Testitems wurden anschließend vollständig
  entfernt.

### QA-Abnahme und offener Befund TC-INT109-09

Manuelle QA am 26.12.2026 auf der QA-Instanz http://100.94.36.2:3000
(QA-Commit `2c81191016ee87b64afa90ca247014e864ef0966`, Viewport 1280×720,
nur synthetische Daten mit Präfix „QA-“; die Testitems „QA-Merkmalstufe“ und
„QA-OhneStufe“ wurden anschließend vollständig entfernt, der Bestand ist
unverändert Heiltrank, Ration, Seil) — **12 von 13 PASSED**:

| Fall | Ergebnis | Beobachtung (Kurzfassung) |
|---|---|---|
| TC-INT109-01 | PASSED | Stufenfeld rechts neben dem Merkmal (Textfeld x=485 / Merkmalsname x=413, gleiche y-Position 353), DOM-Nachbar der Checkbox in derselben Rasterzelle; 5 Merkmale pro Zeile (y=353/423/493/563/633/703); keine Verschiebung anderer Merkmale, des Hinweistextes oder der Formular-Buttons. |
| TC-INT109-02 | PASSED | „a9“, „0“, „7“, „12“ bleiben ohne Wirkung (Feld leer), „5“ wird exakt übernommen; keine Fehlermeldung. |
| TC-INT109-03 | PASSED | Paste von „9“ (aus dem Preis-Feld kopiert) bleibt wirkungslos; kein Element mit Rolle „alert“. |
| TC-INT109-04 | PASSED | Beim Tippen keine Umwandlung (Feld „3“, Name unverändert); nach Enter kein Stufenfeld mehr, Name „Kritisch III *“. |
| TC-INT109-05 | PASSED | Blur (Klick auf „Zweihändig“) wandelt um: kein Stufenfeld mehr, Name „Defensiv II *“; „Zweihändig“ bleibt ohne Ziffer. |
| TC-INT109-06 | PASSED | Abwählen entfernt Ziffer und Feld, Name wieder „Defensiv *“; erneutes Ankreuzen zeigt ein leeres Feld. |
| TC-INT109-07 | PASSED | „Defensiv II *“ und „Kritisch III *“ gleichzeitig und unabhängig; einfaches Merkmal ohne Stufenfeld. |
| TC-INT109-08 | PASSED | Vollständiger Lifecycle: Detail „Merkmale: Defensiv II, Zweihändig“, „Bearbeiten“ lädt mit Ziffer ohne offenes Feld, „Speichern“ erhält sie, Löschdialog entfernt den Eintrag, Bestand danach wieder 3 Items. |
| TC-INT109-09 | **FAILED** | Siehe „Offener Befund“ unten. |
| TC-INT109-10 | PASSED | Panel-Hinweistext nennt Position (rechts neben dem Merkmal), Ziffern 1–5, Umwandlung in römische Ziffer und Zurücksetzen; „unterhalb“/„unter der Checkbox“ kommen nicht mehr vor. |
| TC-INT109-11 | PASSED | Regression der übrigen Panels: 5 Kategorien, 4 Verfügbarkeitsstufen, Komplexitäts-Stufen + „Anleitung“, Attribute/Mindestattribute (5er-Raster, Max-2-Sperre), „Gegenstand“ ohne Merkmale-/Attribut-Panels. |
| TC-INT109-12 | PASSED | Kein zweites Stufenfeld zum selben Merkmal; nach Umwandlung, Abwählen und Wiederankreuzen genau ein leeres Feld. |
| TC-INT109-13 | PASSED | *-Merkmal ohne Ziffer wird ohne Stufe gespeichert („Merkmale: Defensiv, Zweihändig“); Löschdialog entfernt den Eintrag, Bestand wieder 3 Items. |

**Offener Befund TC-INT109-09 (Altbestand mit Ziffern-Stufe):** Der Fall verlangt
einen Item mit einer in Ziffernform gespeicherten Stufe (z. B. „Defensiv 2“),
der beim Öffnen und im Detailbereich als „Defensiv II“ erscheint. In der
QA-Datenbank existiert ein solcher Eintrag nicht (Bestand nur Heiltrank, Ration,
Seil), und er ist über die Oberfläche nicht herstellbar: Das Stufenfeld nimmt
ausschließlich eine einzelne Ziffer 1–5 entgegen und wandelt sie beim Verlassen
oder mit Enter in eine römische Ziffer um — Buchstaben, „0“, „6“–„9“ und
mehrstellige Zahlen werden abgewiesen (TC-INT109-02/03). Damit war der
Legacy-Pfad („Defensiv 2“ → „Defensiv II“) **in der Oberfläche nicht
beobachtbar**; der FAILED-Status betrifft die Vorbereitung des Testfalls, nicht
das Verhalten der Umwandlung.

Konsequenz für die Dokumentation: Die Umwandlung von Altbestandswerten
(`readItemMerkmalStufenAngezeigt` → `readItemMerkmalStufeAnzeige`) ist
implementiert und durch die Unit-Tests in
`backend/src/items/item-merkmal-stufe.test.ts` abgedeckt; die **QA hat den
Pfad in der Oberfläche nicht bestätigt**. Sie wird daher hier als implementiertes,
automatisiert geprüftes Verhalten beschrieben, nicht als in der QA bestätigtes.
Der Bestand Heiltrank, Ration und Seil blieb unverändert sichtbar und
bearbeitbar.

---

## Bibliothek → Items: Pflicht-Panel „Waffenart“ bei Waffen (INT-000110 / SF-000032)

Ziel-Ticket INT-000110 (SF-000032, Auftraggeber-Rückmeldungen vom 26.12.2026
zum Items-Formular). Umfang: ausschließlich der Reiter „Items“ der Bibliothek —
`shared/src/itemKategorien.ts` (Waffenart-Helfer),
`frontend/src/components/library/ItemsView.tsx` (Panel, Validierung,
Listenkarte, Detailbereich) und die Dokumentation; keine Änderungen an anderen
Reitern, an der Charaktererstellung, an Datenbank-Schemata oder an fremden
Datenmodellen. Stand: 26.12.2026. Dokumentiert ist ausschließlich das
implementierte und QA-geprüfte Verhalten (PR #67, Review APPROVED ohne
Findings, gemergt 26.12.2026 14:04 UTC; automatisierte Tests grün seit
26.12.2026 14:03 UTC (`automatedTestsGreenAt` des Tickets); QA-Testfälle
TC-INT110-01 bis TC-INT110-13 am 26.12.2026 auf QA-Commit
`ad4987ed52dfb2f2dce212724f5f0134819458e9` **13 von 13 PASSED**).
Anwendersicht: [`anwenderhandbuch.md`](anwenderhandbuch.md).

### Verhalten

| Bereich | Umsetzung |
|---|---|
| Position und Stil | Das Panel „Waffenart“ steht unmittelbar unter dem Kategorie-Panel und **vor** dem Feld „Name *“ (`fieldset`/`legend` mit den Kacheln `styles.kategorieOption`/`styles.kategorieOptionSelected` — derselbe Stil wie „Kategorie“ und „Verfügbarkeit“). Es ist eine Panel-Auswahl mit Radios (`type="radio"`, `name="item-waffenart"`), kein Dropdown und kein freies Textfeld. Das Panel wird nur gerendert, wenn `itemWaffenarten(kategorie).length > 0` — bei Schild, Rüstung und Gegenstand existiert es damit weder sichtbar noch im DOM. |
| Optionen | `ITEM_WAFFENARTEN` in `@mcc/shared`: `nahkampfwaffe` → Hiebwaffen, Kettenwaffen, Klingenwaffen, Raufen, Stangenwaffen; `fernkampfwaffe` → Schusswaffen, Wurfwaffen (Reihenfolge wie vom Auftraggeber genannt). Genau eine Wahl ist möglich — der State `waffenart` (ein Key) und die Radio-Gruppe ersetzen jede vorherige Wahl. |
| Pflicht | `itemWaffenartPflicht(kategorie)` ist nur für die beiden Waffenkategorien `true`. `handleSubmit` prüft nach Name und Kategorie: `itemWaffenartPflicht(kategorie) && !waffenart` → `setFormError('Bitte eine Waffenart wählen.')` und `return`. Der Hinweis erscheint im bestehenden Fehlermuster (`role="alert"` im Formular), das Formular bleibt offen, es wird kein Eintrag angelegt. Für Schild, Rüstung und Gegenstand gilt keine Pflicht. |
| Reine Zusatzangabe | Die Waffenart wirkt ausschließlich auf das Panel „Waffenart“ selbst: sie verändert weder die Parameterfelder noch die Attribut-/Mindestattribut-/Merkmalsauswahl, noch deren Validierung oder Speicherung und nimmt an keiner Charakterberechnung teil. `ITEM_WAFFENARTEN` enthält ausschließlich `key`/`label` — es existiert kein waffenartabhängiger Filter. |
| Speicherung | Gespeichert wird die Waffenart als `waffenart` im config-JSON mit einem stabilen Schlüssel je Option (`hiebwaffen`, `kettenwaffen`, `klingenwaffen`, `raufen`, `stangenwaffen` bzw. `schusswaffen`, `wurffwaffen`) — analog zu `komplexitaet`/`verfuegbarkeit`. Gespeichert wird nur eine für die Kategorie gültige Waffenart (`isItemWaffenartKey`). |
| Laden / Bearbeiten | `startEdit` liest über `readItemWaffenart(kategorieKey, cfg.waffenart)` — nur ein für die Kategorie gültiger Key wird übernommen, sonst bleibt das Panel ohne Vorauswahl (defensiv; ein Waffen-Eintrag ohne gespeicherte Waffenart öffnet das Formular nie mit einem Fehler). Die Pflicht greift erst beim Speichern. |
| Kategoriewechsel | `handleKategorieChange(next)` setzt die Kategorie und setzt die Waffenart auf `null` zurück, wenn der bisherige Key für die neue Kategorie nicht gültig ist (`isItemWaffenartKey(next, prev)`). Damit entfällt beim Wechsel auf Schild/Rüstung/Gegenstand die Auswahl ebenso wie beim Wechsel zwischen den beiden Waffenkategorien; eine gültige Auswahl bleibt beim Bearbeiten erhalten. |
| Anzeige Listenkarte | Jede Karte einer Waffe zeigt zusätzlich zum Namen eine Zeile im Stil der Preis-Zeile (`styles.cardMeta`): „Waffenart: Klingenwaffen“. Die Gruppenüberschriften („Nahkampfwaffen (n)“, „Fernkampfwaffen (n)“) bleiben unverändert — es gibt keine zusätzliche Gruppierung nach Waffenart. Karten von Schild, Rüstung und Gegenstand zeigen keine Waffenart-Zeile. |
| Anzeige Detailbereich | Der Detailbereich führt die Waffenart als eigene Zeile („Waffenart: Klingenwaffen“) zusätzlich zu Kategorie, Verfügbarkeit, Parametern, Attributen, Mindestattributen und Merkmalen. Die Anzeige erfolgt über `itemWaffenartLabel(kategorieKey, cfg.waffenart)` — ohne gültige Waffenart entfällt die Zeile. |

### Datenformate

- Neu im config-JSON: `waffenart` — ein stabiler Key je Option
  (`hiebwaffen`, `kettenwaffen`, `klingenwaffen`, `raufen`, `stangenwaffen`,
  `schusswaffen`, `wurffwaffen`). Der Key ist ein Implementierungsdetail;
  maßgeblich sind Optionslisten, Pflicht, Anzeige und Roundtrip.
- Alle übrigen config-Schlüssel (`kategorie`, `verfuegbarkeit`, `komplexitaet`,
  `komplexitaetAnleitung`, `attribute`, `mindestattribute`, `merkmale`,
  `merkmalStufen`, Parameterfelder) bleiben unverändert.
- Keine Migration: Bestandseinträge (Heiltrank, Ration, Seil) behalten ihr
  config unverändert; Waffeneinträge ohne `waffenart` bleiben gültig.

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `shared/src/itemKategorien.ts` | Neue Waffenart-Helfer: `ItemWaffenartDefinition`, `ITEM_WAFFENARTEN` (Optionslisten je Kategorie), `itemWaffenarten(kategorie)`, `itemWaffenartPflicht(kategorie)`, `isItemWaffenartKey(kategorie, value)`, `readItemWaffenart(kategorie, value)` (defensives Lesen) und `itemWaffenartLabel(kategorie, value)` (Anzeige-Label). |
| `frontend/src/components/library/ItemsView.tsx` | State `waffenart`; `handleKategorieChange` (Reset bei ungültiger Auswahl); Panel „Waffenart“ nach dem Kategorie-Panel und vor „Name *“; Pflichtprüfung in `handleSubmit` („Bitte eine Waffenart wählen.“); Speichern als `waffenart`; Laden in `startEdit`; Zusatzzeile in der Listenkarte und Detailzeile im Detailbereich. |
| `backend/src/items/item-waffenart.test.ts` | Neue Unit-Tests: Optionslisten und Reihenfolge je Kategorie, keine Optionen/Pflicht für Schild, Rüstung, Gegenstand und ohne Kategorie, Gültigkeit je Kategorie, Kategoriewechsel-Reset, defensives Lesen, Anzeige-Label, Roundtrip Speichern → Laden, Negativfall „ohne Waffenart wird nichts gespeichert“, Nachweis der reinen Zusatzangabe. |
| `backend/package.json` | Der neue Testfile-Eintrag wurde in das Testskript (`npm test`) aufgenommen. |
| `backend/src/routes/*`, Datenbank, `frontend/src/theme.css` | Unverändert — die Items laufen unverändert über die bestehenden Bibliotheksrouten, es gibt keine neue Route und kein neues Schema. |

### Datenfluss

1. Kategorie wählen → `handleKategorieChange` setzt die Kategorie und
   verwirft eine dort ungültige Waffenart.
2. Panel „Waffenart“ rendert je Kategorie die Radio-Optionen aus
   `itemWaffenarten(kategorie)`; eine Wahl setzt den State `waffenart`.
3. Speichern → Pflichtprüfung (Waffenkategorie ohne Waffenart ⇒ Hinweis
   „Bitte eine Waffenart wählen.“, kein Eintrag) → `config.waffenart` wird nur
   bei gültiger Auswahl abgelegt (POST/PATCH über `/api/library/items`).
4. Listenkarte und Detailbereich lesen die Waffenart defensiv über
   `itemWaffenartLabel(kategorieKey, cfg.waffenart)`.
5. Bearbeiten → `readItemWaffenart(kategorieKey, cfg.waffenart)` lädt die
   gespeicherte Waffenart vollständig als gewählt.

### Validierung

- Die Gültigkeit der Waffenart liegt in `@mcc/shared`
  (`isItemWaffenartKey`, `readItemWaffenart`) und ist damit automatisiert
  testbar; die View wendet sie beim Kategoriewechsel, beim Laden und beim
  Speichern an.
- Die Pflichtprüfung selbst liegt in der View (wie die bestehende
  Kategorie-/Namensprüfung) und nutzt das bestehende Fehlermuster
  (`role="alert"`).

### Fehlerbehalten

- Speichern einer Waffe ohne Waffenart → Hinweis „Bitte eine Waffenart
  wählen.“ im Formular, Formular bleibt offen, kein Eintrag wird angelegt,
  Zähler und Gruppenüberschrift bleiben unverändert.
- Eine ungültige oder fehlende gespeicherte Waffenart führt nie zu einem
  Fehler beim Laden: Das Formular startet ohne Vorauswahl; die Pflicht greift
  erst beim Speichern.
- Unverändert bleiben die bestehenden Fehlerpfade („Bitte einen Namen
  eingeben.“, „Bitte zuerst eine Kategorie wählen.“,
  „Bibliotheksdaten konnten nicht geladen werden“).
- Hinweis zur unveränderten Prüfreihenfolge: Wird ohne Kategorie **und**
  ohne Name gespeichert, meldet die View zuerst „Bitte einen Namen
  eingeben.“; der Kategorie-Hinweis erscheint erst, wenn ein Name gesetzt
  ist. Das ist vorbestehendes Verhalten (in `handleSubmit` unverändert
  Name → Kategorie → Waffenart) und wurde durch QA in TC-INT110-13
  bestätigt; es ist keine Änderung dieses Tickets.

### Persistenz

- Keine Änderung an Datenbank-Schemata, keine Migration, keine neuen
  Endpunkte: Die Waffenart liegt im bestehenden `config`-JSON.
- Bestandseinträge (Heiltrank, Ration, Seil) bleiben vollständig les- und
  bearbeitbar; für sie entsteht weder eine Waffenart-Pflicht noch eine
  Waffenart-Zeile.

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; die Items-Pflege
  läuft unverändert über die bestehenden Bibliotheksrouten.
- Keine Geheimnisse oder sensiblen Daten betroffen; die Waffenart ist eine
  reine Zusatzangabe ohne Berechnungsanteil.

### Prüfungen

- Projektprüfungen laut Profil lokal ausgeführt (Stand INT-000110,
  26.12.2026): `npm test` (152 Tests, 0 Fehler — davon 10 neue Tests in
  `backend/src/items/item-waffenart.test.ts`), `npm run typecheck
  --workspace=backend` grün und `npm run build --workspace=frontend` grün
  (tsc -b + vite build).
- Review INT-000110 (PR #67): APPROVED ohne Findings — geprüft wurden
  Position/Stil und Optionslisten des Panels, die Pflichtprüfung im
  bestehenden `role="alert"`-Muster, die reine Zusatzangabe (kein
  waffenartabhängiger Filter, keine Berechnung), Speichern/Laden
  (`config.waffenart`, defensives Lesen), der Reset beim Kategoriewechsel,
  die Anzeige in Listenkarte und Detailbereich, der Bestandsschutz sowie
  die Unverändertheit von Routen, Berechtigungswegen und Datenbankschema.
- Manuelle QA am 26.12.2026 auf der QA-Instanz http://100.94.36.2:3000
  (QA-Commit `ad4987ed52dfb2f2dce212724f5f0134819458e9`; nur synthetische
  Daten mit Präfix „QA-“; alle Testitems danach vollständig entfernt, der
  Bestand ist unverändert Heiltrank, Ration, Seil) — **13 von 13 PASSED**:
  TC-INT110-01 Panel „Waffenart“ unter „Kategorie“ und vor „Name *“ mit genau
  fünf Radios (Hiebwaffen, Kettenwaffen, Klingenwaffen, Raufen, Stangenwaffen),
  ohne Vorauswahl, vor der Kategoriewahl nicht vorhanden; TC-INT110-02 genau
  zwei Radios (Schusswaffen, Wurfwaffen) bei Fernkampfwaffe, ohne Vorauswahl;
  TC-INT110-03 bei Schild, Rüstung und Gegenstand weder sichtbar noch im DOM,
  übrige Felder unverändert; TC-INT110-04/05 Speichern ohne Waffenart wird
  mit `role="alert"` („Bitte eine Waffenart wählen.“) abgelehnt, das Formular
  bleibt offen, es wird kein Eintrag angelegt (Zähler und Gruppenzähler
  unverändert); TC-INT110-06 stets genau eine Auswahl, eine neue Wahl ersetzt
  die vorherige; TC-INT110-07 ungültige Auswahl wird beim Kategoriewechsel
  (auf Schild, Rüstung, Gegenstand oder auf die andere Waffenkategorie)
  zurückgesetzt, keine Option ist vorbelegt; TC-INT110-08/09 vollständiger
  Lifecycle für Nah- und Fernkampfwaffe (Karte mit „Waffenart: …“ im Stil der
  Preis-Zeile, Detailzeile „Waffenart: …“, vollständiges Laden beim Bearbeiten,
  Erhalt nach „Speichern“, Löschen mit Bestätigungsdialog, danach wieder
  „Keine Einträge vorhanden.“); TC-INT110-10/11 die Waffenart verändert die
  Merkmals-, Attribut- und Mindestattributauswahl nicht (26 Merkmale bzw. 10 +
  10 Attribute vor und nach der Wahl identisch, keine Option deaktiviert) und
  die gespeicherten Werte bleiben unverändert; TC-INT110-12 Gegenstand ohne
  Waffenart fehlerfrei speicherbar, ohne Waffenart-Zeile in Karte und
  Detailbereich, Bestand bearbeitbar; TC-INT110-13 Regression der Panels
  (Kategorien, Verfügbarkeit, Komplexität inkl. „Anleitung“) unverändert.
- Eine Frontend-Unit-Test-Infrastruktur existiert im Projekt nicht — die
  UI-Abnahme erfolgte über die Ticket-Testfälle TC-INT110-01 bis
  TC-INT110-13.
- Regression geprüft: Kategorien-Panel, Name-Pflicht, Verfügbarkeits-Panel,
  Komplexitäts-Stufenpanel (Ungelernt/Geselle/Fachmann/Meister + „Anleitung“),
  Attribut-/Mindestattribute-Panels (5er-Raster, Max 2), Merkmale-Raster mit
  Stufenfeld (römische Ziffer I–V) sowie die alleinige Karten-Klickbarkeit
  bleiben unverändert.

---

## Bibliothek → Items: optionales, mehrzeiliges Beschreibungsfeld als letztes Formularfeld (INT-000111 / SF-000032)

Ziel-Ticket INT-000111 (SF-000032, Auftraggeber-Rückmeldung vom 26.12.2026 zum
Items-Formular): Das Anlege-/Bearbeiten-Formular von Bibliothek → Items erhält
ein optionales, mehrzeiliges Textfeld „Beschreibung“. Es ist immer das letzte
Formularfeld direkt vor den Schaltflächen „Abbrechen“/„Erstellen“ und wird
ausschließlich im Detailbereich angezeigt — die Listenkarte und die
Gruppenüberschriften bleiben unverändert. Umfang: `frontend/src/components/library/ItemsView.tsx`,
der Backend-Test `backend/src/routes/library-items-test-child.ts` und die
Dokumentation; keine neue Route, keine Migration, keine Änderung am
Datenmodell. Stand: 26.12.2026. Dokumentiert ist ausschließlich das
implementierte und QA-geprüfte Verhalten (PR #69, Review APPROVED ohne
Findings, gemergt 26.12.2026 15:49 UTC; automatisierte Tests grün seit
26.12.2026 15:47 UTC (`automatedTestsGreenAt` des Tickets); QA-Testfälle
TC-INT111-01 bis TC-INT111-11 am 26.12.2026 auf QA-Commit
`3354b5fff9a415a066fa85f3fd17ed1220421700` **11 von 11 PASSED**).
Anwendersicht: [`anwenderhandbuch.md`](anwenderhandbuch.md).

Nicht im Umfang: Kategorie, Waffenart (Pflicht bei den beiden Waffenkategorien),
Verfügbarkeit, Parameter, Attribute, Mindestattribute, Merkmale inkl. römischer
Stufen sowie alle anderen Bibliotheksreiter — sie bleiben unverändert. Die
Beschreibung nimmt an keiner Charakterberechnung teil.

### Verhalten

| Bereich | Umsetzung |
|---|---|
| Feld und Position | Ein `<textarea>` mit `rows={3}`, Platzhalter „Beschreibung...“ und dem Label „Beschreibung“ (`<label htmlFor="item-description">`, `id="item-description"`). Es wird außerhalb des `kategorie &&`-Blocks gerendert und steht damit hinter allen kategoriespezifischen Panels — bei Nahkampfwaffe, Fernkampfwaffe, Schild und Rüstung unterhalb des Panels „Merkmale“, bei „Gegenstand“ unterhalb des Panels „Komplexität“ — und unmittelbar vor dem Fehlerbanner und den Schaltflächen „Abbrechen“/„Erstellen“. Zwischen Textfeld und Schaltflächen liegt kein weiteres Eingabefeld; bestehende Felder werden nicht verschoben. |
| Optionalität | Kein „*“ am Label, keine Pflichtkennzeichnung und keine Validierung: `handleSubmit` prüft unverändert nur Name, Kategorie und Waffenart. Ein leeres Feld erzeugt weder einen Formularfehler noch einen Validierungshinweis. |
| Anzeige | Die Beschreibung erscheint ausschließlich im Detailbereich rechts (`entry.description || 'Keine Beschreibung vorhanden.'`, Stil `styles.detailDesc` mit `whiteSpace: 'pre-wrap'` — Zeilenumbrüche bleiben sichtbar). Listenkarten und Gruppenüberschriften sind unverändert: keine zusätzliche Kurztext-Zeile, keine zusätzliche Gruppierung. |
| Speichern | Der Request-Body von POST und PATCH `/api/library/items` enthält zusätzlich `description: description.trim() || null` — getrimmt, eine leere Eingabe als `null` (auch eine reine Leerzeichen-Eingabe, da getrimmt). Das Backend über nimmt `description` bei POST (`body.description ?? null`) und aktualisiert sie bei PATCH über den Body-Spread; die Spalte `description` existiert bereits in `backend/src/db/schema.ts`. |
| Laden / Bearbeiten | `startEdit` belegt das Feld mit `entry.description ?? ''` vor — mehrzeilige Texte werden vollständig angezeigt. Ein unverändertes „Speichern“ erhält die Beschreibung; ein bewusst geleertes Feld führt nach dem Speichern zum Platzhalter „Keine Beschreibung vorhanden.“. |
| Zurücksetzen | `resetForm` leert das Feld. „Abbrechen“ und „+ Neu“ rufen `resetForm` auf — ein Text aus einem bearbeiteten Eintrag wird nicht in einen neuen Eintrag übernommen. |
| Barrierefreiheit | Label mit `htmlFor`/`id`; das Feld ist im Accessibility-Tree als mehrzeiliges Textfeld mit zugänglichem Namen „Beschreibung“ erkennbar und per Tastatur erreichbar und füllbar (TC-INT111-10). |

### Datenformate

- Kein neuer config-Schlüssel und keine neue Spalte: Die Beschreibung liegt in
  der bereits vorhandenen Spalte `description` der Tabelle `items`.
- Keine Migration: Bestandseinträge ohne Beschreibung bleiben unverändert; die
  Detailanzeige zeigt für sie „Keine Beschreibung vorhanden.“.
- Der Anzeigewert ist der Rohtext; eine leere oder nur aus Leerzeichen
  bestehende Eingabe wird vor dem Speichern zu `null` (kein Speichern eines
  Leerstrings).

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `frontend/src/components/library/ItemsView.tsx` | State `description`; `resetForm` (leeren), `startEdit` (Vorbelegen mit `entry.description ?? ''`), `handleSubmit` (`description: description.trim() || null` im Body von POST und PATCH); Rendering des `<textarea>` als letztes Formularfeld; neuer Stil `textarea` (identisch zum Referenzmuster im Reiter „Stärken“). |
| `backend/src/items/item-nachbearbeitet-ablauf.test.ts` (neu) | Tests der Reihenfolge der Schreibvorgänge: die Schreibkette führt die Vorgänge in der Reihenfolge aus und läuft nach einem Fehler weiter; ein Speichern während eines laufenden Haken-Vorgangs übernimmt das Flag (die Markierung kehrt nicht wieder); ein Haken nach dem Speichern überschreibt die gespeicherte Formularänderung nicht; das Flag beim Speichern berücksichtigt alle drei Quellen; ein fehlgeschlagener Haken-Vorgang meldet den Zustand und überschreibt nichts. In `backend/package.json` in der Testliste ergänzt. |
| `backend/src/routes/library.ts` | Unverändert: die generische Bibliotheksroute übernimmt `description` bereits bei POST (`body.description ?? null`) und bei PATCH über den Body-Spread. |
| `backend/src/db/schema.ts` | Unverändert: die Spalte `description` existiert bereits. |
| `backend/src/routes/library-items-test-child.ts` | Erweitert um die INT-000111-Blöcke: POST mit mehrzeiliger Beschreibung, POST ohne Beschreibung (`null`), PATCH mit Aktualisierung (config bleibt erhalten), PATCH mit bewusst geleerter Beschreibung (`null`) sowie das Aufräumen der synthetischen Testdaten. |

### Datenfluss

1. Formular öffnen (`+ Neu` oder „Bearbeiten“) → `startEdit` setzt `description`
   auf den gespeicherten Text bzw. auf `''`.
2. Eingabe → der State `description` wird kontrolliert aktualisiert; der
   `<textarea>` ist an diesen State gebunden.
3. Speichern („Erstellen“/„Speichern“) → der Body enthält
   `{ name, config, description: description.trim() || null }`; POST bzw. PATCH
   über `/api/library/items`.
4. Detailbereich → `entry.description` wird angezeigt, sonst der Platzhalter
   „Keine Beschreibung vorhanden.“.
5. „Abbrechen“ oder „+ Neu“ → `resetForm` leert das Feld und schließt das
   Formular; es wird nichts gespeichert.

### Validierung

- Die Beschreibung ist optional und wird nicht validiert; es gibt keine
  Zeichenbegrenzung. Leerer oder nur aus Leerzeichen bestehender Inhalt wird
  getrimmt und als `null` gespeichert.
- Die bestehenden Pflichtprüfungen bleiben unverändert und greifen weiterhin
  in der Reihenfolge Name → Kategorie → Waffenart; sie beziehen sich nie auf
  die Beschreibung (TC-INT111-07).
- Eine serverseitige Pflichtprüfung gibt es nicht und ist auch nicht vorgesehen.

### Fehlerverhalten

- Speichern ohne Beschreibung: kein Fehler, kein Hinweis; der Eintrag wird
  angelegt bzw. gespeichert, der Detailbereich zeigt „Keine Beschreibung
  vorhanden.“ (TC-INT111-03, TC-INT111-11).
- Bewusst geleertes Feld beim Bearbeiten: Speichern ohne Fehlermeldung; danach
  zeigt der Detailbereich den Platzhalter (TC-INT111-05).
- „Abbrechen“ bzw. „+ Neu“: es wird nichts gespeichert und kein Text in den
  nächsten Eintrag übernommen (TC-INT111-06).
- Unverändert bleiben die bestehenden Fehlerpfade („Bitte einen Namen
  eingeben.“, „Bitte zuerst eine Kategorie wählen.“, „Bitte eine Waffenart
  wählen.“, „Bibliotheksdaten konnten nicht geladen werden“).

### Persistenz

- Keine Migration, keine neue Route, keine Änderung am Datenmodell: Die
  Beschreibung nutzt die bestehende Spalte `description` der Tabelle `items`.
- Der Bestand (Heiltrank, Ration, Seil, Katchingi) bleibt unverändert
  sichtbar und bearbeitbar; Einträge ohne Beschreibung zeigen im Detailbereich
  den Platzhalter (TC-INT111-09).

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; die Items-Pflege
  läuft unverändert über die bestehenden generischen Bibliotheksrouten
  (inklusive Referenzschutz beim Löschen).
- Der Text wird als reiner Anzeigetext gespeichert; er wird nicht interpretiert
  und fließt in keine Berechnung ein.
- Keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- Projektprüfungen laut Profil: `npm test`,
  `npm run typecheck --workspace=backend` und `npm run build --workspace=frontend`
  — grün (automatisierte Tests grün seit 26.12.2026 15:47 UTC,
  `automatedTestsGreenAt` des Tickets).
- `backend/src/routes/library-items-test-child.ts`: neue INT-000111-Blöcke —
  POST mit mehrzeiliger Beschreibung (inkl. Zeilenumbruch, auch beim
  Nachladen), POST ohne Beschreibung (`null`), PATCH mit Aktualisierung
  (config bleibt erhalten), PATCH mit bewusst geleerter Beschreibung (`null`,
  config erhalten); die synthetischen Testeinträge werden im Cleanup entfernt.
- Review INT-000111 (PR #69): APPROVED ohne Findings — geprüft wurden
  Mehrzeiligkeit und Position als letztes Formularfeld, die Optionalität, das
  Senden und Leeren der Beschreibung bei POST und PATCH, das Vorbelegen beim
  Bearbeiten, das Zurücksetzen, die unveränderte Listenkarten-/Detailanzeige,
  die Barrierefreiheit sowie die Unverändertheit von Kategorie, Waffenart,
  Parametern, Attributen, Mindestattributen und Merkmalen.
- Manuelle QA am 26.12.2026 auf der QA-Instanz http://100.94.36.2:3000
  (QA-Commit `3354b5fff9a415a066fa85f3fd17ed1220421700`; nur synthetische Daten
  mit Präfix „QA-“; alle Testitems danach vollständig entfernt, der Bestand ist
  unverändert) — **11 von 11 PASSED**: TC-INT111-01 Feld in allen fünf
  Kategorien an letzter Position vor den Schaltflächen (bei den Waffen-, Schild-
  und Rüstungs-Kategorien unter „Merkmale“, bei „Gegenstand“ unter „Komplexität“),
  mehrzeilig und ohne Pflichtkennzeichnung; TC-INT111-02 Anlegen mit
  Beschreibung (Anzeige vollständig mit Zeilenumbruch, Listenkarte unverändert);
  TC-INT111-03 Anlegen ohne Beschreibung ohne Fehlermeldung;
  TC-INT111-04 Bearbeiten mit Vorbelegung, Änderung und Erhalt beim
  unveränderten Speichern; TC-INT111-05 bewusst geleertes Feld ohne
  Fehlermeldung und mit Platzhalter; TC-INT111-06 „Abbrechen“ und „+ Neu“ leeren
  das Feld und speichern nichts; TC-INT111-07 keine beschreibungsbezogene
  Pflichtmeldung; TC-INT111-08 Anlegen einer Fernkampfwaffe mit Beschreibung
  (Karte unverändert, Detail mit „Waffenart: …“ und Beschreibung);
  TC-INT111-09 Bestandseinträge unverändert (Katchingi, Heiltrank;
  Gruppenzähler wieder 4 Items); TC-INT111-10 Bedienung per Tastatur
  (Eingabe, Tab zu „Abbrechen“/„Erstellen“, Enter aktiviert „Erstellen“);
  TC-INT111-11 reine Leerzeichen-Eingabe wird nicht gespeichert (Platzhalter
  im Detailbereich).
- Eine Frontend-Unit-Test-Infrastruktur existiert im Projekt nicht — die
  UI-Abnahme erfolgte über die Ticket-Testfälle TC-INT111-01 bis
  TC-INT111-11.


## Bibliothek → Items: Import aus Datei (INT-000112 / SF-000033)

Ziel-Ticket INT-000112 (SF-000033, Auftraggeber-Anforderung vom 28.12.2026):
Im Reiter Bibliothek → Items wird eine Textdatei (`.txt`/`.md`) mit
Gegenstands-Blöcken eingelesen; jeder Block wird ein eigener Bibliothekseintrag.
Nach dem Import zeigt eine Ergebniszeile „Import: X importiert, Y
übersprungen.“ und eine Meldungsliste (Name + Grund) die Einzelmeldungen; beides
ist schließbar. Umfang: `shared/src/itemImport.ts` (neu, Parser und
Importplan), `shared/src/itemKategorien.ts` (eine Lesefunktion ergänzt),
`frontend/src/components/library/ItemsView.tsx` (Button, Ablauf, Anzeige) und
der Backend-Test `backend/src/items/item-import.test.ts` (neu) sowie die
Dokumentation; keine neue Route, keine Migration, keine Änderung am
Datenmodell. Stand: 28.12.2026. Dokumentiert ist ausschließlich das
implementierte und QA-geprüfte Verhalten (PR #71, Rework-Zyklus 2: zwei
Vorreview-Runden mit je zwei Befunden, alle vier behoben; Re-Review
APPROVED ohne Findings, gemergt 28.12.2026 17:24 UTC; automatisierte Tests
grün seit 28.12.2026 17:22 UTC (`automatedTestsGreenAt` des Tickets);
QA-Testfälle TC-SF33-01 bis TC-SF33-15 am 28.12.2026 auf QA-Commit
`509f40c5d2d8dbb893c0d4696c9915b1dff8739e` **15 von 15 PASSED**).
Anwendersicht: [`anwenderhandbuch.md`](anwenderhandbuch.md).

Nicht im Umfang: die farbliche Markierung unvollständiger Einträge und der
Haken „Nachbearbeitet“ (eigenes internes Ticket). Der Import setzt keine
Markierungs- oder „Nachbearbeitet“-Flags.

**Stand INT-000115 (01.01.2027):** Markdown-Fettmarker `**` werden vor der
Block-Erkennung und der Feldzuordnung aus jeder Zeile entfernt —
`**Nahkampfwaffe**` beginnt nun einen Block und `**Name:** Khopesh` ergibt
Label und Wert wie ohne Fettmarkierung. Zusätzlich gilt Annahme A2: Ein
allein stehendes „–“ oder "-" in einem wörtlichen Parameterfeld bedeutet
„keine Angabe“ (Feld bleibt leer, keine Meldung; „Komplexität: –“ behält die
Unbekannt-Meldung). Details und QA-Belege: Abschnitt „Bibliothek → Items:
Import toleriert Markdown-Fettformatierung (INT-000115)“ unten.

### Verhalten

| Bereich | Umsetzung |
|---|---|
| Auslöser | Im Kopfbereich des Reiters „Items“ steht links vor „Bearbeiten“ eine `<label>`-Beschriftung „Datei importieren“ mit verstecktem `<input type="file" accept=".txt,.md">` — identisch zum Referenzmuster im Reiter „Stärken“. Während des Laufs zeigt die Beschriftung „Importiere...“ und das Input ist `disabled`. Für die Bedienbarkeit über den Accessibility Tree trägt die Beschriftung zusätzlich `role="button"`, `tabIndex` und `aria-disabled`; Enter/Leertaste öffnen den Dateidialog. |
| Block-Erkennung | Eine Zeile, die getrimmt und ohne Groß-/Kleinschreibung genau einem der fünf Kategorie-Labels entspricht (`Nahkampfwaffe`, `Fernkampfwaffe`, `Schild`, `Rüstung`, `Gegenstand`), beginnt einen Block; der Block endet vor der nächsten solchen Zeile bzw. am Dateiende. Innerhalb des Blocks werden Zeilen der Form „Label: Wert“ gelesen, Leerzeilen werden ignoriert. Text vor der ersten Kopfzeile ist kein Block: Er wird nicht importiert und als eine Meldung mit Zeilenausschnitt genannt (es wird keine Kategorie erfunden). |
| Kategorie | Die Kopfzeile bestimmt die Kategorie des Eintrags (`config.kategorie`). |
| Waffenart | „Waffenkategorie: …“ füllt `config.waffenart` mit dem stabilen Schlüssel der Waffenart der Kategorie. Ist die Waffenart in der Kategorie ungültig, bleibt das Feld leer und es gibt eine Meldung; fehlt die Zeile bei einer Waffe, bleibt die Waffenart ebenfalls leer (mit Meldung). |
| Parameter | Je Kategorie genau die Felder aus `itemParameterFelder()`: Nahkampfwaffe (Preis, Last, Härte, Komplexität, Schaden, Waffengeschwindigkeit), Fernkampfwaffe zusätzlich Reichweite, Schild (Preis, Last, Härte, Komplexität, Verteidigung, Behinderung, Tick-Zuschlag), Rüstung zusätzlich Schadensreduktion, Gegenstand (Preis, Last, Härte, Komplexität). Die Werte werden wörtlich als Text übernommen („6 L“ bleibt „6 L“). Ein Label, das nicht zur Kategorie gehört, wird gemeldet und nicht gespeichert. |
| Komplexität | „Komplexität: U/G/F/M“ sowie die ausgeschriebenen Stufen werden auf den Stufenschlüssel abgebildet (`ungelernt`, `geselle`, `fachmann`, `meister`); alles andere bleibt leer und wird gemeldet. „Anleitung“ kommt im Format nicht vor und wird nicht gesetzt. |
| Attribute | „Attribute: …“ wird an „+“/„,“ getrennt. „BEW“ → `GEW`, „STÄ“ → `KRA`, die zehn App-Kürzel bleiben unverändert; unbekannte Kürzel werden gemeldet und nicht übernommen. Von mehr als zwei gültigen Angaben werden die ersten zwei übernommen, die weiteren werden gemeldet. Das Attribut-Panel existiert nur bei den beiden Waffenkategorien. |
| Mindestattribute | „Mindestattribute: BEW 2, STÄ 3“ wird als Record `Kürzel → Wert` gespeichert (max. 2 aktiv, ebenfalls gemeldet, wenn mehr angegeben sind). Das Panel existiert für alle Kategorien außer „Gegenstand“. |
| Merkmale | „Merkmale: Scharf 2“ → `merkmale: [„Scharf“]`, `merkmalStufen: { Scharf: „II“ }` (Ziffer 1–5 → römische Ziffer). „–“, „-“ und ein leerer Wert bedeuten „keine Merkmale“. Ein Merkmalsname, den es in der Kategorie nicht gibt, wird gemeldet und nicht angelegt; eine ungültige Stufe wird gemeldet und das Merkmal ohne Stufe angelegt; eine Stufe bei einem Merkmal ohne Stufenfeld wird verworfen und gemeldet. Namensprüfung: Der **vollständige** Eintrag wird zuerst gegen die Merkmalsnamen der Kategorie geprüft (Merkmalsnamen können Leerzeichen enthalten, z. B. „Lange Waffe“ bei der Nahkampfwaffe). Nur wenn der gesamte Eintrag nicht passt, wird ein abschließender Stufen-Token abgetrennt und der Rest erneut geprüft („Lange Waffe“ → Merkmal ohne Stufe; „Scharf 2“ → Merkmal „Scharf“ mit Stufe II). |
| Name | Der Name wird getrimmt; hochgestellte Ziffern werden entfernt („Khopesh⁵“ → „Khopesh“). Ein Block ohne „Name:“ wird trotzdem angelegt (leerer Name) und in der Meldungsliste vermerkt. |
| Verfügbarkeit/Beschreibung | Beide bleiben leer — sie kommen im Dateiformat nicht vor (`description: null`). |
| Duplikate | Übersprungen wird ausschließlich, wenn der Name (getrimmt, ohne Groß-/Kleinschreibung) bereits in der Bibliothek existiert; der Zähler „übersprungen“ und eine Meldung „übersprungen: Name existiert bereits“ nennen das. Leere Namen nehmen nicht an der Duplikaterkennung teil. Ein Name, der innerhalb desselben Laufs bereits behandelt wurde, wird weder angelegt noch gezählt (es entsteht keine Dublette), aber gemeldet. Die Menge der bekannten Namen stammt aus dem frisch geladenen Serverstand (`load()` schreibt die Namen der Serverantwort in `importBekannteNamenRef`) zuzüglich der im laufenden Import bereits angelegten Namen; das Neuladen der Liste wird abgewartet, bevor der Import-Button wieder freigegeben wird. So erkennt auch ein unmittelbar folgender Lauf die zuvor angelegten Namen und erzeugt keine Dubletten (Abnahmekriterium 4 / TC-SF33-04). |
| Anzeige | Ergebniszeile „Import: X importiert, Y übersprungen.“ (Banner) und darunter eine `<ul>`-Meldungsliste (je Meldung „Name: Grund“, ohne Name nur der Grund). Beide liegen in einem Container mit der Schließen-Schaltfläche (×); ein Klick darauf entfernt Ergebniszeile und Meldungsliste. |
| Anlegen | Je angelegtem Block ein POST an `/api/library/items` mit `{ name, description: null, config }` — `config` ist das JSON des Blocks als String (wie im Formularweg), `description` ist immer `null`. Der Client-Import analog zum Reiter „Stärken“. Der POST je Block wird über `fuehreItemImportAus` abgesichert: Ein Fehlerstatus **und** ein abgelehnter Request (Transportfehler) beenden den Lauf nicht — der Eintrag zählt nicht als importiert, wird mit Name und Grund gemeldet, und die übrigen Blöcke werden weiter verarbeitet. |

### Datenformate

- Kein neuer config-Schlüssel und keine neue Spalte: Es werden ausschließlich die
  bestehenden Schlüssel der Items verwendet (`kategorie`, `waffenart`,
  Parameterfelder, `komplexitaet`, `attribute`, `mindestattribute`,
  `merkmale`, `merkmalStufen`).
- Keine Migration: Bestandseinträge bleiben unverändert; der Import wirkt nur
  auf neu angelegte Einträge.
- Die Attribut-Anzeige im Detailbereich folgt der Speicherreihenfolge
  (`readItemAttributeKeysInSpeicherReihenfolge`), damit die importierte
  Reihenfolge der Datei erhalten bleibt („BEW+INT“ → „GEW, INT“). Das
  Formular liest weiterhin über `readItemAttributeKeys` (kanonische
  Reihenfolge) — die Max-2-Grenze und die unbekannten Kürzel bleiben
  unverändert.

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `shared/src/itemImport.ts` (neu) | `parseItemImport(text)` — reine Funktion: zerlegt die Datei in Blöcke, ordnet die Felder zu und liefert je Block `kategorie`, `name`, `config` und `meldungen`; `planItemImport(ergebnis, vorhandeneNamen)` — Importplan (importieren / überspringen / Dublette im Lauf); `fuehreItemImportAus(plan, speichern)` — führt den Plan aus und kapselt je Block den Speichervorgang (Fehlerstatus oder abgelehnter Request → Meldung, Lauf läuft weiter, Zähler nennen nur die tatsächlich angelegten Einträge); `itemImportNameBereinigen`, `itemImportNameSchluessel`, `itemImportKategorieVonZeile` — Hilfsfunktionen; `ITEM_IMPORT_UEBERSPRUNGEN_GRUND`, `ITEM_IMPORT_SPEICHERN_FEHLGESCHLAGEN` — Meldungstexte. Die Label-Zuordnungen (Kategorie, Parameterfeld, Attribut-Aliase, Komplexitätskürzel) sind als `Map` abgelegt: Ein Objektliteral würde geerbte `Object.prototype`-Eigenschaften (z. B. „constructor“) als Treffer liefern und eine solche Zeile fälschlich als Kategorie-Kopfzeile werten. |
| `shared/src/itemKategorien.ts` | Ergänzt um `readItemAttributeKeysInSpeicherReihenfolge` (Anzeigereihenfolge der Attribute in der Speicherreihenfolge). |
| `shared/src/index.ts` | Export des neuen Moduls. |
| `frontend/src/components/library/ItemsView.tsx` | State `importing` und `importResult`; `handleImport` (Datei lesen, parsen, planen, je Block POST über `fuehreItemImportAus`, Meldungen sammeln, Liste neu laden — `await load()`, bevor der Button wieder freigegeben wird); `importBekannteNamenRef` (Serverstand plus in den Läufen angelegte Namen als Grundlage der Dublettenprüfung); Beschriftung „Datei importieren“ im Kopfbereich; Banner mit Ergebniszeile und Meldungsliste samt Schließen-Schaltfläche; Anzeige der Attribute in Speicherreihenfolge im Detailbereich. |
| `backend/src/routes/library.ts` | Unverändert: die generische Bibliotheksroute legt die Einträge an (`name`, `description`, `config`). |
| `backend/src/items/item-import.test.ts` (neu) | Parser-, Zuordnungs- und Lauftests (19 Testfälle, u. a. geerbte `Object.prototype`-Zeilen und ein fehlgeschlagener POST je Block); in `backend/package.json` in der Testliste ergänzt. |

### Datenfluss

1. Klick auf „Datei importieren“ → der Dateidialog des Browsers öffnet sich.
2. Auswahl der Datei → `handleImport` liest sie als UTF-8 (`file.text()`),
   parst sie (`parseItemImport`) und erstellt den Plan (`planItemImport` mit
   den Namen der aktuell geladenen Bibliothekseinträge — dem Serverstand aus
   `importBekannteNamenRef` zuzüglich der im laufenden Import bereits
   angelegten Namen).
3. Je Block aus `plan.importieren` ein POST an `/api/library/items` mit dem
   config-JSON des Blocks; der Aufruf läuft über `fuehreItemImportAus`, das
   jeden Block einzeln kapselt — ein fehlgeschlagener POST (Fehlerstatus
   oder abgelehnter Request) wird gemeldet und beendet den Lauf nicht;
   erfolgreiche POSTs zählen als importiert; danach wird die Liste neu
   geladen (`await load()` — der Button bleibt bis dahin deaktiviert).
4. Ergebniszeile und Meldungsliste werden aus dem Lauf gespeist (erfolgreiche
   Importe, Skips, Dubletten im Lauf, Feldmeldungen der importierten Blöcke
   und Meldungen ohne Blockbezug).
5. Schließen-Schaltfläche (×) → `setImportResult(null)` entfernt Ergebniszeile
   und Meldungsliste.

### Validierung

- Der Parser bricht nie ab: Unbekannte Labels, unbekannte Attribut-Kürzel,
  ungültige Komplexitäten, ungültige Waffenarten, unbekannte Merkmale und
  ungültige Stufen werden gemeldet und nicht übernommen; der Eintrag wird
  trotzdem angelegt.
- Pflichtprüfungen des Formulars (Name, Kategorie, Waffenart) bleiben
  unverändert wirksam: Der Import umgeht das Formular nicht, er legt Einträge
  direkt an; die Pflicht „Waffenart“ gilt für das Formular, ein importierter
  Waffenblock ohne Waffenart wird mit leerem Feld angelegt und gemeldet.
- Es gibt keine serverseitige Importroute und keine serverseitige
  Validierung des Dateiformats — der Import ist eine reine
  Client-Funktion der Bibliothek.
- Die Kategorie- und Feldzuordnung ist strikt: Nur die fünf Kategorie-Labels
  beginnen einen Block, nur die Labels der jeweiligen Kategorie werden
  übernommen. Geerbte `Object.prototype`-Eigenschaften (z. B. eine Zeile
  „constructor“) gelten nicht als Kategorie-Label und nicht als Feld.

### Fehlerverhalten

- Fehlgeschlagener POST (Fehlerstatus **oder** abgelehnter Request/Transportfehler):
  Der Eintrag zählt nicht als importiert, der Lauf läuft weiter, der Grund
  wird gemeldet. Die Ergebniszeile nennt die tatsächlich angelegten Einträge.
- Leere Datei: „Import: 0 importiert, 0 übersprungen.“ plus eine Meldung
  („Die Datei enthält keine Gegenstände …“); es entsteht kein Eintrag.
- Datei ohne Kategorie-Zeile: „Import: 0 importiert, 0 übersprungen.“ plus
  eine Meldung, die den nicht als Block erkannten Text nennt; es wird keine
  Kategorie erfunden.
- Unerwarteter Fehler im Lauf: Das Banner zeigt „Import: 0 importiert, 0
  übersprungen.“ mit der Meldung „Der Import ist fehlgeschlagen.“; in der
  Konsole wird der Fehler protokolliert.

### Persistenz

- Keine Migration, keine neue Route, keine Änderung am Datenmodell: Die
  Einträge werden über die bestehenden generischen Bibliotheksrouten
  angelegt; der Bestand (Katchingi, Heiltrank, Ration, Seil) bleibt
  unverändert.

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; der Import nutzt
  die bestehende Route POST `/api/library/items`.
- Die Datei wird nur im Browser gelesen und nicht an den Server übertragen;
  übertragen werden ausschließlich Name, Beschreibung (immer `null`) und das
  config-JSON.
- Keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- Projektprüfungen laut Profil: `npm test`, `npm run typecheck --workspace=backend`
  und `npm run build --workspace=frontend` — grün (automatisierte Tests grün
  seit 28.12.2026 17:22 UTC, `automatedTestsGreenAt` des Tickets).
- `backend/src/items/item-import.test.ts` (19 Testfälle): die drei Beispielblöcke aus
  SF-000033 (Kategorie, Name ohne hochgestellte Ziffer, Waffenart, Parameter
  wörtlich, Komplexität „Geselle“, Attribute GEW/KRA bzw. INT/KRA bzw. GEW/INT,
  Mindestattribute, Merkmal „Scharf II“ nur beim Khopesh), unbekanntes
  Attribut-Kürzel, mehr als zwei Attribute/Mindestattribute, ungültige und
  ausgeschriebene Komplexität, unbekanntes Merkmal und ungültige Stufe, Block
  ohne Name, Waffenblock ohne/mit ungültiger Waffenkategorie, die vier
  übrigen Kategorien, Label einer fremden Kategorie, Duplikate (Bestand und
  innerhalb des Laufs), leere Namen, leere Datei und Datei ohne Kopfzeile,
  Entfernen hochgestellter Ziffern sowie Merkmale mit Leerzeichen im Namen
  („Lange Waffe“ mit und ohne Stufeangabe).
- Review INT-000112 (PR #71, Rework-Zyklus 2): zwei Vorreview-Runden mit je
  zwei Befunden, alle vier behoben und testseitig abgedeckt — der Merkmals-Parser
  prüft den vollständigen Eintrag zuerst gegen die Merkmalsnamen der Kategorie
  („Lange Waffe“ mit und ohne Stufe), die Label-Zuordnungen liegen als `Map`
  vor (eine Zeile „constructor“ ist weder Kategorie-Kopfzeile noch Feld), der
  Importlauf ist je Block gegen Transportfehler abgesichert (ein fehlgeschlagener
  POST wird gemeldet, der Lauf läuft weiter, die Ergebniszeile nennt nur die
  tatsächlich angelegten Einträge), und die Duplikaterkennung stützt sich auf
  den frisch geladenen Serverstand plus die im Lauf angelegten Namen
  (`await load()`, bevor der Import wieder freigegeben wird). Das Re-Review
  war APPROVED ohne Findings.
- Manuelle QA am 28.12.2026 auf der QA-Instanz http://100.94.36.2:3000
  (QA-Commit `509f40c5d2d8dbb893c0d4696c9915b1dff8739e`; nur synthetische
  Testdaten, alle Testeinträge anschließend wieder entfernt; der Bestand ist
  unverändert bei 4 Items: Katchingi, Heiltrank, Ration, Seil) — **15 von 15
  PASSED**: TC-SF33-01 Button „Datei importieren“ links vor „Bearbeiten“ im
  Stil des Reiters „Stärken“ (im Accessibility Tree als `button` mit
  `cursor=pointer`); TC-SF33-02 die drei SF-000033-Blöcke werden als „Khopesh“,
  „Krummdolch“ und „Kurzschwert“ in „Nahkampfwaffen (3)“ angelegt (Preis/Last/
  Härte/Schaden/Waffengeschwindigkeit wörtlich, Komplexität „Geselle“,
  Attribute GEW, KRA bzw. INT, KRA bzw. GEW, INT, Mindestattribute GEW 2,
  KRA 3 bzw. KRA 2 bzw. GEW 2, Merkmal „Scharf II“ nur beim Khopesh);
  TC-SF33-03 Ergebniszeile „Import: 1 importiert, 0 übersprungen.“ mit
  Meldungsliste, beides über „Importmeldungen schließen“ (×) ausblendbar, der
  Reiter bleibt bedienbar; TC-SF33-04 Doppelimport ergibt „Import: 0
  importiert, 1 übersprungen.“ mit der Meldung „übersprungen: Name existiert
  bereits“ ohne Dublette; TC-SF33-05 unbekanntes Attribut-Kürzel „QQQ“ wird
  gemeldet, das Detail zeigt „Attribute: GEW“; TC-SF33-06 mehr als zwei
  Attribute/Mindestattribute: die ersten zwei werden übernommen, „INT“ wird
  gemeldet; TC-SF33-07 ungültige Komplexität „X“ bleibt leer und wird
  gemeldet, „Fachmann“ wird gesetzt; TC-SF33-08 unbekanntes Merkmal wird nicht
  angelegt und gemeldet, die ungültige Stufe „9“ wird gemeldet und das Merkmal
  „Scharf“ ohne Stufe angelegt; TC-SF33-09 Block ohne „Name:“ wird als Eintrag
  ohne Namen angelegt und gemeldet; TC-SF33-10 Waffenblock ohne
  „Waffenkategorie:“ wird angelegt, die Waffenart bleibt leer und wird
  gemeldet; TC-SF33-11 Fernkampfwaffe (inkl. Reichweite), Schild, Rüstung und
  Gegenstand nutzen ihre eigenen Felder, beim Gegenstand gibt es keine
  Attribut-/Mindestattribute-/Merkmalszeilen; TC-SF33-12 das fremde Label
  „Reichweite“ bei einer Nahkampfwaffe wird gemeldet und nicht gespeichert;
  TC-SF33-13 leere Datei: „Import: 0 importiert, 0 übersprungen.“ mit einer
  Meldung, keine Änderung an Zähler und Gruppen, 0 Konsolenfehler;
  TC-SF33-14 Datei ohne Kategorie-Kopfzeile: kein Eintrag, keine erfundene
  Kategorie, der Text wird in der Meldungsliste genannt; TC-SF33-15 die
  Bestandseinträge Katchingi, Heiltrank, Ration und Seil bleiben unverändert.
- Eine Frontend-Unit-Test-Infrastruktur existiert im Projekt nicht — die
  UI-Abnahme erfolgte über die Ticket-Testfälle TC-SF33-01 bis TC-SF33-15
  (alle 15 PASSED).

---

## Bibliothek → Items: Markierung unvollständiger Einträge (INT-000113 / SF-000033)

Ziel-Ticket INT-000113 (SF-000033, Auftraggeber-Entscheidungen vom 28.12.2026):
Im Reiter Bibliothek → Items werden alle Einträge markiert, bei denen
mindestens ein Feld der jeweiligen Kategorie leer ist. Die Listenkarte ist
farblich hervorgehoben und trägt den sichtbaren Hinweis „unvollständig“ sowie
einen Haken „Nachbearbeitet“. Mit dem Haken gilt der Eintrag als
nachbearbeitet: Markierung und Haken verschwinden sofort und dauerhaft, die
Markierung kehrt nicht wieder (auch nicht, wenn später ein Feld geleert
wird). Umfang: `shared/src/itemVollstaendigkeit.ts` (neu — Unvollständigkeits-
regel und Flag „Nachbearbeitet“), `shared/src/itemFormular.ts` (neu — der
config-Aufbau aus dem Formularzustand als reine Funktion),
`shared/src/itemNachbearbeitetAblauf.ts` (neu — Reihenfolge der Schreibvorgänge
und das Setzen des Hakens als reine Funktion), `shared/src/index.ts`
(Exporte), `frontend/src/components/library/ItemsView.tsx` (Kartenstruktur,
Markierung, Haken, Flag-Übernahme beim Speichern), `frontend/src/theme.ts`
(Theme-Variablen für die Hervorhebung) und die Backend-Tests
`backend/src/items/item-vollstaendigkeit.test.ts` sowie
`backend/src/items/item-nachbearbeitet-ablauf.test.ts` (neu) sowie die Dokumentation;
keine neue Route, keine Migration, keine Änderung am Datenmodell. Stand:
01.01.2027 (PR #73 gemergt am 01.01.2027; QA-Abnahme abgeschlossen, alle
Ticket-Testfälle bestanden). Anwendersicht:
[`anwenderhandbuch.md`](anwenderhandbuch.md).

### Verhalten

| Bereich | Umsetzung |
|---|---|
| Unvollständigkeitsregel | Ein Eintrag ist unvollständig, wenn mindestens eines der Felder seiner Kategorie leer ist: Name (leer oder nur Leerzeichen), Waffenart (nur Nah-/Fernkampfwaffe; ohne gültige Auswahl der Kategorie), Verfügbarkeit (keine der vier Stufen), jedes Parameterfeld der Kategorie nach `itemParameterFelder()` (Preis, Last, Härte, Komplexität, Schaden, Waffengeschwindigkeit, Reichweite, Verteidigung, Schadensreduktion, Behinderung, Tick-Zuschlag — je Kategorie nur die dort angebotenen: Schild = Preis, Last, Härte, Komplexität, Verteidigung, Behinderung, Tick-Zuschlag; Rüstung zusätzlich Schadensreduktion), Attribute-Panel (nur Waffen: keine aktive Auswahl), Mindestattribute-Panel (alle außer „Gegenstand“: keine aktive Angabe), Merkmale-Panel (alle außer „Gegenstand“: keine Auswahl) und Beschreibung (leer/null). Nicht gezählt werden der Zusatzschalter „Anleitung“ (boolescher Schalter ohne Leerzustand) und das optionale Stufenfeld eines *-Merkmals (ausdrücklich optional). Die Regel liegt als reine Funktion `itemUnvollstaendigeFelder()`/`itemIstUnvollstaendig()` in `shared/src/itemVollstaendigkeit.ts`; sie gilt unabhängig von der Herkunft (Import oder manuell angelegt) und damit auch für bestehende Einträge. |
| Markierung | `itemZeigeUnvollstaendigHinweis()` liefert true nur für unvollständige Einträge ohne gesetztes Flag „Nachbearbeitet“. Die Listenkarte ist dann farblich hervorgehoben (Rand und Hintergrund über `--warning`/`--bg-warning`) und trägt zusätzlich den Text „unvollständig“ (`--text-warning`) — die Information steht damit nicht nur in der Farbe (Barrierefreiheit). Der Detailbereich rechts bleibt unverändert. |
| Haken „Nachbearbeitet“ | Auf derselben Karte sitzt ein eigenes `<input type="checkbox">` mit zugänglichem Namen „Nachbearbeitet“ (sichtbare Beschriftung im Label). Es liegt außerhalb der Auswahl-Schaltfläche — eine Checkbox darf nicht in einem `<button>` verschachtelt sein — und ist per Tab erreichbar und mit der Leertaste umschaltbar. Ein Klick wählt den Eintrag nicht aus (kein Auswahl-Handler im Container, der Haken liegt außerhalb der Schaltfläche). |
| Kartenstruktur | Die Karte ist jetzt ein Container (`div`, `styles.card`) mit der Auswahl-Schaltfläche (`button`, `styles.cardButton`) und der optionalen Hakenzeile. Die Auswahl-Schaltfläche bleibt ein echtes `<button>` (Rolle button, `cursor=pointer`, per Maus und Tastatur bedienbar) — auch als alleiniger Eintrag einer Gruppe (INT-000108 darf nicht regressieren). Die Optik der Karte (Rahmen, Hintergrund, Füllhöhe) liegt am Container. |
| Haken setzen | `handleNachbearbeitet()` läuft in der Schreibkette (siehe unten) und setzt per PATCH an `/api/library/items/:id` ausschließlich das Flag `nachbearbeitet: true` in den bestehenden config (alle übrigen config-Schlüssel bleiben unverändert — der config wird dabei nicht neu aufgebaut). Als Basis dient der aktuelle Serverstand des Eintrags (GET `/api/library/items/:id`, umgesetzt in `setzeNachbearbeitetHaken()`): Dadurch überschreibt der Haken keine zwischenzeitlich gespeicherten Formularänderungen. Ist der Serverstand nicht lesbar, wird der Listenstand verwendet. Der gespeicherte Stand wird lokal übernommen (`setEntries`), sodass Markierung, Hinweis und Haken sofort verschwinden. Fehlerpfad: Netzwerkfehler und Fehlerstatus werden in einem `try/catch` abgefangen und über `reportApiError` gemeldet (keine unbehandelte Promise-Rejection, keine Konsolenfehler); das Ankreuzfeld ist kontrolliert an den gespeicherten Stand gebunden (`checked={false}` — ein fehlgeschlagener Vorgang hinterlässt keinen falschen Haken) und während des laufenden Vorgangs gesperrt (`nachbearbeitetPendingId`, kein Doppelversand). Ist der gespeicherte config des Eintrags kein verwertbares JSON-Objekt (Altbestand mit ungültigem JSON), wird nichts geschrieben und der Zustand gemeldet — der Bestand bleibt unverändert (kein Datenverlust, siehe `itemNachbearbeitetSetzbar()`). Seit INT-000116 wird vor dem Speichern erneut die Vollständigkeit geprüft — nur vollständige Einträge erhalten das Flag; weiterhin unvollständige bleiben markiert (siehe Abschnitt „Haken „Nachbearbeitet“ prüft beim Setzen die Vollständigkeit“). |
| Dauerhaft | Das Flag liegt im config-JSON (`nachbearbeitet`). Ist es gesetzt, zeigt der Eintrag weder Markierung noch Haken — und zwar dauerhaft: Die Markierung wird aus den Feldern berechnet, das Flag unterdrückt sie aber ein für alle Mal. Es gibt keine Rückgabemöglichkeit. |
| Beim Speichern im Formular | Der config wird beim Speichern neu aufgebaut (`bautItemConfig()` in `shared/src/itemFormular.ts`). Dabei wird das Flag des bearbeiteten Eintrags übernommen — und zwar aus drei Quellen: dem Formularzustand (`nachbearbeitet`, beim Öffnen über `readItemNachbearbeitet()` geladen), dem aktuellen Serverstand des bearbeiteten Eintrags (GET `/api/library/items/:id`; der Listenstand dient als Ersatz, wenn der Serverstand nicht lesbar ist) und dem zuletzt gespeicherten Flag des Eintrags (`nachbearbeitetFlagRef`) — `itemNachbearbeitetFlag(standConfig, formularFlag, gespeichertesFlag)`. Die zweite und dritte Quelle sind nötig, weil der Haken auch gesetzt werden kann, während das Formular für denselben Eintrag offen ist: Das Flag gehört zum Eintrag, nicht zum Formular, und darf beim Speichern nicht verloren gehen (das Flag wird nie entfernt — die ODER-Verknüpfung der Quellen ist daher sicher). Die Markierung geht beim Speichern nicht verloren: Ein markierter Eintrag bleibt markiert, wenn er bearbeitet und gespeichert wird; die Markierung kehrt nach dem Haken auch dann nicht zurück, wenn anschließend ein Feld geleert und gespeichert wird. |

### Datenformate

- Ein neuer config-Schlüssel: `nachbearbeitet: true` (boolean). Weitere
  Schlüssel und Spalten gibt es nicht; `description` (eigenes DB-Feld) bleibt
  unverändert.
- Keine Migration: Bestandseinträge werden nicht angefasst; die Markierung
  wird aus dem vorhandenen config und der Beschreibung berechnet.

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `shared/src/itemVollstaendigkeit.ts` (neu) | `ITEM_NACHBEARBEITET_KEY`, `ITEM_UNVOLLSTAENDIG_HINWEIS`, `ITEM_NACHBEARBEITET_LABEL`; `itemUnvollstaendigeFelder(eingabe)` — die Labels der leeren Felder (Name, Waffenart, Verfügbarkeit, Parameterfelder, Attribute, Mindestattribute, Merkmale, Beschreibung); `itemIstUnvollstaendig(eingabe)`; `itemZeigeUnvollstaendigHinweis(eingabe)` — Markierung ja/nein (inklusive Flag-Prüfung); `readItemNachbearbeitet(config)` und `itemNachbearbeitetSetzen(config, flag)` — Lesen und Setzen des Flags im config-JSON (übrige Schlüssel bleiben unverändert); `itemNachbearbeitetSetzbar(config)` — kann das Flag für diesen Bestand überhaupt gespeichert werden? Ein nicht verwertbarer config-Text (ungültiges JSON, JSON-Array, JSON-String) wird NICHT überschrieben (kein Datenverlust) — dort bleibt das Flag unverändert; ein leerer Bestand (null/leer) ist unkritisch und wird gefahrlos mit dem Flag befüllt. |
| `shared/src/itemFormular.ts` (neu) | `ItemFormularZustand` und `bautItemConfig(zustand)` — der config-Aufbau aus dem Formularzustand (unverändert gegenüber INT-000105 bis INT-000111, zusätzlich das Flag „Nachbearbeitet“); `itemNachbearbeitetFlag(standConfig, formularFlag, gespeichertesFlag)` — das beim Speichern zu übernehmende Flag aus Formularzustand, aktuellem Server-/Listenstand und dem zuletzt gespeicherten Flag. Die Auslagerung macht die Regel „Markierung übersteht das Formular-Speichern“ automatisiert prüfbar. |
| `shared/src/itemNachbearbeitetAblauf.ts` (neu) | `erstelleSchreibkette()` — eine Schreibkette, die die angestoßenen Vorgänge in der Reihenfolge ausführt, in der sie angestoßen wurden (der zweite Vorgang startet erst nach dem ersten; nach einem Fehler läuft die Kette weiter); `ItemServerZugriff` — die beiden HTTP-Aufrufe des Hakens (Eintrag laden, config speichern); `setzeNachbearbeitetHaken(server, id, standConfig)` — setzt das Flag auf dem aktuellen Serverstand und speichert es (bei nicht verwertbarem config wird nichts geschrieben und der Zustand gemeldet); `itemNachbearbeitetFlagMergen()` und `itemNachbearbeitetListeAnwenden()` — die monotone Flag-Behandlung beim Nachladen der Liste (siehe Datenfluss); `itemSpeichernAusfuehren()` — wertet das Formular-Speichern aus (abgelehnter Request und HTTP-Fehlerstatus gleich behandelt, Meldung mit Status); `MELDUNG_NACHBEARBEITET` und `MELDUNG_ITEM_SPEICHERN` — die Meldungen an den Anwender. |
| `shared/src/index.ts` | Export der drei neuen Module. |
| `frontend/src/components/library/ItemsView.tsx` | State `nachbearbeitet` und `nachbearbeitetPendingId`; `startEdit` lädt das Flag (`readItemNachbearbeitet`), `resetForm` setzt es zurück (ein neuer Eintrag startet ohne Flag); `handleSubmit` baut den config über `bautItemConfig` und übernimmt das Flag aus Formularzustand, Serverstand und gemerktem Flag (`itemNachbearbeitetFlag`); `handleNachbearbeitet` (PATCH nur mit dem Flag, lokale Aktualisierung, Fehlerbehandlung, Sperre während des Laufs, Formularzustand wird für den gerade bearbeiteten Eintrag nachgeführt); Kartenstruktur (Container + Auswahl-Schaltfläche + Hakenzeile), Markierungs- und Hinweisdarstellung. Die Auswahl des Eintrags wird über `outline` angezeigt, damit die Hervorhebung „unvollständig“ auch beim ausgewählten Eintrag sichtbar bleibt. |
| `frontend/src/theme.ts` | Neue Variablen `--warning`, `--bg-warning`, `--text-warning` in `darkTheme` und `lightTheme` — die Hervorhebung ist in beiden Themes deutlich erkennbar. |
| `backend/src/items/item-vollstaendigkeit.test.ts` (neu) | Tests der Unvollständigkeitsregel je Kategorie, der ausgenommenen Angaben („Anleitung“, optionales Merkmals-Stufenfeld), des Flags „Nachbearbeitet“ und seiner Persistenz über das Formular-Speichern (auch in der Reihenfolge „Haken setzen, während das Formular offen ist, danach speichern“), sowie des Verhaltens bei nicht verwertbarem config-Bestand (kein Überschreiben, kein Datenverlust); in `backend/package.json` in der Testliste ergänzt. |
| `backend/src/routes/library.ts` | Unverändert: die generische Bibliotheksroute legt an und aktualisiert die Einträge (`name`, `description`, `config`); der PATCH übernimmt das config unverändert. |

### Datenfluss

1. Laden der Liste → je Eintrag wird die Markierung berechnet
   (`itemZeigeUnvollstaendigHinweis` aus Name, Beschreibung und config).
2. Karte mit Markierung → Hinweis „unvollständig“ in der Auswahl-Schaltfläche,
   Haken „Nachbearbeitet“ als eigenes Checkbox-Element in der Hakenzeile.
3. Klick auf den Haken → `handleNachbearbeitet` → der Vorgang läuft in der
   Schreibkette → GET des aktuellen Serverstands → PATCH mit
   `{ config: itemNachbearbeitetSetzen(serverStand, true) }` → der Server
   ersetzt den config des Eintrags → lokale Aktualisierung des Listenstands →
   die Markierung (und der Haken) verschwinden sofort.
4. Bearbeiten und Speichern → `startEdit` liest das Flag → `handleSubmit`
   läuft in der Schreibkette (wartet auf einen laufenden Haken-Vorgang) → der
   Serverstand wird gelesen → der config wird neu über `bautItemConfig`
   gebaut (mit dem Flag aus allen drei Quellen) → PATCH mit dem
   vollständigen config → die Markierung bleibt erhalten bzw. bleibt, nach dem
   Haken, dauerhaft entfernt.

**Schreibkette (Reihenfolge der Schreibvorgänge):** Haken setzen und
Speichern können gleichzeitig angestoßen werden (der Haken sitzt auf der
Karte, das Formular ist gleichzeitig offen). Ohne Serialisierung könnte der
eine Vorgang den config des anderen überschreiben — das Flag
„Nachbearbeitet“ ginge dann verloren und die Markierung kehrte dauerhaft
wieder. Die Schreibkette (`erstelleSchreibkette()` in
`shared/src/itemNachbearbeitetAblauf.ts`) führt die Vorgänge in der
Reihenfolge aus, in der sie angestoßen wurden:

- Ein **Speichern während eines laufenden Haken-Vorgangs** startet erst
  nach dessen Abschluss — der Serverstand enthält dann das Flag, das
  beim Speichern übernommen wird.
- Ein **Haken nach einem Speichern** liest den aktuellen Serverstand — die
  gespeicherte Formularänderung wird nicht überschrieben.

**Nachladen der Liste (monotone Flag-Behandlung):** Das Speichern lädt die
Liste (`load()`) am Ende desselben Kettenvorgangs — ein Listen-Schnappschuss
kann so nicht parallel zu einem Haken-Vorgang entstehen. Für alle übrigen
Nachlade-Wege (Start der Ansicht, Löschen, Import) wird der Flag-Stand
monoton angewendet (`itemNachbearbeitetListeAnwenden()` mit den gemerkten
Flags `nachbearbeitetFlagRef`): Ein bereits erfolgreich gespeichertes Flag
gilt als `serverFlag || lokalFlag` (es wird nie von `true` auf `false`
zurückgesetzt), und der config eines Eintrags mit lokal gemerktem Flag wird
um das Flag ergänzt (`itemNachbearbeitetFlagMergen()`; nicht verwertbare
Bestände werden dabei nicht umgeschrieben). Ein älterer Server-Schnappschuss
ohne Flag kann eine bereits entfernte Markierung daher nicht
wiederherstellen — nach einem Haken-Klick verschwinden Markierung und Haken
sofort und dauerhaft, auch ohne manuelles Neuladen.

### Validierung

- Die Unvollständigkeitsregel ist eine reine Funktion; sie ist je Kategorie
  automatisiert geprüft (vollständige Einträge aller fünf Kategorien, je
  fehlendes Feld, ungültige Waffenart, ungültige Verfügbarkeitsstufe, fehlende
  Komplexitätsstufe, Description leer).
- Die Pflichtprüfungen des Formulars (Name, Kategorie, Waffenart) bleiben
  unverändert; ein Eintrag ohne Namen kann weiterhin über den Import
  entstehen (Block ohne „Name:“) — er ist dann unvollständig und markiert.
- Das Flag „Nachbearbeitet“ wird nur als exakter Wert `true` gelesen
  (defensiv gegenüber Altbeständen); ein unlesbarer config-Text wird nicht
  verändert.
- Die Reihenfolge der Schreibvorgänge ist automatisiert geprüft
  (`backend/src/items/item-nachbearbeitet-ablauf.test.ts`): die Schreibkette,
  das Speichern während eines laufenden Haken-Vorgangs, der Haken nach dem
  Speichern und die drei Quellen des Flags.

### Fehlerverhalten

- Fehlgeschlagener PATCH beim Setzen des Hakens: ein API-Fehler wird gemeldet
  (`reportApiError`), der Eintrag bleibt markiert; das Ankreuzfeld zeigt danach
  keinen Haken (es ist kontrolliert an den gespeicherten Stand gebunden,
  `checked={false}`) und bleibt während eines laufenden Vorgangs gesperrt
  (kein Doppelversand).
- Fehlgeschlagenes Speichern: der Fehler wird gemeldet (`reportApiError`);
  ein abgelehnter Request und ein HTTP-Fehlerstatus werden gleich behandelt
  (`itemSpeichernAusfuehren()`), der Status erscheint in der Meldung
  (z. B. „(HTTP 500)“); es entsteht keine unbehandelte Promise-Rejection und
  kein Konsolenfehler. Das Formular bleibt mit der Eingabe offen — nur ein
  erfolgreiches Speichern schließt es (danach wird die Liste neu geladen).
- Nicht erreichbarer Server beim Setzen des Hakens: der Haken wird nicht
  gesetzt; der Bestand des Eintrags bleibt unverändert.
- Ein config ohne gültiges JSON: `itemNachbearbeitetSetzen` verändert ihn
  nicht (kein Datenverlust); die Markierung bleibt bestehen.

### Persistenz

- Keine Migration, keine neue Route, keine Änderung am Datenmodell: Das Flag
  `nachbearbeitet` liegt im bestehenden config-JSON der Items und wird über die
  bestehende Route PATCH `/api/library/items/:id` gespeichert.

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; es wird die
  bestehende generische Bibliotheksroute genutzt.
- Keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- Review PR #73: am 01.01.2027 ohne Findings abgenommen (nach drei
  Rework-Zyklen gemäß PO-Schleifenausstieg mit begrenztem Umfang auf die
  Korrekturen „Nachladen/Monotonie" und „Fehlerfall beim Speichern");
  gemergt am 01.01.2027 16:40 UTC.
- Projektprüfungen laut Profil: `npm test`, `npm run typecheck --workspace=backend`
  und `npm run build --workspace=frontend` — grün (automatisierte Tests grün
  seit 01.01.2027 16:38 UTC).
- `backend/src/items/item-vollstaendigkeit.test.ts`: die Unvollständigkeits-
  regel je Kategorie (alle fünf Kategorien vollständig → nicht unvollständig;
  fehlender Name, fehlende Verfügbarkeit, ungültige Verfügbarkeitsstufe, je
  fehlendes Parameterfeld, fehlende Komplexitätsstufe, fehlende/ungültige
  Waffenart, fehlende Attribute/Mindestattribute/Merkmale, leere Beschreibung →
  unvollständig; die Felder einer fremden Kategorie zählen nicht), die
  ausgenommenen Angaben („Anleitung“ und optionales Merkmals-Stufenfeld), das
  Flag „Nachbearbeitet“ (setzen, lesen, entfernen, übrige Schlüssel bleiben
  unverändert), die dauerhafte Unterdrückung der Markierung und die
  Persistenz über das Formular-Speichern (`bautItemConfig`).
- `backend/src/items/item-nachbearbeitet-ablauf.test.ts`: die Reihenfolge der
  Schreibvorgänge (Schreibkette, Speichern während eines laufenden
  Haken-Vorgangs, Haken nach dem Speichern, die drei Quellen des Flags,
  Fehlerpfad) sowie die PO-geforderten Zusatzfälle: Haken → Nachladen mit
  einem älteren Schnappschuss ohne Flag (die Markierung wird nicht
  wiederhergestellt), Speichern → Haken → Nachladen (das Nachladen läuft
  innerhalb des Kettenvorgangs vor dem Haken), monotone Flags-Behandlung,
  fehlgeschlagenes Speichern (abgelehnter Request und HTTP-Fehlerstatus)
  lässt das Formular offen und meldet den Fehler, erfolgreiches Speichern
  schließt es.
- Manuelle QA am 01.01.2027 auf der QA-Instanz http://100.94.36.2:3000
  (QA-Commit `6b262e40d3494fce6e5e5a9ce76cc2426e600ade`; nur synthetische
  Testdaten, alle Testeinträge anschließend wieder entfernt, der Bestand ist
  unverändert: Katchingi, Heiltrank, Ration, Seil) — **11 von 11 PASSED**:
  IT-UC-01 (Heiltrank, Ration und Seil markiert mit Text „unvollständig“ und
  Checkbox „Nachbearbeitet“, leere Felder im Detailbereich nachweisbar),
  IT-UC-02 (Katchingi unmarkiert, alle Felder gefüllt), IT-UC-03 (neuer
  Eintrag sofort markiert), IT-UC-04 (vollständig gefüllter Eintrag bleibt
  unmarkiert, Zusatzschalter „Anleitung“ nicht gesetzt), IT-UC-05 (Haken
  entfernt Markierung und Haken sofort und nach Neuladen dauerhaft),
  IT-UC-06 (Markierung übersteht Formular-Speichern und Neuladen), IT-UC-07
  (Markierung kehrt nach dem Leeren eines Feldes nach gesetztem Haken nicht
  zurück), IT-UC-08 (Haken-Klick ändert die Auswahl nicht), IT-UC-09 (Karte
  als alleiniger Gruppeneintrag per Tab/Enter bedienbar, Checkbox separat per
  Tab/Leertaste), IT-UC-10 („unvollständig“ auf den markierten Karten in
  hellem und dunklem Theme lesbar, Theme-Umschaltung funktional — die
  farbliche Deutlichkeit ist gemäß PO-Bewertungsbasis vom 01.01.2027 über
  Review-Abnahme der Theme-Variablen, grüne automatisierte Tests und
  PO-visuellen Beleg abgedeckt und die rein visuelle Endabnahme wird dem
  Auftraggeber in der Abnahmephase vorbehalten), IT-UC-11 (Meisterschaften,
  Stärken und Items rendern vollständig, Konsole ohne Fehler und Warnungen).
  Die PO-Zusatzreihenfolgen sind bestätigt: (i) Formular offen → Haken
  setzen → Speichern: die Markierung bleibt weg; (ii) Speichern → sofort
  Haken setzen: die Markierung bleibt dauerhaft weg, auch ohne Neuladen;
  (iii) Speichern mit Netzwerkabbruch bzw. HTTP-Fehlerstatus ist gemäß
  PO-Beschluss über die automatisierten Tests abgedeckt (ein Transport- oder
  HTTP-Fehler ist über reine UI-Aktionen nicht erzeugbar).
- Eine Frontend-Unit-Test-Infrastruktur existiert im Projekt nicht — die
  UI-Abnahme erfolgte über die Ticket-Testfälle IT-UC-01 bis IT-UC-11 (alle
  11 PASSED).

---

## Bibliothek → Items: Import toleriert Markdown-Fettformatierung (INT-000115 / SF-000033)

Ziel-Ticket INT-000115 (SF-000033, Auftraggeber-Meldung vom 01.01.2027): Der
Import schlug bei einer Markdown-Datei fehl, deren Kategorie-Kopfzeilen als
`**Nahkampfwaffe**` und deren Feldzeilen als `**Name:** …` bzw.
`**Waffenkategorie:** …` fett formatiert sind, je Zeile zwei nachgestellte
Leerzeichen tragen und vor der ersten Kopfzeile die Zeile „Name:
Waffenliste“ steht. Ursache (belegt durch TC-SF33-13/14 aus INT-000112): Ein
Block beginnt nur mit einer Zeile, die nach Trimmen exakt einem
Kategorie-Label entspricht — `**Nahkampfwaffe**` matchte nicht, es wurden
keine Blöcke erkannt. Umfang: ausschließlich `shared/src/itemImport.ts`
(Stripping-Hilfsfunktion, Anwendung in `parseItemImport`, „–“-Regel A2) und
der Backend-Test `backend/src/items/item-import.test.ts`; das Frontend nutzt
unverändert ausschließlich `parseItemImport` (keine zweite Parsing-Stelle);
keine Route-, Schema- oder Datenmodell-Änderung. Stand: 01.01.2027.
Dokumentiert ist ausschließlich das implementierte und QA-geprüfte Verhalten
(PR #75, Review APPROVED ohne Findings, gemergt 01.01.2027 23:18 UTC;
automatisierte Tests grün seit 01.01.2027 23:16 UTC (`automatedTestsGreenAt`
des Tickets); QA-Testfälle TC-SF33-115-01 bis TC-SF33-115-06 am 01.01.2027
auf QA-Commit `b1d7a00da1755d8e494c8e640c048a9f25b6f6a5` **6 von 6 PASSED**).
Anwendersicht: [`anwenderhandbuch.md`](anwenderhandbuch.md).

Nicht im Umfang: alle Feld- und Fehlerregeln des Imports aus INT-000112
(bleiben unverändert wirksam) und jede Interpretation weiterer
Markdown-Syntax — das Stripping beschränkt sich bewusst auf `**`-Paare
(Annahme A1); Annahme A2 („–“ als keine Angabe) ist ausdrücklich als nicht
vom Auftraggeber bestätigt markiert und in der QA sichtbar gemacht.

### Verhalten

| Bereich | Umsetzung |
|---|---|
| Fettmarker-Stripping | `itemImportFettmarkerEntfernen(zeile)` entfernt `**` global (`replace(/\*\*/g, '')`) und wird in `parseItemImport` **vor** der Block-Erkennung auf jede Zeile angewendet; die gestrippten Zeilen landen gleichermaßen in den Blockzeilen und im Vorspann. Damit sind Kategorie-Kopfzeile (`**Nahkampfwaffe**`), Label-Präfix (`**Name:** Khopesh`) und reiner Wertanteil (`**Merkmale:** **Scharf** 2` → „Scharf 2“) abgedeckt. |
| Nur `**`-Paare | Ein einzelnes `*` bleibt unverändert — „Teilbar(*)“ wird nicht verfälscht (automatisierter Test; QA TC-SF33-115-04 zitiert den Wert unverändert in der Meldung). Keine weitere Markdown-Syntax wird interpretiert (`#`, `*kursiv*`, Listenpunkte bleiben Text). |
| Nachgestellte Leerzeichen | Zwei Leerzeichen am Zeilenende (Markdown-Zeilenumbruch) sind durch das bestehende Trimming abgedeckt (INT-000112 A5); keine Sonderbehandlung. |
| Vorspann | „Name: Waffenliste“ vor der ersten Kategorie-Zeile bleibt kein Block: nicht importiert, eine Meldung mit Zeilenausschnitt („Nicht als Gegenstand erkannt (keine Kategorie-Zeile) und daher nicht importiert: …“) — QA TC-SF33-115-01/02/06. |
| „–“ als keine Angabe (A2) | `istKeineAngabeTextfeld(key, wert)` liefert `true`, wenn der Wert exakt `–` (En-Dash) oder `-` ist; angewendet ausschließlich an der generischen Parameterfeld-Zuordnung — das sind alle Parameterfelder außer `komplexitaet` (Preis, Last, Härte, Schaden, Waffengeschwindigkeit, Reichweite, Verteidigung, Schadensreduktion, Behinderung, Tick-Zuschlag; gegen `PARAMETER_FELDER` in `shared/src/itemKategorien.ts` verifiziert). Das Feld bleibt leer, es gibt **keine** Meldung. Name, Waffenkategorie, Attribute, Mindestattribute und Merkmale laufen über eigene Codezweige und sind nicht betroffen (dort gelten die bestehenden „–“-Regeln). |
| Komplexitäts-Ausnahme | `komplexitaet` ist das einzige Parameterfeld ohne wörtlichen Textwert (Stufen-Panel): „Komplexität: –“ behält die bestehende Unbekannt-Meldung (eigener Zweig vor der generischen Zuordnung; automatisierter Test). |
| Minus in Werten | Allein stehende Minuszeichen innerhalb von Werten (z. B. „1W6-1“) bleiben unverändert (automatisierter Test). |
| Unverändert | Plain-Text ohne `**` verhält sich unverändert (das Stripping ist ein No-op); alle übrigen INT-000112-Regeln (Feldzuordnung je Kategorie, unbekannte/ungültige Angaben leer + Meldung, Duplikate, Ergebniszeile, Meldungstexte) bleiben unverändert. |

### Datenformate

- Kein neuer config-Schlüssel und keine neue Spalte: Stripping und
  „–“-Regel wirken nur beim Einlesen; ein Feld mit „–“ wird gar nicht erst
  in den config geschrieben.
- Keine Migration: Bestandseinträge bleiben unverändert; der Import wirkt
  nur auf neu angelegte Einträge.

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `shared/src/itemImport.ts` | Neu: `itemImportFettmarkerEntfernen` (exportiert, globales Entfernen von `**`) — angewendet in `parseItemImport` vor Block-Erkennung und Feldzuordnung; neu: `istKeineAngabeTextfeld` (intern, `komplexitaet`-Ausnahme). Der Modul-Kommentar dokumentiert beide INT-000115-Regeln. |
| `frontend/src/components/library/ItemsView.tsx` | Unverändert: das Frontend nutzt ausschließlich `parseItemImport`; Meldungs- und Ergebnisanzeige unverändert. |
| `backend/src/items/item-import.test.ts` | Sechs neue automatisierte Tests (siehe „Prüfungen“); die bestehenden INT-000112-Tests bleiben unverändert grün. |

### Datenfluss

1. Datei lesen → `parseItemImport`: je Zeile zuerst
   `itemImportFettmarkerEntfernen`, dann Block-Erkennung
   (`itemImportKategorieVonZeile`) bzw. Ablage in Blockzeilen/Vorspann.
2. `**Nahkampfwaffe**` wird wie `Nahkampfwaffe` als Kopfzeile erkannt;
   `**Name:** Dornenhandschuh` wird wie `Name: Dornenhandschuh` zugeordnet.
3. Parameterfelder: vor dem Schreiben in den config prüft
   `istKeineAngabeTextfeld` — bei „–“/“-“ entfällt das Feld (ohne Meldung),
   sonst gilt die bestehende Zuordnung.
4. Plan und Lauf (`planItemImport`, `fuehreItemImportAus`) sind unverändert;
   Duplikaterkennung, Ergebniszeile und Meldungsliste arbeiten wie zuvor
   (QA TC-SF33-115-05: Zweitimport derselben Markdown-Datei → „0 importiert,
   6 übersprungen.“, keine Dubletten).

### Validierung

- Der Parser bricht weiterhin nie ab; das Stripping verändert keine
  Meldungstexte (das einzelne `*` im zitierten Wert bleibt erhalten — QA
  TC-SF33-115-04: keine Meldung mit verfälschtem Zitat).
- Es gibt keine serverseitige Importroute und keine serverseitige
  Validierung des Dateiformats — unverändert reine Client-Funktion.

### Fehlerverhalten

- Vorspann ohne Kategorie-Label (z. B. „Name: Waffenliste“) erzeugt
  weiterhin genau eine Meldung mit gekürztem Zeilenausschnitt.
- „Komplexität: –“ → bestehende Unbekannt-Meldung („Komplexität „–“ ist
  unbekannt — das Feld bleibt leer.“).
- Alle übrigen Fehlerpfade (fehlgeschlagener POST, leere Datei, Datei ohne
  Kategorie-Zeile) bleiben unverändert (QA TC-SF33-115-06 für die Datei
  ohne Kategorie-Zeile).

### Persistenz

- Keine Migration, keine neue Route, keine Änderung am Datenmodell; der
  Bestand (Katchingi, Heiltrank, Ration, Seil) bleibt unverändert (je
  QA-Fall geprüft).

### Sicherheitsgrenzen

- Reiner Parser im Browser: keine neuen Endpunkte und keine neuen
  Berechtigungswege; übertragen werden wie zuvor ausschließlich Name,
  Beschreibung (`null`) und das config-JSON über POST `/api/library/items`.
- Keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- Projektprüfungen laut Profil: automatisierte Tests grün seit 01.01.2027
  23:16 UTC (`automatedTestsGreenAt` des Tickets); laut Arbeitsauftrag
  (AK 8) sind `npm test`, `npm run typecheck --workspace=backend` und
  `npm run build --workspace=frontend` grün.
- `backend/src/items/item-import.test.ts`: sechs neue automatisierte Tests —
  Fettformatierung in der Kopfzeile, im Label-Präfix, in gemischten Werten,
  Erhalt des einzelnen `*` („Teilbar(*)“, „*kursiv*“), A2 („–“ und „-“),
  Werte mit Minuszeichen („1W6-1“) und die Komplexitäts-Ausnahme. Die
  bestehenden INT-000112-Tests bleiben unverändert.
- Review INT-000115 (PR #75): APPROVED ohne Findings (01.01.2027) — geprüft
  wurden die Anwendung des Strippings vor Block-Erkennung und Feldzuordnung,
  die Beschränkung auf `**`-Paare, die A2-Grenze gegen `PARAMETER_FELDER`,
  die Unverändertheit der übrigen Zweige (u. a. „Komplexität: –“), die
  Regressionsfreiheit für Plain-Text und die Frontend-Nutzung von
  `parseItemImport` als einzige Parsing-Stelle; gemergt am 01.01.2027
  23:18 UTC.
- Manuelle QA am 01.01.2027 auf der QA-Instanz http://100.94.36.2:3000
  (QA-Commit `b1d7a00da1755d8e494c8e640c048a9f25b6f6a5`; nur synthetische
  Testdaten „QA-*“, alle Testeinträge je Fall wieder entfernt, Bestand
  unverändert bei 4 Items: Katchingi, Heiltrank, Ration, Seil, Konsole je
  Fall ohne Fehler) — **6 von 6 PASSED**: TC-SF33-115-01 Markdown-Datei mit
  `**`-Fettmarkierung und Vorzeile „Name: Waffenliste“ (6 Blöcke): „Import:
  6 importiert, 0 übersprungen.“, Meldungsliste mit Vorzeilen-Meldung,
  „Parierwaffe“-Stufe 0 verworfen, Komplexität „A“ unbekannt, „Handgemenge“
  ungültig und unbekanntes Merkmal „Teilbar(*)“; keine Meldung zum Block mit
  „Preis: –“/„Härte: –“; alle sechs Einträge „unvollständig“, Zähler 4 →
  10 Items; TC-SF33-115-02 Detailprüfung (Name ohne „⁵“, Preis 6 L,
  Komplexität „Geselle“, Attribute GEW/KRA, „Scharf II“; Block mit „–“:
  keine Preis-/Härte-Zeile, keine Komplexitäts- und keine Merkmalsangabe);
  TC-SF33-115-03 Plain-Text-Regression ohne `**` (3 Blöcke) unverändert
  korrekt; TC-SF33-115-04 einzelnes `*` bleibt erhalten, „**Scharf** 2“ →
  Merkmal „Scharf II“; TC-SF33-115-05 Zweitimport: „Import: 0 importiert,
  6 übersprungen.“ mit je „übersprungen: Name existiert bereits“, keine
  Dubletten; TC-SF33-115-06 Datei ohne Kategorie-Zeile: „0 importiert,
  0 übersprungen.“ mit Vorspann-Meldung, kein Eintrag.

---

## Bibliothek → Items: Haken „Nachbearbeitet“ prüft beim Setzen die Vollständigkeit (INT-000116 / SF-000033)

Ziel-Ticket INT-000116 (SF-000033, Auftraggeber-Rückmeldung vom 01.01.2027):
Der Haken „Nachbearbeitet“ auf den markierten Karten des Reiters
Bibliothek → Items prüft beim Setzen erneut die Vollständigkeit des Eintrags —
mit exakt der INT-000113-Unvollständigkeitsregel. Ist der Eintrag zum
Zeitpunkt des Klicks vollständig, wird das Flag wie bisher gespeichert
(Markierung und Haken verschwinden sofort und dauerhaft); ist er weiterhin
unvollständig, wird **kein** Flag gespeichert — der Eintrag bleibt bzw. ist
sofort wieder als unvollständig geflaggt (Hinweis, Hervorhebung und das
unausgewählte Ankreuzfeld bleiben sichtbar, auch nach dem Neuladen). Der
Haken-Klick ändert die Kartenauswahl nicht; Karte und Ankreuzfeld bleiben per
Maus und Tastatur bedienbar. Außerdem bleibt eine bestehende Markierung über
ein Formular-Speichern hinweg bestehen: Wird ein markierter Eintrag im
Formular vervollständigt und gespeichert, bleiben Hinweis, Hervorhebung und
Haken sichtbar, bis der Haken gesetzt wird. Umfang:
`shared/src/itemNachbearbeitetAblauf.ts` (`pruefeUndSetzeNachbearbeitetHaken()`,
`NachbearbeitetPruefStand`, `MELDUNG_NACHBEARBEITET_UNVOLLSTAENDIG`,
`unvollstaendig`-Feld am Ergebnis, erweiterte `ItemServerZugriff.ladeEintrag`),
`frontend/src/components/library/ItemsView.tsx` (Haken-Vorgang, gemerkte
Markierungen, Rückmeldung auf der Karte) und
`backend/src/items/item-nachbearbeitet-ablauf.test.ts` (fünf neue Tests) sowie
die Dokumentation; keine neue Route, keine Migration, keine Änderung am
Datenmodell. Stand: 02.01.2027. Dokumentiert ist ausschließlich das
implementierte und QA-geprüfte Verhalten (PR #77, eine Nachbesserungsrunde
nach Review-Finding — die Autorität gelieferter Serverwerte bei der
Vollständigkeitsprüfung wurde sichergestellt; Re-Review APPROVED ohne
Findings, gemergt 02.01.2027 00:32 UTC; automatisierte Tests grün seit
02.01.2027 00:29 UTC (`automatedTestsGreenAt` des Tickets); QA-Testfälle
TC-INT116-01 bis TC-INT116-07 am 02.01.2027 auf QA-Commit
`20ba7d86b47a97d34cb6b57530b7a8047a945edd` **7 von 7 PASSED**).
Anwendersicht: [`anwenderhandbuch.md`](anwenderhandbuch.md),
Abschnitt „Bibliothek → Items: Markierung unvollständiger Einträge“.

### Verhalten

| Bereich | Umsetzung |
|---|---|
| Haken-Klick, unvollständiger Eintrag | `pruefeUndSetzeNachbearbeitetHaken()` lädt den aktuellen Serverstand des Eintrags (GET `/api/library/items/:id` — jetzt mit `name`, `description` und `config`) und prüft ihn mit `itemIstUnvollstaendig()` (exakt die INT-000113-Definition — jedes leere Feld der Kategorie zählt; „Anleitung“ und das optionale Stufenfeld eines *-Merkmals zählen nicht). Maßgeblich ist der Serverstand zum Zeitpunkt des Klicks: Ein gelieferter Wert zählt immer — auch explizit `null` (die Route liefert die volle Zeile, `items.description` ist nullable, ein geliefertes `null` bedeutet „Feld ist leer“). Der Listenstand dient nur als Ersatz, wenn der Serverstand ein Feld tatsächlich nicht liefert (`undefined`, z. B. Ersatz-Server) oder insgesamt nicht lesbar ist; ein geliefertes `null` wird nie durch einen (ggf. veralteten) Listenstand-Wert ersetzt. Ist der Eintrag unvollständig, wird nichts gespeichert: Das Ergebnis ist `{ ok: false, unvollstaendig: true }` mit der Meldung `MELDUNG_NACHBEARBEITET_UNVOLLSTAENDIG` („Der Eintrag ist weiterhin unvollständig — der Haken „Nachbearbeitet“ wurde nicht gespeichert“). Der Eintrag bleibt als unvollständig markiert — Hinweis „unvollständig“, farbliche Hervorhebung und das unausgewählte Ankreuzfeld bleiben sichtbar, auch nach dem Neuladen der Seite (es wurde kein Flag gespeichert, die Markierung folgt weiterhin der Regel). |
| Haken-Klick, vollständiger Eintrag | Wie bisher: Das Flag `nachbearbeitet: true` wird auf den aktuellen Serverstand gesetzt und per PATCH gespeichert (`speichereNachbearbeitetFlag()`, der gemeinsame Kern von `setzeNachbearbeitetHaken()` und `pruefeUndSetzeNachbearbeitetHaken()`); Markierung und Haken verschwinden sofort und dauerhaft — auch ein späteres Leeren von Feldern holt die Markierung nicht zurück (IT-UC-07 bleibt gültig, das Flag wird beim Formular-Speichern aus allen drei Quellen übernommen). |
| Rückmeldung auf der Karte | Nach einem abgewiesenen Haken-Klick erscheint unter der Hakenzeile die kurze, neutrale Rückmeldung (`styles.cardNachbearbeitetAbgewiesen`, `--text-secondary`, in beiden Themes lesbar) — sie ist Implementierungsdetail (Annahme A2), steht außerhalb des Labels (der zugängliche Name des Ankreuzfelds bleibt „Nachbearbeitet“) und ist keine Fehlermeldung: kein `reportApiError`, kein Konsolenfehler (Abnahmekriterium 6). Das Ankreuzfeld ist kontrolliert gebunden (`checked={false}`) und geht damit sofort wieder in den unausgewählten Zustand zurück (Annahme A1). |
| Bestehende Markierung bleibt bestehen | Ein Formular-Speichern entfernt eine bestehende Markierung nicht: Wird ein markierter Eintrag im Formular vervollständigt und gespeichert, bleiben Hinweis, Hervorhebung und Haken sichtbar, bis der Haken gesetzt wird (der Klick prüft dann die Vollständigkeit — Zweig „vollständig“ oder „unvollständig“). Umsetzung: `markiertGemerktRef` in `ItemsView` merkt die IDs der als unvollständig gesehenen Einträge (gepflegt in `load()`: Einträge, die nicht mehr existieren oder inzwischen das Flag tragen, fallen heraus; Einträge, die nach der Regel unvollständig sind, werden gemerkt). Die Karten-Markierung ist `itemZeigeUnvollstaendigHinweis(...) || (!readItemNachbearbeitet(config) && markiertGemerktRef.has(id))`. Die Merkliste ist sitzungsbezogen: Nach dem Neuladen folgt die Markierung der INT-000113-Regel — weiterhin unvollständige Einträge bleiben markiert, vervollständigte Einträge ohne gesetzten Haken sind dann nicht mehr markiert. Ein erfolgreicher Haken-Klick entfernt die ID aus der Merkliste; das gesetzte Flag unterdrückt die Markierung dauerhaft. |
| Auswahl und Bedienung | Unverändert: Der Haken liegt außerhalb der Auswahl-Schaltfläche (keine Auswahl-Änderung), ist per Tab erreichbar und mit der Leertaste umschaltbar; der alleinige Eintrag einer Gruppe bleibt eine klickbare Schaltfläche (INT-000108); die Sperre während eines laufenden Vorgangs (`nachbearbeitetPendingId`, kein Doppelversand) bleibt. |
| Fehlerpfade | Netzwerkfehler und HTTP-Fehlerstatus beim Speichern werden wie bisher über `reportApiError` gemeldet; ein nicht verwertbarer config-Bestand (ungültiges JSON) wird nicht überschrieben (kein Datenverlust) — dieser Zweig wird erst erreicht, wenn der Eintrag vollständig ist. |

### Datenformate

- Unverändert: Das einzige neue Datum bleibt das config-Schlüssel-Flag
  `nachbearbeitet: true`. Die Vollständigkeitsprüfung liest ausschließlich
  Name, Beschreibung (`description`) und config; es gibt keinen neuen
  Schlüssel, keine Migration und keine neue Route.

### Komponenten

| Komponente | Änderung |
|---|---|
| `shared/src/itemNachbearbeitetAblauf.ts` | Neu: `pruefeUndSetzeNachbearbeitetHaken(server, id, stand)` — lädt den Serverstand (Name, Beschreibung, config), prüft die Vollständigkeit mit `itemIstUnvollstaendig()` und speichert das Flag nur bei einem vollständigen Eintrag; `NachbearbeitetPruefStand` — der Prüfstand (Listenstand-Werte); `MELDUNG_NACHBEARBEITET_UNVOLLSTAENDIG` — die Rückmeldung für den weiterhin unvollständigen Fall. Geändert: `ItemServerZugriff.ladeEintrag` liefert optional `name` und `description` mit dem config (ältere Aufrufer/Ersatz-Server bleiben kompatibel); im Merge gilt — ein gelieferter Wert (auch explizit `null` = „Feld leer“) ist maßgeblich, nur `undefined` (nicht geliefert) wird durch den Listenstand ersetzt; `NachbearbeitetErgebnis` trägt das Feld `unvollstaendig`; der gemeinsame Speicherkern liegt in der internen Funktion `speichereNachbearbeitetFlag()` (`setzeNachbearbeitetHaken()` verhält sich wie bisher). |
| `frontend/src/components/library/ItemsView.tsx` | `handleNachbearbeitet()` ruft `pruefeUndSetzeNachbearbeitetHaken()` (in der bestehenden Schreibkette) mit Name, Beschreibung und config des Listenstands; bei `unvollstaendig` wird die Rückmeldung gesetzt (`nachbearbeitetAbgewiesen`), ohne Daten zu ändern und ohne Konsolenausgabe; bei Erfolg wird die gemerkte Markierung des Eintrags entfernt; `itemServerZugriff.ladeEintrag` liefert Name und Beschreibung mit — ein geliefertes `null` bleibt `null` (maßgeblich „leer“), ein fehlendes Feld wird als `undefined` gemeldet (Ersatz: Listenstand); `markiertGemerktRef` und deren Pflege in `load()` (siehe „Bestehende Markierung bleibt bestehen“); Karten-Markierung inkl. Merkliste; Rückmeldungstext unter der Hakenzeile. |
| `backend/src/items/item-nachbearbeitet-ablauf.test.ts` | Fünf neue Tests (siehe „Prüfungen“): unvollständiger Eintrag (kein Flag, bleibt nach dem Neuladen markiert), einziges leeres Feld (Beschreibung), Ablauf „abgewiesen → vervollständigt → Haken gespeichert → dauerhaft“ inkl. Formular-Speichern-Persistenz, Prüfung auf Basis des aktuellen Serverstands (vier Varianten: veraltet-unvollständiger Listenstand, nur wegen der Beschreibung unvollständiger Serverstand bei veraltet-vollständigem Listenstand — ein geliefertes `null` ist maßgeblich, aus anderen Gründen unvollständiger Serverstand, Ersatz-Verhalten für nicht gelieferte Felder), und „die Abweisung blockiert die Schreibkette nicht“. |

### Datenfluss

1. Klick auf den Haken → `handleNachbearbeitet` → der Vorgang läuft in der
   Schreibkette → GET des aktuellen Serverstands (Name, Beschreibung,
   config) → Vollständigkeitsprüfung mit der INT-000113-Regel.
2. Unvollständig → keine PATCH-Anfrage: Der Eintrag bleibt markiert, das
   Ankreuzfeld springt in den unausgewählten Zustand zurück, die Rückmeldung
   erscheint auf der Karte. Nach dem Neuladen folgt die Markierung weiterhin
   der Regel (der Eintrag ist unvollständig).
3. Vollständig → PATCH mit `{ config: itemNachbearbeitetSetzen(serverStand,
   true) }` → lokale Aktualisierung des Listenstands, die gemerkte Markierung
   wird entfernt → die Markierung (und der Haken) verschwinden sofort und
   kehren nicht zurück (das Flag übersteht jedes Formular-Speichern).
4. Formular-Speichern eines markierten Eintrags → die Markierung bleibt
   bestehen (Merkliste in `ItemsView`), bis der Haken sie nach erfolgreicher
   Vollständigkeitsprüfung entfernt; nach dem Neuladen folgt die Markierung
   der Regel.

### Validierung

- Die Vollständigkeitsprüfung verwendet exakt die INT-000113-Funktion
  `itemIstUnvollstaendig()` — es gibt keine zweite, abweichende Regel
  („Anleitung“ und das optionale Stufenfeld eines *-Merkmals zählen
  weiterhin nicht).
- Maßgeblich ist der Serverstand zum Zeitpunkt des Klicks: Ein gelieferter
  Wert zählt immer — auch explizit `null` („Feld ist leer“ auf dem Server;
  `items.description` ist nullable und GET `/api/library/items/:id` liefert
  die volle Zeile). Nur tatsächlich nicht gelieferte Felder (`undefined`,
  z. B. Ersatz-Server) fallen auf den Listenstand zurück (`!== undefined`-
  Merge in `pruefeUndSetzeNachbearbeitetHaken`).
- Die Abweisung ist ein fachliches Ergebnis (`{ ok: false, unvollstaendig:
  true }`), kein Fehler: keine `reportApiError`-Meldung, kein Konsolenfehler,
  und die Schreibkette wird nicht blockiert (automatisiert geprüft).

### Fehlerverhalten

- Netzwerkfehler und HTTP-Fehlerstatus beim Speichern des Flags: wie bisher
  über `reportApiError` gemeldet; das Ankreuzfeld bleibt kontrolliert
  ungesetzt (`checked={false}`) und ist während eines laufenden Vorgangs
  gesperrt (`nachbearbeitetPendingId`, kein Doppelversand).
- Nicht lesbarer Serverstand: der Listenstand dient als Ersatz (Name/
  Beschreibung nur für `undefined`, config wie bisher) — identisch zum
  bisherigen Haken-Vorgang.
- Nicht verwertbarer config-Bestand (ungültiges JSON) wird nicht
  überschrieben (kein Datenverlust); dieser Zweig wird erst nach bestandener
  Vollständigkeitsprüfung erreicht.
- Ein abgewiesener Haken-Klick ändert keine Daten und erzeugt keine
  unbehandelte Promise-Rejection.

### Persistenz

- Keine Migration, keine neue Route, keine Änderung am Datenmodell: Das
  einzige neue Datum bleibt das config-Schlüssel-Flag `nachbearbeitet: true`
  (gespeichert per PATCH `/api/library/items/:id`); Name und Beschreibung
  bleiben eigene Spalten der Tabelle `items` und werden nur gelesen.
- Bei einem weiterhin unvollständigen Eintrag wird nichts geschrieben — der
  gespeicherte Stand des Eintrags bleibt vollständig unverändert.

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; gelesen und
  geschrieben wird weiterhin über die bestehenden Bibliotheksrouten (GET und
  PATCH `/api/library/items/:id`).
- Die Vollständigkeitsprüfung erfolgt in der Oberfläche auf Basis des
  geladenen Serverstands; übertragen wird ausschließlich der config des
  Eintrags.
- Keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- Projektprüfungen: `npm test` (209 Tests, davon 16 in
  `item-nachbearbeitet-ablauf.test.ts` — elf INT-000113-Bestandstests und
  fünf neue INT-000116-Tests), `npm run typecheck --workspace=backend` und
  `npm run build --workspace=frontend` sind grün (automatisierte Tests grün
  seit 02.01.2027 00:29 UTC, `automatedTestsGreenAt` des Tickets — nach der
  Nachbesserungsrunde).
- Die neuen Tests decken beide Zweige des Hakens ab (Abnahmekriterium 8):
  vollständig → Flag gesetzt und dauerhaft (inkl. Persistenz über Neuladen
  und Formular-Speichern); unvollständig → kein Flag, der Eintrag bleibt
  markiert (inkl. Persistenz über das Neuladen). Die Persistenz des gesetzten
  Flags über das Formular-Speichern ist darüber hinaus durch die
  bestehenden INT-000113-Tests (`item-vollstaendigkeit.test.ts`) abgedeckt.
- Die UI-Abnahme erfolgt über die Ticket-Testfälle TC-INT116-01 bis
  TC-INT116-07 (QA-Instanz, nur synthetische Testdaten; der Haken wird
  ausschließlich an synthetischen Testeinträgen gesetzt — die
  Markierungsentfernung an Bestandseinträgen wäre dauerhaft).
- Manuelle QA am 02.01.2027 auf der QA-Instanz http://100.94.36.2:3000
  (QA-Commit `20ba7d86b47a97d34cb6b57530b7a8047a945edd`; Bewertung über den
  Accessibility Tree; alle Testeinträge „QA-T116-*" je Fall über die UI
  entfernt, Bestand unverändert) — **7 von 7 PASSED**:
  TC-INT116-01 unvollständiger Eintrag (nur Name) bleibt beim Haken-Klick
  sofort markiert (Hinweis „unvollständig", unausgewählte Checkbox), auch
  nach dem Neuladen — kein Flag gespeichert; TC-INT116-02 vervollständigter
  Eintrag: die Markierung bleibt nach dem Formular-Speichern bestehen, der
  Haken-Klick entfernt Hinweis und Checkbox sofort, nach dem Neuladen
  dauerhaft unmarkiert; TC-INT116-03 gesetzter Haken, danach ein Feld geleert
  und gespeichert: die Markierung kehrt nicht zurück (IT-UC-07 bleibt
  gültig); TC-INT116-04 ein Eintrag, der nur wegen der leeren Beschreibung
  unvollständig ist, bleibt beim Haken-Klick markiert (jedes leere
  Kategorie-Feld zählt); TC-INT116-05 der alleinige Gruppeneintrag bleibt
  eine klickbare Schaltfläche, der Haken-Klick per Maus und Tastatur ändert
  weder Kartenauswahl noch Markierung/Checkbox-Zustand; TC-INT116-06 der
  Markierungszustand (Hinweis + unausgewählte Checkbox) ist in hellem und
  dunklem Theme sowie nach dem Rückschalten im Accessibility Tree vorhanden,
  die Konsole enthält keine Fehler und Warnungen; TC-INT116-07 Bestand
  unverändert (Katchingi/Heiltrank unmarkiert, Ration/Seil weiterhin als
  „unvollständig" markiert mit unausgewählter Checkbox), keine QA-Testeinträge
  mehr vorhanden, Zustand nach dem Neuladen identisch.
- Review INT-000116 (PR #77, `task/int-000116-v2`): Vor-Review-Runde mit
  einem low-Finding — der `??`-Merge in `pruefeUndSetzeNachbearbeitetHaken`
  behandelte ein geliefertes `null` wie „nicht geliefert" und ersetzte es
  durch den Listenstand; ein nur wegen der geleerten Beschreibung
  unvollständiger Serverstand war bei einem veraltet-vollständigen Listenstand
  fälschlich als vollständig beurteilt worden. Nachbesserung umgesetzt: ein
  gelieferter Serverwert ist maßgeblich (`!== undefined`-Merge;
  `ladeEintrag` bildet geliefertes `null` als `null` ab), und der Test
  „Variante 2" deckt genau diesen Fall ab (Serverstand nur wegen
  `description: null` unvollständig, veraltet-vollständiger Listenstand →
  Haken abgewiesen, kein Flag gespeichert). Re-Review APPROVED ohne Findings;
  PR #77 gemergt am 02.01.2027 00:32 UTC.

---

## Ressourcen: Umbenennung, neue Ressource „Stand“ und acht Bibliothekseinträge (INT-000117 / SF-000034)

Ziel-Ticket INT-000117 (SF-000034): Die sieben bisherigen Ressourcen der
Punkte-Verteilung werden umbenannt (Organisation → Zuflucht, Geld → Vermögen,
Ruf → Ansehen, Lehrmeister → Mentor), eine achte Ressource „Stand“ kommt hinzu,
und jede Ressource erhält einen Bibliothekseintrag mit Regeltext. Die
Umbenennung gilt für sämtliche Vorkommen (Abstammung, Schritt „6. Ausbildung“,
Schritt „8. Hobbybedarf“, Chronik-Bogen samt Infofenstertexten) und erfasst
auch Altbestände. Stand: 02.01.2027. Dokumentiert ist ausschließlich das
implementierte und QA-geprüfte Verhalten (PR #79, Review APPROVED ohne
Findings, gemergt 02.01.2027 04:32 UTC; automatisierte Tests grün seit
02.01.2027 04:27 UTC (`automatedTestsGreenAt` des Tickets); QA-Testfälle
SF34-TC01 bis SF34-TC13 am 02.01.2027 auf QA-Commit
`bfa83357786b45e9daccb4e93b33e91d940ede26` **13 von 13 PASSED**).
Anwendersicht: [`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg:
[`../README.md`](../README.md).

Nicht im Umfang (bewusst): neue App-Mechaniken (z. B. eine Berechnung des
Startkapitals aus „Vermögen“ oder erzwungene Stufenbedeutungen), Änderungen an
den Abstammungsoptionen, Änderungen der Punktekosten bestehender Ressourcen.
Begriffe wie „Organisation“ oder „Lehrmeister“ **innerhalb** der Regeltexte sind
normale Regeltext-Wörter und bleiben unverändert.

### Zweck und Geltungsbereich

| Bereich | Verhalten |
|---|---|
| Namen | Es existieren genau acht Ressourcen: Vermögen, Ansehen, Kontakt, Artefakt, Begleiter, Zuflucht, Mentor, Stand — in dieser Reihenfolge (`ALL_RESOURCES`). Die alten Bezeichnungen Geld, Ruf, Organisation und Lehrmeister sind in keinem UI-Vorkommen mehr sichtbar (TC01–TC04, TC06). |
| „Stand“ | Wählbar und steigerbar ausschließlich in der Ressourcen-Punkte-Verteilung der Schritte „6. Ausbildung“ und „8. Hobbybedarf“; Startwert 0. In der Abstammung (Schritt 3) wird „Stand“ nicht angeboten und die Abstammung vergibt keinen Stand-Grundwert (TC02–TC04). |
| Altbestände | Bereits gespeicherte Charaktere und zwischengespeicherte Erstellungen tragen ihre Werte noch unter den alten Schlüsseln. Beim Lesen werden sie wert-erhaltend auf die neuen Namen abgebildet; die gespeicherten Rohdaten bleiben unverändert (TC12). |
| Bibliothek | Der Tab „Ressourcen“ enthält zusätzlich zu den drei Bestandseinträgen (Lebensenergie, Ausdauer, Astralkraft) genau acht neue Einträge mit wortgetreuen Beschreibungen inkl. Stufenlisten (TC07–TC10). |
| Infofenster | Das Ressourcen-Infofenster im Chronik-Bogen zeigt den zugeordneten Bibliothekstext und den aktuellen Wert; die bisherigen Kurztexte sind entfallen (TC11). |

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `shared/src/resources.ts` | `ALL_RESOURCES` (die acht Namen in kanonischer Reihenfolge), `RESSOURCEN_UMBENENNUNG` (case-insensitive Alt-/Neu-Zuordnung: geld → Vermögen, ruf → Ansehen, organisation → Zuflucht, lehrmeister → Mentor, kontakte → Kontakt), `normalisiereRessourcenName()`, `istRessourcenName()` und `normiereRessourcenBestand()`. |
| `shared/src/herkunft.ts` | `parseChoiceKey()` bildet Altbestand-Zeilenwahlen („Geld:2+Ruf:1“) wert-erhaltend auf die neuen Namen ab; die Abstammungstabelle (`socialClasses`) verwendet ausschließlich die neuen Namen und kein „Stand“. |
| `shared/src/reducers.ts` | `ausbildungReducer` und `HobbybedarfReducer` normalisieren Bestands- und Delta-Werte über `normiereRessourcenBestand()`; `buildFinalCharacter()` speichert den Bestand in kanonischer Reihenfolge unter den neuen Namen. |
| `backend/src/routes/characters.ts` | `normalizeStateKeys()` normalisiert beim Lesen des Charakterzustands die Ressourcen (Alt → Neu, kanonische Reihenfolge, keine Dubletten); der gespeicherte Zustand in der Datenbank wird dabei nicht umgeschrieben. |
| `backend/src/db/seed.ts` | `RESOURCE_LIBRARY_SEED` (die acht Einträge mit wortgetreuen Beschreibungen) und `syncResourceLibrary()` — ergänzt beim Serverstart ausschließlich fehlende Einträge; vorhandene Einträge (auch vom Nutzer geänderte) bleiben unverändert. |
| `backend/src/db/schema.ts` | Unverändert — die Ressourcen liegen wie bisher in der Tabelle `resources` (Spalten `name`, `description`, `config`); keine neue Spalte, keine Migration. |
| `frontend/src/components/creation/PointDistributionStep.tsx` | Die Tabelle „Ressourcen steigern“ in Schritt 6/8 rendert `ALL_RESOURCES` (inkl. „Stand“ mit Startwert 0); Bestandswerte werden beim Initialisieren über `normiereRessourcenBestand()` übernommen. |
| `frontend/src/components/chronicle/CharacterSheet.tsx` | Der Bogen normalisiert den gelesenen Ressourcenbestand; das Ressourcen-Infofenster (`openResourceDetail`) zeigt den Bibliothekstext der Ressource (Nachschlag über `GET /api/library/resources`) plus „Aktueller Wert“; ohne Bibliothekseintrag greift ein neutraler allgemeiner Hinweis. |
| `shared/src/infoTexte.ts` | `RESSOURCEN_ERKLAERUNGEN` (die bisherigen Kurztexte) sind entfallen — Ressourcen werden ausschließlich über die Bibliothekstexte erklärt. |
| `backend/src/resources/ressourcen-benennung.test.ts` | Automatisierte Tests der Benennung, der Altbestands-Zuordnung, der Rechner-Wirkung und der Abwesenheit von „Stand“ in der Abstammung. |
| `backend/src/resources/ressourcen-altbestand.test.ts` (+ `ressourcen-altbestand-test-child.ts`) | Integrationstest über die Backend-API: Bibliotheksbestand und Seed-Sync, Lesen eines Altbestand-Charakters über die API, Altbestand-Schrittdeltas und Anlegen eines neuen Charakters mit „Stand“. |

### Datenfluss

1. **Bibliothek (Lesen):** `GET /api/library/resources` liefert die Einträge des
   Tab „Ressourcen“. Beim Serverstart ergänzt `syncResourceLibrary()` fehlende
   Standardeinträge (Vergleich über den exakten Namen); Nutzereinträge und
   vom Nutzer geänderte Beschreibungen bleiben unverändert.
2. **Erstellung, Schritt 6/8:** Die Tabelle „Ressourcen steigern“ listet
   `ALL_RESOURCES`; der Startwert je Zeile ist der Grundwert aus der
   Abstammung bzw. 0 für „Stand“. Die „+“-/„−“-Schaltflächen verändern nur den
   Zusatzwert über dem Grundwert; gespeichert wird im Step-Delta unter dem
   jeweiligen Ressourcennamen.
3. **Erstellung, Schritt 3 (Abstammung):** `parseChoiceKey()` liest die
   Zeilenwahl; Alt-Schlüssel werden dabei auf die neuen Namen abgebildet. Die
   Tabelle `socialClasses` selbst enthält nur neue Namen.
4. **Rechnen (`recalculateStats`):** Die Reducer für Schritt 6/8 normalisieren
   Bestands- und Delta-Werte vor dem Merge; `buildFinalCharacter()` schreibt
   das Ergebnis in kanonischer Reihenfolge unter den neuen Namen.
5. **Lesen eines Charakters (`GET /api/characters/:id/state`):**
   `normalizeStateKeys()` normalisiert die Ressourcen für die Anzeige; die in
   der Datenbank gespeicherten Rohdaten (`characters.state`, `character_steps.delta`)
   bleiben unverändert.
6. **Chronik-Bogen:** Die gelesenen Ressourcen werden über
   `normiereRessourcenBestand()` normiert und angezeigt; ein Klick auf eine
   Zeile öffnet das Infofenster mit dem Bibliothekstext und dem aktuellen Wert.

### Validierung

- Die Umbenennung ist eine reine Anzeige-/Zuordnungsregel ohne neue
  Formularvalidierung: Es gibt keine Pflichtfelder und keine neuen
  Speicherprüfungen für Ressourcen.
- `normiereRessourcenBestand()` ist wert-erhaltend und verlustfrei: Alt- und
  Neu-Schlüssel nebeneinander werden **addiert** (keine Doppeltzeile), die
  Reihenfolge folgt `ALL_RESOURCES`, unbekannte Restschlüssel bleiben
  wert-erhaltend am Ende (es wird nichts stillschweigend verworfen).
- Die Punktevergabe bleibt unverändert: Die „−“-Schaltfläche ist bei Zeilen mit
  Grundwert deaktiviert (der Wert kann nicht unter den Grundwert gesenkt
  werden), und ohne offene Ressourcenpunkte sind alle „+“-Schaltflächen
  deaktiviert; nur der selbst gesetzte Zusatzwert ist zurücknehmbar (TC05).
- `Stand` startet wie die übrigen Ressourcen ohne Abstammungsgrundwert bei 0.
- Die Bibliothekstexte sind wortgetreu übernommen — inklusive Zeilenumbrüchen,
  Trennstrichen der Vorlage und der Stufenlisten. Die Stufenlisten stehen
  ausschließlich im Beschreibungstext; ein eigenes UI-Element für Stufenwerte
  gibt es nicht.

### Fehlerverhalten

- **Altbestand ohne Bibliothekseintrag:** Eine Ressource ohne passenden
  Bibliothekseintrag zeigt im Infofenster den neutralen allgemeinen Hinweis
  („Ressourcen beschreiben die weltlichen Mittel und Rückgriffsmöglichkeiten
  des Charakters.“) statt eines leeren Fensters; der aktuelle Wert wird in
  beiden Fällen genannt.
- **Unbekannte Ressourcenschlüssel:** Unbekannte Schlüssel bleiben
  wert-erhaltend erhalten und werden am Ende der Liste angezeigt; sie werden
  nicht verworfen.
- **Alt- und Neu-Schlüssel nebeneinander:** Die Werte werden addiert; es
  entsteht keine doppelte Zeile und kein Wertverlust.
- **Fehlende Bibliotheksdaten:** Der Bogen fällt auf den bisherigen
  Ladefehlerpfad zurück („Charakter konnte nicht geladen werden.“); ein
  defekter Bibliotheksdatensatz lässt den übrigen Bogen nicht ausfallen.
- **Beschreibungen mit fehlendem oder leerem Text:** Ein Eintrag ohne
  Beschreibung liefert keinen Text für das Infofenster — der neutrale Hinweis
  greift.

### Persistenz

- Keine Migration, keine neue Route und keine Änderung am Datenbankschema:
  Die Ressourcen liegen unverändert in der Tabelle `resources`; der
  Charakterzustand in `characters.state` und die Step-Deltas in
  `character_steps.delta` werden **nicht** umgeschrieben. Die Zuordnung der
  alten auf die neuen Namen erfolgt beim Lesen.
- Neue Charaktere werden mit den neuen Namen gespeichert (`buildFinalCharacter`).
- `syncResourceLibrary()` ist idempotent: Es werden nur fehlende
  Standardeinträge ergänzt; bestehende Einträge — auch vom Nutzer geänderte —
  bleiben unverändert, und ein gelöschter Standard wird beim nächsten Start
  mit dem wortgetreuen Text neu angelegt.
- Die bestehenden drei Bibliothekseinträge (Lebensenergie, Ausdauer,
  Astralkraft) bleiben unverändert.

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege: Gelesen wird
  weiterhin über die bestehenden GET-Routen der Bibliothek und der Charaktere.
- Die Umbenennung ist eine reine Darstellungs- und Zuordnungslogik; sie
  verändert weder gespeicherte Daten noch Formeln, Punktekosten oder
  Spielbalance.
- Die Bibliothekstexte werden unverändert über ReactMarkdown ohne Roh-HTML
  gerendert — keine neue Injection-Fläche.
- Keine Geheimnisse oder sensiblen Daten betroffen.

### Prüfungen

- Automatisierte Tests: `backend/src/resources/ressourcen-benennung.test.ts`
  (zehn Tests) — die acht Namen in `ALL_RESOURCES` ohne Alt-Bezeichnungen,
  die case-insensitive Altbestands-Zuordnung (inkl. „Kontakte“ → „Kontakt“),
  die Erkennung von Alt-Schreibweisen als Ressourcen, die verlustfreie
  Normalisierung inkl. Addition von Doppel-Schlüsseln und Erhalt unbekannter
  Restschlüssel, die Abwesenheit von „Stand“ in der Abstammung sowie die
  Wirkung über `parseChoiceKey`, `recalculateStats` und `buildFinalCharacter`.
  `backend/src/resources/ressourcen-altbestand.test.ts` (Integration über die
  Backend-API): der Tab „Ressourcen“ enthält genau 11 Einträge (3 Bestand +
  8 neue) ohne Alt-Bezeichnungen, die Beschreibungen sind zeichengetreu
  (Anfänge, Schlüsse, vollständige Stufenlisten, unveränderte Regeltext-Wörter
  „Organisation“/„Lehrmeister“ im Mentor-Text), der Seed-Sync ist idempotent und
  ergänzt fehlende Defaults ohne Nutzereinträge zu überschreiben, ein
  gespeicherter Altbestand-Charakter liefert seine Werte unter den neuen Namen
  in kanonischer Reihenfolge (ohne Dubletten und ohne Fehlerbanner), während
  der gespeicherte Zustand unverändert bleibt (Attribut-Regression FF → FIN
  weiterhin wirksam), Altbestand-Schrittdeltas wirken unter den neuen Namen,
  und ein neu angelegter Charakter speichert alle acht Ressourcen inkl.
  „Stand“.
- Projektprüfungen laut Profil: `npm test`, `npm run typecheck --workspace=backend`
  und `npm run build --workspace=frontend` — grün (automatisierte Tests grün
  seit 02.01.2027 04:27 UTC, `automatedTestsGreenAt` des Tickets).
- Manuelle QA am 02.01.2027 auf der QA-Instanz http://100.94.36.2:3000
  (QA-Commit `bfa83357786b45e9daccb4e93b33e91d940ede26`, per `/api/health`
  verifiziert; nur synthetische Daten) — **13 von 13 PASSED**:
  TC01 Abstammungsoptionen nur mit neuen Namen und ohne „Stand“;
  TC02 Schritt 6 mit genau den acht Zeilen (Stand 0), Erhöhungen und
  Ressourcenpunkte-Zähler; TC03 Schritt 8 mit „Stand“ (0 → 1) und sichtbaren
  Grundwerten aus Abstammung und Schritt 6; TC04 alle sechs Klassen mit je
  sechs Herkünften — kein „Stand“, keine Alt-Bezeichnungen;
  TC05 deaktivierte „−“/„+“-Schaltflächen und Rücknahme des selbst
  gesetzten Stand-Werts; TC06 Chronik-Bogen mit den acht Zeilen inkl. „Stand 1“
  ohne Alt-Bezeichnungen und ohne Fehlerbanner; TC07 Tab „Ressourcen“ mit
  11 Einträgen; TC08–TC10 zeichengetreue Beschreibungen von Vermögen/Ansehen,
  Stand/Kontakt/Begleiter und Mentor/Zuflucht/Artefakt (inkl. Stufenlisten,
  „Takasadus.Auch“, „so wohl … Auch“ und der unveränderten Regeltext-Wörter);
  TC11 Infofenster je Ressource mit Bibliothekstext und „Aktueller Wert“;
  TC12 Altbestand-Charakter mit denselben Werten unter den neuen Namen ohne
  Dubletten; TC13 Speichern und Laden eines neuen Charakters fehlerfrei,
  Bestandseinträge unverändert.
- Review INT-000117 (PR #79): APPROVED ohne Findings — geprüft wurden die
  Umbenennung über alle UI-Vorkommen, die wert-erhaltende Altbestands-
  Zuordnung, die Beschränkung von „Stand“ auf die Schritte 6/8, die
  wortgetreuen Bibliothekseinträge und der idempotente Seed-Sync.
- Eine Frontend-Unit-Test-Infrastruktur existiert im Projekt nicht — die
  UI-Abnahme erfolgte über die QA-Testfälle SF34-TC01 bis SF34-TC13.

---

## Ausrüstungs-Reiter in der Chronik: Geldbeutel, Shop/Warenkorb, Inventar und Verkauf (INT-000125 / SF-000035)

Ziel-Ticket INT-000125 (SF-000035): In der Chronik erhält der
Charakterbogen neben der Überschrift einen zweiten Reiter **„Ausrüstung“**. Der
Reiter ist in drei Drittel geteilt: erstes Drittel mit Geldbeutel (Solare,
Lunare, Telare), Shop-Zugang und der Anzeige der Ressourcen „Vermögen“ und
„Artefakt“; zweites Drittel mit Inventarliste (bei geöffnetem Shop dem
Warenkorb); drittes Drittel als Beschreibungsbereich für das jeweils
ausgewählte Item. Stand: 02.01.2027. Dokumentiert ist ausschließlich das
implementierte und QA-geprüfte Verhalten (PR #81, Review in drei Runden — zwei
Findings in den Runden 1 und 2, beide behoben; Re-Review APPROVED ohne
Findings, gemergt 02.01.2027 12:58 UTC; automatisierte Tests grün seit
02.01.2027 12:54 UTC (`automatedTestsGreenAt` des Tickets); QA-Testfälle
TC-AUSR-01 bis TC-AUSR-16 am 02.01.2027 auf QA-Commit
`cfbaf184172ded42c24c6487bd6ca4768351d639` **16 von 16 PASSED**).
Anwendersicht: [`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg:
[`../README.md`](../README.md).

Nicht im Umfang: die zurückgestellte „Zuweisen“-Funktion für die Ressourcen
Vermögen/Artefakt (es gibt keine Stufenänderung und keine XP-Kosten),
automatische Werteffekte des Anlegens, eine automatische Vergabe von Geld aus
der Ressource „Vermögen“ (der Regeltext „25 Lunare pro Vermögen-Stufe“ bleibt
Regeltext) sowie jede Änderung am Datenmodell der Bibliothek.

### Zweck und Geltungsbereich

| Bereich | Verhalten |
|---|---|
| Reiter | Neben der Überschrift steht die Reiterleiste „Charakterbogen | Ausrüstung“ (`CharacterSheet.tsx`, Zustand `aktiverReiter: 'bogen' \| 'ausruestung'`). „Charakterbogen“ zeigt den bisherigen Bogen unverändert; „Ausrüstung“ zeigt die drei Drittel. Kopfbereich (Name/XP) und die Balken „Attribute“/„Abgeleitete Werte“ bleiben in **beiden** Reitern sichtbar. |
| Erstes Drittel | Geldbeutel (Solare oben, Lunare, Telare unten — je ein editierbares Zahlenfeld) mit informativem Umrechnungshinweis „1 Solare = 10 Lunare · 1 Lunare = 10 Telare“; darunter die Schaltflächen **„Shop öffnen“/„Shop schließen“** und **„Verkaufen“**; darunter (bei geöffnetem Shop) das Shop-Fenster; unten die Ressourcen „Vermögen“ und „Artefakt“ mit Stufe und Regeltext. |
| Zweites Drittel | Inventarliste: jedes Item **einmal** mit Stückzahl (z. B. „Dolch ×3“); ausrüstbare Items (Nahkampfwaffe, Fernkampfwaffe, Schild, Rüstung) mit Schieberegler „Angelegt“/„Abgelegt“ (`role="switch"`). Ist der Shop geöffnet, nimmt der **Warenkorb** dieses Drittel ein und die Inventarliste ist ausgeblendet. |
| Drittes Drittel | „Beschreibung“: Name, Kategorie, Verfügbarkeit, Parameter, Waffenart, Attribute, Mindestattribute, Merkmale und der Regeltext des ausgewählten Inventar- oder Shop-Items — im Muster des Detailbereichs von Bibliothek → Items. Ohne Auswahl: Platzhalter „Klicke ein Item an, um die Details zu lesen.“ |

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `frontend/src/components/chronicle/CharacterSheet.tsx` | Reiterleiste neben der Überschrift, Zustand `aktiverReiter`; rendert je Reiter den Bogen bzw. `AusruestungView`. |
| `frontend/src/components/chronicle/AusruestungView.tsx` | Die drei Drittel, Geldbeutel-Eingaben, Shop mit Filtern und Mengenfeld, Warenkorb, Inventar mit Schieberegler, Verkaufsdialog, Ressourcenanzeige, Beschreibungsbereich (`ItemDetailAnzeige`). Alle Änderungen laufen über `POST /api/characters/:id/ausruestung`; die Aktionen werden clientseitig serialisiert (Aktions-Warteschlange), damit die serverseitigen Read-modify-write-Schreibvorgänge sich nicht überholen. |
| `shared/src/ausruestung.ts` | Reine Logik: `TELARE_PRO_LUNARE`/`TELARE_PRO_SOLARE`, `STARTGELD_LUNARE`, `Geldbeutel`, `LEERER_GELD_BEUTEL`, `startGeldbeutel`, `vergibStartgeld`, `normalisiereGeldbeutel`, `geldbeutelInTelaren`, `parseItemPreisInLunaren`, `preisInTelaren`, `formatLunarenBetrag`, `bucheKaufAb`, `bucheVerkaufGut`, `InventarEintrag`, `normalisiereInventar`, `fuegeInventarHinzu`, `verkaufeAusInventar`, `istAusruestbareKategorie`. |
| `shared/src/reducers.ts` | `buildFinalCharacter` legt bei neu erstellten Charakteren `geldbeutel: startGeldbeutel()` (10 Lunare) und `startgeldVergeben: true` an sowie `inventar: []`. |
| `backend/src/routes/characters.ts` | `POST /api/characters/:id/ausruestung` mit den Aktionen `geld`, `startgeld`, `kaufen`, `verkaufen`, `anlegen`; alle Geldprüfungen, Abbuchungen und Bestandsänderungen laufen serverseitig. Die Antwort liefert `geldbeutel`, `inventar` und `startgeldVergeben`. |
| `backend/src/ausruestung/ausruestung-logik.test.ts`, `backend/src/routes/characters-ausruestung.test.ts` (+ `characters-ausruestung-test-child.ts`) | Automatisierte Prüfungen (siehe „Prüfungen“). |

### Datenfluss

1. **Reiter öffnen:** `AusruestungView` lädt beim Mounten den frischen Stand über
   `GET /api/characters/:id/state` (Geldbeutel, Inventar, Ressourcenbestand),
   die Shop-Liste über `GET /api/library/items` und die Ressourcen-Regeltexte
   über `GET /api/library/resources`. Der Stand ist damit nach einem
   Reiterwechsel nicht veraltet.
2. **Startgeld:** Liegt `startgeldVergeben !== true` vor (Bestandscharakter),
   übernimmt der Client den gewährten Beutel optimistisch über `vergibStartgeld`
   und sendet die Aktion `startgeld`; der Server vergibt über denselben Helfer
   10 Lunare und setzt `startgeldVergeben = true`. Route und Client bauen den
   Beutel damit garantiert gleich auf (Fix der Review-Runde 1, siehe
   „Fehlerverhalten“). Der Geldbeutel ist während des Ladens und der
   Startgeld-Anfrage gesperrt (`beutelGesperrt`).
3. **Manueller Geldeintrag:** Die Eingabe wird clientseitig auf Ziffern
   beschränkt (`/^\d*$/`) und als Aktion `geld` mit dem **gesamten** Beutel
   gesendet; der Server prüft, dass alle drei Werte ganze Zahlen ≥ 0 sind,
   und ersetzt `state.geldbeutel`.
4. **Shop:** Aus der Bibliotheksliste werden nur Items mit eindeutig numerischem
   Preis übernommen (`parseItemPreisInLunaren(cfg.preis) !== null`; „8 L“ → 8,
   „15“ → 15; preislose Items und Preisbereiche entfallen). Die Filter
   (Kategorie „Waffe/Rüstung/Schild/Gegenstand“, Waffenart, Namenssuche)
   wirken auf diese Liste.
5. **Warenkorb:** „Kaufen“ an einem Shop-Item überträgt die über die Pfeile
   gewählte Menge in den clientseitigen Warenkorb (Positionen mit Item, Name,
   Menge und Preis); der Warenkorb zeigt den addierten Gesamtwert in Lunaren.
   Schließen des Shops verwirft den Warenkorb **nicht** — er steht beim
   erneuten Öffnen wieder bereit; erst ein erfolgreicher Kauf leert ihn.
6. **Kauf:** „Kaufen“ im Warenkorb sendet die Aktion `kaufen` mit den
   Positionen. Der Server liest die Items aus der Bibliothek, prüft je Position
   den **aktuellen** Preis (nicht-numerisch → 400), berechnet die Gesamtsumme
   in Telaren, prüft die verfügbare Geldmenge (reicht sie nicht → 400 mit
   Klartextmeldung, **keine** Abbuchung) und bucht über `bucheKaufAb` ab:
   zuerst aus den Lunaren, bei Bedarf werden größere Münzen wertgleich in
   kleinere gebrochen, die Telare zuletzt. Danach werden die Items über
   `fuegeInventarHinzu` ins Inventar übernommen (ein Eintrag je Item, Menge
   summiert). Clientseitig werden Shop und Warenkorb geschlossen und die
   Inventarliste wieder angezeigt.
7. **Verkauf:** Der ausgewählte Inventar-Eintrag wird mit `itemId` und `menge`
   verkauft; der Server prüft Besitzstand und die Angelegt-Sperre, bucht den
   Erlös zum **vollen** Kaufpreis über `bucheVerkaufGut` (Gutschrift auf die
   Lunare) und reduziert die Stückzahl.
8. **Anlegen/Ablegen:** Die Aktion `anlegen` setzt nur die
   Angelegt-Markierung eines Inventar-Eintrags — ohne Wirkung auf Werte und
   ohne Begrenzung gleichzeitig angelegter Items. Der Regler gilt für das Item
   gesamt.
9. **Ressourcen:** „Vermögen“ und „Artefakt“ werden aus dem gelesenen
   Ressourcenbestand mit Stufe und dem Regeltext der Bibliothek angezeigt.
   Eine Stufenänderung gibt es nicht.

### Validierung

- **Geldbeutel (Client und Server):** nur ganze Zahlen ≥ 0; negative Werte
  („-3“) und nicht-numerische Eingaben („abc“) werden abgewiesen — der
  gespeicherte Zustand bleibt unverändert (TC-AUSR-03). Der Server antwortet
  bei ungültigen Werten mit 400 („Geldbeutel-Werte müssen ganze Zahlen ab 0
  sein“).
- **Preis der Bibliotheksitems:** kaufbar ist nur, was `parseItemPreisInLunaren`
  eindeutig numerisch liest (einzelner Zahlenwert, optional mit „L“/„Lunare“).
  Preise mit mehr als einer Nachkommastelle werden kaufmännisch auf Telare
  gerundet (dokumentierte Regel; die QA-Bibliothek nutzt ganze/halbe Lunare).
- **Kauf:** Warenkorbpositionen müssen eine Item-Id und eine ganze Menge ≥ 1
  haben; ein leerer Warenkorb, ein unbekanntes Item oder ein Item ohne
  gültigen Preis werden mit 400 abgelehnt. Ist die Summe aller Münzen (in
  Lunare umgerechnet) kleiner als der Gesamtpreis, antwortet der Server mit
  400; es wird nichts abgezogen und nichts ins Inventar geschrieben
  (TC-AUSR-08).
- **Verkauf:** die Stückzahl muss ganzzahlig ≥ 1 sein und darf den Besitzstand
  nicht übersteigen; angelegte Items sind gesperrt (400 mit Hinweistext).
- **Anlegen:** nur Items, die im Inventar liegen, lassen sich umschalten;
  sonst 400.
- **Datenmodell der Bibliothek:** unverändert — der Preis bleibt ein freies
  Textfeld im Item-Formular; es wurde kein Pflichtfeld ergänzt (TC-AUSR-16).

### Fehlerverhalten

- **Startgeld-Race (Review-Runde 1, behoben):** Ein manueller Geldeintrag im
  Zeitfenster der laufenden Startgeld-Anfrage schrieb zuvor den alten
  Beutel zurück und machte die 10 Lunare verloren. Jetzt übernehmen Route und
  Client denselben Helfer `vergibStartgeld`, der Beutel ist während des Ladens
  und der Startgeld-Anfrage gesperrt, und bei Fehlschlag wird der optimistische
  Bonus zurückgenommen. Die Abfolge „startgeld → geld“ und „kein zweiter
  Bonus“ sind automatisiert abgesichert.
- **StrictMode-Inkompatibilität (Review-Runde 2, behoben):** Ein
  „montiert“-Ref hätte im Dev-Modus (React 19 StrictMode, Doppel-Mount) die
  Antwortübernahme dauerhaft blockiert. Der Ref ist entfernt; Antworten werden
  bedingungslos übernommen (etabliertes Muster aus `XpPanel.tsx`).
- **Shop-Liste:** Items ohne eindeutig numerischen Preis erscheinen nicht im
  Shop; ein fehlgeschlagenes Laden der Bibliotheksdaten meldet den Fehler und
  der Hinweis „Shop wird geladen…“ bleibt stehen (als Randbeobachtung aus dem
  Review dokumentiert).
- **Zu wenig Geld:** Der Kauf wird mit einer Klartextmeldung abgelehnt
  („Nicht genug Geld: Der Kauf kostet …, verfügbar sind ….“); es erfolgt keine
  Abbuchung, das Inventar bleibt unverändert — auch nach dem Neuladen.
- **Angelegtes Item verkaufen:** Der Verkauf wird abgelehnt mit dem Hinweis,
  dass das Item zuerst abgelegt werden muss; die Oberfläche zeigt denselben
  Hinweis bereits am „Verkaufen“-Button.
- **Defekte gespeicherte Daten:** `normalisiereGeldbeutel` und
  `normalisiereInventar` lesen defensiv — nicht-numerische oder negative
  Werte ergeben 0, gebrochene Zahlen werden abgerundet, beschädigte
  Inventar-Einträge und Bestände ≤ 0 entfallen; es geht kein Bestand verloren,
  es entsteht kein Absturz.
- **Parallel-Edits:** Die Aktionen laufen clientseitig serialisiert; ein
  mandantenübergreifender gleichzeitiger Schreibvorgang folgt dem etablierten
  Read-modify-write-Muster der bestehenden Endpunkte (Randbeobachtung aus dem
  Review).

### Persistenz

- Alles liegt im bestehenden JSON-Zustand des Charakters (`characters.state`):
  `geldbeutel` (`solare`, `lunare`, `telare`), `inventar` (Array von
  Inventar-Einträgen mit `itemId`, `name`, `kategorie`, `waffenart`, `preis`,
  `beschreibung`, `config`, `menge`, `angelegt`) und `startgeldVergeben`.
- Keine neuen Datenbankspalten, keine Migration, keine neue Tabelle.
- Neu erstellte Charaktere starten mit 10 Lunaren und leerem Inventar
  (`buildFinalCharacter`); Bestandscharaktere erhalten die 10 Lunare genau
  einmalig beim ersten Öffnen des Ausrüstungs-Reiters (Flag
  `startgeldVergeben`). Nach dem Neuladen kommt kein zweiter Bonus
  (TC-AUSR-04, TC-AUSR-15).
- Der Inventar-Eintrag hält einen Schnappschuss von `config`, `beschreibung`,
  `preis`, `kategorie` und `waffenart` des gekauften Items — die Anzeige bleibt
  dadurch stabil, auch wenn der Bibliothekseintrag später geändert wird. Das
  **Datenmodell der Bibliothek selbst** wird nicht verändert (TC-AUSR-16).

### Sicherheitsgrenzen

- Alle Mutationen laufen ausschließlich serverseitig über
  `POST /api/characters/:id/ausruestung`; es gibt keinen clientseitigen Weg,
  die Geldprüfung, die Abbuchung oder den Besitzstand zu umgehen.
- Serverseitig geprüft werden: Ganzzahligkeit und Nichtnegativität der
  Geldwerte, Gültigkeit der Warenkorbpositionen, Kaufbarkeit nur bei
  eindeutig numerischem Preis, die Angelegt-Sperre beim Verkauf und die
  Stückzahlgrenze (Besitzstand). Unbekannte Aktionen und unbekannte
  Charakter-Ids werden mit 400 bzw. 404 abgelehnt.
- Es gibt keine neuen Berechtigungswege und keine Geheimnisse; betroffen sind
  ausschließlich Spielwerte eines Charakters.
- Der Preis wird **nicht** aus dem Client übernommen: Der Server liest ihn aus
  der Bibliothek, sodass ein manipulierter Client keinen beliebigen Preis
  erzwingen kann.

### Prüfungen

- `backend/src/ausruestung/ausruestung-logic.test.ts`: automatisierte Tests der
  reinen Logik — Preis-Parsing („8 L“, „15“, „8L“, „8 Lunaren“, „8,5“, „0“;
  nicht-numerisch und Preisbereiche ergeben keine Kaufbarkeit), Startgeld
  (`startGeldbeutel`, `vergibStartgeld`, keine Doppelvergabe), Geldrechnung
  (`bucheKaufAb` inkl. Abnahmebeispiel TC-AUSR-09: Solare 1 / Lunare 3 →
  Kauf 8 L → Solare 0, Lunare 5, Telare 0; ganzzahliger Münzwechsel;
  `bucheVerkaufGut`), Inventar-Operationen (`fuegeInventarHinzu`,
  `verkaufeAusInventar`) sowie `istAusruestbareKategorie`.
- `backend/src/routes/characters-ausruestung.test.ts` (mit
  `characters-ausruestung-test-child.ts`, isolierte SQLite-Temp-DB): Startgeld,
  Geldbeutel, Kauf, Anlegen und Verkauf über die Route — einschließlich der
  Abfolge „startgeld → geld“ und der 400-Pfade.
- Projektprüfungen laut Profil: `npm test`, `npm run typecheck --workspace=backend`
  und `npm run build --workspace=frontend` — grün (automatisierte Tests grün
  seit 02.01.2027 12:54 UTC, `automatedTestsGreenAt` des Tickets).
- Manuelle QA am 02.01.2027 auf der QA-Instanz http://100.94.36.2:3000
  (QA-Commit `cfbaf184172ded42c24c6487bd6ca4768351d639`, per `/api/health`
  verifiziert; nur synthetische Testdaten) — **16 von 16 PASSED**:
  TC-AUSR-01 Reiterleiste und Drei-Drittel-Layout mit sichtbarem Kopf- und
  Balkenbereich; TC-AUSR-02 editierbare Geldbeutel-Felder mit Umrechnungshinweis
  und Persistenz; TC-AUSR-03 Abweisung negativer und nicht-numerischer Eingaben;
  TC-AUSR-04 einmaliges Startgeld von 10 Lunaren ohne zweiten Bonus;
  TC-AUSR-05 Shop nur mit kaufbaren Items, Preise in Lunaren, preislose Items
  fehlen; TC-AUSR-06 Kategorie-, Waffenart- und Namensfilter; TC-AUSR-07
  Mengenfeld und Übertragung in den Warenkorb mit Gesamtwert; TC-AUSR-08
  Kaufabbruch bei zu wenig Geld ohne Abbuchung; TC-AUSR-09 erfolgreicher Kauf
  mit exakter Absenkung der Münzsumme; TC-AUSR-10 Warenkorb-Erhalt beim
  Schließen und Leeren nach dem Kauf; TC-AUSR-11 Inventar mit Schiebereglern
  ohne Werteffekt; TC-AUSR-12 Verkauf mit Stückzahlabfrage und Erlös in
  Lunaren; TC-AUSR-13 Beschreibungsbereich für Inventar- und Shop-Item;
  TC-AUSR-14 Ressourcen mit Stufe und Regeltext ohne „Zuweisen“-Button;
  TC-AUSR-15 Persistenz von Geld, Inventar, Stückzahlen und Markierungen;
  TC-AUSR-16 keine Regression an Charakterbogen, Bibliothek und Erstellung.
- Review INT-000125 (PR #81): drei Runden. Runde 1 meldete ein LOW-Finding
  (Startgeld-Race), Runde 2 ein MEDIUM-Finding (StrictMode-Inkompatibilität des
  `montiert`-Refs) — beide behoben und testseitig abgesichert; Runde 3 ohne
  Findings, gemergt am 02.01.2027 12:58 UTC.
- Eine Frontend-Unit-Test-Infrastruktur existiert im Projekt nicht — die
  UI-Abnahme erfolgte über die QA-Testfälle TC-AUSR-01 bis TC-AUSR-16.

---

## Ausrüstungs-Reiter: Beschreibungsbereich sticky beim vertikalen Scrollen (INT-000126 / SF-000035)

Ziel-Ticket INT-000126 (SF-000035, Nacharbeit zum abgeschlossenen INT-000125 auf
Basis eines Auftraggeberkommentars vom 02.01.2027; Umfang ausschließlich dieser
eine Verhaltensfix): Im Ausrüstungs-Reiter der Chronik bleibt der
Beschreibungsbereich (drittes Drittel) beim vertikalen Scrollen der Shop-Liste
(Shop offen, Warenkorb im zweiten Drittel) und der Inventarliste (Shop
geschlossen) im sichtbaren Bereich, sodass die Beschreibung eines unten
angeklickten Items ohne Zurückscrollen lesbar ist. Alle übrigen Verhaltensweisen
des Reiters — Geldbeutel, Shop-Liste mit Filtern, Warenkorb, Kauf,
Angelegt-Schieberegler, Verkauf, Ressourcen-Anzeige — bleiben unverändert
(Regression INT-000125). Stand: 02.01.2027. Dokumentiert ist ausschließlich das
implementierte und QA-geprüfte Verhalten (PR #83, Review APPROVED ohne Findings,
gemergt 02.01.2027 17:41 UTC; automatisierte Tests grün seit 02.01.2027 17:37 UTC
(`automatedTestsGreenAt` des Tickets); QA-Testfälle am 02.01.2027 18:05 UTC auf
QA-Commit `18ab445cbaf44a0e0828f07ab5c86705506ccdeb` **9 von 9 PASSED**).
Anwendersicht: [`anwenderhandbuch.md`](anwenderhandbuch.md). Kurzeinstieg:
[`../README.md`](../README.md).

Nicht im Umfang: jede fachliche, speichernde oder backendseitige Änderung (kein
Datenmodell- und kein Backend-Change), neue Funktionalität über den Sticky-Fix
hinaus sowie jede Änderung am Charakterbogen-Reiter oder an der Bibliothek.

### Zweck und Geltungsbereich

| Bereich | Verhalten |
|---|---|
| Sticky (Fensterbreite ≥ 1280 px) | Der Beschreibungsbereich klebt beim vertikalen Scrollen sticky im sichtbaren Viewport — mit offenem Shop (Shop-Liste und Warenkorb scrollen) und geschlossenem Shop (Inventarliste scrollt); die Beschreibung eines unten angeklickten Items erscheint sofort im sichtbaren Bereich (TC-AUSR-STICKY-SHOP, TC-AUSR-STICKY-INVENTAR). |
| Klebe-Abstand | Der Abstand zum oberen Rand orientiert sich an den ebenfalls sticky klebenden Balken „Attribute“/„Abgeleitete Werte“ (INT-000095; `.chronicle-bars` klebt bei `top: 0` mit opakem Hintergrund): `top: calc(var(--ausruestung-balken-hoehe, 0px) + 20px)` — der opak klebende Balken verdeckt die Beschreibungskarte nicht (TC-AUSR-STICKY-CONTROLS). |
| Kartenhöhe | Die Beschreibungskarte ist auf `max-height: calc(100vh − Balkenhöhe − 40px)` begrenzt und scrollt bei sehr langen Beschreibungen innen (`overflow-y: auto`) — die Karte bleibt vollständig im Viewport (A1/A3). |
| Verdeckungsfreiheit | Shop-Liste, Warenkorb (Mengenänderung, Entfernen, Kaufen), Geldbeutel-Felder, Verkaufen- und Shop-Buttons bleiben erreichbar; kein überlappendes Abschneiden von Text (TC-AUSR-STICKY-CONTROLS). |
| Schmale Viewports (< 1280 px) | Keine Sticky-Regeln: Die Drittel bleiben gestapelt im normalen Seitenfluss; gefordert und geprüft ist nur ein lesbares, unverschnittenes, bedienbares Layout (TC-AUSR-STICKY-SCHMAL; gemäß Arbeitsauftrag freigestellt, ob sticky dort greift). |
| Regression | Der gesamte Ausrüstungs-Reiter bleibt funktionsfähig: Geldbeutleintrag mit Umrechnungshinweis, Shop-Filter und Namenssuche, Warenkorb-Persistenz beim Schließen, Kauf mit/ohne ausreichend Geld, Angelegt-Schieberegler, Verkauf mit Stückzahl-Dialog und Lunare-Gutschrift, Ressourcen ohne „Zuweisen“-Button; Charakterbogen-Reiter und Bibliothek unverändert (TC-AUSR-REG-* und TC-AUSR-NEG-*). |

### Komponenten

| Komponente | Aufgabe |
|---|---|
| `frontend/src/components/chronicle/CharacterSheet.tsx` | Messung der Balkenhöhe: `balkenRef` am gemeinsamen Balkenbereich (`.chronicle-bars`, in beiden Reitern gerendert, solange Attribute bzw. abgeleitete Werte vorhanden sind) und `ausruestungPanelRef` am Tabpanel `panel-ausruestung`. Ein `useEffect` an `[aktiverReiter]` setzt die gemessene `offsetHeight` als CSS-Variable `--ausruestung-balken-hoehe` am Panel (`style.setProperty`); ein `ResizeObserver` am Balken hält die Variable nach (die Balkenhöhe hängt von Kachel-Reihen und Fensterbreite ab); ohne Balken greift ein `0px`-Fallback. Im Bogen-Reiter existiert das Panel nicht — der Effekt endet frühzeitig (no-op). |
| `frontend/src/components/chronicle/AusruestungView.tsx` | Das dritte Drittel trägt zusätzlich die Klasse `ausruestung-detail-slot`, die Beschreibungskarte (section mit `styles.karte` und `aria-label="Beschreibung"`) zusätzlich `ausruestung-beschreibung-karte`; `styles.karte` setzt keine Inline-Eigenschaft, die diese Klassen überschreiben würde. Alle sonstigen Inhalte, Zustände und Aktionen der View sind unverändert. |
| `frontend/src/theme.css` | Neuer, namensraumgetrennter INT-000126-Block, ausschließlich innerhalb `@media (min-width: 1280px)`: `.ausruestung-detail-slot { position: sticky; top: calc(var(--ausruestung-balken-hoehe, 0px) + 20px); }` und `.ausruestung-beschreibung-karte { max-height: calc(100vh − var(--ausruestung-balken-hoehe, 0px) − 40px); overflow-y: auto; }`. |
| Layout-Basis (INT-000125, unverändert) | `.ausruestung-layout` (Flex mit `gap: 20px`, `align-items: flex-start`) gibt dem sticky Flex-Kind den Reiseraum im Container; `.ausruestung-drittel` bleibt `flex: 1 1 0`; unterhalb von 1280 px stapelt das bestehende `@media (max-width: 1279px)` die Drittel. |
| Scrollpfad (Review-Prüfung) | Auf dem Pfad `app-container → app-main → chronicle-layout → chronicle-sheet → tabpanel → ausruestung-layout` gibt es keinen `overflow`-Ahnen — Sticky wirkt auf den Viewport-Scroll, gleiches Muster wie die produktiven Stickies der Chronik (INT-000095/096). |

### Datenfluss

1. Reiter „Ausrüstung“ öffnen → das Tabpanel `panel-ausruestung` (mit
   `ausruestungPanelRef`) wird gerendert; Kopf- und Balkenbereich stehen darüber.
2. Der Mess-Effekt (`useEffect` an `[aktiverReiter]`) liest die `offsetHeight`
   des Balkenbereichs und setzt `--ausruestung-balken-hoehe` am Panel; der
   `ResizeObserver` hält die Variable nach; ohne Balken bleibt sie `0px`.
3. `.ausruestung-detail-slot` klebt bei `Balkenhöhe + 20px`; die
   Beschreibungskarte bleibt mit ihrer Höhenbegrenzung vollständig im Viewport,
   sehr lange Beschreibungen scrollen innerhalb der Karte.
4. Auswahl eines Items am Ende einer langen Shop- oder Inventarliste → der
   Karteninhalt wechselt sofort; die klebende Karte liegt im sichtbaren
   Bereich, ohne Zurückscrollen (A1/A2).
5. Reiterwechsel → der Effekt läuft erneut und misst neu; im Bogen-Reiter endet
   er ohne Panel als No-op (verhaltensneutral).

### Validierung

- Reine Darstellungslogik: keine neue Eingabe-, Speicher- oder Geschäftsregel;
  kein Backend- und kein Datenmodell-Change; der Diff ist rein additiv
  (Klassen, Refs, namensraumgetrennter CSS-Block).
- Sticky-Regeln gelten ausschließlich ab 1280 px Fensterbreite — deckungsgleich
  mit dem bestehenden Stapel-Breakpoint (`max-width: 1279px`) und der
  Sticky-Grenze der Balken (INT-000095).
- Die CSS-Variable ist überall mit `0px`-Fallback gelesen
  (`var(--ausruestung-balken-hoehe, 0px)`); es gibt keine harte Abhängigkeit
  vom Vorhandensein der Balken.

### Fehlerverhalten

- Kein Balkenbereich (leere Attribut- und abgeleitete-Werte-Listen):
  `0px`-Fallback — die Karte klebt direkt unterhalb des Kopfbereichs; kein
  Fehlerzustand.
- Sehr lange Beschreibungen: Innen-Scroll der Karte; die Karte verlässt den
  Viewport nicht.
- Schmale Viewports: keine Sticky-Regeln — normaler Seitenfluss, alle Inhalte
  erreichbar und unverschnitten (TC-AUSR-STICKY-SCHMAL).
- Kein neuer Fehlerpfad: alle bestehenden Lade- und Aktionsfehler des Reiters
  (API-Ausfall, abgewiesener Kauf, Verkaufs-Sperre) bleiben unverändert.

### Persistenz

- Keine Änderung an gespeicherten Daten, Datenbankschema, Routen oder
  Migration: Die Sticky-Anzeige wird bei jedem Öffnen aus dem Layout berechnet;
  Geldbeutel, Inventar, Stückzahlen und Angelegt-Markierungen bleiben wie in
  INT-000125 im Charakterzustand gespeichert.

### Sicherheitsgrenzen

- Keine neuen Endpunkte und keine neuen Berechtigungswege; die Änderung ist
  reines Client-/CSS-Layout und verarbeitet keine Geheimnisse oder sensiblen
  Daten.

### Betroffene Dateien

| Datei | Änderung |
|---|---|
| `frontend/src/components/chronicle/CharacterSheet.tsx` | `balkenRef` am Balkenbereich, `ausruestungPanelRef` am Ausrüstungs-Tabpanel, Mess-Effekt (`useEffect` an `[aktiverReiter]`, `ResizeObserver`, `0px`-Fallback) samt INT-000126-Kommentar. |
| `frontend/src/components/chronicle/AusruestungView.tsx` | Klassen `ausruestung-detail-slot` (drittes Drittel) und `ausruestung-beschreibung-karte` (Beschreibungskarte) samt Kommentar; sonst unverändert. |
| `frontend/src/theme.css` | Namensraumgetrennter INT-000126-CSS-Block (sticky Slot, Kartenhöhe mit Innen-Scroll, `@media (min-width: 1280px)`). |
| `docs/anwenderhandbuch.md` | Ausrüstungs-Abschnitt: Sticky-Verhalten des Beschreibungsbereichs dokumentiert (Stand-Hinweis, drittes Drittel, Schritt 10, Erwartete Rückmeldungen). |
| `docs/technische-dokumentation.md` | Dieser Abschnitt. |
| `README.md` | Doku-Kurzreferenz: INT-000126 ergänzt. |

### Prüfungen

- Projektprüfungen laut Profil: `npm test`,
  `npm run typecheck --workspace=backend` und
  `npm run build --workspace=frontend` — grün (automatisierte Tests grün seit
  02.01.2027 17:37 UTC, `automatedTestsGreenAt` des Tickets). Der Diff ist
  frontendseitig rein additiv; die Backend-Tests sind davon unberührt.
- Review INT-000126 (PR #83): APPROVED ohne Findings — geprüft wurden die
  Sticky-Mechanik (sticky Flex-Kind mit Reiseraum durch `align-items:
  flex-start`, kein `overflow`-Ahne auf dem Scrollpfad, gleiches Muster wie
  INT-000095/096), die Verdeckungsfreiheit (opak klebende Balken, gemessener
  Klebe-Abstand mit `ResizeObserver` und `0px`-Fallback, Kartenhöhe mit
  Innen-Scroll, keine überschreibenden Inline-Styles), die schmalen Viewports
  (Sticky-Regeln nur `@media (min-width: 1280px)`, passend zum
  Stapel-Breakpoint), die Regression (Diff rein additiv; Geldbeutel,
  Shop-Filter, Warenkorb, Kauf, Schieberegler, Verkauf, Ressourcen,
  Charakterbogen-Reiter und das INT-000096-Detailfenster unverändert; der
  Ref-Anbau ist im Bogen-Reiter verhaltensneutral) und die Testabdeckung (kein
  Frontend-Unit-Test-Harness vorhanden — projektübliche manuelle QA für
  Layout-Änderungen).
- Manuelle QA am 02.01.2027 auf der QA-Instanz http://100.94.36.2:3000
  (QA-Commit `18ab445cbaf44a0e0828f07ab5c86705506ccdeb`, per `/api/health`
  verifiziert; Charakter „QA-Ausruestung-T01“, Desktop-Viewport,
  Accessibility Tree inkl. Bounding-Boxen; ausschließlich synthetische
  Testdaten, Bestandsdaten wurden testkonform geändert) — **9 von 9 PASSED**:
  TC-AUSR-STICKY-SHOP Klick auf „Zweihänder“ am Ende der 22-zeiligen
  Shop-Liste zeigt die Beschreibung sofort im Viewport (Box top 254, bottom
  648 bei 720 px Höhe), kein Zurückscrollen nötig; TC-AUSR-STICKY-INVENTAR
  dasselbe mit geschlossenem Shop in der 22-zeiligen Inventarliste (letzter
  Eintrag „Skavona ×1“, bottom 677 ≤ 720); die Beschreibung folgt der Auswahl;
  TC-AUSR-STICKY-CONTROLS keine verdeckten bedienbaren Inhalte —
  Kaufen-Klick, Shop-Mengenpfeile und alle Warenkorb-Steuerungen am Listenende
  klickbar und wirksam, nichts gekauft; TC-AUSR-STICKY-SCHMAL 1000×720:
  Drittel-Stapel lesbar und bedienbar, keine Überlappungen und keine
  abgeschnittenen Texte, Sticky dort freigestellt; TC-AUSR-REG-FILTER
  Waffenart-Filter, Namenssuche, Leer-Hinweis und Warenkorb-Persistenz beim
  Schließen/Wiederöffnen; TC-AUSR-REG-KAUF Kauf mit ausreichend Geld
  (Inventar +1, Lunare exakt gesenkt, Solare/Telare unverändert);
  TC-AUSR-REG-VERKAUF Angelegt-Sperre mit Hinweistext, Stückzahl-Dialog,
  Erlös in Lunaren, Ressourcen ohne „Zuweisen“-Button; TC-AUSR-NEG-KAUF-GELD
  abgewiesener Kauf ohne Abbuchung mit `role="alert"`;
  TC-AUSR-NEG-VERKAUF-ANGELEGT angelegtes Item nicht verkaufbar (deaktivierter
  Button mit Hinweistext, kein Dialog). Einziger Konsolenfehler war der
  erwartete abgewiesene Kauf-Request des Negativfalls.
