# Anwenderhandbuch: Charaktererstellung

Dieses Handbuch beschreibt zwei Funktionen der Charaktererstellung in „Max Character
Creator". Es beschreibt nur stabiles, beobachtbares Anwenderverhalten.

Inhalt:

- Testmodus: Schritte schnell mit Zufallswerten überspringen (INT-000018 / SF-000010)
- Kultur mit Entweder/Oder-Alternativen wählen (INT-000016 / SF-000009)
- Geschwindigkeit (GES) als abgeleiteter Wert (INT-000019 / SF-000011)
- Passive Boni auf Attribute und abgeleitete Werte (INT-000020 / SF-000012)
- Bonus-Felder nur mit Kürzeln beschriftet (INT-000021)
- Passive Boni schon im Schritt „7. Attribute" sehen (INT-000022)
- Vorteile und Meisterschaften mehrfach wählen (INT-000023 / SF-000014)
- Kosten und Punktbudget bei mehrfach gewählten Stärken in der Creation (INT-000027 / SF-000014)
- 1 Punkt für Stärken in „5. Kindheit" (INT-000028 / SF-000014)
- Charakterweite Obergrenze über alle Creation-Schritte (INT-000030 / SF-000014)
- Nicht mehrfach wählbare Stärken nur einmal pro Charakter (INT-000031 / SF-000014)
- Bonus-Felder direkt hinter dem Kürzel anordnen (INT-000032 / SF-000014)
- Attribute: Wert und Modifikator zusammen, einheitliche Kürzel (INT-000087 / SF-000027)
- Attributpaare an jedem Talent sehen (INT-000088 / SF-000027)
- Der Charakterbogen in der Chronik (INT-000089 / SF-000027)
- Der Chronik-Bogen im neuen Layout: 3 Spalten, Sticky-Balken, Identität im Kopf (INT-000095 / SF-000027)
- Der Chronik-Bogen: festes rechtes Drittel, Rassen-Vorteile über den Stärken, alles anklickbar (INT-000096 / SF-000027)
- Kampffertigkeiten ohne Attributpaare (INT-000097 / SF-000027)
- Der Chronik-Bogen in voller Bildschirmbreite: Infofenster im rechten Drittel (INT-000101 / SF-000027)
- Genau eine Meisterschaft je Fertigkeit in Schritt 9 (INT-000090 / SF-000028)
- Meisterschaftswahl bleibt im Auswahlfeld von Schritt 9 — Umwählen durch erneutes Öffnen statt Entfernen-Kreuz (INT-000102 / SF-000028)
- Bibliotheksreiter „Bestiarium" (bisher „Statblöcke") (INT-000103 / SF-000032)
- Bibliotheksreiter „Regeln“: Regeln nachschlagen, suchen und pflegen (INT-000104 / SF-000032)
- Bibliotheksreiter „Items“: Items nach fünf Kategorien anlegen, bearbeiten und löschen (INT-000105 / SF-000032)
- Bibliothek → Items: Attribute als Ankreuzfelder, Komplexität als Stufen-Panel mit „Anleitung“-Zusatz und Merkmale-Raster mit Instanz-Textfeld (INT-000106 / SF-000032)
- Bibliothek → Items: einheitliches Panel-Layout für „Attribute“/„Mindestattribute“, *-Merkmale als Checkbox mit Stufenfeld statt Instanz-Chips (INT-000107 / SF-000032)
- Bibliothek → Items: 5er-Raster für „Attribute“/„Mindestattribute“, fixer Zeilenabstand im Merkmale-Raster, alleinige Kategorie-Einträge als klickbare Karten (INT-000108 / SF-000032)
- Bibliothek → Items: Stufenfeld der *-Merkmale rechts neben dem Merkmal, nur die Ziffern 1–5, Umwandlung in eine römische Ziffer (INT-000109 / SF-000032)
- Bibliothek → Items: Pflicht-Panel „Waffenart“ unter der Kategorie für Nah- und Fernkampfwaffen, Anzeige in Listenkarte und Detailbereich (INT-000110 / SF-000032)
- Bibliothek → Items: optionales Beschreibungsfeld als letztes Formularfeld, Anzeige nur im Detailbereich (INT-000111 / SF-000032)
- Bibliothek → Items: Gegenstände aus einer Datei importieren (INT-000112 / SF-000033)
- Bibliothek → Items: Markierung unvollständiger Einträge (INT-000113 / SF-000033)
- Bibliothek → Items: Markdown-Fettformatierung beim Import ignorieren, „–“ gilt als keine Angabe (INT-000115 / SF-000033)
- Bibliothek → Items: Haken „Nachbearbeitet“ prüft beim Setzen die Vollständigkeit; weiterhin unvollständige Einträge bleiben markiert (INT-000116 / SF-000033)
- Ressourcen: neue Namen (Vermögen, Ansehen, Zuflucht, Mentor), die Ressource „Stand" und die Regeltexte in der Bibliothek (INT-000117 / SF-000034)
- Ausrüstungs-Reiter in der Chronik: Geldbeutel, Shop, Inventar und Verkauf (INT-000125 / SF-000035)

Technische Details: [`technische-dokumentation.md`](technische-dokumentation.md).

---

## Testmodus: Schritte schnell mit Zufallswerten überspringen

Der Testmodus hilft beim Testen späterer Seiten: Auf dem gerade offenen Schritt füllt
er alle Felder mit zufälligen, gültigen Werten, sodass Sie nur noch „Weiter" klicken
müssen. Er ist **nur** auf Systemen aktiv, auf denen die Umgebungsvariable
`SYSTEM=TEST` gesetzt ist. Ohne diese Variable gibt es den Button nicht und die
Anwendung verhält sich wie gewohnt.

### Voraussetzungen

- Sie arbeiten auf einer Testinstanz, die mit `SYSTEM=TEST` gestartet wurde. In der
  App selbst gibt es keinen Schalter, um den Testmodus ein- oder auszuschalten.
- Wenn Sie prüfen möchten, ob der Modus aktiv ist, ruft die Instanz `/api/config` auf:
  `{"testMode":true}` bedeutet aktiv, `{"testMode":false}` bedeutet inaktiv.
- Sie haben „Creation" geöffnet und einen Erstellvorgang gestartet („Neuen Charakter
  erstellen").

### Schritt für Schritt überspringen

1. Klicken Sie auf dem gewünschten Schritt auf **„Zufällig ausfüllen"**. Der Button
   steht in der unteren Leiste links neben „Zurück"; er hat einen gestrichelten Rand
   und ist damit klar vom „Weiter"-Button zu unterscheiden.
2. Alle Felder dieses Schritts sind nun gefüllt und „Weiter" ist aktiv. Klicken Sie
   auf **„Weiter"**, um in den nächsten Schritt zu gelangen.
3. Wiederholen Sie das auf jedem Folgeschritt, bis Sie die Seite erreicht haben, die
   Sie eigentlich testen möchten. Sie können jederzeit auch manuell auswählen oder
   die Zufallswerte überschreiben.
4. Auf dem letzten Schritt „10. Name" schließen Sie den Charakter wie gewohnt mit
   **„Charakter fertigstellen"** ab.

### Erwartete Rückmeldungen

- Der Button erscheint auf allen zehn Schritten: 1. Schicksal, 2. Rasse,
  3. Abstammung, 4. Kultur, 5. Kindheit, 6. Ausbildung, 7. Attribute,
  8. Hobbybedarf, 9. Meisterschaften, 10. Name.
- Nach dem Klick sind die Felder des aktuellen Schritts gesetzt; eine
  Validierungsfehlermeldung erscheint nicht und „Weiter" ist aktiv.
- Es werden ausschließlich Felder des aktuellen Schritts gefüllt. Der folgende
  Schritt startet wieder ungesetzt, solange Sie dort nicht „Zufällig ausfüllen"
  geklickt haben.
- Ein erneuter Klick erzeugt neue Zufallswerte; in der Regel ändert sich mindestens
  ein Wert. Alle Werte bleiben gültig.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Der Button fehlt | Die Instanz läuft nicht mit `SYSTEM=TEST`, bzw. eine Änderung des Flags ist im laufenden Prozess noch nicht wirksam. Prüfen Sie `/api/config`. Ein clientseitiger Schalter existiert nicht. |
| „Weiter" bleibt nach dem Klick inaktiv | Sie haben anschließend ein Feld manuell ungültig gemacht (z. B. geleert) oder die Bibliotheksdaten laden noch. Klicken Sie erneut auf „Zufällig ausfüllen". |
| Klick direkt nach Seitenaufruf | Wenn Daten noch laden, wird Ihr Klick vorgemerkt und automatisch ausgeführt, sobald die Daten verfügbar sind. |
| Andere Zufallswerte gewünscht | Klicken Sie einfach erneut auf „Zufällig ausfüllen", oder korrigieren Sie die Felder manuell. |

### Speicherung

- Die Zufallswerte werden über den normalen Erstellvorgang gespeichert und erst mit
  „Charakter fertigstellen" im Charakter abgelegt – es gibt keine gesonderte
  Testmodus-Speicherung.
- Schließen Sie den Charakter nicht ab, bleiben die Werte im laufenden Erstellvorgang
  erhalten; „Neuer Charakter" setzt ihn wie bisher zurück.

### Grenzen

- Der Testmodus ist eine Test-Hilfe: Er ersetzt keine manuelle Prüfung und ändert
  keine Spielregeln oder Validierungsregeln.
- Er füllt nur den jeweils aktuellen Schritt – nicht alle Schritte mit einem Klick.
- Außerhalb von `SYSTEM=TEST` verhält sich die Anwendung wie gewohnt: kein Button,
  keine sonstigen Änderungen.
- Die erzeugten Werte sind synthetische Testdaten.

---

## Kultur mit Entweder/Oder-Alternativen wählen (INT-000016 / SF-000009)

Anwenderhandbuch zum Schritt „4. Kultur" bei der Charaktererstellung (Stand: 25.11.2026).
Es beschreibt, wie Sie bei einer Kultur mit Entweder/Oder-Alternativen je Gruppe genau
eine Seite wählen und was Ihr Charakter dadurch erhält.
Technische Details: [`technische-dokumentation.md`](technische-dokumentation.md).
Anlegen und Pflegen der Kulturen: [`ANWENDER-KULTUREDITOR.md`](ANWENDER-KULTUREDITOR.md).

### Worum es geht

Kulturen können feste Zuweisungen enthalten (z. B. „Wahrnehmung 1") und
**Entweder/Oder-Gruppen** wie „Athletik 2 **oder** Akrobatik 1 + Heimlichkeit 1".
Beide Seiten einer Gruppe sind gleichwertig (gleiche Punktsumme – das prüft bereits die
Bibliothek beim Speichern). In der Charaktererstellung entscheiden Sie je Gruppe, welche
Seite Ihr Charakter erhält: Er bekommt genau die Einträge der gewählten Seite, die
Einträge der anderen Seite nicht.

### Voraussetzungen

- Sie haben Zugriff auf die App und öffnen in der Seitenleiste **„Creation"**.
- Sie haben einen neuen Erstellvorgang gestartet („Neuen Charakter erstellen") und die
  Schritte „1. Schicksal", „2. Rasse" und „3. Abstammung" abgeschlossen.
- Es existiert eine Kultur im Bibliothek-Tab „Kulturen", die „Gängig für" Ihre gewählte
  Rasse ist. Kulturen mit Alternativen legen Sie gemäß
  [`ANWENDER-KULTUREDITOR.md`](ANWENDER-KULTUREDITOR.md) an.

### Kultur wählen und Seite aussuchen

1. Klicken Sie im Schritt **„4. Kultur"** auf die Karte der gewünschten Kultur. Der
   Detailbereich rechts zeigt Name, Beschreibung, die festen Zuweisungen (Bereiche
   „Talente", „Waffentalente", „Magieschulen", „Stärken") und – wenn die Kultur
   Alternativen enthält – den Block **„Entweder/Oder-Gruppen"**.
2. Vergleichen Sie in jeder Gruppe beide Seiten („Seite 1"/„Seite 2") mit allen
   Einträgen und Werten, z. B. „Athletik 2" gegen „Akrobatik 1" + „Heimlichkeit 1".
3. Klicken Sie auf die gewünschte Seite. Sie erhält die Markierung **„✓ Seite X"** und
   eine Hervorhebung; die Markierung der anderen Seite entfällt.
4. Sie können die Entscheidung jederzeit ändern: Ein Klick auf die andere Seite ersetzt
   die bisherige Wahl – beide Seiten gelten nie gleichzeitig.
5. Enthält die Kultur mehrere Gruppen, wählen Sie jede Gruppe unabhängig voneinander.
6. Klicken Sie auf **„Weiter"**. Der Button ist aktiv, sobald eine Kultur gewählt ist
   **und** in jeder Gruppe eine Seite gewählt wurde.

### Erwartete Rückmeldungen

- **Keine Vorbelegung:** Nach der Kulturwahl ist zunächst keine Seite markiert und
  „Weiter" bleibt inaktiv, bis Sie je Gruppe entschieden haben.
- **Sichtbare Entscheidung:** Die gewählte Seite ist mit „✓ Seite X" und Hervorhebung
  markiert – bevor Sie den Schritt verlassen und jederzeit kontrollierbar.
- **Werte im Folgeschritt:** In „5. Kindheit" zeigen die Tabellen die Werte der
  gewählten Seite (Beispiel: Athletik 2 – oder bei Wahl der anderen Seite Akrobatik 1
  und Heimlichkeit 1, die ungewählte Seite bleibt 0).
- **Charakterbogen:** Im fertigen Charakter („Chronik") stehen die Einträge der
  gewählten Seite in „Fähigkeiten" bzw. „Stärken"; die Info-Zeile nennt die Kultur.

### Tastaturbedienung

- Mit der **Tab-Taste** erreichen Sie alle Seiten-Buttons der Gruppen sowie „Weiter".
- Mit **Leertaste** oder **Eingabe-Taste** wählen Sie die fokussierte Seite; die
  Markierung erscheint sofort. Alles ist auch ohne Maus bedienbar.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| „Weiter" bleibt inaktiv | Es ist keine Kultur gewählt oder in mindestens einer Gruppe fehlt die Entscheidung. Wählen Sie je Gruppe eine Seite. |
| Falsche Seite gewählt | Klicken Sie einfach auf die andere Seite – nur die zuletzt gewählte Seite zählt. |
| Verklickt bei der Kultur | Ein erneuter Klick auf dieselbe Kultur-Karte ändert nichts; Ihre Gruppenwahl bleibt erhalten. Erst der Wechsel zu einer anderen Kultur setzt die Gruppenwahl zurück. |
| Eintrag fehlt im Charakter | Der Charakter erhält genau die gewählte Seite. Prüfen Sie im Schritt „4. Kultur", welche Seite „✓" trägt, und ändern Sie die Wahl gegebenenfalls, bevor Sie abschließen. |

### Speicherung

- Die Wahl wird mit dem Schritt „Kultur" gespeichert und beim Abschluss
  („Charakter fertigstellen") mit dem Charakter abgelegt.
- Ihr Charakter erhält die Einträge der gewählten Seite genauso, als wären sie feste
  Kultureinträge – es gibt keinen Unterschied in den Werten des Charakterbogens.

### Grenzen

- **Wahlpflicht:** Je Gruppe muss genau eine Seite gewählt werden; der Schritt lässt
  sich nicht abschließen, solange eine Entscheidung fehlt (keine Überspring-Option).
  Im Testmodus kann „Zufällig ausfüllen" diese Wahl abnehmen (siehe oben).
- **Kulturen ohne Gruppen** zeigen keine Auswahlelemente und keine neuen Pflichtfelder;
  sie verhalten sich wie bisher („Weiter" ist direkt nach der Kulturwahl aktiv).
- **Keine Werteberechnung in der Erstellung:** Die Gleichwertigkeit beider Seiten ist
  in der Bibliothek erzwungen; die Erstellung rechnet die Werte nicht neu.
- **Bestand:** Bereits fertig erstellte Charaktere werden durch diese Funktion nicht
  geändert; die Wahl gilt für neue Erstellungs- und Bearbeitungsvorgänge.

---

## Geschwindigkeit (GES) als abgeleiteter Wert (INT-000019 / SF-000011)

Anwenderhandbuch zur Geschwindigkeit in der Charaktererstellung, in der Chronik und
in der Bibliothek (Stand: 27.11.2026). Die Geschwindigkeit wird **`GES`** genannt
und immer als **GES = GK + GE** berechnet: Größenklasse der gewählten Rasse plus
Modifikator des Attributs Gewandtheit. Sie ist ein abgeleiteter Wert — Sie geben ihn
nicht selbst ein, er ändert sich automatisch, wenn sich GK oder GE ändern.
Technische Details: [`technische-dokumentation.md`](technische-dokumentation.md).

### Worum es geht

Die Größenklasse (GK) kommt aus der gewählten Rasse (z. B. Mensch 3, Elf 2).
Gewandtheit (GEW) ist eines der zehn Attribute; maßgeblich für GES ist nicht der
Attributwert selbst, sondern sein Modifikator: 18 → +4, 14 → +2, 12 → +1,
10/11 → 0, 9/8 → −1. Beispiel: Mensch mit GK 3 und Gewandtheit 18 (+4) ergibt
**GES 7**.

### Voraussetzungen

- Sie haben die App geöffnet und in der Seitenleiste **„Creation"** einen
  Erstellvorgang gestartet und bis zum Schritt **„7. Attribute"** geführt; dabei
  ist in „2. Rasse" eine Rasse gewählt (damit die Größenklasse feststeht).
- Für die Chronik: Ein fertiggestellter Charakter ist in **„Chronik"** vorhanden.
- Für die Bibliothek: Die Seitenleiste mit dem Tab **„Abgeleitete Werte"** ist
  erreichbar.

### Geschwindigkeit in der Erstellung ablesen und beeinflussen

1. Öffnen Sie im Erstellvorgang den Schritt **„7. Attribute"** und scrollen Sie
   unter die Attributzuordnung zum Abschnitt **„Abgeleitete Werte"**.
2. Suchen Sie die Kachel **„Geschwindigkeit"** (auch „GES" möglich). Sie zeigt die
   Formel **„GK + GE"** und darunter den Wert.
3. Ordnen Sie im Bereich „Attribute zuordnen" dem Kasten **„GEW Gewandtheit"**
   einen Wert aus dem Werte-Pool zu, z. B. **18**. Neben dem Attributwert erscheint
   der Modifikator „+4", und die Geschwindigkeits-Kachel zeigt sofort **7** — ohne
   dass Sie die Seite neu laden.
4. Um den Wert zu ändern, ändern Sie eine der beiden Eingangsgrößen: Wählen Sie
   für GEW z. B. **14** (Modifikator „+2" → GES **5**), oder wechseln Sie in
   „2. Rasse" zu **Elf** (Größenklasse 2 → GES **4**). Die Kachel passt sich sofort
   an.

### Geschwindigkeit in Chronik und Bibliothek finden

- **Chronik:** Öffnen Sie den Charakter, sodass der Charakterbogen sichtbar wird.
  Im Abschnitt **„Abgeleitete Werte"** steht der Eintrag **„GES"** mit dem Wert.
  Er ist identisch zu dem Wert, den Sie in der Erstellung gesehen haben. Auch
  Charaktere, die schon vor der Einführung der Geschwindigkeit angelegt wurden,
  zeigen ihn — Sie müssen dafür nichts nachtragen.
- **Bibliothek:** Öffnen Sie den Tab **„Abgeleitete Werte"**. Der Eintrag
  **„Geschwindigkeit"** (Beschreibung „Bewegungsrate eines Charakters im Kampf")
  zeigt in der kursiven Zeile die Formel **„GK + GE"**. Die übrigen Einträge und
  Formeln bleiben unverändert.

### Erwartete Rückmeldungen

- Die Kachel in der Erstellung zeigt Beschriftung, Formel „GK + GE" und den
  berechneten Wert (Mensch/GEW 18 → „7").
- Jede Änderung an Gewandtheit oder Rasse wirkt sofort und ohne Neuladen.
- Der Charakterbogen zeigt denselben GES-Wert wie die Erstellung.
- Die bereits bekannten abgeleiteten Werte (z. B. Lebenspunkte, Verteidigung,
  Initiative) und ihre Formeln sind weiterhin vorhanden und unverändert.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Die Kachel zeigt „—" statt einer Zahl | Gewandtheit ist noch nicht zugeordnet. Ordnen Sie im Werte-Pool einen Wert dem Kasten „GEW Gewandtheit" zu. Ein Wert, der nur im Pool liegt, aber keinem Attribut zugeordnet ist, reicht nicht. |
| Der GES-Wert scheint falsch | Prüfen Sie die Größenklasse der gewählten Rasse und den Modifikator von Gewandtheit (18→+4, 14→+2, 12→+1, 10/11→0, 9/8→−1). GES ist immer GK + dieser Modifikator, nie der Rohwert der Gewandtheit. |
| Sie möchten den Wert direkt korrigieren | Das geht bewusst nicht: GES ist abgeleitet. Ändern Sie stattdessen die Rasse (GK) oder den Gewandtheitswert (GE). |
| Der Eintrag fehlt in der Bibliothek | Die Bibliothek ergänzt den Eintrag „Geschwindigkeit" beim Start der Instanz automatisch. Laden Sie die Seite nach einem Update neu. |

### Speicherung

- Schließen Sie den Charakter mit **„Charakter fertigstellen"** ab, wird GES mit
  ihm gespeichert und in der Chronik angezeigt.
- Für Bestandscharaktere wird GES automatisch aus deren vorhandenen Werten
  (Größenklasse und Gewandtheit) berechnet. Sie müssen ältere Charaktere weder
  neu speichern noch nachträglich bearbeiten; ihre übrigen Werte bleiben
  unverändert.

### Grenzen

- **Nicht manuell editierbar:** Es gibt für GES kein Eingabefeld, keinen Zähler
  und keine Auswahlliste — weder in der Erstellung noch im Charakterbogen.
- **Platzhalter statt Zahl:** Solange Gewandtheit nicht zugeordnet ist, steht „—".
  Es wird weder „0" noch die Größenklasse allein angezeigt.
- **Formelanzeige:** Die Formel „GK + GE" erscheint dort, wo auch die anderen
  abgeleiteten Werte ihre Formel zeigen (Erstellung und Bibliothek). Im
  Charakterbogen steht nur der Wert unter dem Kürzel „GES".
- **Keine Regression:** Bestehende abgeleitete Werte und Formeln bleiben
  unverändert; es werden keine vorhandenen Charakterdaten umgeschrieben.

---

## Passive Boni auf Attribute und abgeleitete Werte (INT-000020 / SF-000012)

Anwenderhandbuch für die Bibliothek, die Charaktererstellung und die Chronik.
Technische Details: [`technische-dokumentation.md`](technische-dokumentation.md).

**Stand INT-000087 (23.12.2026):** Das Kürzel der Fingerfertigkeit in den
Bonus-Feldern heißt jetzt **FIN** (nicht FF) und die Reihenfolge der
Attributkürzel ist MUT, KLU, INT, CHA, MYS, HIN, FIN, GEW, KON, KRA. Werte,
Eingabe und Anrechnung der Boni sind unverändert.

### Worum es geht

Meisterschaften und Vorteile/Stärken — auch rassenspezifische Vorteile — können
einen passiven Bonus auf ein Attribut oder einen abgeleiteten Wert erhalten.
Wählen Sie einen solchen Eintrag bei der Charaktererstellung oder vergeben Sie ihn
in der Chronik, wird der Bonus automatisch addiert: Bei Attributen direkt auf den
Wert, bei abgeleiteten Werten nach deren regulärer Berechnung obendrauf. Sie
müssen den Bonus nicht selbst im Charakterbogen eintragen.

### Voraussetzungen

- Sie erreichen in der Seitenleiste **„Bibliothek"** und dort die Unterreiter
  **„Meisterschaften"** und **„Stärken"**.
- Zum Anlegen/Bearbeiten: Ein Eintrag kann neu erstellt oder über die Karte und
  **„Bearbeiten"** geöffnet werden.
- Zum Erhalten des Bonus: Sie führen einen Erstellvorgang bis zur Wahl der Stärke
  („5. Kindheit") bzw. der Meisterschaft („9. Meisterschaften"), oder Sie öffnen
  in der **„Chronik"** einen fertigen Charakter mit verfügbaren XP.

### Passiven Bonus in der Bibliothek festlegen

1. Öffnen Sie **Bibliothek → Meisterschaften** oder **Bibliothek → Stärken** und
   klicken Sie auf **„+ Neu"** (oder wählen Sie eine Karte und **„Bearbeiten"**).
2. Füllen Sie die gewohnten Felder aus (z. B. „Name", „Effekt" bzw.
   „Beschreibung"). Bei Stärken wählen Sie als Kategorie **„Stärke"** oder
   **„Rassenvorteil/-nachteil"** mit Unterkategorie **„Vorteil"**.
3. Aktivieren Sie die Checkbox **„Passiver Bonus"**. Das Formular klappt unten
   die Ansicht **„Passive Boni"** auf.
4. Sie sehen zwanzig Felder, die ausschließlich mit den etablierten **Kürzeln**
   beschriftet sind: die zehn Attribute **MUT, KLU, INT, CHA, MYS, HIN, FIN, GEW,
   KON, KRA** und die zehn abgeleiteten Werte **LP** (Lebenspunkte), **FK**
   (Focus), **SP** (Spirit), **VTD** (Verteidigung), **KW** (Körperlicher
   Widerstand), **GW** (Geistiger Widerstand), **SS** (Schadensschwelle), **INI**
   (Initiative), **GK** und **GES** (Geschwindigkeit). Vollständige Namen wie
   „Lebenspunkte" erscheinen hier nicht als Feldbezeichnung. Tragen Sie hinter
   dem gewünschten Kürzel die Zahl ein, z. B. bei MUT eine **2** und bei LP eine
   **5**. Nur ganze Zahlen sind möglich; ein leeres Feld oder 0 bedeutet keinen
   Bonus, negative Werte wirken als Malus.
5. Klicken Sie auf **„Erstellen"** bzw. **„Speichern"**. Öffnen Sie den Eintrag
   erneut mit **„Bearbeiten"**, stehen Aktivierung und Werte wieder im Formular.

Hinweis: Seit INT-000032 steht jedes Textfeld direkt hinter seinem Kürzel, mit
einer größeren Lücke zum nächsten Paar (siehe Abschnitt „Bonus-Felder direkt
hinter dem Kürzel anordnen" unten). Die Kürzel, die Werte und die Bedienung
bleiben unverändert.

### Bonus bei der Charaktererstellung erhalten

- Wählen Sie in „5. Kindheit" eine Stärke mit passivem Bonus. Im fertigen
  Charakter ist das Attribut entsprechend erhöht (Beispiel: KON-Bonus +2 aus
  einer Stärke → Konstitution 14 wird zu 16).
- Rassenvorteile mit Bonus wirken ebenfalls, wenn die Rasse diese Vorteile
  gewährt.
- In „9. Meisterschaften" erscheint für jede Fertigkeit ab Wert 6, für die eine
  passende Meisterschaft mit Schwelle 1 verfügbar ist, ein Auswahlfeld
  **„Meisterschaft für {Fertigkeit}"**. Wählen Sie die Meisterschaft; ihr Bonus
  wird angerechnet (Beispiel: MUT-Bonus +2 → Mut 14 wird zu 16). Je Fertigkeit
  wird genau eine Meisterschaft gewählt — die Wahl bleibt als Wert im Feld
  stehen; eine erneute Wahl im selben Feld (Feld erneut öffnen und anders
  wählen) ersetzt die bisherige Auswahl dieser Fertigkeit (siehe Abschnitt
  „Genau eine Meisterschaft je Fertigkeit in Schritt 9" unten).
- Schließen Sie mit **„Charakter fertigstellen"** ab. In der Chronik sehen Sie
  die erhöhten Werte.

### Bonus in der Chronik vergeben

1. Öffnen Sie in der **Chronik** den Charakter und den Bereich **„XP ausgeben"**.
2. Wählen Sie als Aktion **„Neu erlernen: Stärke"** und als Ziel den Vorteil mit
   dem passiven Bonus.
3. Klicken Sie auf **„Ausgeben (… XP)"** und bestätigen Sie mit
   **„Ja, ausgeben"**.
4. Die betroffenen Werte im Charakterbogen sind nun erhöht (Beispiel: KON +3 und
   LP +5). Der Vorteil erscheint unter **„Stärken"**. Die Erhöhung bleibt auch
   nach dem Verlassen und erneuten Öffnen des Charakters sichtbar.

### Erwartete Rückmeldungen

- Die Checkbox „Passiver Bonus" klappt die Werte-Ansicht auf; ohne Haken bleibt
   sie verborgen und es werden keine Boni gespeichert.
- Jedes der zwanzig Felder trägt nur sein Kürzel (z. B. **LP** statt
   „Lebenspunkte", **KW** statt „Körperlicher Widerstand") — als sichtbare
   Beschriftung und für Screenreader als Name. Die Zuordnung Kürzel → Wert ist
   unverändert; es sind die im System etablierten Kürzel, wie sie auch im
   Charakterbogen verwendet werden.
- Nach dem Speichern erscheinen die gesetzten Werte beim erneuten „Bearbeiten"
   wieder im Formular; geänderte Werte ersetzen die vorherigen.
- Im Charakterbogen stehen die verbonusten Endwerte unter **„Attribute"** und
   **„Abgeleitete Werte"**; die gewählte Meisterschaft bzw. Stärke steht unter
   **„Meisterschaften"** bzw. **„Stärken"**.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Eine Dezimalzahl wird nicht übernommen | Es sind nur ganze Zahlen möglich. Aus „1,5" wird kein Dezimalbonus; geben Sie stattdessen eine ganze Zahl ein. |
| Ein bestehender Wert lässt sich nicht negativ machen | Markieren Sie den Wert, tippen Sie zuerst „-" und dann die Ziffer. Das Minus bleibt beim Ändern erhalten. |
| In „9. Meisterschaften" fehlt das Auswahlfeld | Die Fertigkeit erreicht den Wert 6 nicht, oder es ist keine Meisterschaft mit Schwelle 1 ohne blockierende Voraussetzung verfügbar. Lesen Sie den Hinweistext im Schritt und legen Sie die Meisterschaft ggf. entsprechend an. |
| Der Bonus wirkt nicht im Charakter | Prüfen Sie im Bibliotheksformular, ob „Passiver Bonus" aktiv ist und ein Wert hinter dem Stat steht. Nur aktive Einträge mit Werten wirken, und nur bei Wahl/Erlernen des Eintrags. |

### Speicherung

- Die Boni werden mit dem Bibliothekseintrag gespeichert und beim Bearbeiten
   wieder geladen.
- Bei der Wahl oder Vergabe werden sie einmalig in den Charakter übernommen und
   mit ihm gespeichert. Die ursprünglich eingegebenen Rohwerte bleiben erhalten;
   ein erneutes Berechnen zählt den Bonus dadurch nicht doppelt.

### Grenzen

- Es sind ausschließlich ganze Zahlen möglich; die zwanzig Attribute und
   abgeleiteten Werte sind fest vorgegeben, es kommen keine neuen Werte hinzu.
- In der Bonus-Ansicht stehen nur die Kürzel als Feldbezeichnung; vollständige
   Langnamen der abgeleiteten Werte erscheinen dort nicht. Eingabe, Speichern und
   Anrechnung bleiben davon unberührt.
- Boni wirken nur bei Wahl (Erstellung) oder XP-Vergabe (Chronik). Bereits fertig
   erstellte Charaktere werden nicht nachträglich verändert.
- Bei abgeleiteten Werten kommt der Bonus nach der regulären Berechnung
   obendrauf; er verändert nicht die Berechnungsgrundlage anderer Werte. Ein
   KON-Bonus verändert z. B. die Lebenspunkte nicht, ein GEW-Bonus lässt die
   bereits berechnete Geschwindigkeit unverändert.
- Der Charakterbogen zeigt die Endwerte, aber keine gesonderte Liste der
   vergebenen Boni; die Zusätze sind in den angezeigten Werten enthalten.
- Passive Boni werden im Bibliotheksformular gepflegt; der Dateiimport legt
   keine passiven Boni an.

---

## Passive Boni schon im Schritt „7. Attribute" sehen (INT-000022)

Anwenderhandbuch zur Charaktererstellung (Stand: 27.11.2026). Haben Sie vor dem
Attribut-Schritt eine Stärke, einen Vorteil oder einen Rassenvorteil mit
passivem Bonus gewählt, ist der Bonus bereits bei der Attributvergabe in den
angezeigten Werten enthalten. Sie müssen nicht bis zum fertigen Charakterbogen
warten, um Ihre Punkteverteilung zu planen. Das Anlegen und Pflegen der Boni in
der Bibliothek bleibt unverändert (siehe vorheriger Abschnitt). Technische
Details: [`technische-dokumentation.md`](technische-dokumentation.md).

### Worum es geht

Ein passiver Bonus auf ein Attribut wird direkt auf den angezeigten Attributwert
addiert (z. B. Konstitution 14 + 2 = 16). Ein Bonus auf einen abgeleiteten Wert
kommt nach dessen regulärer Berechnung obendrauf (z. B. Lebenspunkte 25 + 5 =
30). Die Anzeige im Attribut-Schritt entspricht damit exakt dem Wert, der später
im Charakterbogen steht. Es wird nichts weiter verändert: Ein GEW-Bonus ändert
nicht die bereits berechnete Geschwindigkeit, ein KON-Bonus nicht die
Lebenspunkte.

### Voraussetzungen

- Sie haben in der Seitenleiste **„Creation"** einen Erstellvorgang gestartet und
  bis zum Schritt **„7. Attribute"** geführt.
- In einem früheren Schritt haben Sie eine Stärke bzw. einen Vorteil mit
  aktivem passiven Bonus gewählt (z. B. in „5. Kindheit" oder „6. Ausbildung"),
  oder Ihre Rasse gewährt einen Rassenvorteil mit Bonus.
- Der Bonus ist im Bibliothekseintrag aktiviert und mit einer ganzen Zahl
  hinterlegt; nur ganze Zahlen (auch negative) wirken.

### Bonus bei der Attributvergabe ablesen

1. Gelangen Sie mit **„Weiter"** in den Schritt **„7. Attribute"**. Die Boni der
   bereits getroffenen Auswahlen sind automatisch geladen; Sie müssen nichts
   zusätzlich einstellen.
2. Würfeln oder tragen Sie Werte im Bereich **„Werte-Pool"** ein und ordnen Sie
   unter **„Attribute zuordnen"** jedem Attribut einen Wert zu.
3. Lesen Sie den Wert im jeweiligen Attributblock ab — er enthält den Bonus
   bereits. Beispiel: Haben Sie eine Stärke mit **KON +2** gewählt und ordnen
   **14** zu, zeigt der Block **„KON Konstitution"** den Wert **16**, nicht 14.
4. Scrollen Sie zum Abschnitt **„Abgeleitete Werte"**. Auch dort sind die Boni
   schon enthalten: Mit einem zusätzlichen Bonus **LP +5** zeigt die Kachel
   **„Lebenspunkte"** (Formel „( GK + KON ) * 5") den Wert **30** statt 25.
5. Schließen Sie den Charakter wie gewohnt ab. Im Charakterbogen (**„Chronik"**)
   stehen unter **„Attribute"** und **„Abgeleitete Werte"** dieselben Werte wie
   in der Vorschau.

### Erwartete Rückmeldungen

- Die verbonusten Werte erscheinen direkt in den Attributblöcken und
  Wert-Kacheln; es gibt kein gesondertes Bonus-Feld und keine Extra-Bestätigung.
- Ändern Sie einen zugeordneten Wert, passt sich die Anzeige sofort an — mit dem
  Bonus obendrauf. Ein Zurückspringen in frühere Schritte ist nicht nötig.
- Der im Attribut-Schritt abgelesene Wert und der Wert im fertigen
  Charakterbogen sind identisch (z. B. KON 16 in beiden Ansichten, LP 30 in
  beiden Ansichten).
- Ohne ausgewählten Bonus bleibt alles unverändert (KON 14, Lebenspunkte 25).

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Der Bonus fehlt im Attribut-Schritt | Prüfen Sie, ob die Bonusquelle in einem früheren Schritt tatsächlich gewählt wurde („5. Kindheit", „6. Ausbildung") bzw. ob Ihre Rasse den Rassenvorteil gewährt. Nur bis dahin bereits ausgewählte Quellen fließen ein. |
| Der Bonus wirkt grundsätzlich nicht | Öffnen Sie den Eintrag in **Bibliothek → Stärken/Meisterschaften** mit **„Bearbeiten"**: Die Checkbox „Passiver Bonus" muss aktiv sein und hinter dem Kürzel muss eine ganze Zahl stehen. |
| Der Wert ist überraschend hoch | Mehrere Bonusquellen addieren sich. Prüfen Sie Ihre gewählten Stärken/Vorteile und die von der Rasse gewährten Vorteile; inaktive oder leere Einträge zählen nicht. |
| Fehlermeldung „Passive Boni konnten nicht geladen werden" | Laden Sie den Schritt erneut. Bis die Boni verfügbar sind, erscheinen die unveränderten Rohwerte; es werden keine falschen Werte gespeichert. |
| Ein GEW-Bonus verändert die Geschwindigkeit nicht | Das ist erwartet: GES wird aus dem Rohwert der Gewandtheit berechnet; der Bonus erhöht nur den angezeigten GEW-Wert. |

### Speicherung

- Die Vorschau ist nur eine Anzeige: Sie speichert nichts und verändert Ihre
  eingegebenen Rohwerte nicht. Sie können die Attributvergabe beliebig oft
  ändern.
- Mit **„Charakter fertigstellen"** werden die Boni wie gewohnt in den Charakter
  übernommen und mit ihm gespeichert. Der Bonus wird dabei nicht doppelt
  gezählt.
- Bereits fertig erstellte Charaktere werden durch die Vorschau nicht verändert.

### Grenzen

- Es zählen nur Bonusquellen, die bis zum Attribut-Schritt bereits ausgewählt
  sind. Meisterschaften werden im Wizard üblicherweise erst in
  „9. Meisterschaften" gewählt und können daher in der Vorschau noch nicht
  erscheinen; ihr Bonus wird bei der Wahl berücksichtigt.
- Der Charakterbogen zeigt die Endwerte, aber keine gesonderte Liste der
  vergebenen Boni.
- Es gibt keine Eingabefelder für Boni im Attribut-Schritt: Die Werte sind
  abgeleitet und nur ablesbar.
- Inaktive, leere oder ungültige Bonusangaben wirken nicht; negative ganze
  Zahlen wirken als Malus.

---

## Vorteile und Meisterschaften mehrfach wählen (INT-000023 / SF-000014)

Anwenderhandbuch für Bibliothek, Charaktererstellung und Chronik (Stand: 28.11.2026).
Ein Vorteil/eine Stärke oder eine Meisterschaft kann als **mehrfach wählbar**
angelegt werden. Bis zur festgelegten Obergrenze können Sie ihn ganz normal erneut
wählen und bezahlen; im Charakterbogen erscheint er nur einmal mit römischer Zahl
(„Flink II"), und passive Boni werden für jede Auswahl addiert.
Technische Details: [`technische-dokumentation.md`](technische-dokumentation.md).

### Worum es geht

Normalerweise kann ein Vorteil oder eine Meisterschaft nur einmal gewählt werden.
Ist ein Eintrag in der Bibliothek als „mehrfach wählbar" markiert, bleibt er in der
Auswahl, bis die eingestellte Obergrenze erreicht ist. Jede weitere Auswahl kostet
genau das Gleiche wie die erste. Statt mehrerer gleichnamiger Zeilen zeigt der
Charakterbogen einen einzigen Eintrag mit römischer Zählung: „Flink" wird bei der
zweiten Auswahl zu „Flink II", bei der dritten zu „Flink III". Passive Boni werden
ebenfalls je Auswahl addiert: Gibt „Flink" **KON +1**, ergibt „Flink II" **KON +2**.

### Voraussetzungen

- Sie erreichen in der Seitenleiste **„Bibliothek"** und dort die Unterreiter
  **„Stärken"** und **„Meisterschaften"**, um die Mehrfachauswahl festzulegen.
- Für die Chronik: Ein fertiggestellter Charakter mit verfügbaren XP.
- Für die Erstellung: Ein Erstellvorgang bis zur Stärkenwahl („5. Kindheit")
  bzw. bis zu „9. Meisterschaften".

### Mehrfachauswahl in der Bibliothek festlegen

1. Öffnen Sie **Bibliothek → Stärken** oder **Bibliothek → Meisterschaften** und
   klicken Sie auf **„+ Neu"** (oder wählen Sie eine Karte und **„Bearbeiten"**).
2. Füllen Sie die gewohnten Felder aus (Name, Kosten, Beschreibung/Effekt usw.).
3. Aktivieren Sie die Checkbox **„mehrfach wählbar"**. Daraufhin erscheint das
   Textfeld **„maximale Auswahl-Obergrenze"** mit dem Hinweis
   „Nur ganze positive Zahlen (1, 2, 3, …).".
4. Tragen Sie die gewünschte Obergrenze ein, z. B. **3**. Es sind nur ganze
   positive Zahlen erlaubt — keine 0, keine negativen Zahlen, keine Dezimalzahlen
   und kein Text.
5. Klicken Sie auf **„Erstellen"** bzw. **„Speichern"**. Die Karte zeigt nun den
   Zusatz **„mehrfach wählbar (max 3)"**. Öffnen Sie den Eintrag erneut mit
   **„Bearbeiten"**, stehen Haken und Obergrenze wieder im Formular.

### Mehrfach in der Chronik erwerben

1. Öffnen Sie in der **Chronik** den Charakter und den Bereich **„XP ausgeben"**.
2. Wählen Sie als Aktion **„Neu erlernen: Stärke"** und als Ziel z. B. **„Flink"**.
   Die Schaltfläche **„Ausgeben (… XP)"** zeigt den regulären Preis.
3. Klicken Sie auf **„Ausgeben (… XP)"** und bestätigen Sie mit
   **„Ja, ausgeben"**.
4. Solange die Obergrenze nicht erreicht ist, bleibt das Ziel unter
   **„— Ziel wählen —"** vorhanden und kostet bei jedem Kauf gleich viel. Ist die
   Obergrenze erreicht, verschwindet es aus der Liste.
5. Im **„XP-Verlauf"** steht für jeden Kauf ein eigener Eintrag mit demselben
   XP-Betrag.

### Mehrfach bei der Charaktererstellung wählen

1. In Schritt **„5. Kindheit"** wählen Sie die Stärke per Klick aus; ein erneuter
   Klick auf die gewählte Karte wählt sie wieder ab (Toggle). Der Button zeigt
   den Stand, z. B. **„Auswahl 1 / 2"** bei Obergrenze 2. Hier stehen nur
   **1 Punkt** zur Verfügung (siehe Abschnitt „1 Punkt für Stärken in ‚5.
   Kindheit'" unten): Bei Kosten 1 ist damit nur eine Auswahl möglich, auch wenn
   die Obergrenze 2 wäre. Danach erscheint keine zweite Karte.
   In den Schritten **„6. Ausbildung"** und **„8. Hobbybedarf"** erscheint nach
   der ersten Auswahl eine identische, ebenfalls anklickbare Karte direkt
   darunter; jede weitere Auswahl erzeugt eine weitere Karte, bis Obergrenze oder
   Budget erschöpft sind. Eine gesonderte Hervorhebung, ein Bereich über dem
   Fenster und ein Kreuz zum Entfernen gibt es dabei nicht.
2. In Schritt **„9. Meisterschaften"** wählen Sie im Feld
   **„Meisterschaft für {Fertigkeit}"** die mehrfach wählbare Meisterschaft. Die
   gewählte Meisterschaft bleibt als Wert im jeweiligen Feld stehen — auch dann,
   wenn die characterweite Obergrenze erreicht ist; in **anderen** Feldern wird
   sie dann nicht mehr angeboten. Die Obergrenze gilt dabei für den ganzen
   Charakter, auch wenn Sie die Meisterschaft für mehrere Fertigkeiten gewählt
   haben. Je Fertigkeit wird dabei genau eine Meisterschaft gewählt: Wählen Sie
   dieselbe mehrfach wählbare Meisterschaft für eine zweite Fertigkeit, ist das
   eine weitere Auswahl im Sinne der Obergrenze — für dieselbe Fertigkeit kann
   sie nicht doppelt gewählt werden (siehe Abschnitt „Genau eine Meisterschaft
   je Fertigkeit in Schritt 9" unten). Wählen Sie in demselben Feld erneut
   (Feld öffnen, anders wählen), ersetzt die neue Wahl die bisherige Auswahl
   dieser Fertigkeit.
3. Schließen Sie den Wizard wie gewohnt mit **„Charakter fertigstellen"** ab.

Hinweis: In den Punkteschritten **„6. Ausbildung"** und **„8. Hobbybedarf"** kostet jede weitere Auswahl einer mehrfach wählbaren Stärke erneut Punkte; das Punktbudget begrenzt die Auswahl zusätzlich zur Obergrenze. Auch **„5. Kindheit"** hat inzwischen ein Punktbudget (1 Punkt) — siehe die Abschnitte „Mehrfach wählbar: Kosten und Punktbudget in der Creation" und „1 Punkt für Stärken in ‚5. Kindheit'" unten.

Hinweis: Seit INT-000030 gilt die Obergrenze für mehrfach wählbare **Stärken** charaktersweit über alle Creation-Schritte hinweg: Was Sie in einem Schritt gewählt haben, zählt auch in allen späteren Schritten mit. Ist die Obergrenze erreicht, wird die Stärke dort nicht mehr als auswählbare Karte angeboten — auch wenn noch Punkte übrig sind. Siehe Abschnitt „Charakterweite Obergrenze über alle Creation-Schritte" unten. Für Meisterschaften galt diese characterweite Zählung bereits.

### Darstellung und Boni im Charakterbogen

- Unter **„Stärken"** bzw. **„Meisterschaften"** steht genau **ein** Eintrag mit
  römischem Suffix: nach zwei Auswahlen „Flink II" statt zwei Zeilen „Flink".
- Passive Boni werden je Auswahl addiert: „Flink" mit **KON +1** ergibt bei zwei
  Auswahlen **KON +2**. Bei einem Rohwert von 14 zeigt der Charakterbogen also
  **16**, nicht 15. Dasselbe gilt für abgeleitete Werte.
- Die Vorschau im Schritt **„7. Attribute"** zeigt bereits die summierten Boni
  (siehe Abschnitt „Passive Boni schon im Schritt ‚7. Attribute' sehen").

### Erwartete Rückmeldungen

- Die Checkbox blendet das Obergrenzen-Feld ein; die Karte weist auf
  „mehrfach wählbar (max N)" hin.
- Bei einer ungültigen Obergrenze erscheint die Meldung
  „Maximale Auswahl-Obergrenze: bitte eine positive ganze Zahl eingeben (z. B. 3)."
  und es wird nichts gespeichert.
- Der Eintrag bleibt bis zur Obergrenze auswählbar und kostet bei jeder Auswahl
  den regulären Preis; danach ist er aus der Auswahl verschwunden.
- Der Charakterbogen zeigt einen einzigen Eintrag mit römischer Zählung und die
  summierten Boni; der XP-Verlauf listet jede Auswahl einzeln.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Die Obergrenze wird nicht übernommen | Nur ganze positive Zahlen sind erlaubt. Aus „0", „-2", „1,5" oder „abc" wird keine gültige Obergrenze; geben Sie z. B. „3" ein. |
| Die Checkbox ist gesetzt, das Feld fehlt | Aktivieren Sie „mehrfach wählbar" im Erstellungs-/Bearbeitungsformular; das Feld „maximale Auswahl-Obergrenze" erscheint dann. |
| Der Eintrag verschwindet zu früh oder bleibt zu lange | Prüfen Sie im Bibliothekseintrag, ob „mehrfach wählbar" aktiv ist und welche Obergrenze eingestellt ist. |
| Der Preis wirkt ungewöhnlich | Jede Auswahl kostet den regulären Preis wie beim ersten Mal; die Obergrenze verändert den Preis nicht. |
| Zwei gleichnamige Einträge im Charakterbogen | Mehrfach gewählte Einträge werden zu einem Eintrag mit römischer Zahl zusammengefasst. Prüfen Sie die Obergrenze, wenn mehr Auswahlen als erwartet möglich sind. |
| Der Bonus fehlt oder ist zu niedrig | Die Checkbox „Passiver Bonus" muss aktiv sein und eine ganze Zahl enthalten; jeder Kauf zählt genau einmal. |

### Speicherung

- Die Mehrfach-Konfiguration wird mit dem Bibliothekseintrag gespeichert und beim
  erneuten „Bearbeiten" wieder angezeigt.
- Jede Auswahl wird einzeln gespeichert und im XP-Verlauf einzeln protokolliert;
  die Zusammenfassung zu „Flink II" ist nur die Anzeige, die Rohauswahlen bleiben
  erhalten.
- Passive Boni werden mit dem Charakter gespeichert. Bereits fertig erstellte
  Charaktere werden durch eine geänderte Konfiguration nicht nachträglich
  verändert; sie wirkt erst bei der nächsten Wahl bzw. dem nächsten Kauf.

### Grenzen

- Die Obergrenze gilt pro Eintrag und — seit INT-000030 — für Stärken charaktersweit
  über alle Creation-Schritte hinweg, für Meisterschaften im Schritt „9. Meisterschaften"
  über alle Fertigkeiten hinweg.
- Es sind ausschließlich ganze positive Zahlen erlaubt; 0, negative und dezimale
  Werte sowie Text werden abgewiesen.
- Einträge ohne „mehrfach wählbar" behalten das bisherige Verhalten: Nach einem
  Kauf werden sie nicht erneut angeboten.
- Der Dateiimport der Bibliothek legt keine Mehrfach-Konfiguration an; stellen Sie
  sie bei Bedarf über „Bearbeiten" ein.
- Bestehende, bereits fertig erstellte Charaktere werden nicht nachträglich
  umgeschrieben.

---

## Mehrfach wählbar: Kosten und Punktbudget in der Creation (INT-000027 / SF-000014)

Anwenderhandbuch für die Punkteschritte der Charaktererstellung (Stand: 28.11.2026). Wählen Sie eine mehrfach wählbare Stärke in einem Schritt mit Punktbudget erneut, kostet das jedes Mal den regulären Preis. Das verbleibende Punktbudget und die maximale Auswahl-Obergrenze begrenzen die Auswahl gemeinsam. Technische Details: [`technische-dokumentation.md`](technische-dokumentation.md).

Hinweis: Die maximale Auswahl-Obergrenze wird dabei seit INT-000030 **charaktersweit** gezählt: Auswahlen aus „5. Kindheit" und früheren Punkteschritten zählen in späteren Schritten mit (siehe Abschnitt „Charakterweite Obergrenze über alle Creation-Schritte" unten). Das Punktbudget bleibt zusätzlich wirksam.

Hinweis: „5. Kindheit" hat inzwischen ebenfalls ein Punktbudget, aber nur 1 Punkt — siehe Abschnitt „1 Punkt für Stärken in ‚5. Kindheit'" unten. Die Schritte 6 und 8 bleiben wie hier beschrieben (2 bzw. 3 Punkte).

### Worum es geht

Eine mehrfach wählbare Stärke (z. B. „Flink", Kosten 1, Obergrenze 2) bleibt in der Auswahl, bis die Obergrenze erreicht ist. In den Schritten **„6. Ausbildung"** („Stärken-Punkte: 2") und **„8. Hobbybedarf"** („Stärken-Punkte: 3") wird jeder Auswahl — auch der zweiten und jeder weiteren — der Preis vom Punktbudget abgezogen. Sind die Punkte aufgebraucht, können Sie nichts weiter auswählen, selbst wenn die Obergrenze noch frei wäre. Umgekehrt bleibt ein Punkt übrig, wenn die Obergrenze zuerst erreicht ist; den können Sie für eine andere Stärke ausgeben.

### Voraussetzungen

- Sie führen einen Erstellvorgang bis **„6. Ausbildung"** oder **„8. Hobbybedarf"**; der Zähler **„Stärken-Punkte"** und der Abschnitt **„N Stärken wählen"** sind sichtbar.
- In **Bibliothek → Stärken** ist eine Stärke als **„mehrfach wählbar"** mit positiver Obergrenze und einem Kostenwert angelegt (siehe Abschnitt „Vorteile und Meisterschaften mehrfach wählen").

### Schritt für Schritt: mehrfach wählen und Punkte beachten

1. Lesen Sie den Zähler **„Stärken-Punkte"** ab, z. B. **2**.
2. Klicken Sie auf die Karte der mehrfach wählbaren Stärke, z. B. **„Flink"**, **„1 Punkt"**. Die Karte bleibt als gewählte Karte im Abschnitt „2 Stärken wählen" stehen (zugänglich als gedrückt erkennbar), der Zähler sinkt auf **1**, und direkt darunter erscheint eine identische, ebenfalls auswählbare Karte **„Flink"**.
3. Klicken Sie auf die darunter erschienene zweite Karte **„Flink"**. Der Zähler sinkt auf **0**; jetzt stehen zwei identische Karten **„Flink"**, beide weiterhin anklickbar. Eine dritte Karte erscheint nicht, weil die Obergrenze 2 erreicht ist. Die Bezeichnung **„Flink II"** gibt es nur im fertigen Charakterbogen, nicht im Auswahlbereich.
4. Hätten Sie mehr Punkte als die Obergrenze zulässt, bliebe der Restpunkt für eine andere Stärke; ist das Budget vor der Obergrenze aufgebraucht, erscheint keine weitere identische Karte und ein Klick auf die zusätzliche Karte wird nicht angenommen.
5. Möchten Sie eine Auswahl zurücknehmen, klicken Sie die betreffende gewählte Karte **„Flink"** erneut an. Pro Klick wird genau eine Auswahl abgewählt und genau ein Punkt erstattet (Zähler 0 → 1 → 2). Die Kartenanzahl folgt weiterhin derselben Regel wie bei der Auswahl: Je verbleibender Auswahl steht eine Karte, und solange Obergrenze **und** Restbudget eine weitere Auswahl erlauben, bleibt eine identische, auswählbare Karte darunter. Nach dem Abwählen von zwei auf eine Auswahl stehen daher weiterhin zwei Karten (eine gewählt, eine identisch auswählbar); erst wenn die letzte Auswahl zurückgenommen ist, bleibt eine einzelne Karte. Es gibt weder ein Kreuz noch eine Schaltfläche **„Flink entfernen"** noch eine gesonderte Darstellung über dem Auswahlbereich.

### Erwartete Rückmeldungen

- Nach **jeder** Auswahl sinkt „Stärken-Punkte" um den Kostenwert; „Fertigkeits-Punkte" und „Ressourcen-Punkte" bleiben unverändert.
- Im Auswahlbereich steht **je Auswahl eine identische Karte** mit dem einfachen Namen („Flink"), nicht „Flink II". Die römische Zählung und die summierten Boni erscheinen nur im Ergebnis bzw. Charakterbogen.
- Ist die Obergrenze erreicht **oder** das Budget aufgebraucht, wird keine weitere Karte angeboten; eine Fehlermeldung erscheint nicht.
- Ein erneuter Klick auf eine gewählte Karte nimmt genau eine Auswahl zurück und erstattet den Punkt. Die Kartenanzahl richtet sich weiterhin nach Auswahlzahl, Obergrenze und Restbudget: Bei einer verbleibenden Auswahl und ausreichendem Restbudget bleiben zwei identische Karten sichtbar (eine gewählt, eine auswählbar); nach der letzten Abwahl bleibt eine einzelne Karte.
- „Weiter" ist erst aktiv, wenn alle drei Zähler (Fertigkeiten, Ressourcen, Stärken) auf 0 sind.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Die zusätzliche Karte erscheint nicht, obwohl „Auswahl 2 / 3" noch frei ist | Das Punktbudget ist aufgebraucht. Wählen Sie eine andere Auswahl ab oder schließen Sie den Schritt mit den verfügbaren Punkten ab. |
| Die zusätzliche Karte erscheint nicht, obwohl noch Punkte übrig sind | Die maximale Auswahl-Obergrenze ist erreicht. Geben Sie den Restpunkt für eine andere Stärke aus. |
| Sie sehen „Flink II" im Auswahlbereich | Das sollte nicht passieren; dort stehen ausschließlich Karten mit dem einfachen Namen. „Flink II" erscheint nur im Charakterbogen. |
| Ein Klick wird nicht angenommen | Entweder Budget oder Obergrenze ist erschöpft. Die zusätzliche Karte ist dann nicht auswählbar; es gibt keine Fehlermeldung. |
| Ein Punkt wurde nicht erstattet | Klicken Sie die betreffende gewählte Karte erneut an; pro Klick wird genau eine Auswahl abgewählt und ein Punkt erstattet. |

### Speicherung

- Die Auswahlen werden im laufenden Erstellvorgang gespeichert und mit **„Charakter fertigstellen"** in den Charakter übernommen. Es gibt keinen gesonderten Kosten-Eintrag.
- Die Zusammenfassung zu „Flink II" betrifft nur die Anzeige; die einzelnen Auswahlen bleiben erhalten, und passive Boni werden pro Auswahl addiert.

### Grenzen

- Die Kostenabzugswirkung gibt es in allen Schritten mit einem Stärken-Punktzähler: **„5. Kindheit"** mit 1 Punkt (Bezeichnung **„Stärken Punkte:"**, INT-000028), **„6. Ausbildung"** mit 2 und **„8. Hobbybedarf"** mit 3 Punkten. In „5. Kindheit" ist wegen des 1-Punkt-Budgets auch bei mehrfach wählbaren Stärken mit Obergrenze ≥ 2 nur eine Auswahl möglich.
- Der Preis entspricht dem in der Bibliothek konfigurierten Kostenwert; die Obergrenze verändert den Preis nicht.
- Bereits fertig erstellte Charaktere werden nicht nachträglich geändert; Chronik-Käufe zum regulären Preis bleiben unverändert.
- Die Änderung betrifft nur die Auswahl in der Creation; Konfiguration, römische Zählung und Bonus-Aggregation bleiben wie beschrieben.

---

## 1 Punkt für Stärken in „5. Kindheit" (INT-000028 / SF-000014)

Anwenderhandbuch für den Creation-Schritt „5. Kindheit" (Stand: 28.11.2026).
Hier steht für die Stärkenwahl genau **1 Punkt** zur Verfügung. Die Überschrift
heißt jetzt **„Stärken Punkte: 1"** (nicht mehr „Stärken gewählt"). Jede Auswahl
kostet ihren regulären Preis; bei einer Stärke mit Kosten 1 können Sie daher nur
**eine** Stärke wählen — auch wenn sie mehrfach wählbar ist und eine Obergrenze
von 2 oder mehr hat. Technische Details:
[`technische-dokumentation.md`](technische-dokumentation.md).

Hinweis: Seit INT-000030 zählt die Auswahl aus Schritt 5 auch in die charaktersweite Obergrenze der späteren Schritte mit; umgekehrt kann eine in einem späteren Schritt erreichte Obergrenze die Karte beim erneuten Öffnen von Schritt 5 sperren (siehe Abschnitt „Charakterweite Obergrenze über alle Creation-Schritte" unten). Am 1-Punkt-Budget in Schritt 5 ändert sich dadurch nichts.

### Worum es geht

In Schritt „5. Kindheit" verteilen Sie wie gewohnt 20 Fertigkeitspunkte. Zusätzlich
wählen Sie eine Stärke, und dafür haben Sie genau 1 Punkt. Klicken Sie auf eine
Stärke mit Kosten 1, sinkt der Zähler auf **„Stärken Punkte: 0"**. Danach ist keine
weitere Stärke auswählbar — weder dieselbe mehrfach wählbare Stärke noch eine
andere. Der vorherige Text „Stärken gewählt" gibt es in diesem Schritt nicht mehr.

### Voraussetzungen

- Sie führen einen Erstellvorgang bis zum Schritt **„5. Kindheit"**; die Zähler
  **„Stärken Punkte: 1"** und **„Fertigkeits-Punkte: 20"** sind sichtbar.
- In **Bibliothek → Stärken** ist mindestens eine Stärke mit einem Kostenwert
  angelegt. Stärken, die mehr als 1 Punkt kosten, sind in diesem Schritt nicht
  auswählbar.

### Schritt für Schritt: eine Stärke wählen

1. Lesen Sie den Zähler **„Stärken Punkte: 1"** ab.
2. Klicken Sie im Bereich **„Stärke wählen"** auf die gewünschte Stärke, z. B.
   **„Flink"** mit **„1 Punkt"**. Ist sie mehrfach wählbar, zeigt die Karte
   **„Auswahl 0 / 2"**.
3. Der Zähler sinkt auf **„Stärken Punkte: 0"**. Es bleibt bei genau einer
   ausgewählten Karte **„Flink"**; wegen des 1-Punkt-Budgets erscheint keine
   zweite identische Karte — auch bei Obergrenze 2 nicht und kein
   **„Auswahl 2 / 2"**.
4. Möchten Sie die Stärke wechseln, klicken Sie die gewählte Karte **„Flink"**
   erneut an. Der Punkt wird vollständig erstattet (**„Stärken Punkte: 1"**),
   die Karte ist wieder ungewählt und erneut auswählbar. Es gibt keine
   Schaltfläche **„{Name} entfernen"** und kein Kreuz.
5. Verteilen Sie die 20 Fertigkeitspunkte und klicken Sie auf **„Weiter"**. Der
   Button ist erst aktiv, wenn beide Zähler auf 0 sind.

### Erwartete Rückmeldungen

- Der Zähler zeigt **„Stärken Punkte: 1"** bzw. nach der Auswahl **„Stärken Punkte: 0"**;
  „Stärken gewählt" erscheint nicht mehr. „Fertigkeits-Punkte" bleibt unverändert.
- Nach der Auswahl bleibt genau eine ausgewählte Karte; eine weitere identische
  Karte erscheint nicht, weil der 1 Punkt aufgebraucht ist. Eine Fehlermeldung
  erscheint nicht.
- Bei einer mehrfach wählbaren Stärke steht **„Auswahl 1 / 2"**, nie **„Auswahl 2 / 2"**.
- Ein erneuter Klick auf die gewählte Karte wählt sie ab; der Punkt ist wieder
  verfügbar und die Karte erneut auswählbar.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Eine zweite Auswahl wird nicht angenommen | In Schritt 5 reicht der 1 Punkt nur für eine Stärke. Klicken Sie die gewählte Karte erneut an, um eine andere zu wählen. |
| „Auswahl 2 / 2" fehlt | Erwartet: Die Obergrenze wäre zwar frei, das 1-Punkt-Budget verhindert die zweite Auswahl. Zwei Auswahlen sind weiterhin in „6. Ausbildung" und „8. Hobbybedarf" möglich. |
| Die gewünschte Stärke wird nicht angeboten | Ihre Kosten liegen über 1 Punkt. In Schritt 5 sind nur Stärken mit Kosten 1 wählbar. |
| Der Punkt ist nach dem Abwählen noch 0 | Klicken Sie die betreffende Karte erneut an; pro Klick wird genau eine Auswahl abgewählt und ein Punkt erstattet. |

### Speicherung

- Die Auswahl wird im laufenden Erstellvorgang gespeichert und mit
  **„Charakter fertigstellen"** in den Charakter übernommen. Es gibt keinen
  gesonderten Kosten-Eintrag.
- Bereits fertig erstellte Charaktere werden nicht nachträglich verändert.

### Grenzen

- Schritt 5 hat genau **1 Punkt**; eine zweite Auswahl — auch einer mehrfach
  wählbaren Stärke — ist hier nicht möglich.
- Nur Stärken mit Kosten 1 sind in diesem Schritt wählbar; der Preis entspricht
  dem in der Bibliothek konfigurierten Kostenwert.
- Die Schritte **„6. Ausbildung"** (2 Punkte) und **„8. Hobbybedarf"** (3 Punkte)
  sowie Chronik-Käufe, römische Zählung und summierte Boni bleiben unverändert.

---

## Charakterweite Obergrenze über alle Creation-Schritte (INT-000030 / SF-000014)

Anwenderhandbuch für die Charaktererstellung (Stand: 28.11.2026). Die **maximale Auswahl-Obergrenze** einer mehrfach wählbaren Stärke ist ein **globales Limit für den ganzen Charakter**, kein Limit je Schritt. Was Sie in einem Schritt gewählt haben, zählt in allen späteren Schritten mit. Technische Details: [`technische-dokumentation.md`](technische-dokumentation.md).

Hinweis: Seit INT-000031 gilt die charaktersweite Zählung auch für Stärken **ohne** „mehrfach wählbar": Diese sind pro Charakter nur einmal wählbar und werden in Folge-Schritten nicht mehr angeboten (siehe Abschnitt „Nicht mehrfach wählbare Stärken nur einmal pro Charakter" unten). Die hier beschriebene Obergrenze für mehrfach wählbare Stärken bleibt unverändert.

### Worum es geht

Eine mehrfach wählbare Stärke (z. B. „Flink", Kosten 1, Obergrenze 2) bleibt nur so lange auswählbar, wie die charaktersweite Auswahlzahl unter der Obergrenze liegt. Haben Sie die Obergrenze — etwa in „6. Ausbildung" — erreicht, wird „Flink" in „8. Hobbybedarf" nicht mehr als auswählbare Karte angeboten, **auch wenn dort noch Stärken-Punkte übrig sind**. Die Karte kann dann nur noch als deaktivierte Karte sichtbar sein; anklicken lässt sie sich nicht. Das Punktbudget jedes Schritts (1/2/3 Punkte) gilt weiterhin zusätzlich.

### Voraussetzungen

- Eine Stärke ist in **Bibliothek → Stärken** als **„mehrfach wählbar"** mit positiver Obergrenze angelegt (siehe Abschnitt „Vorteile und Meisterschaften mehrfach wählen").
- Sie führen einen Erstellvorgang durch die Schritte **„5. Kindheit"**, **„6. Ausbildung"** und **„8. Hobbybedarf"**; die Zähler **„Stärken Punkte:"** bzw. **„Stärken-Punkte:"** und der Bereich **„N Stärken wählen"** sind sichtbar.

### Schritt für Schritt: Auswahlen zählen über alle Schritte

1. Wählen Sie „Flink" in „6. Ausbildung" zweimal. Die Anzeige **„Auswahl 2 / 2"** zeigt, dass die charaktersweite Obergrenze erreicht ist; der Zähler „Stärken-Punkte" sinkt auf 0.
2. Klicken Sie auf **„Weiter"** und durchlaufen Sie „7. Attribute" bis **„8. Hobbybedarf"**. Dort stehen z. B. wieder „Stärken-Punkte: 3" und „3 Stärken wählen" zur Verfügung.
3. Suchen Sie nach „Flink": Es gibt **keine aktivierbare Karte** mehr. „Flink" ist höchstens als deaktivierte Karte mit „Auswahl 2 / 2" sichtbar. Ein Klick wird nicht angenommen — die Obergrenze gilt für den ganzen Charakter, nicht nur für den aktuellen Schritt.
4. Hätten Sie „Flink" stattdessen schon in „5. Kindheit" einmal gewählt (dort reicht der 1 Punkt nur für eine Auswahl), zählt diese Auswahl in „6. Ausbildung" mit: Dort ist nur noch **eine** weitere Auswahl möglich, bevor „Auswahl 2 / 2" erreicht ist.
5. Möchten Sie eine Auswahl zurücknehmen, klicken Sie die betreffende gewählte Karte erneut an (Toggle). Die charaktersweite Auswahlzahl sinkt; die Stärke wird in einem späteren oder erneut geöffneten früheren Schritt wieder als auswählbare Karte angeboten, sofern Obergrenze und Punktbudget es zulassen.

### Erwartete Rückmeldungen

- Die Anzeige **„Auswahl N / M"** zählt N über alle Creation-Schritte hinweg (charaktersweit), nicht nur im aktuellen Schritt.
- Nach Erreichen der Obergrenze in einem Schritt wird die Stärke in jedem weiteren Schritt mit Stärkenwahl nicht mehr auswählbar angeboten — unabhängig vom dort verfügbaren Punktbudget.
- Das Punktbudget wirkt zusätzlich: Sind die Punkte eines Schritts aufgebraucht, endet die Auswahl auch dann, wenn die Obergrenze noch nicht erreicht ist.
- Nach dem Abwählen steigt der Zähler „Stärken-Punkte"/„Stärken Punkte" um den regulären Preis, und die Karte ist wieder auswählbar.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| „Flink" fehlt in einem späteren Schritt, obwohl Punkte übrig sind | Die charaktersweite Obergrenze ist bereits in einem früheren Schritt erreicht. Wählen Sie eine Auswahl in einem beliebigen Schritt ab, um die Obergrenze wieder freizugeben. |
| Eine Karte lässt sich nicht anklicken | Entweder ist die charaktersweite Obergrenze erreicht oder das Punktbudget des Schritts aufgebraucht. Prüfen Sie „Auswahl N / M" und den Zähler. |
| Die Obergrenze scheint nicht zu zählen | Prüfen Sie im Bibliothekseintrag, ob „mehrfach wählbar" aktiv und die Obergrenze eine positive ganze Zahl ist. |
| Beim erneuten Öffnen eines früheren Schritts ist die Karte gesperrt | Eine Auswahl in einem späteren Schritt zählt ebenfalls in das charaktersweite Limit; heben Sie dort eine Auswahl auf. |

### Speicherung

- Die Auswahlen werden wie zuvor in den einzelnen Creation-Schritten gespeichert und mit **„Charakter fertigstellen"** in den Charakter übernommen. Es gibt keinen gesonderten Obergrenzen-Eintrag.
- Die Zusammenfassung zu „Flink II" betrifft nur die Anzeige; die einzelnen Auswahlen bleiben erhalten, und passive Boni werden weiterhin pro Auswahl addiert.

### Grenzen

- Die charaktersweite Zählung betrifft mehrfach wählbare **Stärken** in den Creation-Schritten („5. Kindheit", „6. Ausbildung", „8. Hobbybedarf" sowie über die Kultur gewährte Stärken) mit ihrer jeweiligen Obergrenze. Nicht mehrfach wählbare Stärken sind seit INT-000031 ebenfalls charaktersweit auf eine Auswahl begrenzt (siehe Abschnitt „Nicht mehrfach wählbare Stärken nur einmal pro Charakter" unten).
- Für **Meisterschaften** in „9. Meisterschaften" galt die characterweite Obergrenze bereits; sie bleibt unverändert.
- Das Punktbudget je Schritt (1/2/3 Punkte), der Kostenabzug, die römische Zählung, die summierten Boni und Chronik-Käufe bleiben unverändert.
- Bereits fertig erstellte Charaktere werden nicht nachträglich verändert.

---

## Nicht mehrfach wählbare Stärken nur einmal pro Charakter (INT-000031 / SF-000014)

Anwenderhandbuch für die Charaktererstellung (Stand: 29.11.2026). Eine Stärke,
bei der in der Bibliothek die Checkbox **„mehrfach wählbar"** nicht gesetzt ist,
können Sie für Ihren Charakter **nur ein einziges Mal** wählen. Haben Sie sie in
einem Schritt gewählt, wird sie in allen späteren Schritten mit Stärkenwahl nicht
mehr als anklickbare Karte angeboten — auch wenn dort noch Punkte übrig sind.
Technische Details: [`technische-dokumentation.md`](technische-dokumentation.md).

### Worum es geht

Schon innerhalb eines Schritts war eine nicht mehrfach wählbare Stärke nach der
Auswahl nicht erneut anklickbar. Seit INT-000031 gilt das **für den ganzen
Charakter**: Eine Auswahl in „5. Kindheit" sperrt dieselbe Stärke auch in
„6. Ausbildung" und „8. Hobbybedarf" — und umgekehrt eine Auswahl in
„6. Ausbildung" in „8. Hobbybedarf". Die Karte bleibt höchstens als deaktivierte
Karte sichtbar; ein Klick hat keine Wirkung. Wichtig: Das Punktbudget der
Schritte (1/2/3 Punkte), der Kostenabzug und die Zähler ändern sich dadurch nicht.

### Voraussetzungen

- Sie führen einen Erstellvorgang durch die Schritte **„5. Kindheit"**,
  **„6. Ausbildung"** und **„8. Hobbybedarf"**; die Zähler **„Stärken Punkte:"**
  bzw. **„Stärken-Punkte:"** sind sichtbar.
- In **Bibliothek → Stärken** ist mindestens eine Stärke ohne „mehrfach
  wählbar" mit einem Kostenwert angelegt (Beispiel: **„Zäh"**, 1 Punkt).

### Schritt für Schritt: einmal wählen und gesperrt finden

1. Wählen Sie in **„5. Kindheit"** die Stärke **„Zäh"** (Kosten 1). Der Zähler
   **„Stärken Punkte: 1"** sinkt auf **0**; die Karte ist als gewählt markiert.
2. Klicken Sie auf **„Weiter"** und durchlaufen Sie die Zwischenschritte bis
   **„6. Ausbildung"**. Dort stehen z. B. „Stärken-Punkte: 2" und weitere
   Stärken zur Auswahl.
3. Suchen Sie nach „Zäh": Die Karte ist **nicht anklickbar** (deaktiviert) bzw.
   wird nicht mehr angeboten. Ein Klick wird nicht angenommen, der Zähler
   bleibt bei 2. Eine zweite Auswahl entsteht nicht.
4. In **„8. Hobbybedarf"** („Stärken-Punkte: 3") ist „Zäh" ebenfalls gesperrt —
   trotz verfügbarer Punkte.
5. Hätten Sie „Zäh" zuerst in „6. Ausbildung" gewählt, wäre sie in
   „8. Hobbybedarf" nicht mehr auswählbar.
6. Möchten Sie die Auswahl zurücknehmen, klicken Sie die gewählte Karte in dem
   Schritt erneut an, in dem Sie sie gewählt haben (Toggle). Der Punkt wird
   erstattet und die Stärke ist in späteren oder erneut geöffneten Schritten
   wieder auswählbar, sofern das Punktbudget reicht. Es bleibt weiterhin genau
   eine Auswahl.

### Erwartete Rückmeldungen

- Nach der Auswahl zeigt der Zähler des Ursprungsschritts den um den Preis
  verringerten Wert.
- In Folge-Schritten bleibt der Zähler unverändert (z. B. 2 bzw. 3), obwohl die
  Stärke nicht mehr auswählbar ist; eine Fehlermeldung erscheint nicht.
- Es gibt genau **eine** Auswahl der Stärke — auch nach erneutem Öffnen eines
  früheren Schritts.
- Nach dem Abwählen ist die Karte wieder aktivierbar und der Zähler um den
  regulären Preis höher.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Die Stärke fehlt oder ist deaktiviert, obwohl Punkte übrig sind | Sie wurde bereits in einem anderen Creation-Schritt gewählt und ist charaktersweit gesperrt. Klicken Sie die gewählte Karte im Ursprungsschritt erneut an, um sie freizugeben. |
| Ein Klick auf die Karte wird nicht angenommen | Die Stärke ist nicht mehrfach wählbar und bereits einmal ausgewählt, oder das Punktbudget des Schritts ist aufgebraucht. |
| Ich möchte die Stärke in einem späteren Schritt erneut wählen | Das ist nicht möglich; wählen Sie eine andere Stärke oder heben Sie die bestehende Auswahl auf. |
| Der Zähler ist nach dem Abwählen noch 0 | Klicken Sie die betreffende gewählte Karte erneut an; pro Klick wird genau eine Auswahl abgewählt und ein Punkt erstattet. |

### Speicherung

- Die Auswahl wird im jeweiligen Creation-Schritt gespeichert und mit
  **„Charakter fertigstellen"** in den Charakter übernommen. Es gibt keinen
  gesonderten Sperr-Eintrag; die Sperre wird bei jedem Öffnen aus den Auswahlen
  aller Schritte neu bestimmt.
- Bereits fertig erstellte Charaktere werden nicht nachträglich verändert.

### Grenzen

- Die charaktersweite Einmal-Regel gilt für **nicht mehrfach wählbare** Stärken
  in den Creation-Schritten („5. Kindheit", „6. Ausbildung", „8. Hobbybedarf"
  sowie über die Kultur gewährte Stärken).
- Stärken mit aktivierter Checkbox **„mehrfach wählbar"** behalten ihre
  Obergrenze, die über alle Schritte gemeinsam zählt (INT-000030) — siehe
  Abschnitt „Charakterweite Obergrenze über alle Creation-Schritte".
- Für **Meisterschaften** in „9. Meisterschaften" und für Chronik-XP-Käufe
  bleibt das bisherige Verhalten unverändert.
- Punktbudget (1/2/3 Punkte), Kostenabzug, römische Zählung („Flink II"),
  summierte passive Boni und das Toggle-Muster mit identischen Karten bleiben
  unverändert. Passive Boni werden weiterhin numerisch auf die Attributwerte
  angerechnet; eine Textanzeige wie „GES +2" gibt es nicht.

---

## Bonus-Felder direkt hinter dem Kürzel anordnen (INT-000032 / SF-000014)

Anwenderhandbuch für die Bibliothek (Stand: 29.11.2026). Beim Erstellen und
Bearbeiten einer Stärke — und ebenso einer Meisterschaft — steht im Fenster
**„Passive Boni"** jedes Eingabefeld direkt hinter dem Kürzel, zu dem es gehört.
Zwischen zwei Paaren ist der Abstand deutlich größer. Die Kürzel, die Werte und
die Bedienung der Boni bleiben unverändert. Technische Details:
[`technische-dokumentation.md`](technische-dokumentation.md).

**Stand INT-000087 (23.12.2026):** Das Kürzel der Fingerfertigkeit heißt jetzt
**FIN** (nicht FF) und die Reihenfolge der Attributkürzel ist MUT, KLU, INT,
CHA, MYS, HIN, FIN, GEW, KON, KRA. Die Anordnung der Paare ändert sich nicht.

### Worum es geht

Früher stand zwischen einem Kürzel und seinem Textfeld eine große Lücke, sodass
nicht sofort erkennbar war, welches Feld zu welchem Kürzel gehört. Jetzt gilt
durchgehend das Muster **„Kürzel, Textfeld, große Lücke, nächstes Kürzel"**:
Das Textfeld steht unmittelbar rechts neben seinem Kürzel, und erst nach dem
Paar folgt der größere Abstand zum nächsten Kürzel. Betroffen sind alle 20
Kürzel und beide Formulare (Stärken und Meisterschaften), die dasselbe Fenster
verwenden.

### Voraussetzungen

- Sie erreichen in der Seitenleiste **„Bibliothek"** die Unterreiter
  **„Stärken"** und **„Meisterschaften"**.
- Sie öffnen **„+ Neu"** oder wählen eine Karte und klicken auf
  **„Bearbeiten"**.
- Die Checkbox **„Passiver Bonus"** ist aktiviert; nur dann ist das Fenster
  **„Passive Boni"** sichtbar.

### So erkennen Sie die Zuordnung

1. Aktivieren Sie im Formular die Checkbox **„Passiver Bonus"**. Unten klappt
   das Fenster **„Passive Boni"** auf.
2. Lesen Sie die Kürzel in der bekannten Reihenfolge: **MUT, KLU, INT, CHA,
   MYS, HIN, FIN, GEW, KON, KRA, LP, FK, SP, VTD, KW, GW, SS, INI, GK, GES**.
3. Jedes Kürzel hat **direkt rechts daneben sein eigenes Textfeld**, z. B.
   „MUT [ 2 ]". Der Abstand zum nächsten Paar („KLU …") ist deutlich größer.
4. Tragen Sie den Bonus in das Textfeld hinter dem gewünschten Kürzel ein,
   z. B. **2** bei MUT. Nur ganze Zahlen sind möglich; ein leeres Feld oder 0
   bedeutet keinen Bonus, negative Werte wirken als Malus.
5. Klicken Sie auf **„Erstellen"** bzw. **„Speichern"** und öffnen Sie den
   Eintrag mit **„Bearbeiten"** erneut: Aktivierung und Werte stehen wieder an
   derselben Stelle.

### Erwartete Rückmeldungen

- Das Bonusfenster erscheint nur bei aktivierter Checkbox „Passiver Bonus";
  ohne Haken ist es nicht sichtbar.
- Alle 20 Paare sind gleich aufgebaut: Kürzel, zugehöriges Textfeld, größere
  Lücke, nächstes Kürzel. Es gibt keine zusätzliche unbenannte Feld-Kombination
  und kein Textfeld ohne Kürzel.
- Die Kürzel und ihre zugänglichen Namen sind unverändert; Screenreader lesen
  jedes Paar als eine Gruppe, die nach dem Kürzel benannt ist und genau ein
  Textfeld enthält.
- Ein eingetragener Wert bleibt genau in dem Feld, in das Sie ihn getippt
  haben — ein benachbartes Kürzel erhält ihn nicht. Beim erneuten Öffnen
  erscheinen dieselben Werte.
- Die Konfiguration „mehrfach wählbar"/„maximale Auswahl-Obergrenze", das
  Speichern und die Bonuswirkung in Erstellung und Chronik verhalten sich wie
  zuvor.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Das Textfeld scheint zum falschen Kürzel zu gehören | Lesen Sie das Kürzel direkt links neben dem Feld; genau dieses Kürzel gehört zum Wert. Der größere Abstand steht erst nach dem Paar. |
| Das Bonusfenster fehlt | Aktivieren Sie die Checkbox „Passiver Bonus". Ohne Haken werden keine Felder angezeigt und keine Boni gespeichert. |
| Der Bonus wirkt nicht im Charakter | Prüfen Sie, ob „Passiver Bonus" aktiv ist und hinter dem Kürzel eine ganze Zahl steht; nur aktive Einträge mit Werten wirken. |
| Die Obergrenze wird nicht übernommen | „mehrfach wählbar" muss aktiv sein; die Obergrenze muss eine positive ganze Zahl sein (z. B. 3). Andernfalls erscheint „Maximale Auswahl-Obergrenze: bitte eine positive ganze Zahl eingeben (z. B. 3)." |

### Speicherung

- Die Anordnung betrifft nur die Darstellung im Formular. Gespeichert werden
  wie zuvor Kürzel → ganze Zahl im Bibliothekseintrag.
- Beim „Bearbeiten" werden Aktivierung und Werte in denselben Feldern
  wiederhergestellt; bereits fertig erstellte Charaktere ändern sich nicht.

### Grenzen

- Die Anordnung ist eine rein visuelle bzw. strukturelle Änderung des
  Bonusfensters: Sie fügt keine neuen Felder, Kürzel oder Pflichtangaben
  hinzu und ändert keine Werte.
- Die genaue Größe der „großen Lücke" ist Gestaltungsentscheidung; maßgeblich
  ist, dass das Textfeld direkt hinter dem Kürzel steht und die Paare
  voneinander getrennt sind.
- Die Anordnung gilt für alle 20 Paare und für Stärken wie für Meisterschaften,
  weil beide dasselbe Fenster verwenden.
- Eingabe, Speichern, Laden, mehrfach wählbare Konfiguration und die
  Anrechnung der Boni in Creation und Chronik bleiben unverändert.

---

## Attribute: Wert und Modifikator zusammen, einheitliche Kürzel (INT-000087 / SF-000027)

Anwenderhandbuch für Charaktererstellung, Chronik und Bibliothek (Stand:
23.12.2026). Überall, wo ein Attributwert oder sein Modifikator angezeigt wird,
stehen beide gemeinsam da — im Format **„12 (+1)"**. Das System hat genau **zehn
Attribute** mit einheitlichen Kürzeln (den ersten 3 Buchstaben in Caps):
**MUT, KLU, INT, CHA, MYS, HIN, FIN, GEW, KON, KRA**. HIN steht überall für
**Hingabe** (nie für „Hinterhalt"), Fingerfertigkeit heißt **FIN** (statt FF),
Gewandtheit wird vollständig „Gewandtheit" geschrieben und Kraft heißt „Kraft"
(nicht „Körperkraft"). Technische Details:
[`technische-dokumentation.md`](technische-dokumentation.md).

**Stand INT-000088 (23.12.2026):** In der Bibliothek tragen alle 46
Nicht-Kampftalente jetzt die verbindliche Zuordnung (z. B. Alchemie
**„FIN · KLU"** statt „INT/FIN"); überall, wo ein Talent angezeigt wird,
erscheinen seine beiden Attributkürzel im Format „GEW · KRA" ohne Modifikator
(siehe Abschnitt „Attributpaare an jedem Talent sehen" unten). Für diese
Talente sind die Bearbeiten-Dropdowns „Attribut 1"/„Attribut 2" gesperrt.

### Worum es geht

Der Modifikator ergibt sich aus dem Attributwert: 12 → +1, 14 → +2, 11/10 → 0,
9 → −1 (Formel: `(Wert − 10) / 2`, abgerundet). Früher zeigte der
Chronik-Charakterbogen nur den Attributwert; jetzt sehen Sie Wert und
Modifikator an derselben Stelle, ohne selbst rechnen zu müssen. Ältere
Charaktere, die noch unter dem Altkürzel **FF** gespeichert wurden, werden beim
Lesen automatisch auf **FIN** abgebildet — ihre Werte bleiben erhalten.

### Voraussetzungen

- Sie haben **Creation** oder **Chronik** geöffnet; für die Chronik existiert
  mindestens ein Charakter mit Status „Fertig".
- Für die Bibliothek: Unterreiter **„Fähigkeiten"**.

### Wo Sie Wert und Modifikator ablesen

1. **Erstellung, Schritt „7. Attribute":** Ordnen Sie im Bereich „Attribute
   zuordnen" einem Attribut einen Wert aus dem Werte-Pool zu. Auf der
   Attributkarte stehen Wert und Modifikator gemeinsam, z. B. **„14 (+2)"** —
   zusätzlich zu den passiven Boni aus früheren Schritten (siehe „Passive Boni
   schon im Schritt ‚7. Attribute' sehen").
2. **Chronik, Charakterbogen:** Öffnen Sie den Charakter und den Abschnitt
   **„Attribute"**. Alle zehn Attribute stehen mit Vollnamen und jeweils
   **„wert (mod)"** da, z. B. **Hingabe 12 (+1)**, **Fingerfertigkeit 11 (0)**,
   **Kraft 7 (-2)**.
3. **Bibliothek, Fähigkeiten:** Die Attributangaben der Fertigkeiten und
   Magieschulen verwenden die einheitlichen Kürzel, z. B. Alchemie
   **„INT/FIN"**. In den Bearbeiten-Dropdowns „Attribut 1"/„Attribut 2" wählen
   Sie aus: „Keines, MUT (Mut), KLU (Klugheit), INT (Intuition), CHA
   (Charisma), MYS (Mystik), HIN (Hingabe), FIN (Fingerfertigkeit), GEW
   (Gewandtheit), KON (Konstitution), KRA (Kraft)".

### Erwartete Rückmeldungen

- Überall, wo ein Attributwert sichtbar ist, steht auch sein Modifikator — und
  umgekehrt. Kein Wert erscheint ohne Modifikator.
- Attribute ohne Zuordnung zeigen in der Erstellung nur **„—"**, ohne Wert und
  ohne Modifikator.
- Es gibt genau zehn Attribute; „Hinterhalt", „FF", „Gewandheit" (ohne „theit")
  und „Körperkraft" erscheinen nirgends als Attributname.
- Bestehende Charaktere und Bibliothekseinträge zeigen dieselben Werte wie
  zuvor; nur Kürzel und Beschriftung sind einheitlich.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Ein Attribut zeigt keinen Modifikator | In der Erstellung bedeutet „—" ohne Modifikator, dass dem Attribut noch kein Werte-Pool-Wert zugeordnet ist. Ordnen Sie einen Wert zu. |
| Sie sehen „FF" oder „Hinterhalt" | Das sollte nicht mehr vorkommen. Falls ein Bildschirm es dennoch zeigt, aktualisieren Sie die Instanz; aktuelle Versionen zeigen FIN bzw. „Hingabe". |
| Ein alter Charakter hatte einen Wert unter FF | Er wird beim Lesen automatisch unter FIN angezeigt; der Wert selbst ist nicht verloren und wird nicht geändert. |
| Der Modifikator scheint falsch | Prüfen Sie die Formel: 12→+1, 14→+2, 11→0, 9→−1 (abgerundet `(Wert − 10) / 2`). Passive Boni sind im angezeigten Wert bereits enthalten. |

### Speicherung

- An der Speicherung Ihrer Charaktere ändert sich nichts: Nur Anzeige,
  Beschriftung und interne Kürzel-Konstanten wurden vereinheitlicht. Werte,
  Preise und Berechnungen bleiben unverändert.
- Alte gespeicherte Zustände mit FF bleiben kompatibel: Beim Öffnen (und bei
  einer XP-Ausgabe) werden die Kürzel wert-erhaltend auf FIN abgebildet;
  unbekannte oder ungewöhnliche Einträge werden nicht verworfen.

### Grenzen

- Unzugewiesene Attribute in der Erstellung zeigen nur „—" — weder Wert noch
  Modifikator.
- Der Modifikator folgt der festen Formel und ist nicht separat einstellbar.
- Es gibt weiterhin genau zehn Attribute; zusätzliche Kürzel (z. B. ein eigenes
  „Stärke"-Attribut) gibt es nicht — Stä/KK sind das Kürzel KRA.
- Bereits fertig erstellte Charaktere werden nicht nachträglich umgeschrieben;
  die Normierung erfolgt beim Lesen.

---

## Attributpaare an jedem Talent sehen (INT-000088 / SF-000027)

Anwenderhandbuch für Bibliothek und Charaktererstellung (Stand: 23.12.2026).
Immer, wo ein Talent angezeigt wird, stehen jetzt auch die **beiden Attribute**
dazu, die es modifiziert — als Kürzel im Format **„GEW · KRA"**, ohne
Modifikatorwert. Alle 46 Nicht-Kampftalente tragen in der Bibliothek die
verbindliche Zuordnung aus Ihrer Liste; die Kampffertigkeiten zeigen
**kein** Attributpaar (siehe „Kampffertigkeiten ohne Attributpaare" unten).
Technische Details:
[`technische-dokumentation.md`](technische-dokumentation.md).

### Worum es geht

Jedes Talent hängt an genau zwei Attributen, z. B. Wahrnehmung an Intuition und
Klugheit („INT · KLU"). Diese Zuordnung wird jetzt an jeder Anzeige mitgeliefert:
in der Bibliothek, in den Punkteschritten der Erstellung, an den Auswahl-Karten
von Abstammung und Kultur und im Meisterschaften-Schritt. Es stehen nur die
Kürzel da — nie „(+1)" oder „(−2)" an der Talentzeile. Der Modifikator am
Attribut selbst (z. B. „Mut 14 (+2)" in Schritt 7 oder im Charakterbogen) ist
eine andere Anzeige und bleibt wie gehabt.

### Voraussetzungen

- Sie haben die App geöffnet und erreichen in der Seitenleiste
  **„Bibliothek"** oder **„Creation"**.
- Die Instanz läuft mit der aktuellen Version (Update vom 23.12.2026); nach
  einem Update einmal die Seite neu laden.

### Wo Sie die Attributpaare ablesen

1. **Bibliothek → Fähigkeiten:** Jede Zeile listet Talentname und
   Attributkürzel, z. B. Akrobatik **GEW · KRA** oder Alchemie **FIN · KLU**.
   Über die Filterbuttons **„Fertigkeit"**, **„Kampffertigkeit"** und
   **„Magieschule"** grenzen Sie die Liste ein. Ein Klick auf einen Eintrag
   öffnet rechts den Detailbereich; seine Kopfzeile zeigt das Paar ebenfalls,
   z. B. **„Fertigkeit · Max: 18 · INT · KLU"** für Wahrnehmung. Bei
   Kampffertigkeiten steht dort **kein** Paar.
2. **Erstellung, Schritte „5. Kindheit", „6. Ausbildung" und „8. Hobbybedarf":**
   Die Talenttabellen für Fertigkeiten und Magieschulen haben eine zusätzliche
   Spalte **„Attribute"** mit dem Paar je Zeile. In der Tabelle
   **„Kampffertigkeiten"** entfällt diese Spalte.
3. **Erstellung, Schritt „3. Abstammung" und Schritt „4. Kultur":** Die
   Auswahl-Karten und Einträge (auch die Entweder/Oder-Gruppen der Kultur)
   zeigen das Paar neben dem Talentwert.
4. **Erstellung, Schritt „9. Meisterschaften":** Die Talentzeilen und die
   Magieschul-Header tragen das Paar.

### Erwartete Rückmeldungen

- Alle Nicht-Kampftalente zeigen exakt die vereinbarten Paare, z. B.
  Wahrnehmung **INT · KLU**, Anführen **MUT · CHA**, Überleben **INT · KON**,
  Stärkungsmagie **MYS · KRA**.
- Die sieben Kampffertigkeiten sind unverändert vorhanden — Handgemenge,
  Hiebwaffen, Kettenwaffen, Klingenwaffen, Schusswaffen, Stangenwaffen und
  Wurfwaffen — zeigen aber **kein** Attributpaar mehr.
- An keiner Talentzeile und in keinem Talent-Detailkopf steht ein
  Modifikatorwert wie „(+1)" — nur die Kürzel.
- Zwei sichtbare Besonderheiten bleiben erhalten (bewusst nicht stillschweigend
  angepasst): Der Bibliothekseintrag heißt **„Motorik"** mit **FIN · GEW**
  (Ihre Liste führt „Feinmotorik"; in der Erstellung zeigt der Name
  „Feinmotorik" das Paar FIN · GEW, ohne den Bibliothekseintrag zu ändern), und
  die Magieschule **„Kampfmagie"** zeigt **MUT · MYS**.
- Die Modifikatoranzeigen an den Attributen selbst (Schritt 7, Charakterbogen,
  z. B. „Mut 14 (+2)") sind unverändert.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Im Bibliotheks-Editor sind „Attribut 1"/„Attribut 2" gesperrt | Erwartet: Für alle 46 Nicht-Kampftalente gilt die verbindliche Zuordnung; es erscheint der Hinweis „Verbindliche Zuordnung laut SF-000027 – die Attributfelder dieses Talents sind gesperrt." Bei Kampffertigkeiten werden die Attributfelder gar nicht angeboten (siehe „Kampffertigkeiten ohne Attributpaare"). |
| Eine selbst geänderte Attributzuordnung ist nach Neustart weg | Die tabellengebundenen Paare werden beim Start der Instanz auf die verbindliche Tabelle zurückgesetzt; jede Rücksetzung wird im Serverprotokoll protokolliert. Der Serverbetreiber kann es dort nachlesen. |
| „Feinmotorik" fehlt in der Bibliothek | Die Bibliothek führt diesen Eintrag unter dem Namen „Motorik" (FIN · GEW). Diese Namensdiskrepanz ist dokumentiert und wird nicht stillschweigend umbenannt; die Anzeigen in der Erstellung zeigen für „Feinmotorik" das korrekte Paar. |
| Ein Talent zeigt ohne Attributpaar | Bei Fertigkeiten und Magieschulen: Meist waren die Bibliotheksdaten gerade nicht geladen. Laden Sie die Seite neu; die Auswahl- und Punktevergabe funktioniert auch ohne Paar weiter. Bei Kampffertigkeiten ist das Paar **absichtlich** nicht vorhanden. |
| Sie vermissen den Modifikator neben dem Kürzel | Das ist die vereinbarte Anzeige (nur Kürzel). Den Modifikator sehen Sie am Attribut selbst, z. B. in Schritt 7. |

### Speicherung

- Die Paaranzeige ist reine Darstellung; es wird nichts Neues an Ihrem
  Charakter gespeichert.
- Die Zuordnung liegt in der Bibliothek und wird beim Start der Instanz mit der
  verbindlichen Tabelle abgeglichen. Gespeicherte Charaktere und deren Werte
  ändern sich dadurch nicht.
- Die Punktevergabe („+"/„−"-Buttons, Punktzähler) funktioniert wie zuvor; eine
  vergebene Zahl bleibt über das Vor- und Zurücknavigieren zwischen den
  Schritten erhalten.

### Grenzen

- Die Kampffertigkeiten zeigen ausdrücklich **kein** Attributpaar; ihre
  waffenspezifische Zuordnung kommt später (siehe „Kampffertigkeiten ohne
  Attributpaare" unten).
- Der Chronik-Charakterbogen zeigt die Paare ebenfalls — seit INT-000089
  (siehe Abschnitt „Der Charakterbogen in der Chronik" unten).
- Für tabellengebundene Talente lässt sich die Zuordnung weder in der UI noch
  dauerhaft über die Bibliothek ändern; sie ist an die verbindliche Tabelle
  gebunden.
- Die Namen „Motorik"/„Kampfmagie" und deren Paare bleiben bewusst unverändert,
  bis die Diskrepanz geklärt ist.

---

## Der Charakterbogen in der Chronik (INT-000089 / SF-000027)

Anwenderhandbuch für die Chronik (Stand: 23.12.2026). Jeder gespeicherte
Charakter öffnet im selben einheitlichen Charakterbogen, aufgebaut wie die
Schritte der Charaktererstellung, in denen Sie Fähigkeitspunkte sowie Stärken
und Ressourcen vergeben. Auch Talente mit Wert **0** werden angezeigt, und Sie
können Elemente anklicken, um am rechten Rand das Info-/Detailfenster mit
Bemerkungen, Erklärungen oder Regeltexten zu öffnen. Technische Details:
[`technische-dokumentation.md`](technische-dokumentation.md).

**Stand INT-000096 (23.12.2026):** Das Info-/Detailfenster belegt jetzt das
dauerhaft reservierte rechte Drittel (der Bogen springt beim Öffnen nicht mehr
zusammen), und **alle** Elemente sind anklickbar — auch ohne gepflegten
Regeltext öffnen sie ein gefülltes Fenster mit einem Hinweis. Rassen-Vorteile
und Rassen-Nachteile stehen im Kopfbereich über den Stärken. Siehe Abschnitt
„Der Chronik-Bogen mit festem rechten Drittel, Rassen-Vorteilen über den
Stärken und alles anklickbar" unten.

### Worum es geht

Der Bogen fasst alle Angaben Ihres Charakters in einem festen Format
zusammen — gleiches Layout, gleiche Reihenfolge, gleiche Bedienung für jeden
Charakter: Kopfzeilen „Schicksal/Rasse/Kultur", **Attribute** (alle zehn, mit
Wert und Modifikator wie „14 (+2)"), **Abgeleitete Werte**, die Talent-Tabellen
**Fertigkeiten**, **Kampffertigkeiten** und **Magieschulen** (je Zeile Name,
Attributpaar wie „MYS · KLU" und Wert; in der Tabelle „Kampffertigkeiten" ohne
Attributpaar) und — wenn vorhanden — **„Weitere
Talente"**, **Zauber**, **Ressourcen**, **Stärken**, **Meisterschaften** sowie
**Rassen-Vorteile/-Nachteile**. Der XP-Bereich der Chronik bleibt unverändert.
Der Bogen ist reine Anzeige: Es gibt keine Änderungsmöglichkeit, und ein Klick
verändert keinen Wert.

### Voraussetzungen

- Sie haben die App geöffnet und wählen in der Navigation **„Chronik"**.
- Mindestens ein Charakter mit Status „Fertig" existiert.
- Die Instanz läuft mit der aktuellen Version (Update vom 23.12.2026); nach
  einem Update einmal die Seite neu laden.

### So bedienen Sie den Bogen

1. Klicken Sie in der Chronik auf die Karte des Charakters. Der Bogen öffnet
   sich mit allen Bereichen; über **„← Zurück zur Liste"** kehren Sie zur
   Liste zurück.
2. **Talente ablesen:** Jede Talentzeile zeigt Name, Attributpaar (z. B.
   **„INT · KON"** bei Überleben) und Wert. Talente, die keinen Punkt haben,
   stehen mit **Wert 0** in derselben Tabelle und im selben Format wie
   Talente mit Wert > 0.
3. **Details aufrufen:** Klicken Sie auf ein Element — Attribute, abgeleitete
   Werte, Talentzeilen mit Regeltext, Zauber, Ressourcen, Stärken,
   Meisterschaften, Rassen-Vorteile/-Nachteile oder die Kopfzeilen
   Schicksal/Rasse/Kultur. Rechts öffnet das Info-/Detailfenster mit Name,
   Typ (z. B. „Fertigkeit", „Attribut", „Stärke") und dem gepflegten Text;
   bei Attributen steht zusätzlich „Aktueller Wert: 14 (+2)". Ein Klick auf
   ein anderes Element zeigt dessen Details im selben Fenster.
4. **Fenster schließen:** Über die Schaltfläche **„×"** oder mit der Taste
   **Escape**. Bei schmalem Fenster (unter ca. 1280 px Breite) können Sie es
   zusätzlich durch Klick auf den abgedunkelten Hintergrund schließen.
5. **Schmaler Bildschirm:** Bei schmaler Fensterbreite (z. B. 375 × 800
   Pixel) bleibt die Navigation am oberen Rand sichtbar und bedienbar; das
   Info-/Detailfenster öffnet als Overlay am rechten Rand über dem Bogen, und
   kein Bereich wird abgeschnitten.

### Erwartete Rückmeldungen

- Jeder Charakter öffnet im selben Layout: Bereiche, Struktur und Reihenfolge
  sind bei allen Charakteren identisch; die Chronik-Liste selbst bleibt
  unverändert (Name, Status „Fertig", Level/XP).
- Alle zehn Attribute erscheinen mit Vollnamen (HIN = **Hingabe**, nie
  „Hinterhalt"; Fingerfertigkeit heißt FIN) und Wert plus Modifikator,
  z. B. **Mut 14 (+2)**.
- Jede Talentzeile trägt das Attributpaar als Kürzel (z. B. „MYS · KLU" bei
  Arkane Kunde, „HIN · KLU" bei Götter und Okkultismus), ohne Modifikator.
  **Ausnahme:** Kampffertigkeiten zeigen kein Paar (siehe „Kampffertigkeiten
  ohne Attributpaare" unten); ihre Tabelle hat keine Spalte „Attribute".
- 0-Wert-Talente fehlen nicht: Was Sie in der Erstellung ohne Punkte
  beibehalten haben (z. B. Schwimmen oder eine Magieschule ohne Zauberauswahl),
  steht mit **„0"** in der Tabelle.
- Klicks öffnen nur das Infofenster und ändern keine Werte; im Bogen gibt es
  keine „+"/„−"-Buttons oder Eingabefelder. Der XP-Bereich („+ XP hinzufügen",
  „XP ausgeben", „XP-Verlauf") funktioniert wie zuvor.
- Talente ohne gepflegten Regeltext erscheinen mit Name, Paar und Wert. Seit
  INT-000096 sind sie anklickbar: Das Fenster zeigt dann Name, Typ, Wert und
  Paar sowie den Hinweis, dass in der Bibliothek kein Regeltext hinterlegt ist.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Ein Talent lässt sich nicht anklicken | Seit INT-000096 ist jedes Talent anklickbar. Falls bei Ihnen ein Fenster nur mit einem Hinweis ohne Regeltext aufgeht, ist für dieses Talent in der Bibliothek noch kein Text gepflegt — Sie können ihn unter „Fähigkeiten" über „Bearbeiten" nachpflegen. |
| Das Fenster schließt sich beim Klick neben dem Bogen nicht | Bei breitem Fenster steht das Detailfenster als Spalte neben dem Bogen; dort schließen Sie über „×" oder Escape. Der Klick auf den Hintergrund schließt nur bei schmalem Fenster (Overlay). |
| „Charakter konnte nicht geladen werden." | Der Charakterzustand oder die Bibliotheksdaten konnten nicht geladen werden. Prüfen Sie die Verbindung zur Instanz und laden Sie die Seite neu. |
| Ein Attributpaar zeigt „—" | Der Bibliothekseintrag dieses Talents hat keine Attributzuordnung. Name und Wert der Zeile bleiben davon unberührt. In der Tabelle „Kampffertigkeiten" gibt es keine Spalte „Attribute" — dort ist kein Platzhalter zu sehen. |
| Ein unbekannter Name steht unter „Weitere Talente" | Es handelt sich um einen Altbestand, den es in der Bibliothek nicht mehr gibt; sein Wert bleibt erhalten und wird nicht verworfen. |
| Ein Klick ändert einen Wert | Das sollte nicht passieren: Der Bogen ist reine Anzeige. Laden Sie die Seite neu; Änderungen an Ihrem Charakter gibt es nur über den XP-Bereich oder einen Erstellvorgang. |

### Speicherung

- Der Bogen speichert nichts: Er liest den gespeicherten Charakterzustand und
  die Bibliothek. Änderungen an Ihrem Charakter entstehen ausschließlich
  durch die XP-Ausgabe im XP-Bereich oder durch einen Erstellvorgang.
- Bestehende Charaktere erscheinen ohne Umwandlung im neuen Layout; es gibt
  keine Datenmigration, und der XP-Verlauf bleibt erhalten.

### Grenzen

- Der Bogen ist Lesestand: Attribute, Talente, Stärken und Ressourcen lassen
  sich über die Chronik nicht ändern.
- Nur Elemente mit gepflegtem Text öffnen das Info-/Detailfenster; Talente
  ohne Regeltext bleiben reine Zeilen. **Seit INT-000096 gilt das nicht mehr:**
  Alle Elemente sind anklickbar; ohne Regeltext zeigt das Fenster Name, Typ,
  vorhandene Daten und einen Hinweis.
- Der Spaltenkopf aller Talent-Tabellen heißt „Fertigkeit" — auch in den
  Tabellen „Kampffertigkeiten" und „Magieschulen"; die Zuordnung erkennen Sie
  an der Bereichsüberschrift über der Tabelle.
- Bei schmalem Fenster öffnet das Detailfenster als Overlay am rechten Rand
  (mit abgedunkeltem Hintergrund); eine Tastatur-Fangschleife (Focus-Trap)
  gibt es nicht — „×" und Escape erreichen Sie immer.
- Der XP-Bereich und die XP-Ausgabe bleiben unverändert (bestehendes
  Verhalten, nicht Teil dieser Änderung).

---

## Der Chronik-Bogen im neuen Layout: 3 Spalten, Sticky-Balken, Identität im Kopf (INT-000095 / SF-000027)

Anwenderhandbuch für die Chronik (Stand: 23.12.2026). Der Charakterbogen ist
jetzt **dreispaltig** aufgebaut: Die Spalten 1 und 2 tragen den Inhalt, die
rechte Spalte zeigt wie bisher das Info-/Detailfenster. Ihre Identitätsangaben
(Schicksal, Rasse, Kultur, ggf. Abstammung) stehen jetzt **im Kopffeld** für
Name und EXP statt als separater Block darunter, die **Stärken** rücken neben
das EXP-Feld, und zwei **Balken** mit Attributen und abgeleiteten Werten
bleiben beim Runterscrollen am oberen Rand sichtbar. Die Talente verteilen
sich auf zwei Spalten, sodass die Seite deutlich kürzer ist. Inhalte, Werte
und der Lesemodus bleiben unverändert. Technische Details:
[`technische-dokumentation.md`](technische-dokumentation.md).

**Stand INT-000096 (23.12.2026):** Zwei Punkte dieser Beschreibung sind
überholt: Das Info-/Detailfenster belegt jetzt das dauerhaft reservierte
rechte Drittel, ohne dass der Bogen beim Öffnen zusammenspringt, und
„Rassen-Vorteile"/„Rassen-Nachteile" stehen jetzt im Kopfbereich **über** den
Stärken statt am Bogenende. Außerdem ist jetzt jedes Element anklickbar (siehe
Abschnitt „Der Chronik-Bogen mit festem rechten Drittel, Rassen-Vorteilen über
den Stärken und alles anklickbar" unten).

### Worum es geht

Der Bogen behält alle Bereiche aus dem einheitlichen Charakterbogen — nur die
Anordnung ändert sich:

1. **Kopfbereich:** Links das Feld mit Name, Level und EXP; darin integriert
   die Zeilen „Schicksal:", „Rasse: … (Größenklasse n)", „Kultur:" und — falls
   Ihr Charakter sie hat — „Abstammung:". Rechts daneben (Spalte 2) die
   Sektion „Stärken".
2. **Balken:** Darunter spannt ein Balken „Attribute" alle zehn Kacheln mit
   Vollname und „Wert (+Modifikator)" über die Spalten 1+2, darunter der
   Balken „Abgeleitete Werte" (LP, FK, SP, VTD, KW, GW, SS, INI, GES). Beim
   Runterscrollen bleiben beide Balken am oberen Bildschirmrand sichtbar, und
   der Bogeninhalt scrollt darunter hindurch.
3. **Talentspalten:** „Fertigkeiten" (und bei Altbestand „Weitere Talente")
   stehen in Spalte 1; „Kampffertigkeiten", „Magieschulen" und „Zauber" in
   Spalte 2. Beide Spalten enden ungefähr auf gleicher Höhe — die Seite ist
   insgesamt deutlich kürzer als zuvor.
4. **Darunter über die volle Breite:** „Meisterschaften" und ganz am Ende
   „Ressourcen". „Rassen-Vorteile" und „Rassen-Nachteile" stehen seit
   INT-000096 im Kopfbereich (Spalte 2) über den „Stärken".

Der Bogen bleibt reine Anzeige: Klicks öffnen nur das Info-/Detailfenster und
ändern keine Werte.

### Voraussetzungen

- Sie haben die App geöffnet und wählen in der Navigation **„Chronik"**.
- Mindestens ein Charakter mit Status „Fertig" existiert.
- Die Instanz läuft mit der aktuellen Version (Update vom 23.12.2026); nach
  einem Update einmal die Seite neu laden.

### So bedienen Sie den Bogen

1. Klicken Sie in der Chronik auf die Karte des Charakters. Der Bogen öffnet
   sich im neuen Layout; über **„← Zurück zur Liste"** kehren Sie zurück.
2. **Balken als Schnellzugriff nutzen:** Scrollen Sie in einem langen Bogen
   nach unten — der Attributbalken und der Balken „Abgeleitete Werte" bleiben
   oben stehen. Jede Kachel ist anklickbar und öffnet das Info-/Detailfenster
   (z. B. „Details: Mut" mit „Aktueller Wert: 14 (+2)"). Bei schmalen
   Fenstern (unter ca. 1280 px) bleiben die Balken an ihrer Stelle im Bogen
   stehen; alle Kacheln bleiben erreichbar.
3. **Identitätsangaben ablesen:** Name, Level und EXP sowie Schicksal, Rasse
   und Kultur stehen zusammen im Kopffeld. Die Schicksal- und Rasse-Zeilen
   öffnen bei vorhandener Beschreibung das Info-/Detailfenster.
4. **Talente in zwei Spalten ablesen:** Jede Zeile zeigt weiter Name,
   Attributpaar (z. B. „GEW · KRA") und Wert — auch Werte 0.
5. **Fenster schließen:** Über den Button „Schließen" oder die Taste
   **Escape**; bei schmalem Fenster zusätzlich per Klick auf den abgedunkelten
   Hintergrund. Solange der Drawer offen ist, ist der Bogen darunter nicht
   bedienbar (der Klick landet auf der abgedunkelten Fläche).

### Erwartete Rückmeldungen

- Die Zeilen „Schicksal:", „Rasse:" und „Kultur:" erscheinen im Kopffeld und
  **nicht** zusätzlich als separater Block darunter — jedes Label kommt im
  ganzen Bogen genau einmal vor.
- Der Attributbalken liegt **über** dem Balken „Abgeleitete Werte"; beide
  erstrecken sich über die volle Breite der beiden Inhaltsspalten und bleiben
  am oberen Rand sichtbar, während Sie scrollen.
- Alle zehn Attribute zeigen Vollname und Wert plus Modifikator (z. B.
  „Fingerfertigkeit 16 (+3)"); der abgeleitete Balken zeigt LP, FK, SP, VTD,
  KW, GW, SS, INI und GES — unabhängig davon, in welcher Reihenfolge die Werte
  im Charakter gespeichert wurden.
- „Meisterschaften" folgt unter den Talentspalten, „Ressourcen" ist die letzte
  Sektion des Bogens; danach kommt kein weiterer Bereich mehr.
- Kein Bereich ist bei schmalen Fenstern abgeschnitten; die Navigation bleibt
  bedienbar (bei sehr schmalen Fenstern als Zeile über dem Bogen).
- Der XP-Bereich („+ XP hinzufügen", „XP ausgeben", „XP-Verlauf") funktioniert
  unverändert; XP-Ausgaben sind weiterhin nur dort möglich.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Der Balken scrollt bei breitem Fenster nicht mit | Die Klebrigkeit ist auf Fenster ab ca. 1280 px Breite aktiv. Prüfen Sie die Fensterbreite; unterhalb dieser Grenze bleiben die Balken bewusst an ihrer Stelle im Bogen (alle Kacheln bleiben klickbar). |
| Die Kultur-Zeile lässt sich nicht anklicken | Seit INT-000096 sind alle Identitätszeilen anklickbar und öffnen auch ohne Beschreibungstext ein Fenster mit Name, Typ und einem Hinweis. Prüfen Sie die Seite: Nach einem Update einmal neu laden. |
| Der Bogen wirkt länger/kürzer als gewohnt | Das ist die neue Anordnung: Die Talente liegen in zwei Spalten nebeneinander, daher ist die Seite insgesamt kürzer. Alle Bereiche sind weiterhin vorhanden. |
| Beim Scrollen verschwinden Werte | Nein — Attribut- und abgeleitete Balken bleiben sichtbar. Nur der Bogeninhalt scrollt darunter hindurch. |
| Klick neben dem Fenster tut nichts | Bei offenem Drawer (schmales Fenster) ist der Hintergrund abgedunkelt und nicht bedienbar. Schließen Sie zuerst über „Schließen", Escape oder einen Klick auf die dunkle Fläche. |

### Speicherung

- Das neue Layout ist reine Darstellung: Gespeichert werden weiterhin nur
  Ihre Charakterwerte; die Anordnung wird bei jedem Öffnen neu berechnet.
- Bestehende Charaktere erscheinen ohne Umwandlung im neuen Layout; es gibt
  keine Datenmigration, und der XP-Verlauf bleibt erhalten.

### Grenzen

- Der Bogen bleibt Lesestand: Änderungen an Werten gibt es nur über den
  XP-Bereich oder einen Erstellvorgang.
- Die Klebrigkeit der Balken ist auf breite Fenster (ab ca. 1280 px)
  beschränkt; auf schmalen Fenstern bleiben die Balken an ihrer Position.
- Identitätszeilen öffnen das Infofenster nur bei vorhandenem
  Beschreibungstext des zugehörigen Bibliothekseintrags (siehe
  Fehlerbehebung); die Abstammungszeile erscheint nur, wenn der Charakter
  Abstammungsdaten gespeichert hat. **Seit INT-000096 gilt das nicht mehr:**
  Jede Identitätszeile ist anklickbar; ohne Beschreibungstext zeigt das Fenster
  Name, Typ und einen Hinweis.
- Nur Elemente mit gepflegtem Text öffnen das Info-/Detailfenster; Zeilen
  ohne Regeltext bleiben reine Anzeige. **Seit INT-000096 gilt das nicht mehr:**
  Alle Elemente sind anklickbar und öffnen ohne Regeltext ein gefülltes
  Fenster mit Hinweis.
- Die Reihenfolge der Kacheln im Balken „Abgeleitete Werte" ist fest
  (LP, FK, SP, VTD, KW, GW, SS, INI, GES); unbekannte Altbestandswerte hängen
  am Ende an, statt verworfen zu werden.

---

## Der Chronik-Bogen mit festem rechten Drittel, Rassen-Vorteilen über den Stärken und alles anklickbar (INT-000096 / SF-000027)

Anwenderhandbuch für die Chronik (Stand: 23.12.2026). Der Charakterbogen
behält seine Aufteilung, aber das **rechte Drittel ist jetzt dauerhaft für das
Info-/Detailfenster reserviert**: Beim Öffnen und Schließen des Fensters
springt der Bogen nicht mehr zusammen, und im geschlossenen Zustand bleibt
dieser Bereich leer. „Rassen-Vorteile" und „Rassen-Nachteile" stehen jetzt im
Kopfbereich **über** den „Stärken", und **jedes** Element des Bogens ist
anklickbar — auch ohne gepflegten Regeltext öffnet es ein gefülltes Fenster mit
einem Hinweis. Technische Details:
[`technische-dokumentation.md`](technische-dokumentation.md).

**Stand INT-000101 (23.12.2026):** Der Bogen füllt inzwischen die volle, rechts
der Navigation verfügbare Bildschirmbreite; das reservierte rechte Drittel
bezieht sich auf die Bildschirmbreite (abzüglich Navigation und Seitenrand),
nicht mehr auf einen 1440-Pixel-Container. Siehe Abschnitt „Der Chronik-Bogen
in voller Bildschirmbreite: Infofenster im rechten Drittel" unten.

### Worum es geht

Früher wurde der Bogen enger, sobald Sie ein Element anklickten: die beiden
Inhaltsspalten rückten zusammen und das Fenster überlappte den Bogen. Jetzt
ist der Bereich rechts von vornherein für das Info-/Detailfenster freigehalten.
Sie können also ein Element öffnen, ein anderes anklicken und wieder schließen,
ohne dass sich die Anordnung des Bogens um einen einzigen Pixel verschiebt.

Zusätzlich gilt: **Alles ist anklickbar.** Das betrifft auch Elemente, für die
in der Bibliothek kein Text hinterlegt ist — etwa eine Kultur ohne
Beschreibung, eine Talentzeile ohne Regeltext oder einen Zauber ohne Text.
Statt gar nichts zu passieren, öffnet sich ein Fenster mit dem Namen, dem Typ,
den vorhandenen Daten (z. B. „Wert: 0") und dem Hinweis: „Für dieses Element
ist in der Bibliothek kein Regeltext hinterlegt."

### Voraussetzungen

- Sie haben die App geöffnet und wählen in der Navigation **„Chronik"**.
- Mindestens ein Charakter mit Status „Fertig" existiert.
- Die Instanz läuft mit der aktuellen Version (Update vom 23.12.2026); nach
  einem Update einmal die Seite neu laden.

### Schritt für Schritt

1. Öffnen Sie einen Charakter. Der Bogen erscheint mit dem rechts
   **freigehaltenen** Drittel: Es ist zunächst leer, links daneben stehen
   Kopfbereich, Balken und Talentspalten wie gewohnt.
2. Klicken Sie ein Element an, z. B. die Kachel **„Mut 14 (+2)"**. Rechts öffnet
   sich das Fenster **„Details: Mut"** mit Überschrift, Typ „Attribut", dem
   Regeltext und „Aktueller Wert: 14 (+2)". Der Bogen links bleibt **an
   derselben Stelle** — Breite, Spalten und Kacheln verrutschen nicht.
3. Klicken Sie ein anderes Element an (z. B. die Talentzeile „Alchemie"): Das
   Fenster wechselt den Inhalt, der Bogen bleibt unverändert stehen.
4. Klicken Sie ein Element ohne hinterlegten Text an, z. B. die Zeile
   **„Kultur: …"**: Das Fenster öffnet sich mit Titel, Typ „Kultur", den
   vorhandenen Daten und dem Hinweis „Für dieses Element ist in der Bibliothek
   kein Regeltext hinterlegt." — es ist nie leer.
5. Schließen Sie das Fenster über **„Schließen"** oder **Escape**. Der
   reservierte Bereich rechts ist wieder leer, der Bogen steht unverändert an
   derselben Stelle.
6. Im Kopfbereich (Spalte 2 neben Name und EXP) finden Sie jetzt oben die
   Abschnitte **„Rassen-Vorteile"** und **„Rassen-Nachteile"**, darunter die
   **„Stärken"**. Am Bogenende stehen diese Abschnitte nicht mehr ein zweites
   Mal.

### Erwartete Rückmeldungen

- Beim Öffnen und Schließen des Info-/Detailfensters bewegt sich **nichts** am
  Bogen: keine Spalte springt, keine Kachel wechselt ihre Position, kein
  horizontaler Versatz.
- Der Bereich rechts bleibt dauerhaft reserviert: Im geschlossenen Zustand
  steht dort **kein** Bogeninhalt (keine Tabelle, keine Sektion, keine Kachel).
- Jedes Element ist anklickbar: Identitätszeilen, Talentzeilen, Zauber,
  Stärken, Meisterschaften, Rassen-Einträge, Attribute, abgeleitete Werte und
  Ressourcen.
- Fehlt in der Bibliothek ein Text, öffnet sich trotzdem ein **gefülltes**
  Fenster: Name, Typ, vorhandene Daten (z. B. „Wert: 0", „Attribute: FIN · KLU",
  „Grad: 1") und ein neutraler Hinweis. Ein leeres Fenster oder ein
  „nichts passiert" kommt nicht vor.
- „Rassen-Vorteile" und „Rassen-Nachteile" stehen **einmal** im Bogen, im
  Kopfbereich oberhalb der „Stärken"; „Ressourcen" bleibt die letzte Sektion.
- Talente mit Wert 0, die Attributpaare („MYS · KLU") und die Sticky-Balken
  bleiben wie bisher; der Bogen ist weiterhin reine Anzeige — Klicks ändern
  keine Werte, der XP-Bereich („+ XP hinzufügen", „XP ausgeben",
  „XP-Verlauf") funktioniert unverändert.
- Bei schmalen Fenstern (unter ca. 1280 px) öffnet sich das Fenster weiterhin
  als überlagernder Drawer am rechten Rand mit abgedunkeltem Hintergrund; auf
  375 × 800 Pixeln bleibt der Bogen vollständig bedienbar und nichts ist
  abgeschnitten.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Ein Element reagiert nicht auf einen Klick | Laden Sie die Seite neu. Alle Elemente sind anklickbar; ist weiterhin nichts zu sehen, prüfen Sie, ob Sie die aktuelle Version laufen haben. |
| Das Fenster zeigt nur einen Hinweis, keinen Text | Für dieses Element ist in der Bibliothek kein Regeltext gepflegt. Den Text ergänzen Sie unter „Bibliothek" über „Bearbeiten". |
| Der Bogen springt beim Öffnen des Fensters | Sollte nicht mehr vorkommen. Prüfen Sie die Version der Instanz und laden Sie die Seite neu. |
| Der rechte Bereich wirkt „leer verschwendet" | Das ist gewollt: Das Drittel bleibt für das Fenster reserviert, damit der Bogen beim Öffnen nicht springt. |
| Auf dem Handy ist das Fenster über dem Bogen | Bei Fenstern unter ca. 1280 px Breite öffnet sich das Fenster als Drawer über dem Bogen. Schließen Sie es über „Schließen", Escape oder einen Klick auf die dunkle Fläche. |

### Speicherung

- Das neue Layout und die Klickbarkeit sind reine Darstellung: Gespeichert
  werden weiterhin nur Ihre Charakterwerte; Fensterinhalt und Anordnung werden
  bei jedem Öffnen neu berechnet.
- Bestehende Charaktere erscheinen ohne Umwandlung; es gibt keine
  Datenmigration, und der XP-Verlauf bleibt erhalten.

### Grenzen

- Der Bogen bleibt Lesestand: Werte lassen sich nur über den XP-Bereich oder
  einen Erstellvorgang ändern.
- Der genaue Wortlaut des Hinweises bei fehlendem Regeltext ist nicht
  festgelegt; maßgeblich ist, dass das Fenster gefüllt ist und auf den fehlenden
  Regeltext hinweist.
- Die Breite des reservierten rechten Drittels ergibt sich aus der Gesamtbreite
  des Bogenbereichs; ein fester Pixelwert ist nicht zugesichert.
- Rassen-Vorteile und Rassen-Nachteile erscheinen nur, wenn Ihr Charakter
  entsprechende Einträge hat.
- Auf schmalen Fenstern gibt es weiterhin kein reserviertes Drittel, sondern den
  Drawer mit abgedunkeltem Hintergrund.

---

## Kampffertigkeiten ohne Attributpaare (INT-000097 / SF-000027)

Anwenderhandbuch für Bibliothek, Charaktererstellung und Chronik
(Stand: 23.12.2026). Die sieben Kampffertigkeiten — Handgemenge, Hiebwaffen,
Kettenwaffen, Klingenwaffen, Schusswaffen, Stangenwaffen und Wurfwaffen —
zeigen **kein** Attributpaar mehr. Grund: Welche beiden Attribute eine
Kampffertigkeit modifiziert, hängt später von der **konkreten Waffe** ab; bis
diese Zuordnung vorliegt, wird für Kampffertigkeiten bewusst gar nichts
angezeigt. Technische Details:
[`technische-dokumentation.md`](technische-dokumentation.md).

### Worum es geht

Alle übrigen Talente — Fertigkeiten und Magieschulen — behalten ihre
Attributpaare unverändert (z. B. Akrobatik **GEW · KRA**, Bannmagie
**MYS · KLU**). Nur bei den Kampffertigkeiten entfällt die Anzeige:

- **Erstellung, Schritte „5. Kindheit", „6. Ausbildung" und „8. Hobbybedarf":**
  Die Tabelle **„Kampffertigkeiten"** hat keine Spalte **„Attribute"** mehr.
  Name, Wert und die **+**/**−**-Buttons sind unverändert bedienbar; die
  Tabellen der Fertigkeiten und Magieschulen behalten ihre Spalte „Attribute".
- **Erstellung, Schritte „3. Abstammung", „4. Kultur" und „9. Meisterschaften":**
  Auch dort, wo Talente als Auswahl-Karten, Herkunfts-Chips, Kultur-Einträge
  oder Zeilen erscheinen, tragen Kampffertigkeiten keine Attributkürzel.
- **Chronik-Charakterbogen:** Die Tabelle **„Kampffertigkeiten"** hat ebenfalls
  keine Spalte **„Attribute"**; alle sieben Einträge stehen mit Name und Wert
  da. Ein Klick öffnet wie bisher das Info-/Detailfenster mit Regeltext — ohne
  Attributangaben.
- **Bibliothek → Fähigkeiten:** In der Liste und im Detailbereich steht bei
  Kampffertigkeiten kein Paar (kein „GEW · KRA" und auch kein „—").

### Bibliothek: Kampffertigkeit bearbeiten

Wenn Sie eine Kampffertigkeit unter **„Bibliothek" → „Fähigkeiten"** über
**„Bearbeiten"** öffnen, gibt es dort **keine** Felder „Attribut 1"/„Attribut 2".
Stattdessen steht dort der Hinweis:

> Die Attributzuordnung von Kampffertigkeiten erfolgt später über die
> spezifische Waffe – hier werden daher keine Attribute gepflegt.

Name, Kategorie und Beschreibung bleiben wie geändert. Beim Speichern bleiben
die in der Bibliothek hinterlegten Attributwerte der Kampffertigkeit
unverändert erhalten — es wird nichts gelöscht und nichts mit einem leeren
Wert überschrieben. Sobald die waffenspezifische Zuordnung vorliegt, kann die
Anzeige ohne Datenverlust wieder eingespielt werden.

### Erwartete Rückmeldungen

- In keiner Ansicht steht bei einer Kampffertigkeit ein Attributpaar — weder
  ein Kürzelpaar („GEW · KRA") noch ein Platzhalter („—").
- Die sieben Kampffertigkeiten sind vollständig vorhanden; Namen, Kategorie und
  Werte sind unverändert.
- Fertigkeiten und Magieschulen zeigen ihre Paare unverändert.
- Punktevergabe, „Weiter"/„Zurück", das Abschließen des Charakters sowie die
  XP-Funktionen der Chronik arbeiten wie zuvor.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Eine Kampffertigkeit zeigt kein Attributpaar | Das ist so gewollt: Die Zuordnung hängt von der später noch festzulegenden Waffe ab. |
| Sie möchten einer Kampffertigkeit trotzdem Attribute zuweisen | Das ist im Bibliotheks-Editor nicht vorgesehen; die Felder „Attribut 1"/„Attribut 2" werden für diese Kategorie nicht angeboten. |
| Eine Kampffertigkeit ist nach dem Bearbeiten verändert | Name, Kategorie und Beschreibung lassen sich wie geändert speichern. Die hinterlegten Attributwerte bleiben dabei erhalten. |
| Eine Fertigkeit oder Magieschule zeigt kein Paar | Meist waren die Bibliotheksdaten gerade nicht geladen. Laden Sie die Seite neu; die Auswahl- und Punktevergabe funktioniert auch ohne Paar weiter. |

### Speicherung

- Die Unterdrückung ist reine Anzeige: Es wird nichts gelöscht, nichts
  migriert und nichts mit einem leeren Wert überschrieben. Die in der
  Bibliothek hinterlegten Attributwerte der Kampffertigkeiten bleiben beim
  Speichern unverändert erhalten — auch wenn das Formular keine
  Attributfelder anbietet.
- Ihre Charaktere und deren Werte ändern sich nicht; Punktevergabe,
  „Charakter fertigstellen" und die XP-Funktionen der Chronik laufen wie
  zuvor.
- Sobald die waffenspezifische Zuordnung eingeführt wird, kann die Anzeige
  ohne Datenverlust wieder eingespielt werden.

### Grenzen

- Die Zuordnung „welche zwei Attribute die Probe modifizieren" bleibt offen
  und wird später pro spezifischer Waffe festgelegt; bis dahin wird bewusst
  nichts angezeigt — weder Kürzel noch Platzhalter.
- Maßgeblich ist die Kategorie des Bibliothekseintrags: Nur die Kategorie
  „Kampffertigkeit" zeigt kein Paar. Die Magieschule „Kampfmagie" ist und
  bleibt eine Magieschule und zeigt ihr Paar (MUT · MYS).
- Im Bibliotheks-Editor lassen sich die Attributwerte einer Kampffertigkeit
  weder ansehen noch ändern: Die Felder „Attribut 1"/„Attribut 2" werden für
  diese Kategorie nicht angeboten. Name, Kategorie und Beschreibung bleiben
  bearbeitbar.

---

## Der Chronik-Bogen in voller Bildschirmbreite: Infofenster im rechten Drittel (INT-000101 / SF-000027)

Anwenderhandbuch für die Chronik (Stand: 23.12.2026). Auf breiten Bildschirmen
nutzt der Charakterbogen jetzt die **volle Breite rechts der Navigation**,
statt auf ca. 1440 Pixel Gesamtbreite begrenzt zu sein. Das Info-/Detailfenster
füllt das **rechte Drittel des Bildschirms** (abzüglich Navigation und
Seitenrand); der früher ungenutzte Leerraum rechts neben dem Bogen entfällt,
und alles wirkt weniger gequetscht. Inhalte, Reihenfolge, Bedienung und der
Lesemodus bleiben unverändert. Technische Details:
[`technische-dokumentation.md`](technische-dokumentation.md).

### Worum es geht

Zuvor war der Bogen auf eine Gesamtbreite von 1440 Pixeln begrenzt: Auf breiten
Bildschirmen blieb rechts ein großer leerer Rand, und das Info-/Detailfenster
lag im rechten Drittel dieses schmalen Containers. Jetzt steht der Bogen in
der vollen verfügbaren Breite: Die Inhaltsspalten haben mehr Platz, und das
Info-/Detailfenster liegt am rechten Bildschirmrand mit nur dem üblichen
Seitenrand dazwischen. Beim Öffnen und Schließen verschiebt sich weiterhin
nichts (das Verhalten aus INT-000096 bleibt), und auf schmalen Fenstern bleibt
es beim vertrauten Drawer mit abgedunkeltem Hintergrund.

### Voraussetzungen

- Sie haben die App geöffnet und wählen in der Navigation **„Chronik"**.
- Mindestens ein Charakter mit Status „Fertig" existiert.
- Die Instanz läuft mit der aktuellen Version (Update vom 23.12.2026); nach
  einem Update einmal die Seite neu laden.

### So sehen Sie die neue Breite

1. Öffnen Sie einen Charakter. Der Bogen füllt jetzt die volle Breite rechts
   der Navigation — rechts neben dem Bogen bleibt kein großer leerer Rand mehr.
2. Klicken Sie ein Element an, z. B. die Kachel **„Mut 14 (+2)"**. Das Fenster
   **„Details: Mut"** öffnet sich am **rechten Bildschirmrand** (zwischen
   Fenster und Bildschirmrand bleibt nur der übliche Seitenrand); bei
   1920 Pixeln Bildschirmbreite ist es rund 550 Pixel breit, bei 2560 Pixeln
   rund 770 Pixel.
3. Schließen Sie das Fenster über **„Schließen"** oder **Escape**. Der
   reservierte Bereich rechts bleibt leer — kein Bogeninhalt rückt hinein,
   und der Bogen steht unverändert an derselben Stelle.
4. Scrollen Sie in einem langen Bogen: Die Balken „Attribute" und „Abgeleitete
   Werte" bleiben wie bisher am oberen Rand kleben — und überspannen
   weiterhin nur die beiden Inhaltsspalten, nicht das reservierte Drittel.

### Erwartete Rückmeldungen

- Der Bogen reicht auf breiten Bildschirmen bis nahe an den rechten Rand; die
  frühere Begrenzung des Bogenbereichs auf ca. 1440 Pixel Breite gibt es nicht
  mehr.
- Das geöffnete Info-/Detailfenster liegt vollständig im rechten Drittel des
  Bildschirms; zwischen Fenster und rechtem Rand bleibt nur der übliche
  Seitenrand.
- Beim Öffnen und Schließen verschiebt sich nichts: keine Spalte springt,
  keine Kachel wechselt die Position.
- Alles Bekannte bleibt unverändert: Reihenfolge der Bereiche, Talente mit
  Wert 0, Attributpaare, klickbare Elemente inklusive Hinweisfenster ohne
  Regeltext, reiner Lesemodus und der XP-Bereich.
- Bei Fenstern unter ca. 1280 px Breite öffnet das Infofenster weiterhin als
  Drawer am rechten Rand über dem Bogen (mit abgedunkeltem Hintergrund); auf
  375 × 800 Pixeln ist alles vollständig sichtbar und bedienbar.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Rechts neben dem Bogen bleibt trotzdem viel Leerraum | Laden Sie die Seite neu. Erscheint weiterhin ein schmaler Bogen mit leerem rechten Rand, läuft auf der Instanz noch eine ältere Version. |
| Das Fenster öffnet sich nicht am rechten Bildschirmrand | Bei Fenstern unter ca. 1280 px Breite ist der Drawer am rechten Rand das erwartete Verhalten. |
| Der Bogen wirkt plötzlich sehr breit | Das ist die volle Breite: Die Inhaltsspalten nutzen den größeren Platz; Inhalte, Reihenfolge und Bedienung sind unverändert. |
| Beim Öffnen des Fensters springt der Bogen | Sollte nicht vorkommen — das unverrückbare Bogenlayout ist geprüft. Prüfen Sie die Version der Instanz und laden Sie die Seite neu. |

### Speicherung

- Die Breitenänderung ist reine Darstellung: Gespeichert werden weiterhin nur
  Ihre Charakterwerte; das Layout wird bei jedem Öffnen neu berechnet.
- Bestehende Charaktere (auch ältere Bestände) erscheinen ohne Umwandlung; es
  gibt keine Datenmigration, und der XP-Verlauf bleibt erhalten.

### Grenzen

- Der Bogen bleibt Lesestand: Werte lassen sich nur über den XP-Bereich oder
  einen Erstellvorgang ändern.
- Die Fensterbreite ergibt sich aus dem rechten Drittel der verfügbaren
  Breite; ein fester Pixelwert ist nicht zugesichert (Richtwerte: ca. 550 px
  bei 1920×1080, ca. 770 px bei 2560×1440).
- Auf Fenstern, deren verfügbare Breite unter der früheren 1440-Pixel-Grenze
  liegt, ändert sich das Layout gegenüber dem bisherigen Stand praktisch
  nicht — dort war die Begrenzung zuvor nie wirksam.
- Das Drawer-Verhalten (unter ca. 1280 px) und die Darstellung auf schmalen
  Bildschirmen (z. B. 375 × 800) bleiben unverändert.

---

## Genau eine Meisterschaft je Fertigkeit in Schritt 9 (INT-000090 / SF-000028)

Anwenderhandbuch für die Charaktererstellung (Stand: 24.12.2026). In Schritt
**„9. Meisterschaften"** gilt jetzt für **jede** qualifizierende Fertigkeit
genau eine Meisterschaft. Das gilt für Talent-, Kampf- und Magie-Fertigkeiten
gleichermaßen. Technische Details:
[`technische-dokumentation.md`](technische-dokumentation.md).

### Worum es geht

Bisher war es möglich, für eine Fertigkeit beliebig viele Meisterschaften
anzuhängen — das Auswahlfeld **„Meisterschaft für {Fertigkeit}"** fügte jede
Auswahl an. Jetzt gilt: **je Fertigkeit genau eine Meisterschaft**.

Das Auswahlfeld bleibt sichtbar, und eine neue Wahl **ersetzt** die bisherige
Auswahl dieser Fertigkeit (Ersetzen statt Aufstocken). Die getroffene Wahl
bleibt als Wert im Feld stehen; öffnen Sie das Feld erneut, erscheint wieder
die Liste aller verfügbaren Optionen — so können Sie sich jederzeit
umentscheiden und anders wählen. Ein Entfernen-Kreuz gibt es dafür nicht.

Betroffen sind alle Kategorien mit Auswahlfeld in Schritt 9 — Talent-,
Kampf- und Magie-Fertigkeiten ab Wert 6.

### Voraussetzungen

- Sie führen einen Erstellvorgang bis zum Schritt **„9. Meisterschaften"**.
- Sie haben in einem früheren Schritt (z. B. „8. Hobbybedarf") eine Fertigkeit
  auf den Wert **6** oder höher gebracht. Nur solche Fertigkeiten zeigen ein
  Auswahlfeld **„Meisterschaft für {Fertigkeit}"**.
- In **Bibliothek → Meisterschaften** existieren Einträge mit Schwelle 1, die zu
  Ihrer Fertigkeit passen. Ohne passende Meisterschaft erscheint kein
  Auswahlfeld.

### Schritt für Schritt: eine Meisterschaft je Fertigkeit wählen

1. Öffnen Sie das Auswahlfeld **„Meisterschaft für {Fertigkeit}"** und wählen Sie
   die gewünschte Meisterschaft, z. B. **„Meisterflink"**.
2. Die gewählte Meisterschaft bleibt als Wert im Feld
   **„Meisterschaft für {Fertigkeit}"** stehen; unter dem Feld erscheint ihr
   Effekttext. Bei der Fertigkeit steht dadurch **genau ein** Meisterschaftseintrag
   — ein zweiter Eintrag entsteht nicht, auch dann nicht, wenn Sie dieselbe
   Meisterschaft noch einmal auswählen.
3. Öffnen Sie das Feld erneut, erscheint wieder die Liste aller verfügbaren
   Optionen inklusive der aktuell gewählten (als gewählt markiert). Wählen Sie
   eine andere Meisterschaft, ersetzt diese die bisherige; es wird nichts
   angehängt.
4. Ein Entfernen-Kreuz gibt es nicht: Die Korrektur erfolgt allein durch das
   Umwählen im Feld. Da je Fertigkeit genau eine Pflicht-Meisterschaft verlangt
   wird, gibt es nach getroffener Wahl auch keinen leeren Zustand mehr.
5. Der Hinweis **„Noch 1 Fertigkeit ohne Meisterschaft."** bzw. **„Noch 2
   Fertigkeiten ohne Meisterschaft."** zählt die noch offenen Fertigkeiten und
   verschwindet, wenn jede eine Meisterschaft hat. Erst dann ist **„Weiter"**
   aktiv.

### Mehrfach wählbare Meisterschaften

Die bisherigen Strukturen „mehrfach wählbar" mit Obergrenze bleiben bestehen.
Der Unterschied ist nur, dass dieselbe Meisterschaft **nicht zweimal für
dieselbe Fertigkeit** gewählt werden kann:

- **Für verschiedene Fertigkeiten** weiterhin wählbar, und zwar so oft, wie die
  gespeicherte Obergrenze erlaubt. Beispiel „Meisterflink" mit Obergrenze 2:
  einmal für „Akrobatik" und einmal für „Wahrnehmung" — danach wird
  „Meisterflink" in keinem Feld mehr **neu** angeboten. In den Feldern, in denen
  Sie „Meisterflink" bereits gewählt haben, bleibt die Wahl als Wert sichtbar.
- Die Obergrenze zählt dabei **characterweit** über alle Fertigkeiten hinweg —
  das Verhalten aus „Vorteile und Meisterschaften mehrfach wählen" bleibt
  unverändert.
- **Nicht mehrfach wählbare** Meisterschaften bleiben je Fertigkeit einzeln
  wählbar und stehen anderen Fertigkeiten weiterhin zur Verfügung.

### Erwartete Rückmeldungen

- Bei einer Fertigkeit mit Wert 6 zeigt das Auswahlfeld nach der Wahl die
  gewählte Meisterschaft als Wert — genau eine Meisterschaft je Fertigkeit,
  kein zweiter Eintrag und keine römische Zusatzzahl wie „II".
- Wählen Sie im selben Feld eine andere Meisterschaft, ersetzt diese die
  bisherige; es wird nichts angehängt.
- Beim erneuten Öffnen des Feldes erscheinen alle verfügbaren Optionen
  einschließlich der aktuell gewählten; es gibt keinen Button
  „{Name} entfernen" bzw. kein Entfernen-Kreuz **×** mehr.
- **„Weiter"** ist erst aktiv, wenn jede qualifizierende Fertigkeit eine
  Meisterschaft hat. Der Hinweis **„Noch 1 Fertigkeit ohne Meisterschaft."** bzw.
  **„Noch 2 Fertigkeiten ohne Meisterschaft."** zählt die noch offenen
  Fertigkeiten.
- Steht unter einem **leeren** Feld **„Keine weitere Meisterschaft verfügbar."**,
  kann derzeit keine Option angeboten werden (z. B. Obergrenze erreicht). Mit
  getroffener Wahl enthält das Feld mindestens die gewählte Option — dieser
  Hinweis erscheint dann nicht.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Sie wollen für eine Fertigkeit eine andere Meisterschaft wählen | Öffnen Sie das Feld **„Meisterschaft für {Fertigkeit}"** erneut und wählen Sie die neue Meisterschaft — sie ersetzt die bisherige. |
| Sie wollen die Auswahl ganz aufheben | Das ist nicht vorgesehen: Je Fertigkeit ist genau eine Meisterschaft Pflicht. Korrigieren Sie, indem Sie im Feld eine andere Meisterschaft wählen. |
| Eine mehrfach wählbare Meisterschaft fehlt im Auswahlfeld | Die characterweite Obergrenze ist erreicht — sie ist schon für andere Fertigkeiten vergeben. Im eigenen Feld bleibt die gewählte Meisterschaft davon unberührt sichtbar. |
| Im Feld steht nur „— Meisterschaft wählen —" und es gibt keine Optionen | Für diese Fertigkeit ist derzeit keine Meisterschaft wählbar (Hinweis „Keine weitere Meisterschaft verfügbar."). Legen Sie passende Meisterschaften in der Bibliothek an bzw. wählen Sie eine Meisterschaft in einem anderen Feld um. |
| Eine alte Fertigkeit zeigt mehrere Meisterschaften | Das ist bei Bestandsdaten möglich und bleibt so: Es wird nichts automatisch entfernt. Wählen Sie im Feld neu, dann ist wieder genau eine Meisterschaft für diese Fertigkeit hinterlegt. |

### Speicherung

- Es wird nichts automatisch bereinigt und nichts rückwirkend geändert:
  Bereits fertiggestellte Charaktere und vorhandene Entwürfe bleiben
  unverändert. Überbestände in alten Entwürfen (mehrere Meisterschaften für
  dieselbe Fertigkeit) werden weder automatisch entfernt noch blockiert —
  die betroffenen Entwürfe lassen sich weiterhin öffnen, anzeigen, bearbeiten
  und speichern.
- Neu getroffene Auswahlen in Schritt 9 werden je Fertigkeit als genau eine
  Meisterschaft gespeichert.

### Grenzen

- Die Regel gilt nur für Schritt **„9. Meisterschaften"** der Erstellung. Beim
  Aufleveln in der Chronik bleibt es möglich, später weitere Meisterschaften
  für dasselbe Talent zu erwerben; dort ist nichts geändert.
- Das Auswahlfeld **„Meisterschaft für {Fertigkeit}"** bietet nur Meisterschaften
  mit Schwelle 1 an, die zur Fertigkeit passen. Eine nicht passende
  Meisterschaft bleibt außerhalb der Auswahl (siehe Abschnitt „Passive Boni auf
  Attribute und abgeleitete Werte").
- Die Regel ist eine Oberflächen-Regel des Erstellungs-Wizards: Für bereits
  gespeicherte Daten mit mehreren Meisterschaften je Fertigkeit wird nichts
  geprüft und nichts gesperrt.

---

## Meisterschaftswahl bleibt im Auswahlfeld von Schritt 9 — Umwählen durch erneutes Öffnen statt Entfernen-Kreuz (INT-000102 / SF-000028)

Anwenderhandbuch für die Charaktererstellung (Stand: 24.12.2026). In Schritt
**„9. Meisterschaften"** bleibt die gewählte Meisterschaft als Wert im
Auswahlfeld **„Meisterschaft für {Fertigkeit}"** stehen. Zum Umentscheiden
öffnen Sie das Feld erneut — die Liste zeigt wieder alle aktuell möglichen
Auswahlen, einschließlich der aktuell gewählten. Ein gesonderter Eintrag mit
Entfernen-Kreuz gibt es nicht. Technische Details:
[`technische-dokumentation.md`](technische-dokumentation.md).

### Worum es geht

Bisher fiel das Feld nach der Wahl auf „— Meisterschaft wählen —" zurück und
die getroffene Wahl erschien als separater Eintrag mit Entfernen-Kreuz „×"
über dem Feld. Jetzt zeigt das geschlossene Feld direkt die gewählte
Meisterschaft. Die Korrektur erfolgt allein durch erneutes Öffnen und anders
Wählen: Die neue Wahl ersetzt die bisherige, es wird nichts angehängt. Je
Fertigkeit bleibt es bei genau einer Meisterschaft (siehe Abschnitt „Genau
eine Meisterschaft je Fertigkeit in Schritt 9" oben). Der Effekttext der
gewählten Meisterschaft erscheint weiterhin unter dem Feld.

### Voraussetzungen

- Sie führen einen Erstellvorgang bis zum Schritt **„9. Meisterschaften"** und
  haben mindestens eine Fertigkeit auf Wert **6** oder höher gebracht.
- In **Bibliothek → Meisterschaften** existieren passende Einträge mit
  Schwelle 1 (Details siehe Abschnitt „Genau eine Meisterschaft je Fertigkeit
  in Schritt 9").

### Schritt für Schritt: wählen und umwählen

1. Wählen Sie im Feld **„Meisterschaft für {Fertigkeit}"** eine Option, z. B.
   „Meisterflink". Das geschlossene Feld zeigt jetzt diese Meisterschaft als
   Wert und fällt nicht auf „— Meisterschaft wählen —" zurück; unter dem Feld
   steht ihr Effekttext.
2. Möchten Sie sich umentscheiden, öffnen Sie dasselbe Feld erneut: Die Liste
   enthält alle aktuell wählbaren Optionen **einschließlich** der aktuell
   gewählten, die als gewählt markiert ist. Ihre Wahl taucht dabei nicht
   doppelt auf.
3. Wählen Sie eine andere Option — sie ersetzt die bisherige sofort; der
   Effekttext unter dem Feld wechselt mit. Für die Fertigkeit bleibt es bei
   genau einem Meisterschaftseintrag.
4. Ein Entfernen-Kreuz gibt es nicht: Die Wahl lässt sich nicht leeren,
   sondern nur durch Umwählen ersetzen. Da je qualifizierender Fertigkeit
   genau eine Pflicht-Meisterschaft verlangt wird, gibt es nach getroffener
   Wahl auch keinen leeren Zustand mehr.
5. **„Weiter"** ist erst aktiv, wenn jede qualifizierende Fertigkeit eine
   Meisterschaft hat; der Hinweis „Noch X Fertigkeiten ohne Meisterschaft."
   zählt die offenen Fertigkeiten wie bisher.

### Erwartete Rückmeldungen

- Nach der Wahl zeigt das geschlossene Feld die gewählte Meisterschaft als
  Wert; es gibt keinen gesonderten Meisterschaftseintrag mit „×" und keinen
  Button „{Name} entfernen" mehr.
- Bei einer mehrfach wählbaren Meisterschaft, deren characterweite Obergrenze
  bereits erreicht ist, bleibt die eigene Wahl im eigenen Feld sichtbar und
  als Wert erhalten; in **anderen** Feldern wird der Eintrag dann nicht mehr
  angeboten.
- Nicht mehrfach wählbare Meisterschaften bleiben für jede andere Fertigkeit
  weiterhin wählbar; im eigenen Feld erscheinen sie als gewählte Option.
- „Keine weitere Meisterschaft verfügbar." erscheint nur unter einem **leeren**
  Feld ohne Optionen; mit getroffener Wahl enthält das Feld mindestens die
  gewählte Option.
- Bestehende Entwürfe und fertige Charaktere — auch Altbestand mit mehreren
  Meisterschaften je Fertigkeit — lassen sich unverändert öffnen, anzeigen und
  speichern; das Aufleveln in der Chronik bleibt erreichbar.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Sie vermissen das „×" zum Entfernen der Wahl | Das ist so vorgesehen: Die Korrektur erfolgt durch erneutes Öffnen des Felds und Wahl einer anderen Meisterschaft. Ein leeres Feld nach getroffener Wahl gibt es nicht, da je Fertigkeit genau eine Pflicht-Meisterschaft gilt. |
| Die gewünschte Option fehlt bei erneutem Öffnen | Bei mehrfach wählbaren Meisterschaften ist die characterweite Obergrenze erreicht — sie ist bereits für andere Fertigkeiten vergeben. Die eigene, aktuell gewählte Option bleibt davon unberührt im eigenen Feld. |
| Der Eintrag steht nicht mehr „klein über dem Feld" | Die Anzeige über dem Feld mit Entfernen-Kreuz wurde auf Wunsch entfernt; maßgeblich ist jetzt der Wert im Auswahlfeld selbst. |
| Alte Charaktere zeigen weiterhin mehrere Meisterschaften je Fertigkeit | Altbestand bleibt unverändert (siehe Abschnitt „Genau eine Meisterschaft je Fertigkeit in Schritt 9"); es wird nichts automatisch bereinigt oder gesperrt. |

### Speicherung

- Gespeichert wird weiterhin genau eine Meisterschaft je qualifizierender
  Fertigkeit; das Umwählen ersetzt den Eintrag im laufenden Erstellvorgang.
- Es gibt keine Datenmigration und keine Rückwirkung auf bestehende Entwürfe
  oder fertige Charaktere.

### Grenzen

- Die Änderung betrifft nur die Oberfläche des Schritts „9. Meisterschaften";
  alle fachlichen Regeln (Ersetzen statt Aufstocken, Verfügbarkeitsregeln,
  characterweite Obergrenze, „Weiter"-Gating) bleiben unverändert.
- Ein „Zurücksetzen" auf „— Meisterschaft wählen —" nach getroffener Wahl ist
  bewusst nicht vorgesehen; die Korrektur erfolgt durch Umwählen.
- Beim Aufleveln in der Chronik können weiterhin mehrere Meisterschaften für
  dasselbe Talent erworben werden; dort gibt es kein Schritt-9-Auswahlfeld.

---

## Bibliotheksreiter „Bestiarium" (bisher „Statblöcke") (INT-000103 / SF-000032)

Anwenderhandbuch für die Bibliothek (Stand: 25.12.2026). Der Bibliotheks-Unterreiter,
der bisher „Statblöcke" hieß, heißt jetzt **„Bestiarium"**. Es ist eine reine
Umbenennung der Beschriftung: Ihre Einträge, ihre Felder und alle Funktionen des
Reiters bleiben unverändert. Technische Details:
[`technische-dokumentation.md`](technische-dokumentation.md).

### Worum es geht

Der Reiter in der Bibliothek hat einen neuen Namen: In der Reiterleiste steht
statt „Statblöcke" jetzt **„Bestiarium"**. Der Reiter bleibt an derselben Position
zwischen „Items" und „Abgeleitete Werte". Die Umbenennung ist rein beschriftlich:
Gespeicherte Einträge werden nicht verschoben, umbenannt oder verändert. Sie
finden alle bisherigen Einträge unverändert unter dem neuen Namen wieder.

### So finden Sie Ihre Einträge wieder

1. Klicken Sie in der Seitenleiste auf **„Bibliothek"**.
2. Wählen Sie in der Reiterleiste den Reiter **„Bestiarium"**.
3. Die Liste zeigt den Eintragszähler (z. B. „2 Einträge"), den Button
   **„+ Neu"** und Ihre gespeicherten Einträge mit den Buttons **„Bearbeiten"**
   und **„Löschen"** — genau wie zuvor unter dem alten Namen.

### Erwartete Rückmeldungen

- Der Reiter heißt in der gesamten Bibliothek nur noch **„Bestiarium"**; der Text
  „Statblöcke" erscheint in der Bibliotheksoberfläche nirgends mehr.
- Die Formularfelder bleiben unverändert: „Name *", „Beschreibung", die zehn
  Attribute **MUT, KLU, INT, CHA, HIN, MYS, FIN, GEW, KON, KRA**,
  „Skills (JSON)", „Vorteile" und „Nachteile".
- Anlegen („+ Neu" → „Erstellen"), Bearbeiten („Bearbeiten" → „Speichern") und
  Löschen („Löschen" → Bestätigungsdialog) funktionieren wie zuvor; gespeicherte
  Werte stehen beim erneuten Öffnen wieder im Formular.
- Der Löschdialog zeigt wie bisher **„Eintrag löschen?"** mit dem Hinweis
  **„Kann nicht rückgängig gemacht werden."** sowie **„Abbrechen"** und
  **„Löschen"**; nach „Abbrechen" bleibt der Eintrag in der Liste.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Sie finden den Reiter „Statblöcke" nicht mehr | Der Reiter heißt jetzt „Bestiarium" und steht an derselben Position in der Reiterleiste. Ihre Einträge sind unverändert dort zu finden. |
| Nach „Erstellen" erscheint der neue Eintrag nicht in der Liste | Tritt beim Erstellen eine Verbindungsfehlermeldung auf, laden Sie die Seite neu und prüfen Sie die Liste, ob der Eintrag bereits angelegt wurde, bevor Sie erneut „Erstellen" anklicken — so vermeiden Sie doppelte Einträge. Danach lässt sich der Vorgang wie gewohnt wiederholen. |
| Ein Eintrag fehlt nach der Umbenennung | Die Umbenennung verschiebt, benennt um oder löscht keine Einträge. Laden Sie die Seite neu und suchen Sie erneut unter „Bestiarium". |

### Speicherung

- Es gibt keine Datenmigration: Die Umbenennung betrifft nur die Beschriftung;
  gespeicherte Einträge und ihre Werte bleiben unverändert.
- Neue, bearbeitete und gelöschte Einträge werden wie zuvor gespeichert.

### Grenzen

- Die Umbenennung ändert keine Funktionen des Reiters: Listen-, Formular- und
  Detailansicht verhalten sich wie zuvor.
- Interne Bezeichnungen (Speicher- und Schnittstellen-Schlüssel) bleiben aus
  Kompatibilitätsgründen unverändert; sie sind in der Oberfläche nicht sichtbar.

---

## Bibliotheksreiter „Regeln“ (INT-000104 / SF-000032)

Anwenderhandbuch für die Bibliothek (Stand: 25.12.2026). Die Bibliothek hat einen
neuen Unterreiter **„Regeln“**. Er ist ein reines Nachschlagewerk: Hier lesen Sie
Regeltexte nach, ohne etwas am Charakter zu berechnen. Jede Regel besteht nur aus
einem **Titel** und einem optionalen **Regeltext** — angezeigt als Karten mit
Detailbereich und durchsuchbar über ein Suchfeld. Technische Details:
[`technische-dokumentation.md`](technische-dokumentation.md).

### Worum es geht

In der Reiterleiste der Bibliothek steht nach **„Bestiarium“** der neue Reiter
**„Regeln“**. Er zeigt Regeltexte als Kartenraster an; ein Klick auf eine Karte
öffnet rechts den Regeltext zum Lesen. Über ein Suchfeld oberhalb der Karten
finden Sie eine Regel wieder, ohne zu blättern. Der Reiter nimmt an keiner
Charakterberechnung teil — er dient ausschließlich dem Nachschlagen.

### So legen Sie eine Regel an

1. Klicken Sie in der Seitenleiste auf **„Bibliothek“** und dort auf den Reiter
   **„Regeln“**.
2. Klicken Sie im Kopfbereich auf **„+ Neu“**.
3. Tragen Sie den **Titel** ein (Pflichtfeld). Der **Regeltext** darunter ist
   mehrzeilig und optional — Sie dürfen ihn leer lassen.
4. Klicken Sie auf **„Speichern“**. Die neue Regel erscheint als Karte.

Ohne Titel wird das Speichern mit einem Hinweis abgelehnt, bis ein Titel
eingetragen ist; bereits eingetragener Text bleibt dabei im Formular erhalten.

### So lesen und suchen Sie

- Klicken Sie auf eine Regelkarte: Rechts erscheinen Titel und vollständiger
  Regeltext (inkl. Zeilenumbrüche). Ohne Auswahl steht dort ein Hinweis,
  eine Regel anzuklicken.
- Geben Sie im **Suchfeld** oberhalb der Karten einen Begriff ein: Die Kartenliste
  filtert sofort auf Treffer in **Titel oder Regeltext** (Groß-/Kleinschreibung
  ist dabei egal). Der Zähler zeigt „{s} von {n} Regeln sichtbar“.
- Leeren Sie das Suchfeld, um wieder alle Regeln zu sehen. Findet die Suche
  nichts, erscheint der Hinweis **„Keine Regeln gefunden.“**

### Bearbeiten und Löschen

1. Wählen Sie eine Regelkarte an. **„Bearbeiten“** öffnet das Formular mit dem
   vollständig gespeicherten Titel und Text; **„Löschen“** fragt erst im
   Bestätigungsdialog nach.
2. Der Löschdialog („Eintrag löschen?“ / „Kann nicht rückgängig gemacht
   werden.“) wird mit **„Abbrechen“** geschlossen — die Regel bleibt erhalten —
   oder mit **„Löschen“** bestätigt; danach ist die Karte entfernt.
3. „Bearbeiten“ und „Löschen“ sind deaktiviert, solange keine Karte ausgewählt ist.

### Erwartete Rückmeldungen

- Das Formular enthält genau die zwei Felder „Titel *“ und „Regeltext“; der
  Regeltext darf leer gespeichert werden.
- Neue, bearbeitete und gelöschte Regeln werden gespeichert und nach dem
  Neuladen wieder angezeigt; gelöschte Karten verschwinden dauerhaft.
- Eine frisch eingerichtete Instanz enthält zwei Beispielregeln („Initiative im
  Kampf“, „Zauberkreis“), damit der Reiter nicht leer startet. Eigene Regeln
  kommen daneben hinzu und werden vom System nie überschrieben.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| „Bitte einen Titel eingeben …“ beim Speichern | Es fehlt der Titel. Tragen Sie einen Titel ein und klicken Sie erneut auf „Speichern“; der eingetragene Regeltext bleibt erhalten. |
| „Keine Regeln gefunden.“ | Die Suche liefert keinen Treffer. Suchbegriff prüfen oder das Suchfeld leeren, um alle Regeln anzuzeigen. |
| „Bibliotheksdaten konnten nicht geladen werden“ | Der Server ist momentan nicht erreichbar. Seite neu laden und erneut versuchen. |
| Karte lässt sich nicht bearbeiten oder löschen | Zuerst die gewünschte Karte anklicken — „Bearbeiten“ und „Löschen“ sind ohne Auswahl deaktiviert. |

### Grenzen

- Der Reiter ist ein Nachschlagewerk: Regeltexte wirken nicht auf Werte,
  Berechnungen oder die Charaktererstellung.
- Eine Regel hat nur Titel und Regeltext; weitere Felder (z. B. Kosten oder
  Kategorien) sind nicht vorgesehen.

---

## Bibliotheksreiter „Items“: Items nach fünf Kategorien anlegen (INT-000105 / SF-000032)

Anwenderhandbuch für die Bibliothek (Stand: 26.12.2026, mit den
Verfeinerungen aus INT-000106 und INT-000107). Beim Anlegen eines Items
bestimmen Sie zuerst die
**Kategorie** — aus genau fünf Kategorien als Panel-Auswahl:
**Nahkampfwaffe**, **Fernkampfwaffe**, **Schild**, **Rüstung** und
**Gegenstand**. Je nach Kategorie stehen genau die zugehörigen Parameter zur
Verfügung; Merkmale, Verfügbarkeit, Komplexität und Attribute werden als
Panels angezeigt. Das frühere Auswahlfeld „Typ“ (Waffe/Rüstung/Zubehör/
Verbrauchsgegenstand/Diverses) gibt es nicht mehr; die vorhandenen Einträge
Heiltrank, Ration und Seil wurden als „Gegenstand“ übernommen. Technische
Details: [`technische-dokumentation.md`](technische-dokumentation.md).

### Worum es geht

Der Reiter „Items“ ist wie der Reiter „Stärken“ aufgebaut: links die Liste als
Karten (gruppiert nach Kategorie), rechts der Detailbereich des gewählten
Eintrags. Beim Anlegen entscheidet zuerst das Kategorie-Panel, welche Felder
das Formular zeigt — jede Kategorie bietet genau ihre eigenen Parameter an,
keine Felder fremder Kategorien. Merkmale gibt es je Kategorie als eigene
Auswahl: Alle Merkmale — auch die mit „*“ — schalten Sie per Checkbox ein
und aus; bei den *-Merkmalen erscheint beim Ankreuzen ein Stufenfeld rechts
neben dem Merkmal in derselben Zeile (INT-000109; es nimmt nur die Ziffern
1–5 entgegen und wandelt sie beim Verlassen des Feldes oder mit Enter in
eine römische Ziffer um, die dem Merkmalsnamen angehängt wird — z. B.
„Defensiv II“). Die Verfügbarkeit ist auf vier
   feste Stufen begrenzt.

### Voraussetzungen

- Sie erreichen in der Seitenleiste **„Bibliothek“** und dort den Unterreiter
  **„Items“**.
- Zum Anlegen ist keine Vorbereitung nötig; zum Bearbeiten oder Löschen
  existiert mindestens ein Eintrag.

### Parameter je Kategorie

| Kategorie | Parameter (nach dem Verfügbarkeits-Panel) | Attribut-Panels | Merkmale |
|---|---|---|---|
| Nahkampfwaffe | Preis, Last, Härte, Komplexität, Schaden, Waffengeschwindigkeit | Attribute + Mindestattribute | 27 Merkmale, 9 davon mehrfach (*) |
| Fernkampfwaffe | wie Nahkampfwaffe, zusätzlich Reichweite | Attribute + Mindestattribute | 18 Merkmale, 5 davon mehrfach (*) |
| Schild | Preis, Last, Härte, Komplexität, Verteidigung, Behinderung, Tick-Zuschlag | nur Mindestattribute | 5 Merkmale (Defensiv* mehrfach) |
| Rüstung | Preis, Last, Härte, Komplexität, Verteidigung, Schadensreduktion, Behinderung, Tick-Zuschlag | nur Mindestattribute | 5 Merkmale (einfach) |
| Gegenstand | Preis, Last, Härte, Komplexität | keine | keine |

An der listenen Position von „Komplexität“ (jeweils direkt nach „Härte“)
steht seit INT-000106 das Komplexitäts-Stufen-Panel statt eines freien
Textfelds (siehe den Abschnitt zu INT-000106 unten). Für die beiden
Waffenkategorien kommt seit INT-000110 das Pflicht-Panel „Waffenart“ direkt
unter der Kategorie hinzu (siehe den Abschnitt „Pflicht-Panel ‚Waffenart‘ bei
Waffen“ unten).

### So legen Sie ein Item an

1. Klicken Sie im Kopfbereich des Reiters **„Items“** auf **„+ Neu“**.
2. Wählen Sie im Panel **„Kategorie“** eine der fünf Kategorien an — als
   anklickbare Kacheln, nicht als Auswahlliste. Vor dieser Wahl sind nur das
   Kategorie-Panel und das Feld **„Name *“** sichtbar.
3. Bei **„Nahkampfwaffe“** oder **„Fernkampfwaffe“** wählen Sie jetzt im
   direkt darunterliegenden Panel **„Waffenart“** eine Option — die
   Waffenart ist dort Pflicht (INT-000110, siehe unten). Bei „Schild“,
   „Rüstung“ und „Gegenstand“ entfällt dieses Panel.
4. Tragen Sie den **Namen** ein (Pflichtfeld).
5. Stellen Sie im Panel **„Verfügbarkeit“** genau eine der vier Stufen ein:
   **Dorf, Kleinstadt, Großstadt, Metropole**. Jede neue Wahl ersetzt die
   vorherige; eine freie Texteingabe gibt es nicht.
6. Füllen Sie die Parameter Ihrer Kategorie aus (siehe Tabelle oben). Alle
   Parameter sind freiwillig — leere Felder werden nicht gespeichert. An der
   Listenposition von „Komplexität“ erscheint das Stufen-Panel mit genau den
   fünf Optionen Ungelernt, Geselle, Fachmann, Meister und Anleitung (siehe
   Abschnitt INT-000106 unten).
7. Optional: Aktivieren Sie im Panel **„Attribute“** (nur Nahkampf- und
   Fernkampfwaffen) und/oder **„Mindestattribute“** (nicht beim Gegenstand)
   Attribute per Checkbox. Das Panel „Attribute“ ist eine reine
   Ankreuzauswahl — es gibt dort kein Textfeld (INT-000106). Beide Panels
   sind optisch gleich aufgebaut: gleiche Zellgrößen und gleiche Anordnung
   der zehn Checkboxen (INT-000107) — seit INT-000108 je fünf Checkboxen pro
   Zeile. Im Panel „Mindestattribute“ erscheint
   je angekreuztem Attribut ein Textfeld für den
   Modifikator (z. B. „+1“). Pro Panel sind **maximal zwei Attribute**
   gleichzeitig aktiv: weitere Checkboxen sind dann gesperrt. Beim Abwählen
   im „Mindestattribute“-Panel wird das zugehörige Textfeld geleert; Werte
   bereits gewählter Attribute bleiben beim Umschalten anderer erhalten.
8. Optional: Wählen Sie im Panel **„Merkmale“** (nicht beim Gegenstand):
   Alle Merkmale — auch die mit „*“ — schalten Sie per Checkbox ein und aus
   (anklicken = wählen, erneut anklicken = abwählen). Bei den mit „*“
   markierten Merkmalen erscheint beim Ankreuzen ein **Stufenfeld rechts
   neben dem Merkmal in derselben Zeile**; eintragbar sind ausschließlich
   die **Ziffern 1 bis 5**. Beim Verlassen des Feldes oder mit **Enter** wird
   die Ziffer in eine **römische Ziffer** (I, II, III, IV, V) umgewandelt und
   dem Merkmalsnamen angehängt (z. B. „Defensiv II *“) — danach verschwindet
   das Textfeld. Abwählen setzt Name und Stufe zurück: der Merkmalsname zeigt
   wieder nur das Merkmal und das Stufenfeld ist beim erneuten Ankreuzen
   wieder leer. Der Platz neben dem Merkmal ist von
   Anfang an reserviert, sodass sich beim Ankreuzen **nichts verschiebt**
   (INT-000108; der frühere QA-Befund TC-INT107-04 ist damit erledigt).
   Einfache Merkmale haben weiterhin kein Textfeld. Das Panel ist als Raster
   mit etwa fünf Merkmalen pro Zeile angeordnet.
9. Optional: Tragen Sie ganz unten im Feld **„Beschreibung“** einen Text ein.
   Das Feld ist mehrzeilig und immer das letzte Formularfeld direkt vor
   „Abbrechen“/„Erstellen“; es ist freiwillig. Der Text erscheint später nur
   im Detailbereich rechts (siehe den Abschnitt „Beschreibungsfeld als letztes
   Formularfeld“ unten).
10. Klicken Sie auf **„Erstellen“**. Das Item erscheint in seiner
   Kategoriegruppe; ein Klick auf die Karte zeigt rechts den Detailbereich
   mit allen gespeicherten Angaben.

### Bearbeiten und Löschen

1. Klicken Sie die Karte des Items an und wählen Sie **„Bearbeiten“**: Das
   Formular öffnet sich mit gespeicherter Kategorie, Verfügbarkeit und allen
   Parameter-, Merkmals- und Attributwerten. Bei Waffen ist die
   gespeicherte Waffenart im Panel als gewählt dargestellt (INT-000110). Im
   Feld **„Beschreibung“** steht der gespeicherte Beschreibungstext
   (INT-000111).
2. Ändern Sie die Felder und klicken Sie auf **„Speichern“**; **„Abbrechen“**
   verwirft die Eingaben.
3. **„Löschen“** öffnet den Bestätigungsdialog („Eintrag löschen?“ /
   „Kann nicht rückgängig gemacht werden.“). **„Abbrechen“** erhält den
   Eintrag, **„Löschen“** entfernt ihn dauerhaft.
4. „Bearbeiten“ und „Löschen“ sind deaktiviert, solange keine Karte
   ausgewählt ist.

### Erwartete Rückmeldungen

- Das Kategorie-Panel zeigt genau die fünf Kategorien; die alte Typ-Auswahl
  („Waffe/Rüstung/Zubehör/Verbrauchsgegenstand/Diverses“) erscheint nirgends —
  weder beim Anlegen noch beim Bearbeiten.
- Die Liste ist nach Kategorien gruppiert („Nahkampfwaffen (n)“,
  „Fernkampfwaffen (n)“, „Schilde (n)“, „Rüstungen (n)“, „Gegenstände (n)“);
  Karten zeigen Name und — falls gesetzt — den Preis. Bei Waffen kommt
  seit INT-000110 die Zeile „Waffenart: …“ hinzu (siehe den Abschnitt
  „Pflicht-Panel ‚Waffenart‘ bei Waffen“ unten).
- Das Merkmale-Panel weist hin: „Merkmale mit * zeigen beim Ankreuzen ein
  Stufenfeld rechts neben dem Merkmal in derselben Zeile; eintragbar sind
  nur die Ziffern 1–5, die beim Verlassen des Feldes oder mit Enter in eine
  römische Ziffer (I–V) umgewandelt und dem Merkmal angehängt werden.
  Abwählen setzt Name und Stufe zurück. Übrige Merkmale einfach
  an-/abwählbar.“ Das Attribute-Panel
  weist hin: „Maximal 2 Attribute gleichzeitig.“ Das Mindestattribute-Panel
  weist hin: „Maximal 2 Attribute gleichzeitig; Abwählen leert das Textfeld.“
- Ohne Namen bzw. ohne Kategorie wird das Speichern mit einer Meldung
  abgelehnt („Bitte einen Namen eingeben.“ bzw. „Bitte zuerst eine Kategorie
  wählen.“); das Formular bleibt offen und Ihre Eingaben bleiben erhalten.
- Die Bestandseinträge **Heiltrank**, **Ration** und **Seil** stehen als
  „Gegenstand“ in der Liste und lassen sich wie gewohnt bearbeiten und löschen.
- Der Detailbereich rechts zeigt Kategorie und Verfügbarkeit, alle gesetzten
  Parameter, die Komplexität als Stufe (z. B. „Geselle + Anleitung“),
  Attribute als Kürzel-Liste (z. B. „MUT, KRA“), Mindestattribute mit Wert
  (z. B. „KRA 1“) und Merkmale mit Stufe (z. B. „Defensiv II“; ohne
  eingetragene Stufe nur der Merkmalname). Zusätzlich wird eine erfasste
  Beschreibung angezeigt; ohne Beschreibung steht dort „Keine Beschreibung
  vorhanden.“ (INT-000111).

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| „Bitte zuerst eine Kategorie wählen.“ | Wählen Sie zuerst eine der fünf Kategorien im Panel an — erst dann erscheinen die Parameter. |
| Ein Parameter fehlt, den Sie erwarten | Jede Kategorie zeigt genau ihre eigenen Parameter (siehe Tabelle oben); Felder fremder Kategorien gibt es bewusst nicht. Prüfen Sie, ob die gewünschte Kategorie gewählt ist. |
| Eine weitere Attribut-Checkbox lässt sich nicht aktivieren | Pro Panel sind maximal zwei Attribute gleichzeitig aktiv. Heben Sie eine Auswahl auf oder verteilen Sie die Angaben auf „Attribute“ und „Mindestattribute“. |
| Nach dem Abwählen eines Mindestattributs ist sein Wert weg | Erwartet: Abwählen leert das zugehörige Textfeld im „Mindestattribute“-Panel. Wählen Sie das Attribut erneut an und tragen Sie den Wert neu ein. Das reine „Attribute“-Panel hat keine Textfelder — dort gibt es auch keinen Wert, der verloren gehen könnte. |
| Ein *-Merkmal lässt sich nicht mehr „hinzufügen“ | Erwartet: Seit INT-000107 gibt es keine „+“-Buttons und keine Chips mehr. Jedes Merkmal — auch mit „*“ — schalten Sie per Checkbox ein und aus; bei *-Merkmalen erscheint beim Ankreuzen ein Stufenfeld rechts neben dem Merkmal in derselben Zeile. |
| Das Stufenfeld nimmt keine Buchstaben oder Zahlen über 5 an | Erwartet: Seit INT-000109 sind ausschließlich die Ziffern 1–5 erlaubt. Buchstaben, „0“, „6“–„9“ und mehrstellige Zahlen werden gar nicht erst übernommen — es erscheint keine Fehlermeldung, das Feld bleibt unverändert. |
| Nach dem Abwählen eines *-Merkmals ist seine Stufe weg | Erwartet: Abwählen setzt Name und Stufe zurück — der Merkmalsname zeigt wieder nur das Merkmal und die römische Ziffer verschwindet. Kreuzen Sie das Merkmal erneut an und tragen Sie die Stufe neu ein; das Stufenfeld ist dann wieder leer. |
| Der neue Eintrag ist nicht sofort zu sehen | Er steht in seiner Kategoriegruppe weiter unten in der Liste. Suchen Sie nach dem Namen in der passenden Gruppe („Nahkampfwaffen“, „Rüstungen“, „Gegenstände“ …). |
| Ein alter Eintrag zeigt keine Parameterwerte | Bestandseinträge (Heiltrank, Ration, Seil) wurden als „Gegenstand“ ohne Parameterwerte übernommen. Öffnen Sie sie mit „Bearbeiten“ und füllen Sie die Felder nach. |
| Ein neu angelegtes Item lässt sich in seiner Gruppe nicht anklicken (kein Detailbereich, „Bearbeiten“/„Löschen“ deaktiviert) | Sollte nicht mehr auftreten: Seit INT-000108 ist jeder Kategorie-Eintrag eine echte Schaltfläche und damit immer anklickbar — auch der alleinige Eintrag einer Gruppe und auch ohne Preis/Verfügbarkeit. Falls es trotzdem passiert: Seite neu laden und den Eintrag erneut anklicken; bleibt es dabei, wenden Sie sich an die Betriebsseite mit dem Namen des Items und der Kategorie. |

### Speicherung

- Alle Kategorie-, Parameter-, Merkmals- und Attributangaben werden mit dem
  Bibliothekseintrag gespeichert und beim „Bearbeiten“ vollständig
  zurückgeladen (geprüft für Nahkampfwaffe, Rüstung und Gegenstand).
- Vorhandene Einträge ohne Kategorie werden beim Start der Instanz als
  „Gegenstand“ übernommen; dabei gehen keine gespeicherten Daten verloren.
- Gelöschte Items verschwinden dauerhaft; es gibt keine Wiederherstellung.

### Grenzen

- „Gegenstand“ bietet bewusst keine Merkmale und keine Attribut-/
  Mindestattribute-Panels; für Schilde und Rüstungen gibt es kein
  „Attribute“-Panel (nur „Mindestattribute“).
- Pro Attribut-Panel sind maximal zwei Attribute gleichzeitig aktiv; die
  Auswahl beschränkt sich auf die zehn Attribute des Systems.
- Die Verfügbarkeit ist auf die vier Stufen Dorf/Kleinstadt/Großstadt/Metropole
  beschränkt; eine freie Angabe ist nicht vorgesehen.
- Nur der Name ist Pflicht; alle Parameter sind freiwillig — leere Felder
  werden nicht gespeichert und erscheinen auch nicht im Detailbereich.
  Ausnahme seit INT-000110: Bei Nahkampf- und Fernkampfwaffen ist zusätzlich
  die Waffenart Pflicht (siehe den Abschnitt „Pflicht-Panel ‚Waffenart‘ bei
  Waffen“ unten). Auch die Beschreibung (INT-000111) ist freiwillig.
- **Alleiniger Eintrag einer Kategorie-Gruppe (früherer QA-Befund
  TC-INT107-06, mit INT-000108 erledigt):** Jeder Kategorie-Eintrag ist eine
  echte Schaltfläche und damit immer anklickbar — auch der alleinige Eintrag
  einer Gruppe und auch ohne Preis/Verfügbarkeit (siehe den
  INT-000108-Abschnitt unten).
- Die Pflege betrifft nur die Bibliothek: Items fließen in keine
  Charakterberechnung, und andere Reiter bzw. die Charaktererstellung bleiben
  unverändert.

---

## Bibliothek → Items: Ankreuz-Attribute, Komplexitäts-Stufen, Merkmale-Raster (INT-000106 / SF-000032)

Anwenderhandbuch für die Bibliothek (Stand: 26.12.2026). Auf die
Auftraggeber-Rückmeldung zum Items-Formular hin wurden drei Stellen
verfeinert; alle anderen Angaben des Reiters „Items“ (Kategorien, Parameter
je Kategorie, Verfügbarkeit, Lebenszyklus) bleiben unverändert. Technische
Details: [`technische-dokumentation.md`](technische-dokumentation.md).

**Stand INT-000107 (26.12.2026):** Punkt 3 ist überholt: Es gibt keine
„+“-Buttons, Chips oder „×“-Entfernen-Kreuze mehr. Alle Merkmale — auch die
mit „*“ — sind Checkboxen, und bei den *-Merkmalen erscheint statt der
Instanzen ein Stufenfeld hinter der Checkbox (siehe den Abschnitt zu
INT-000107 unten).

### Worum es geht

1. **„Attribute“ ohne Textfelder:** Das Panel „Attribute“ ist eine reine
   Ankreuzauswahl — genau die zehn Checkboxen MUT, KLU, INT, CHA, MYS, HIN,
   FIN, GEW, KON, KRA. Es erscheint kein Textfeld „Modifikator für …“ (weder
   sichtbar noch im DOM) und kein Platzhalter. Die Max-2-Regel bleibt:
   Solange zwei Attribute angekreuzt sind, sind die übrigen gesperrt.
   Gespeichert werden nur die angekreuzten Kürzel.
2. **„Komplexität“ als Stufen-Panel (wie „Verfügbarkeit“):** Das freie
   Komplexitäts-Eingabefeld (bisher mit Platzhalter „z. B. 3“) entfällt —
   bei allen fünf Kategorien. Statt dessen ein Panel mit genau den fünf
   Optionen **Ungelernt, Geselle, Fachmann, Meister, Anleitung**. Die ersten
   vier verhalten sich wie eine Radio-Gruppe: genau eine Stufe ist gewählt,
   eine neue Wahl ersetzt die vorherige; eine freie Text-/Zahleneingabe gibt
   es nicht. **„Anleitung“** ist ein zusätzlicher, unabhängiger Schalter:
   jederzeit extra ein-/ausschaltbar, mit jeder der vier Stufen kombinierbar
   (z. B. „Geselle + Anleitung“); das Ein-/Ausschalten von „Anleitung“
   ändert die gewählte Stufe nicht. Ohne Wahl ist keine Option vorgewählt.
3. **„Merkmale“ als kompaktes Raster mit Textfeld bei *-Merkmalen:** Die
   Merkmale stehen als Raster mit etwa **fünf Elementen pro Zeile** (auf
   schmalen Viewports wird responsiv umbrochen) — nicht mehr einspaltig über
   die volle Höhe. Einfache Merkmale bleiben Checkboxen ohne Textfeld.
   *-Merkmale sind weiterhin mehrfach wählbar: je Klick auf „+“ entsteht
   eine Instanz mit eigenem, **optionalem Textfeld** (freier Vermerk/Wert);
   das „×“ im Chip entfernt die Instanz samt ihrem Textfeld. Alle
   Instanz-Texte werden gespeichert und beim Bearbeiten vollständig
   zurückgeladen.

### Schritt für Schritt: Komplexität und Merkmale nutzen

1. Öffnen Sie mit **„+ Neu“** das Formular und wählen Sie eine Kategorie.
   Das Komplexitäts-Panel steht bei allen fünf Kategorien an der Listen-
   position von „Komplexität“ (direkt nach „Härte“).
2. Wählen Sie im Panel **„Komplexität“** eine Stufe, z. B. „Ungelernt“.
   Wählen Sie anschließend „Meister“ — die neue Stufe ersetzt die alte; es
   ist nie mehr als eine Stufe gleichzeitig gewählt.
3. Aktivieren Sie zusätzlich **„Anleitung“** (z. B. „Fachmann + Anleitung“).
   Schalten Sie „Anleitung“ wieder ab — die gewählte Stufe bleibt unverändert
   aktiv. „Anleitung“ allein ersetzt keine Stufenwahl.
4. Im Panel **„Merkmale“** (nicht beim Gegenstand): Kreuzen Sie z. B.
   „Zweihändig“ an (einfaches Merkmal, kein Textfeld). Klicken Sie bei
   „Defensiv *“ zweimal auf „+“: Zwei Instanzen mit eigenen Textfeldern
   entstehen. Tragen Sie in beide verschiedene Vermerke ein — sie bleiben
   unabhängig. Entfernen Sie eine Instanz über das „×“ im Chip: Ihr
   Textfeld verschwindet mit; der Text der anderen Instanz bleibt.
5. Speichern Sie mit „Erstellen“ und prüfen Sie den Detailbereich: Die
   Komplexität erscheint z. B. als „Geselle + Anleitung“, Attribute als
   Kürzel-Liste und die Merkmale mit ihren Instanz-Texten. Beim Bearbeiten
   sind alle Angaben vollständig zurückgeladen.

### Voraussetzungen und Erwartungen

- Sie erreichen **Bibliothek → Items**; das Formular öffnen Sie mit
  **„+ Neu“** oder über **„Bearbeiten“** bei einer gewählten Karte.
- Keine automatische Vorauswahl: Ohne Ihre Wahl ist keine Komplexitätsstufe
  markiert (auch bei den Bestandseinträgen Heiltrank, Ration und Seil).
- Nur der Name ist Pflicht; die Stufenwahl und die Merkmals-Textfelder sind
  optionale Angaben. Leere Textfelder werden nicht gespeichert. Bei Waffen
  ist zusätzlich die Waffenart Pflicht (INT-000110).
- Bestand: Die Seed-Items haben keine Komplexitätsangabe; beim Wechsel des
  Feldtyps zu Stufenwahl geht kein Bestandswert verloren.

### Grenzen

- Das Panel „Attribute“ bietet bewusst keine Textfelder; Modifikator-Textfelder
  gibt es nur im „Mindestattribute“-Panel. Die Max-2-Grenze gilt für beide
  Panels unverändert.
- Die Komplexität ist auf die vier Stufen plus „Anleitung“-Schalter beschränkt;
  eine freie Angabe (Text oder Zahl) ist nicht mehr vorgesehen. Komplexitäts-
  Freitext aus Einträgen vor INT-000106 erzeugt keine Vorauswahl und wird beim
  nächsten Speichern durch die Panel-Angabe ersetzt.
- Das Merkmale-Raster zeigt etwa fünf Elemente pro Zeile; die Merkmalslisten
  je Kategorie (inkl. der *-Mehrfach-Regel) sind unverändert.
- Die Pflege betrifft nur Bibliothek → Items; andere Reiter, die
  Charaktererstellung und die übrigen Datenmodelle bleiben unverändert.

---

## Bibliothek → Items: einheitliche Attribut-Panels, *-Merkmale als Checkbox mit Stufenfeld (INT-000107 / SF-000032)

Anwenderhandbuch für die Bibliothek (Stand: 26.12.2026). Auf die
Auftraggeber-Rückmeldung zum Items-Formular hin wurden drei Stellen
verfeinert; alle anderen Angaben des Reiters „Items“ (Kategorien, Parameter
je Kategorie, Verfügbarkeit, Komplexität, Lebenszyklus) bleiben unverändert.
Technische Details: [`technische-dokumentation.md`](technische-dokumentation.md).

**Stand INT-000109 (26.12.2026):** Punkt 3 ist überholt: Das Stufenfeld steht
jetzt rechts neben dem Merkmal in derselben Zeile, nimmt ausschließlich die
Ziffern 1–5 entgegen und wird beim Verlassen des Feldes oder mit Enter in
eine römische Ziffer umgewandelt, die dem Merkmalsnamen angehängt wird
(z. B. „Defensiv II *“). Die Anzeige „Defensiv 2, Kritisch 3“ in diesem
Abschnitt beschreibt damit den Stand vor INT-000109; aktuell ist „Defensiv II,
Kritisch III“. Siehe den Abschnitt „Stufenfeld rechts neben dem Merkmal mit
römischer Ziffer“ unten.

### Worum es geht

1. **„Attribute“ übernimmt das Layout von „Mindestattribute“:** Beide Panels
   sind optisch gleich — gleiche Zellgrößen und gleiche Anordnung der zehn
   Checkboxen MUT, KLU, INT, CHA, MYS, HIN, FIN, GEW, KON, KRA. Referenz ist
   das unveränderte „Mindestattribute“-Panel. „Attribute“ bleibt eine reine
   Ankreuzauswahl ohne Textfelder; die Max-2-Sperre und der Hinweis
   „Maximal 2 Attribute gleichzeitig.“ bleiben.
2. ***-Merkmale sind normale Checkboxen:** Im Merkmale-Raster ist jedes
   Merkmal — auch die mit „*“ markierten — eine Checkbox wie jede andere:
   anklicken = wählen, erneut anklicken = abwählen. Der bisherige
   Instanz-Mechanismus entfällt vollständig: keine „+ … hinzufügen“-Buttons,
   keine Chips mit „×“-Entfernen-Knopf, keine „Vermerk (Instanz n)“-Textfelder.
   Die Merkmalslisten je Kategorie sind unverändert.
3. **Stufenfeld hinter der Checkbox:** Wird die Checkbox eines *-Merkmals
   angeklickt, erscheint in derselben Raster-Zelle ein Textfeld für die
   gewünschte Stufe. Die Stufe ist ein freier, optionaler Text (z. B. „2“);
   es wird weder validiert noch berechnet. Das Abwählen der Checkbox leert
   das Stufenfeld. Die Platzierung wurde mit INT-000108 festgelegt: Das
   Stufenfeld liegt innerhalb der Merkmal-Zelle unterhalb der Checkbox; der
   Platz dafür ist von Anfang an reserviert, sodass sich beim Erscheinen
   nichts verschiebt (siehe den INT-000108-Abschnitt unten). Das Raster
   selbst bleibt mit fünf Merkmalen pro Zeile bestehen.

### Schritt für Schritt: *-Merkmale mit Stufe wählen

1. Öffnen Sie mit **„+ Neu“** das Formular und wählen Sie z. B. die
   Kategorie „Nahkampfwaffe“.
2. Kreuzen Sie im Panel **„Merkmale“** „Defensiv *“ an: Die Checkbox zeigt
   den gewählten Zustand, und in derselben Zelle erscheint das Stufenfeld
   („Stufe für Defensiv“) unterhalb der Checkbox. Tragen Sie z. B. „2“ ein.
3. Kreuzen Sie zusätzlich „Kritisch *“ an und tragen Sie dort z. B. „3“ ein:
   Beide Stufenfelder sind unabhängig — „Defensiv“ behält „2“.
4. Kreuzen Sie ein einfaches Merkmal (z. B. „Zweihändig“) an: Es erscheint
   kein Textfeld. Speichern ist auch ohne ausgefüllte Stufe möglich.
5. Heben Sie die Auswahl von „Defensiv *“ wieder auf: Das Stufenfeld
   verschwindet samt Inhalt. Beim erneuten Ankreuzen startet es leer.
6. Prüfen Sie den Detailbereich nach dem Speichern: Die Merkmale erscheinen
   z. B. als „Defensiv 2, Kritisch 3, Zweihändig“ (ohne Stufe nur der Name).
   Beim Bearbeiten sind die Stufen vollständig zurückgeladen.

### Voraussetzungen und Erwartungen

- Sie erreichen **Bibliothek → Items**; das Formular öffnen Sie mit
  **„+ Neu“** oder über **„Bearbeiten“** bei einer gewählten Karte.
- Das Panel-Hinweis im „Merkmale“-Raster lautet: „Merkmale mit * zeigen beim
  Ankreuzen ein Stufenfeld unterhalb der Checkbox in derselben Zelle;
  Abwählen leert es. Übrige Merkmale einfach an-/abwählbar.“ (Text gemäß
  INT-000108; die Platzierung ist fest, siehe Punkt 3 oben und den
  INT-000108-Abschnitt unten.)
- Max-2 gilt weiterhin nur für „Attribute“/„Mindestattribute“, nicht für
  Merkmale — Sie können beliebig viele Merkmale gleichzeitig ankreuzen.
- Bestand: Einträge, die noch im früheren Instanz-Format gespeichert sind,
  laden fehlerfrei — mehrere Instanzen eines *-Merkmals erscheinen als eine
  angekreuzte Checkbox mit der ersten eingetragenen Stufe; beim nächsten
  Speichern wird das neue Format abgelegt. Heiltrank, Ration und Seil
  („Gegenstand“) haben keine Merkmale und bleiben unverändert.

### Grenzen

- Die Stufe ist ein freier, optionaler Textwert: Es gibt keine
  Validierung, keine Berechnung und keine Auswirkung auf Werte.
- **Stufenfeld-Platzierung (früherer QA-Befund TC-INT107-04, mit
  INT-000108 gelöst):** Das Stufenfeld liegt innerhalb der Merkmal-Zelle
  unterhalb der Checkbox; der Platz ist von Anfang an reserviert, sodass
  beim Ankreuzen keine Zeile, kein Nachbar und der Hinweistext sich
  verschieben (siehe INT-000108-Abschnitt unten).
- **Alleiniger Eintrag einer Gruppe (früherer QA-Befund TC-INT107-06, mit
  INT-000108 gelöst):** Kategorie-Einträge sind jetzt echte Buttons — jeder
  Eintrag, auch der alleinige seiner Gruppe (auch ohne Preis und
  Verfügbarkeit), ist als klickbare Karte erkennbar und bedienbar
  (siehe INT-000108-Abschnitt unten).
- Die frühere Mehrfach-Instanz-Wahl (z. B. „Defensiv“ zweimal) gibt es nicht
  mehr; die frühere Mehrfach-Wählbarkeit der *-Merkmale drückt sich künftig
  über die Stufe aus.
- Die Pflege betrifft nur Bibliothek → Items; andere Reiter (auch
  „Bestiarium“ und „Regeln“), die Charaktererstellung und die übrigen
  Datenmodelle bleiben unverändert.

## Bibliothek → Items: 5er-Raster, fixer Zeilenabstand im Merkmale-Raster, klickbare Einzel-Karten (INT-000108 / SF-000032)

Anwenderhandbuch für die Bibliothek (Stand: 26.12.2026). Auf eine weitere
Auftraggeber-Rückmeldung und zwei QA-Befunde zum Items-Formular hin wurden
drei Stellen verfeinert; alle anderen Angaben des Reiters „Items“ bleiben
unverändert. Das hier beschriebene Verhalten ist implementiert und am
26.12.2026 in der QA bestätigt (TC-INT108-01 bis TC-INT108-11, alle
bestanden). Technische Details:
[`technische-dokumentation.md`](technische-dokumentation.md).

**Stand INT-000109 (26.12.2026):** Punkt 2 ist überholt: Das Stufenfeld steht
jetzt rechts neben dem Merkmal in derselben Zeile (nicht unterhalb der
Checkbox in der Zelle) und nimmt ausschließlich die Ziffern 1–5 entgegen; beim
Verlassen des Feldes oder mit Enter wird die Ziffer in eine römische Ziffer
umgewandelt und dem Merkmalsnamen angehängt. Der Zeilenabstand ist weiterhin
von Anfang an so bemessen, dass das Erscheinen und Verschwinden des Feldes
nichts verschiebt. Siehe den Abschnitt „Stufenfeld rechts neben dem Merkmal
mit römischer Ziffer“ unten.

### Worum es geht

1. **„Attribute“ und „Mindestattribute“ im 5er-Raster:** Beide Panels zeigen
   die zehn Checkboxen MUT, KLU, INT, CHA, MYS, HIN, FIN, GEW, KON, KRA in
   derselben Reihenfolge, aber jetzt mit fünf Checkboxen pro Zeile (zwei
   Zeilen) statt drei Spalten. Beide Panels sind weiterhin optisch identisch
   (gleiche Zellgrößen und Anordnung). Auf schmalen Fenstern bricht das
   Raster responsiv um. Das Verhalten bleibt gleich: „Attribute“ ist reine
   Ankreuzauswahl ohne Textfelder, „Mindestattribute“ zeigt je gewähltem
   Attribut sein Modifikatorfeld — jetzt innerhalb der schmaleren Zelle
   unterhalb der Checkbox; die Max-2-Sperre gilt unverändert, Abwählen leert
   das Feld.
2. **Fixer Zeilenabstand im Merkmale-Raster:** Alle Merkmal-Zellen haben von
   Anfang an dieselbe feste Höhe; der Platz für das Stufenfeld eines
   *-Merkmals ist von Anfang an reserviert. Wird ein *-Merkmal angekreuzt,
   erscheint sein Stufenfeld („Stufe für <Merkmal>“) innerhalb der eigenen
   Zelle unterhalb der Checkbox — ohne dass irgendeine andere Zeile, ein
   anderes Merkmal oder der Hinweistext sich verschiebt (löst den
   QA-Befund TC-INT107-04). Die Stufenfeld-Verhaltensregeln bleiben:
   Abwählen leert das Feld, erneutes Ankreuzen startet leer, Felder
   verschiedener *-Merkmale sind unabhängig, Speichern ohne Stufe ist
   möglich. Der Panel-Hinweistext beschreibt die Platzierung korrekt.
3. **Klickbare Karten — auch für alleinige Kategorie-Einträge:** Jeder
   Kategorie-Eintrag ist eine echte Schaltfläche („Button“) und damit im
   Accessibility-Baum und per Maus wie Tastatur als klickbare Karte
   erkennbar. Insbesondere der alleinige Eintrag einer Gruppe ist wieder
   vollständig bedienbar: Klick öffnet den Detailbereich, „Bearbeiten“ lädt
   alle Werte, „Löschen“ zeigt den Bestätigungsdialog („Eintrag löschen?“ /
   „Kann nicht rückgängig gemacht werden.“) und entfernt den Eintrag (löst
   den QA-Befund TC-INT107-06). Gruppen mit keinem oder mehreren Einträgen
   verhalten sich unverändert.

### Schritt für Schritt: die drei Verfeinerungen prüfen

1. Öffnen Sie **Bibliothek → Items**, dann mit **„+ Neu“** das Formular, und
   wählen Sie die Kategorie „Nahkampfwaffe“: Die Panels „Attribute“ und
   „Mindestattribute“ zeigen je genau zwei Zeilen mit fünf Checkboxen pro
   Zeile (Reihenfolge MUT, KLU, INT, CHA, MYS — dann HIN, FIN, GEW, KON,
   KRA), beide Panels in derselben Anordnung.
2. Kreuzen Sie in „Attribute“ MUT und KLU an: Alle übrigen Checkboxen sind
   gesperrt (Max 2). In „Mindestattribute“ erscheint beim Ankreuzen von
   z. B. KON das Feld „Modifikator für KON“ unterhalb der Checkbox in
   derselben Zelle; Abwählen leert es.
3. Kreuzen Sie im Panel „Merkmale“ „Defensiv *“ an: Das Stufenfeld erscheint
   rechts neben dem Merkmal in derselben Zeile (seit INT-000109), und keine
   andere Zeile rutscht — der Zeilenabstand bleibt exakt gleich. Zusätzlich
   „Kritisch *“ mit
   z. B. „3“: Beide Felder sind unabhängig.
4. Legen Sie z. B. eine Nahkampfwaffe „QA-Klinge“ an, die der alleinige Eintrag
   ihrer Gruppe ist: Die Karte „QA-Klinge“ ist anklickbar, der Detailbereich
   öffnet sich, „Bearbeiten“ lädt alle Werte, „Löschen“ zeigt den
   Bestätigungsdialog und entfernt den Eintrag; danach zeigt die Gruppe
   wieder „Keine Einträge vorhanden.“

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Eine weitere Attribut-Checkbox lässt sich nicht ankreuzen | Pro Panel sind höchstens zwei Attribute gleichzeitig aktiv; die übrigen Checkboxen sind gesperrt. Heben Sie eine Auswahl auf oder verteilen Sie die Angaben auf „Attribute“ und „Mindestattribute“. |
| Das Feld „Modifikator für …“ fehlt nach dem Ankreuzen | Das Feld erscheint erst nach dem Ankreuzen eines Mindestattributs und liegt in der schmaleren Zelle unterhalb der Checkbox. Scrollen Sie im Formular leicht nach unten, falls es außerhalb des sichtbaren Bereichs liegt. |
| Beim Ankreuzen eines *-Merkmals verschiebt sich etwas | Sollte nicht mehr auftreten: Der Platz für das Stufenfeld ist von Anfang an reserviert, alle Merkmal-Zellen sind gleich hoch. Bitte melden Sie den Fall an die Betriebsseite mit der Kategorie und dem Merkmal. |
| Der neue Eintrag ist in seiner Gruppe nicht zu sehen | Er steht in der passenden Kategoriegruppe („Nahkampfwaffen“, „Rüstungen“, „Gegenstände“ …) unterhalb der Gruppenüberschrift mit der Anzahl der Einträge. Suchen Sie den Namen. |
| Die Karte reagiert nicht auf einen Klick | Sollte nicht mehr auftreten: Jeder Eintrag ist eine Schaltfläche und per Maus wie Tastatur bedienbar. Aktualisieren Sie die Seite und klicken Sie den Eintrag erneut; bleibt es dabei, melden Sie Name und Kategorie an die Betriebsseite. |

### Voraussetzungen und Erwartungen

- Sie erreichen **Bibliothek → Items**; das Formular öffnen Sie mit
  **„+ Neu“** oder über **„Bearbeiten“** bei einer gewählten Karte.
- Die 5er-Anordnung gilt für Desktop-Fenster (z. B. 1280 × 720); bei
  schmalen Fenstern darf das Raster umbrechen.
- Gespeicherte Datenformate ändern sich nicht: Bestand (z. B. Heiltrank,
  Ration, Seil) bleibt vollständig editierbar, „Gegenstand“ hat weiterhin
  keine Merkmale-/Attribut-Panels.

### Grenzen

- „Fünf pro Zeile“ ist die Desktop-Zielgröße; sehr schmale Fenster brechen
  responsiv um (wie bisher bei 3 bzw. 2 Spalten).
- Der reservierte Stufenfeld-Platz macht jede Merkmal-Zelle etwas höher als
  zuvor — dafür ist der Zeilenabstand überall gleich und es verschiebt sich
  beim Ankreuzen nichts.
- Die Pflege betrifft nur Bibliothek → Items; andere Reiter (auch
  „Bestiarium“ und „Regeln“), die Charaktererstellung und die übrigen
  Datenmodelle bleiben unverändert.

---

## Bibliothek → Items: Stufenfeld rechts neben dem Merkmal mit römischer Ziffer (INT-000109 / SF-000032)

Anwenderhandbuch für die Bibliothek (Stand: 26.12.2026). Auf eine weitere
Auftraggeber-Rückmeldung zum Items-Formular hin wurde das Stufenfeld der
*-Merkmale umgebaut; alle anderen Angaben des Reiters „Items“ bleiben
unverändert. Das hier beschriebene Verhalten ist implementiert und am
26.12.2026 in der QA geprüft (TC-INT109-01 bis TC-INT109-13: 12 Fälle
bestanden; ein Fall — die Umwandlung eines Altbestands mit Ziffern-Stufe —
konnte in der Oberfläche nicht beobachtet werden, siehe „Grenzen“).
Technische Details:
[`technische-dokumentation.md`](technische-dokumentation.md).

### Voraussetzungen

- Sie erreichen **Bibliothek → Items**; das Formular öffnen Sie mit
  **„+ Neu“** oder über **„Bearbeiten“** bei einer gewählten Karte.
- Das Stufenfeld gibt es nur bei den mit „*“ markierten Merkmalen der
  Kategorien Nahkampfwaffe, Fernkampfwaffe, Schild und Rüstung — beim
  „Gegenstand“ gibt es kein Merkmale-Panel.

### Worum es geht

1. **Das Stufenfeld steht rechts neben dem Merkmal:** Beim Ankreuzen eines
   mit „*“ markierten Merkmals (z. B. „Defensiv *“) erscheint das Stufenfeld
   direkt rechts vom Merkmalsnamen in derselben Zeile — nicht darunter. Das
   Raster zeigt weiterhin fünf Merkmale pro Zeile, und beim Erscheinen oder
   Verschwinden des Feldes verschiebt sich weder ein anderes Merkmal noch
   eine andere Zeile, der Hinweistext oder die Schaltflächen des Formulars.
2. **Nur die Ziffern 1–5 sind eintragbar:** Buchstaben, „0“, „6“–„9“ und
   mehrstellige Zahlen werden gar nicht erst in das Feld übernommen — weder
   per Tastatur noch per Einfügen (Paste). Eine Fehlermeldung erscheint
   nicht, weil unzulässige Eingaben nicht entstehen.
3. **Umwandlung in eine römische Ziffer:** Erst beim Verlassen des Feldes
   (oder mit der Taste Enter) wird die eingegebene Ziffer in eine römische
   Ziffer umgewandelt (1→I, 2→II, 3→III, 4→IV, 5→V) und dem Merkmalsnamen
   angehängt (z. B. „Defensiv II *“). Danach verschwindet das Textfeld; beim
   Tippen wird noch nichts umgewandelt.
4. **Abwählen setzt zurück:** Wird ein Merkmal abgewählt, verschwindet die
   Ziffer aus dem Namen und der gespeicherte Wert wird gelöscht. Beim
   erneuten Ankreuzen zeigt der Merkmalsname wieder nur das Merkmal und das
   Stufenfeld ist leer.

### Schritt für Schritt prüfen

1. Öffnen Sie **Bibliothek → Items**, dann mit **„+ Neu“** das Formular und
   wählen Sie die Kategorie „Nahkampfwaffe“.
2. Kreuzen Sie „Defensiv *“ an: Das Stufenfeld erscheint rechts neben dem
   Merkmal in derselben Zeile; nichts verschiebt sich.
3. Tippen Sie „a“, „0“, „7“ oder „12“: Das Feld bleibt unverändert (leer) —
   es wird nichts übernommen und es erscheint keine Fehlermeldung.
4. Tippen Sie „3“: Das Feld enthält „3“, der Merkmalsname trägt noch keine
   Ziffer. Verlassen Sie das Feld (z. B. durch Anklicken von „Zweihändig“)
   oder drücken Sie Enter: Das Textfeld verschwindet, der Merkmalsname lautet
   „Defensiv III *“.
5. Kreuzen Sie „Defensiv *“ ab: Der Name zeigt wieder nur „Defensiv *“, das
   gespeicherte Ergebnis enthält keine Ziffer. Kreuzen Sie es erneut an: Das
   Stufenfeld ist wieder leer.

### Erwartete Rückmeldungen

- Der Detailbereich zeigt die Stufe als römische Ziffer (z. B. „Merkmale:
  Defensiv II, Zweihändig“); beim „Bearbeiten“ ist die Auswahl mit
  angehängter Ziffer geladen (kein offenes Stufenfeld, die Ziffer geht
  nicht verloren).
- Der Panel-Hinweistext beschreibt Position (rechts neben dem Merkmal),
  erlaubte Ziffern (1–5), die Umwandlung in eine römische Ziffer und das
  Zurücksetzen beim Abwählen.
- Ein angekreuztes *-Merkmal **ohne** Ziffer lässt sich ohne Stufe speichern;
  im Detailbereich steht dann nur der Merkmalsname (z. B. „Merkmale:
  Defensiv, Zweihändig“).
- Zwei *-Merkmale mit verschiedenen Stufen (z. B. „Defensiv II“ und
  „Kritisch III“) sind gleichzeitig und unabhängig möglich; einfache
  Merkmale (ohne „*“) zeigen nie ein Stufenfeld, und kein Merkmal ist
  mehrfach wählbar.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Das Stufenfeld nimmt einen Buchstaben oder eine Zahl über 5 nicht an | Erwartet: Es sind ausschließlich die Ziffern 1–5 eintragbar. Buchstaben, „0“, „6“–„9“ und mehrstellige Zahlen werden gar nicht erst übernommen — es erscheint keine Fehlermeldung, das Feld bleibt unverändert. |
| Sie möchten die Stufe ändern, das Feld ist aber schon verschwunden | Abwählen und erneut ankreuzen: Der Merkmalsname zeigt wieder nur das Merkmal und das Stufenfeld ist leer. Dann die neue Ziffer eintragen und das Feld verlassen. |
| Der Merkmalsname trägt die Ziffer, das Stufenfeld ist weg | Erwartet: Nach dem Verlassen des Feldes oder mit Enter wird die Ziffer in eine römische Ziffer umgewandelt und angehängt; das Textfeld verschwindet danach. |
| Nach dem Abwählen ist die Ziffer verschwunden | Erwartet: Abwählen setzt Name und Stufe zurück — der gespeicherte Wert wird gelöscht. Kreuzen Sie das Merkmal erneut an und tragen Sie die Stufe neu ein. |
| Eine ältere Ziffern-Stufe (z. B. „Defensiv 2“) wird nicht angezeigt | Dieser Fall ließ sich in der QA nicht beobachten: In der QA-Datenbank gab es keinen Eintrag mit einer Stufe in Ziffernform, und über die Oberfläche ist er nicht anlegbar (das Feld nimmt nur 1–5 entgegen). Die Umwandlung bestehender Ziffern-Stufen in die römische Schreibweise ist implementiert und automatisiert geprüft, in der Oberfläche aber nicht bestätigt — siehe [`technische-dokumentation.md`](technische-dokumentation.md). |

### Speicherung

- Die umgewandelte Stufe (die römische Ziffer) wird mit dem Item gespeichert
  und beim „Bearbeiten“ vollständig zurückgeladen; ein „Speichern“ ohne
  Änderung behält sie.
- Ein angekreuztes *-Merkmal ohne eingegebene Ziffer wird ohne Stufe
  gespeichert; leere Stufen werden nicht abgelegt.
- Beim Abwählen eines Merkmals wird auch der gespeicherte Stufenwert
  gelöscht — es bleiben keine Reste zurück.
- Bestehende Einträge (Heiltrank, Ration, Seil) bleiben unverändert
  sichtbar und bearbeitbar.

### Grenzen

- Die Stufe ist eine Größe von 1 bis 5; freie Texte sind im Stufenfeld nicht
  mehr möglich.
- Die Umwandlung einer bestehenden Ziffern-Stufe in die römische Schreibweise
  ist implementiert, in der QA aber nicht bestätigt (kein Altbestands-Eintrag
  vorhanden und über die Oberfläche nicht anlegbar); Werte außerhalb von 1–5
  bleiben unverändert erhalten.
- Die Pflege betrifft nur Bibliothek → Items; andere Reiter (auch
  „Bestiarium“ und „Regeln“), die Charaktererstellung und die übrigen
  Datenmodelle bleiben unverändert.

---

## Bibliothek → Items: Pflicht-Panel „Waffenart“ bei Waffen (INT-000110 / SF-000032)

Anwenderhandbuch für die Bibliothek (Stand: 26.12.2026). Auf eine weitere
Auftraggeber-Rückmeldung zum Items-Formular hin wurde für die beiden
Waffenkategorien das Pflichtfeld „Waffenart“ ergänzt; alle anderen Angaben
des Reiters „Items“ bleiben unverändert. Das hier beschriebene Verhalten ist
implementiert und am 26.12.2026 in der QA bestätigt (TC-INT110-01 bis
TC-INT110-13, alle 13 Fälle bestanden); ergänzend sichern automatisierte
Backend-Tests (`backend/src/items/item-waffenart.test.ts`) die Waffenart-
Logik ab. Technische Details:
[`technische-dokumentation.md`](technische-dokumentation.md).

### Voraussetzungen

- Sie erreichen **Bibliothek → Items**; das Formular öffnen Sie mit
  **„+ Neu“** oder über **„Bearbeiten“** bei einer gewählten Karte.
- Das Panel „Waffenart“ gibt es nur bei den Kategorien **Nahkampfwaffe** und
  **Fernkampfwaffe** — bei „Schild“, „Rüstung“ und „Gegenstand“ erscheint es
  nicht.

### Worum es geht

1. **Das Panel steht unter der Kategorie:** Direkt unter dem Panel „Kategorie“
   und vor dem Feld „Name *“ erscheint das Panel „Waffenart“ — im selben
   Stil wie „Kategorie“ und „Verfügbarkeit“ (Optionsfelder in Kacheln), also
   kein Ausklappmenü und kein freies Textfeld.
2. **Die Optionen je Kategorie:**
   - **Nahkampfwaffe:** Hiebwaffen, Kettenwaffen, Klingenwaffen, Raufen,
     Stangenwaffen.
   - **Fernkampfwaffe:** Schusswaffen, Wurfwaffen.
3. **Genau eine Wahl:** Eine neue Wahl ersetzt die vorherige; es ist nie mehr
   als eine Option gleichzeitig ausgewählt.
4. **Pflicht:** Bei Nahkampfwaffe und Fernkampfwaffe lässt sich ein Item
   nicht ohne Waffenart speichern. Es erscheint der Hinweis „Bitte eine
   Waffenart wählen.“, das Formular bleibt offen und es wird kein Eintrag
   angelegt. Für „Schild“, „Rüstung“ und „Gegenstand“ gilt keine Pflicht.
5. **Reine Zusatzangabe:** Die Waffenart beeinflusst weder die sichtbaren
   Parameter noch die Auswahl von Attributen, Mindestattributen und Merkmalen
   — sie wird nicht berechnet und fließt in keine Charakterberechnung ein.
6. **Anzeige:** Die Listenkarte zeigt die Waffenart als zusätzliche Zeile
   „Waffenart: Klingenwaffen“ (im Stil der Zeile „Preis: 25“); der
   Detailbereich zeigt sie als eigene Zeile „Waffenart: …“. Die
   Gruppenüberschriften („Nahkampfwaffen (n)“, „Fernkampfwaffen (n)“) bleiben
   unverändert — es gibt keine zusätzliche Gruppierung nach Waffenart.
7. **Beim Bearbeiten** wird die gespeicherte Waffenart vollständig als
   gewählt zurückgeladen; ein „Speichern“ ohne Änderung behält sie.

### Schritt für Schritt prüfen

1. Öffnen Sie **Bibliothek → Items** und mit **„+ Neu“** das Formular: Vor der
   Kategoriewahl ist kein Panel „Waffenart“ zu sehen.
2. Wählen Sie die Kategorie „Nahkampfwaffe“: Unter „Kategorie“ und vor
   „Name *“ erscheint das Panel „Waffenart“ mit den fünf Optionen Hiebwaffen,
   Kettenwaffen, Klingenwaffen, Raufen, Stangenwaffen — ohne Vorauswahl.
3. Tragen Sie einen Namen ein und klicken Sie **„Erstellen“**, ohne eine
   Waffenart zu wählen: Es erscheint „Bitte eine Waffenart wählen.“, das
   Formular bleibt offen und es wird kein Eintrag angelegt.
4. Wählen Sie „Klingenwaffen“ und klicken Sie **„Erstellen“**: Der Eintrag
   erscheint in der Gruppe „Nahkampfwaffen (1)“; die Karte zeigt die Zeile
   „Waffenart: Klingenwaffen“, der Detailbereich ebenfalls.
5. Klicken Sie die Karte an und wählen Sie **„Bearbeiten“**: „Klingenwaffen“
   ist als gewählt dargestellt.
6. Wechseln Sie im Formular auf „Schild“: Das Panel „Waffenart“ verschwindet
   vollständig; wechseln Sie zurück auf „Nahkampfwaffe“, ist keine Option
   mehr vorbelegt.

### Erwartete Rückmeldungen

- Das Panel „Waffenart“ erscheint erst nach der Wahl einer Waffenkategorie
  und steht dann unmittelbar unter „Kategorie“ und vor „Name *“.
- Es enthält genau die Optionen der gewählten Kategorie; anfangs ist keine
  Option gewählt. Nach einer Wahl ist genau eine Option markiert.
- Bei Schild, Rüstung und Gegenstand ist das Panel weder sichtbar noch im
  Dokument vorhanden; das Formular zeigt unverändert die bisherigen Felder.
- Waffen-Karten zeigen die Zusatzzeile „Waffenart: …“; der Detailbereich
  zeigt „Waffenart: …“ als eigene Zeile. Gruppenüberschriften bleiben
  unverändert.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Beim Speichern einer Waffe erscheint „Bitte eine Waffenart wählen.“ | Erwartet: Bei Nahkampf- und Fernkampfwaffen ist die Waffenart Pflicht. Wählen Sie im Panel „Waffenart“ eine Option und speichern Sie erneut. |
| Beim Speichern ohne Namen und ohne Kategorie erscheint „Bitte einen Namen eingeben.“ | Erwartet (unverändertes Verhalten): Die Prüfung meldet zuerst den fehlenden Namen. Der Hinweis „Bitte zuerst eine Kategorie wählen.“ erscheint erst, wenn ein Name eingetragen ist. |
| Das Panel „Waffenart“ fehlt bei „Schild“, „Rüstung“ oder „Gegenstand“ | Erwartet: Diese Kategorien führen keine Waffenart — für sie gilt auch keine Pflicht. |
| Nach einem Kategoriewechsel ist keine Waffenart mehr vorbelegt | Erwartet: Eine für die neue Kategorie ungültige Auswahl wird zurückgesetzt. Wählen Sie die Waffenart neu. |
| Ein Item zeigt keine Zeile „Waffenart: …“ | Erwartet: Die Zeile erscheint nur bei Waffen mit einer gültig gespeicherten Waffenart. Ältere Einträge ohne Waffenart bleiben so, wie sie sind. |

### Speicherung

- Die Waffenart wird mit dem Item gespeichert und beim „Bearbeiten“
  vollständig zurückgeladen.
- Für „Schild“, „Rüstung“ und „Gegenstand“ wird keine Waffenart gespeichert;
  bestehende Einträge (Heiltrank, Ration, Seil) bleiben unverändert sichtbar
  und bearbeitbar.

### Grenzen

- Die Waffenart ist eine reine Zusatzangabe; sie wird weder berechnet noch
  in Attribut-, Merkmals- oder Parameterwerte umgerechnet.
- Ein Waffen-Eintrag, der noch ohne gespeicherte Waffenart existiert, öffnet
  das Formular ohne Vorauswahl und ohne Fehlermeldung; die Pflicht greift
  erst beim Speichern.
- Die Pflege betrifft nur Bibliothek → Items; andere Reiter (auch
  „Bestiarium“ und „Regeln“), die Charaktererstellung und die übrigen
  Datenmodelle bleiben unverändert.

---

## Bibliothek → Items: Beschreibungsfeld als letztes Formularfeld (INT-000111 / SF-000032)

Anwenderhandbuch für die Bibliothek (Stand: 26.12.2026). Auf eine weitere
Auftraggeber-Rückmeldung zum Items-Formular hin wurde das Feld **„Beschreibung“**
ergänzt; alle anderen Angaben des Reiters „Items“ bleiben unverändert. Das hier
beschriebene Verhalten ist implementiert und am 26.12.2026 in der QA bestätigt
(TC-INT111-01 bis TC-INT111-11, alle 11 Fälle bestanden); ergänzend sichern
automatisierte Backend-Tests das Speichern und Leeren der Beschreibung.
Technische Details:
[`technische-dokumentation.md`](technische-dokumentation.md).

### Voraussetzungen

- Sie erreichen **Bibliothek → Items**; das Formular öffnen Sie mit
  **„+ Neu“** oder über **„Bearbeiten“** bei einer gewählten Karte.

### Worum es geht

1. **Das Feld steht ganz unten:** Unterhalb des Beschriftungsfelds **„Beschreibung“**
   finden Sie ein **mehrzeiliges** Textfeld (drei Zeilen Höhe, Platzhalter
   „Beschreibung...“). Es ist immer das **letzte** Formularfeld, direkt vor den
   Schaltflächen **„Abbrechen“** und **„Erstellen“** — bei Waffen, Schild und
   Rüstung unter dem Panel „Merkmale“, beim „Gegenstand“ unter dem Panel
   „Komplexität“. Auch vor der Wahl einer Kategorie ist es schon sichtbar
   (dann direkt hinter „Name *“).
2. **Freiwillig:** Sie können das Feld leer lassen. Es ist nicht mit „*“
   gekennzeichnet; das Speichern funktioniert ohne Beschreibung ohne Hinweis
   und ohne Fehlermeldung.
3. **Nur rechts sichtbar:** Der Text erscheint ausschließlich im Detailbereich
   rechts, wenn Sie den Eintrag anklicken. In der Liste steht er **nicht** —
   die Karte zeigt weiterhin nur Name, Preis und gegebenenfalls die
   Waffenart; die Gruppenüberschriften bleiben unverändert.
4. **Beim Bearbeiten mitgeladen:** Öffnen Sie einen Eintrag über „Bearbeiten“,
   steht sein Beschreibungstext im Feld — auch über mehrere Zeilen. Ein
   „Speichern“ ohne Änderung behält den Text.
5. **Bewusst leeren:** Markieren Sie den Text im Feld und löschen Sie ihn, dann
   speichern: Im Detailbereich steht danach wieder „Keine Beschreibung
   vorhanden.“

### Schritt für Schritt prüfen

1. Öffnen Sie **Bibliothek → Items** und mit **„+ Neu“** das Formular.
2. Wählen Sie eine Kategorie, etwa „Gegenstand“: Unter „Komplexität“ steht
   ganz unten das Feld „Beschreibung“.
3. Tragen Sie einen mehrzeiligen Text ein (z. B. zwei Zeilen mit Enter) und
   klicken Sie **„Erstellen“**.
4. Klicken Sie den neuen Eintrag in der Liste an: Rechts im Detailbereich
   steht Ihr Beschreibungstext vollständig, mit Zeilenumbruch. Die Listenkarte
   selbst enthält keine Beschreibungszeile.
5. Klicken Sie auf **„Bearbeiten“**: Das Feld ist mit dem gespeicherten Text
   gefüllt. Klicken Sie ohne Änderung auf **„Speichern“** — der Text bleibt
   erhalten.
6. Leeren Sie das Feld, speichern und öffnen Sie den Detailbereich: Es steht
   dort „Keine Beschreibung vorhanden.“
7. Klicken Sie auf **„Abbrechen“** und danach erneut auf **„+ Neu“**: Das
   Beschreibungsfeld ist leer — ein zuvor getippter Text wird nicht in den
   nächsten Eintrag übernommen.

### Erwartete Rückmeldungen

- In allen fünf Kategorien gibt es genau ein Feld „Beschreibung“; es steht als
  letztes Feld direkt vor „Abbrechen“/„Erstellen“.
- Speichern ohne Beschreibung ist ohne Hinweis und ohne Fehlermeldung möglich.
- Der Detailbereich zeigt den Text vollständig (auch mit Zeilenumbrüchen);
  ohne Beschreibung steht dort „Keine Beschreibung vorhanden.“
- Die Listenkarten und die Gruppenüberschriften bleiben unverändert — es
  kommt keine zusätzliche Zeile und keine zusätzliche Gruppierung hinzu.
- Das Feld ist mit der Tastatur erreichbar und ausfüllbar.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Beim Speichern erscheint ein Hinweis zur Beschreibung | Sollte nicht vorkommen: Die Beschreibung ist freiwillig. Es gibt nur die bekannten Hinweise zu Name, Kategorie und Waffenart. |
| Der Beschreibungstext fehlt im Detailbereich | Erwartet, wenn das Feld leer war (auch bei reinen Leerzeichen): Dann steht dort „Keine Beschreibung vorhanden.“. |
| Der Text steht in der Liste statt nur rechts | Sollte nicht vorkommen: Die Listenkarte zeigt nie einen Beschreibungstext. Klicken Sie den Eintrag an, um den Detailbereich zu öffnen. |
| Nach „Abbrechen“ steht der Text noch im nächsten Formular | Sollte nicht vorkommen: „Abbrechen“ und „+ Neu“ leeren das Feld. Aktualisieren Sie die Seite und prüfen Sie es erneut. |
| Ein alter Eintrag hat keine Beschreibung | Erwartet: Bestandseinträge wie Heiltrank, Ration, Seil und Katchingi haben keine Beschreibung. Tragen Sie über „Bearbeiten“ eine ein, wenn Sie möchten. |

### Speicherung

- Die Beschreibung wird mit dem Item gespeichert und beim „Bearbeiten“
  vollständig zurückgeladen; ein „Speichern“ ohne Änderung behält sie.
- Ein leeres Feld (auch nur Leerzeichen) wird nicht gespeichert; im
  Detailbereich steht dann „Keine Beschreibung vorhanden.“
- Bestehende Einträge (Heiltrank, Ration, Seil, Katchingi) bleiben unverändert
  sichtbar und bearbeitbar.

### Grenzen

- Die Beschreibung ist ein reiner Text: Sie wird nicht berechnet und fließt in
  keine Charakterberechnung ein.
- Es gibt keine Zeichenbegrenzung; der Text wird beim Speichern getrimmt
  (führende und nachgestellte Leerzeichen entfallen).
- Das Feld erscheint nur im Items-Formular; andere Bibliotheksreiter (auch
  „Bestiarium“ und „Regeln“) sowie die Charaktererstellung bleiben unverändert.

---

## Bibliothek → Items: Gegenstände aus einer Datei importieren (INT-000112 / SF-000033)

Anwenderhandbuch für die Bibliothek (Stand: 28.12.2026). Im Reiter
**Bibliothek → Items** können Gegenstände aus einer Textdatei eingelesen
werden; jeder Block der Datei wird ein eigener Bibliothekseintrag. Alle
anderen Angaben des Reiters „Items“ bleiben unverändert. Das hier beschriebene
Verhalten ist implementiert und am 28.12.2026 in der QA bestätigt
(TC-SF33-01 bis TC-SF33-15, alle 15 Fälle bestanden); ergänzend sichern
automatisierte Backend-Tests (`backend/src/items/item-import.test.ts`) den
Parser und die Feldzuordnung.
Technische Details: [`technische-dokumentation.md`](technische-dokumentation.md).

**Stand INT-000115 (01.01.2027):** Die Importregeln sind unverändert; ergänzt
sind zwei Toleranzen, die Markdown-Dateien importierbar machen:
Markdown-Fettmarkierung `**` in Kopf- und Feldzeilen wird ignoriert
(`**Nahkampfwaffe**` beginnt wie `Nahkampfwaffe` einen Block), und ein allein
stehendes „–“ oder "-" in einem wörtlichen Feld (z. B. „Preis: –“) gilt als
keine Angabe — das Feld bleibt leer, ohne Meldung. Details: Abschnitt
„Markdown-Fettformatierung beim Import ignorieren“ unten.

### Voraussetzungen

- Sie erreichen **Bibliothek → Items**.
- Sie haben eine Textdatei (`.txt` oder `.md`) mit Gegenständen im unten
  beschriebenen Format vorbereitet (UTF-8).

### Worum es geht

1. **Der Button:** Im Kopfbereich des Reiters „Items“ steht links vor
   „Bearbeiten“ die Beschriftung **„Datei importieren“** (im Stil des Reiters
   „Stärken“). Während des Laufs steht dort „Importiere...“ und der Import
   kann nicht erneut ausgelöst werden.
2. **Das Format:** Ein Gegenstand beginnt mit einer Zeile, die genau einer der
   fünf Kategorien entspricht — **Nahkampfwaffe**, **Fernkampfwaffe**,
   **Schild**, **Rüstung** oder **Gegenstand**. Ein Block endet vor der
   nächsten solchen Zeile. Innerhalb des Blocks stehen Zeilen der Form
   „Label: Wert“:

   ```
   Nahkampfwaffe
   Waffenkategorie: Klingenwaffen

   Name: Khopesh⁵
   Preis: 6 L
   Last: 2
   Härte: 6
   Komplexität: G
   Schaden: 1W10+1
   Waffengeschwindigkeit: 7
   Attribute: BEW+STÄ
   Mindestattribute: BEW 2, STÄ 3
   Merkmale: Scharf 2
   ```

3. **Die Zuordnung:** Die Kopfzeile bestimmt die Kategorie, „Waffenkategorie:“
   füllt die Waffenart (bei Nah- und Fernkampfwaffen), die übrigen Zeilen
   füllen genau die Felder, die zu dieser Kategorie gehören. „BEW“ wird zu
   „GEW“, „STÄ“ zu „KRA“; „Komplexität: G“ wird zu „Geselle“ (auch U/F/M und
   die ausgeschriebenen Stufen werden erkannt); „Merkmale: Scharf 2“ wird zu
   „Scharf II“. Hochgestellte Ziffern im Namen werden entfernt
   („Khopesh⁵“ → „Khopesh“).
4. **Ungültige Angaben:** Was nicht gültig ist, wird **nicht** übernommen (das
   Feld bleibt leer) und in der Meldungsliste genannt — der Eintrag wird
   trotzdem angelegt. Es wird nichts halb angelegt und der Import bricht nie
   ab.
5. **Das Ergebnis:** Nach dem Import steht oben die Zeile **„Import: X
   importiert, Y übersprungen.“** Darunter listet die Meldungsliste jede
   einzelne Meldung (Name und Grund). Beides schließen Sie über die
   Schließen-Schaltfläche (×).

### Schritt für Schritt prüfen

1. Öffnen Sie **Bibliothek → Items** und klicken Sie auf **„Datei importieren“**.
2. Wählen Sie die Datei mit den drei Beispielblöcken aus SF-000033.
3. Lesen Sie die Ergebniszeile: „Import: 3 importiert, 0 übersprungen.“ In der
   Gruppe „Nahkampfwaffen (3)“ stehen die Karten „Khopesh“, „Krummdolch“ und
   „Kurzschwert“.
4. Klicken Sie die Karte „Khopesh“ an: Der Detailbereich zeigt „Preis: 6 L“,
   „Last: 2“, „Härte: 6“, „Komplexität: Geselle“, „Schaden: 1W10+1“,
   „Waffengeschwindigkeit: 7“, „Waffenart: Klingenwaffen“, „Attribute: GEW, KRA“,
   „Mindestattribute: GEW 2, KRA 3“ und „Merkmale: Scharf II“.
5. Importieren Sie dieselbe Datei ein zweites Mal: Es steht „Import: 0
   importiert, 3 übersprungen.“ und die Meldungsliste nennt für jeden Eintrag
   „übersprungen: Name existiert bereits“. Es entstehen keine Dubletten. Die
   Dublettenprüfung gilt auch, wenn Sie unmittelbar nach dem ersten Lauf
   erneut importieren — der Bestand wird vor dem Freigeben des Buttons neu
   geladen.
6. Klicken Sie auf die Schließen-Schaltfläche (×): Ergebniszeile und
   Meldungsliste verschwinden, der Reiter bleibt bedienbar.

### Erwartete Rückmeldungen

- Jeder Block wird ein eigener Eintrag in der Gruppe seiner Kopfzeile.
- Werte wie „6 L“, „1W10+1“ oder „50/100/200“ werden wörtlich übernommen.
- Unbekannte Attribut-Kürzel, ungültige Komplexitäten, unbekannte Merkmale und
  Labels einer fremden Kategorie erscheinen in der Meldungsliste; das
  betroffene Feld bleibt leer, der Eintrag entsteht trotzdem.
- Merkmalsnamen dürfen Leerzeichen enthalten (z. B. „Lange Waffe“ bei der
  Nahkampfwaffe); sie werden vollständig übernommen. Eine Stufe wird nur bei
  den mehrfach wählbaren Merkmalen (mit „*“) übernommen — bei einem einfachen
  Merkmal wird sie verworfen und gemeldet. Dieser Fall ist durch die
  automatisierten Tests abgedeckt, in der QA-Oberfläche aber nicht geprüft.
- Ein Block ohne „Name:“ wird als Eintrag ohne Namen angelegt und in der
  Meldungsliste vermerkt.
- Ein Waffenblock ohne „Waffenkategorie:“ wird angelegt; die Waffenart bleibt
  leer und wird gemeldet.
- Eine leere Datei oder eine Datei ohne Kategorie-Zeile bricht nicht ab: Es
  steht „Import: 0 importiert, 0 übersprungen.“ und die Meldungsliste nennt
  den Grund.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Ein Eintrag fehlt nach dem Import | Prüfen Sie die Meldungsliste: Wurde der Name als Dublette gemeldet („übersprungen: Name existiert bereits“) oder kam er in der Datei mehrfach vor, wird kein zweiter Eintrag angelegt. |
| Ein Feld ist leer, obwohl die Datei einen Wert enthält | Der Wert war für diese Kategorie ungültig (z. B. „Reichweite“ bei einer Nahkampfwaffe) — er wird nicht übernommen und in der Meldungsliste genannt. |
| Das Attribut-Kürzel wurde nicht übernommen | Nur die zehn Kürzel MUT, KLU, INT, CHA, MYS, HIN, FIN, GEW, KON, KRA (sowie die Schreibweisen „BEW“ für GEW und „STÄ“ für KRA) sind gültig; unbekannte Kürzel werden gemeldet. |
| Die Merkmalsstufe fehlt | Zulässig sind nur die Ziffern 1–5 (sie werden als römische Ziffer gespeichert). Eine andere Zahl wird gemeldet, das Merkmal selbst wird ohne Stufe angelegt. |
| Die Meldungsliste ist leer, obwohl etwas nicht übernommen wurde | Sollte nicht vorkommen: Jede nicht übernommene Angabe wird mit Name und Grund genannt. |

### Speicherung

- Jeder angelegte Eintrag wird einzeln gespeichert (wie im Reiter „Stärken“).
  Schlägt das Speichern eines Eintrags fehl — etwa bei einer
  Verbindungsunterbrechung zum Server —, läuft der Import weiter; der
  Eintrag wird in der Meldungsliste genannt und nicht als importiert gezählt.
  Die Ergebniszeile nennt danach nur die tatsächlich angelegten Einträge.
- Verfügbarkeit und Beschreibung bleiben leer — sie kommen im Dateiformat nicht
  vor.
- Bestehende Einträge (Katchingi, Heiltrank, Ration, Seil) bleiben unverändert.

### Grenzen

- Der Import läuft im Browser der Bibliothek; eine Stapelverarbeitung über
  mehrere Dateien gibt es nicht.
- Es werden nur die oben genannten Felder gelesen; unbekannte Zeilen und
  Felder werden gemeldet und nicht gespeichert.
- Die Pflege betrifft nur Bibliothek → Items; andere Bibliotheksreiter (auch
  „Bestiarium“ und „Regeln“) sowie die Charaktererstellung bleiben unverändert.

---

## Bibliothek → Items: Markierung unvollständiger Einträge (INT-000113 / SF-000033)

Anwenderhandbuch für die Bibliothek (Stand: 02.01.2027 — Verhalten des Hakens
seit INT-000116 aktualisiert). Im Reiter **Bibliothek → Items** werden
Einträge, bei denen mindestens ein Feld ihrer Kategorie noch leer ist, auf der
Listenkarte farblich hervorgehoben. Sie tragen den sichtbaren Hinweis
**„unvollständig“** und einen Haken **„Nachbearbeitet“** direkt auf der Karte.
Der Haken prüft beim Setzen erneut die Vollständigkeit des Eintrags: Ist der
Eintrag vollständig, verschwinden Markierung und Haken sofort und dauerhaft;
fehlt noch etwas, bleibt der Eintrag als unvollständig markiert. Alle anderen
Reiter und die Charaktererstellung bleiben unverändert.
Technische Details: [`technische-dokumentation.md`](technische-dokumentation.md).

### Voraussetzungen

- Sie erreichen **Bibliothek → Items**.
- Sie kennen die Felder der jeweiligen Kategorie (Kategorie, Waffenart, Name,
  Verfügbarkeit, Parameterfelder, Attribute, Mindestattribute, Merkmale,
  Beschreibung).

### Worum es geht

1. **Was als „leer“ gilt:** Ein Eintrag ist unvollständig, wenn mindestens
   eines dieser Felder seiner Kategorie leer ist:
   - **Name** (leer oder nur Leerzeichen),
   - **Waffenart** — nur bei Nahkampfwaffe und Fernkampfwaffe; ohne gültige
     Auswahl (z. B. „Wurfwaffen“ bei einer Nahkampfwaffe) gilt das Feld als leer,
   - **Verfügbarkeit** — keine der vier Stufen (Dorf, Kleinstadt, Großstadt,
     Metropole) gewählt,
   - **Preis, Last, Härte, Komplexität** — bei allen fünf Kategorien; die
     Komplexität zählt nur mit gewählter Stufe (Ungelernt, Geselle, Fachmann,
     Meister),
   - **Schaden, Waffengeschwindigkeit** (Nah- und Fernkampfwaffe),
     **Reichweite** (Fernkampfwaffe), **Verteidigung, Behinderung,
     Tick-Zuschlag** (Schild und Rüstung), **Schadensreduktion** (nur Rüstung) —
     jeweils nur die Felder, die die Kategorie anbietet,
   - **Attribute** — nur bei den beiden Waffenkategorien; ohne angekreuztes
     Attribut,
   - **Mindestattribute** — bei allen Kategorien außer „Gegenstand“; ohne
     angegebene Mindestattribute,
   - **Merkmale** — bei allen Kategorien außer „Gegenstand“; ohne gewähltes
     Merkmal,
   - **Beschreibung** (das Feld unterhalb der Panels).
   Nicht als Leerzustand gewertet werden der Zusatzschalter **„Anleitung“** im
   Komplexitäts-Panel (er ist ein Schalter, kein Feld mit Leerzustand) und das
   **optionale Stufenfeld** eines *-Merkmals (eine Stufe ist freiwillig).
2. **Die Markierung:** Die Karte ist farblich hervorgehoben (eigene Farben
   für das helle und das dunkle Theme) und trägt den Text **„unvollständig“**
   zusätzlich zur Farbe — die Information steht also auch als Text da, nicht
   nur in der Farbe.
3. **Der Haken:** Auf derselben Karte sitzt das Ankreuzfeld
   **„Nachbearbeitet“**. Es ist ein eigenes Bedienelement: mit der Maus
   anklickbar und per Tab ansteuerbar (mit der Leertaste umschaltbar). Ein
   Klick auf den Haken **wählt den Eintrag nicht aus** — der Detailbereich
   zeigt weiterhin den zuvor gewählten Eintrag.
4. **Der Haken prüft die Vollständigkeit (INT-000116):** Beim Anklicken wird
   der Eintrag erneut mit derselben Regel auf Vollständigkeit geprüft:
   - **Vollständig:** Markierung, Hinweis und Haken verschwinden sofort und
     dauerhaft (siehe Punkt 6).
   - **Weiterhin unvollständig:** Der Eintrag bleibt markiert — Hinweis,
     Hervorhebung und der unausgewählte Haken bleiben sichtbar, auch nach dem
     Neuladen der Seite. Unter dem Haken erscheint die Rückmeldung „Der
     Eintrag ist weiterhin unvollständig — der Haken „Nachbearbeitet“ wurde
     nicht gespeichert“; es wird nichts gespeichert.
5. **Bleibend bis zum Haken:** Eine bestehende Markierung verschwindet nicht
   von selbst: Wird ein markierter Eintrag im Formular vervollständigt und
   gespeichert, bleiben Hinweis, Hervorhebung und Haken sichtbar — der Haken
   ist der Weg, die Markierung zu beenden (er prüft beim Klick die
   Vollständigkeit). Nach dem Neuladen der Seite folgen die Markierungen
   wieder dem reinen Feldstand: weiterhin unvollständige Einträge bleiben
   markiert, vervollständigte Einträge ohne gesetzten Haken sind dann nicht
   mehr markiert.
6. **Dauerhaft:** Nur ein erfolgreicher Haken-Klick (der Eintrag war
   vollständig) entfernt die Markierung endgültig. Sie kehrt **nicht**
   wieder — auch dann nicht, wenn der Eintrag später bearbeitet wird oder
   ein Feld wieder geleert wird. Es gibt keine Möglichkeit, die Markierung
   wiederherzustellen.

### Schritt für Schritt prüfen

Die folgenden Schritte verwenden einen eigenen Testeintrag — setzen Sie den
Haken **nicht** an den Bestandseinträgen (das Entfernen ihrer Markierung
wäre dauerhaft).

1. Öffnen Sie **Bibliothek → Items**. Die Bestandseinträge „Ration“ und
   „Seil“ sind unvollständig: ihre Karten sind hervorgehoben und tragen
   „unvollständig“ sowie den Haken „Nachbearbeitet“; „Katchingi“ und
   „Heiltrank“ sind vollständig und tragen weder Markierung noch Haken.
2. Legen Sie einen Testeintrag an („+ Neu“, Kategorie „Gegenstand“, nur das
   Feld „Name *“ mit „Test Gegenstand“ füllen, „Erstellen“): Die Karte ist
   hervorgehoben und trägt „unvollständig“ sowie den Haken
   „Nachbearbeitet“.
3. Klicken Sie den Haken **„Nachbearbeitet“** auf der Karte: Der Eintrag ist
   weiterhin unvollständig — Hinweis, Hervorhebung und der unausgewählte
   Haken bleiben sichtbar; unter dem Haken steht „Der Eintrag ist weiterhin
   unvollständig — der Haken „Nachbearbeitet“ wurde nicht gespeichert“. Der
   Detailbereich zeigt unverändert den zuvor gewählten Eintrag.
4. Laden Sie die Seite neu (F5) und öffnen Sie **Bibliothek → Items** erneut:
   Die Karte ist unverändert als „unvollständig“ markiert, der Haken ist
   weiterhin vorhanden (unausgewählt).
5. Wählen Sie den Eintrag, klicken Sie auf „Bearbeiten“, füllen Sie alle
   Felder (Verfügbarkeit, Preis, Last, Härte, Komplexität, Beschreibung) und
   speichern Sie: Die Markierung bleibt sichtbar (Hinweis, Hervorhebung,
   Haken) — ein Speichern entfernt eine bestehende Markierung nicht.
6. Klicken Sie den Haken **„Nachbearbeitet“** auf der Karte: Jetzt ist der
   Eintrag vollständig — Hinweis, Haken und die farbliche Hervorhebung
   verschwinden sofort.
7. Laden Sie die Seite neu (F5): Der Eintrag bleibt unmarkiert und zeigt
   keinen Haken mehr.
8. Wählen Sie den Eintrag, klicken Sie auf „Bearbeiten“, leeren Sie im
   Formular ein Feld (z. B. „Preis“) und speichern Sie: Der Eintrag bleibt
   unmarkiert — die Markierung kehrt nicht zurück. Löschen Sie den
   Testeintrag anschließend über „Löschen“ und bestätigen Sie den Dialog.

### Erwartete Rückmeldungen

- Jeder Eintrag mit mindestens einem leeren Feld seiner Kategorie ist
  hervorgehoben und trägt „unvollständig“ sowie den Haken „Nachbearbeitet“.
- Ein Eintrag, bei dem alle Felder seiner Kategorie gefüllt sind (z. B. der
  Bestandseintrag „Katchingi“ als Fernkampfwaffe), zeigt weder Markierung
  noch Haken.
- Ein neu angelegter oder importierter Eintrag mit leeren Feldern ist sofort
  markiert; ein vollständig gefüllter neuer Eintrag nicht.
- Der Haken lässt sich per Maus und per Tastatur bedienen; die Karte selbst
  bleibt eine klickbare Schaltfläche (auch dann, wenn sie der einzige Eintrag
  ihrer Gruppe ist).
- Ein Haken-Klick bei einem weiterhin unvollständigen Eintrag ändert die
  Markierung nicht: Hinweis, Hervorhebung und Haken (unausgewählt) bleiben
  sichtbar, ergänzt um die Rückmeldung, dass der Haken nicht gespeichert
  wurde; die Auswahl des Eintrags ändert sich nicht.
- Ein Haken-Klick bei einem vollständigen Eintrag entfernt Markierung und
  Haken sofort; die Auswahl des Eintrags ändert sich auch dabei nicht.
- Ein markierter Eintrag bleibt markiert, wenn er im Formular bearbeitet und
  gespeichert wird — auch wenn er dabei vervollständigt wird; die Markierung
  verschwindet erst durch den Haken.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Ein Eintrag ist unerwartet markiert | Mindestens ein Feld seiner Kategorie ist leer — die Liste der fehlenden Felder ergibt sich aus den Formularfeldern der Kategorie (siehe „Worum es geht“). Tragen Sie die fehlenden Werte über „Bearbeiten“ nach; die Markierung verschwindet, wenn Sie anschließend den Haken „Nachbearbeitet“ setzen (bei einem vollständigen Eintrag), oder nach dem Neuladen der Seite. |
| Ein Eintrag bleibt unmarkiert, obwohl ein Feld leer ist | Für diesen Eintrag wurde der Haken „Nachbearbeitet“ gesetzt. Diese Kennzeichnung ist dauerhaft und lässt sich nicht zurücknehmen. |
| Der Haken ist nicht da | Der Haken erscheint nur bei unvollständigen Einträgen. Vollständige Einträge tragen weder Markierung noch Haken. |
| Ich habe den Haken gesetzt, aber der Eintrag bleibt markiert | Der Eintrag ist weiterhin unvollständig — mindestens ein Feld seiner Kategorie ist noch leer (siehe „Worum es geht“). Der Haken wurde nicht gespeichert; tragen Sie die fehlenden Werte über „Bearbeiten“ nach und klicken Sie den Haken erneut. |
| Ein Klick auf den Haken wechselt den Detailbereich | Das sollte nicht passieren: Der Haken liegt außerhalb der Auswahl-Schaltfläche und wählt nichts aus. |
| Beim Speichern im Formular erscheint eine Fehlermeldung (z. B. Server vorübergehend nicht erreichbar) | Das Formular bleibt mit allen Eingaben offen — klicken Sie erneut „Speichern“, ohne alles neu einzutragen. Nur ein erfolgreiches Speichern schließt das Formular. |
| Der Haken lässt sich nicht setzen (Fehlermeldung) | Die gespeicherten Daten des Eintrags sind beschädigt; das Kennzeichen kann nicht zusätzlich gespeichert werden. Der Eintrag bleibt unverändert — bearbeiten Sie ihn über „Bearbeiten“ und speichern Sie ihn neu, damit seine Angaben neu aufgebaut werden. |

### Speicherung

- Der Haken wird nur gespeichert, wenn der Eintrag zum Zeitpunkt des Klicks
  vollständig ist. Bei einem weiterhin unvollständigen Eintrag wird nichts
  gespeichert — der Eintrag bleibt unverändert markiert, und es gehen keine
  Angaben verloren.
- Das Kennzeichen „Nachbearbeitet“ wird mit dem Eintrag gespeichert und
  übersteht auch das Speichern im Formular (dort wird der Eintrag neu
  aufgebaut). Maßgeblich ist dabei der gespeicherte Stand des Eintrags: Sie
  können den Haken auch setzen, während das Formular für denselben Eintrag
  offen ist — die Markierung geht beim anschließenden Speichern dann nicht
  verloren.
- Beim Setzen des Hakens wird ausschließlich dieses Kennzeichen gespeichert;
  alle übrigen Angaben des Eintrags bleiben unverändert.
- Setzen Sie den Haken und speichern Sie in schneller Folge, gehen weder das
  Kennzeichen noch Ihre Änderungen verloren: Die Anwendung führt die beiden
  Vorgänge nacheinander aus — der Haken wird gesetzt, und das Speichern
  übernimmt das Kennzeichen.
- Nach dem Neuladen der Seite bleibt der Zustand erhalten.
- Lässt sich der Haken nicht speichern (die gespeicherten Daten des Eintrags
  sind beschädigt), meldet die Anwendung einen Fehler und lässt den Eintrag
  unverändert — es gehen keine Angaben verloren.

### Grenzen

- Die Markierung betrifft nur den Reiter „Items“; andere Bibliotheksreiter
  (auch „Bestiarium“ und „Regeln“) sowie die Charaktererstellung bleiben
  unverändert.
- Innerhalb der Sitzung bleibt eine bestehende Markierung bestehen, bis der
  Haken „Nachbearbeitet“ gesetzt wird — auch wenn der Eintrag im Formular
  vervollständigt und gespeichert wird. Nach dem Neuladen der Seite folgt
  die Markierung dem Zustand der Felder: weiterhin unvollständige Einträge
  bleiben markiert; ein vervollständigter Eintrag ohne gesetzten Haken ist
  dann nicht mehr markiert. Nur ein erfolgreicher Haken-Klick (der Eintrag
  war vollständig) entfernt die Markierung dauerhaft — auch dann, wenn
  später ein Feld geleert wird.
- Ein gesetzter Haken kann nicht zurückgenommen werden.

---

## Bibliothek → Items: Markdown-Fettformatierung beim Import ignorieren (INT-000115 / SF-000033)

Anwenderhandbuch für die Bibliothek (Stand: 01.01.2027). Importdateien im
Markdown-Format — etwa mit fett formatierten Zeilen und zwei nachgestellten
Leerzeichen am Zeilenende — werden beim Import genau wie einfache Textdateien
eingelesen: Die Fettmarkierung „**“ wird ignoriert, und ein allein stehendes
„–“ (oder "-") in einem wörtlichen Feld gilt als keine Angabe. Alle übrigen
Importregeln bleiben unverändert. Das hier beschriebene Verhalten ist
implementiert und am 01.01.2027 in der QA bestätigt (TC-SF33-115-01 bis
TC-SF33-115-06, alle 6 Fälle bestanden); ergänzend sichern automatisierte
Backend-Tests (`backend/src/items/item-import.test.ts`) das `**`-Stripping
und die „–“-Regel ab. Technische Details:
[`technische-dokumentation.md`](technische-dokumentation.md).

### Voraussetzungen

- Sie erreichen **Bibliothek → Items** und die Schaltfläche
  **„Datei importieren“** (siehe Abschnitt „Gegenstände aus einer Datei
  importieren“ oben).
- Sie haben eine Datei (`.md` oder `.txt`) mit Gegenstands-Blöcken
  vorbereitet (UTF-8). Markdown-Zusätze sind erlaubt: `**fett**` in Kopf-
  und Feldzeilen und zwei nachgestellte Leerzeichen am Zeilenende schaden
  nicht.

### Worum es geht

1. **Fettmarkierung wird ignoriert:** Vor dem Einlesen wird aus jeder Zeile
   die Markdown-Fettmarkierung `**` entfernt — gleichermaßen in der
   Kategorie-Kopfzeile (`**Nahkampfwaffe**` → `Nahkampfwaffe`), im Label
   (`**Name:** Dornenhandschuh` → Label „Name“, Wert „Dornenhandschuh“),
   bei `**Waffenkategorie:** Handgemenge` und in reinen Wertanteilen
   (`**Merkmale:** **Scharf** 2` → „Scharf 2“). Eine Markdown-Datei erzeugt
   damit dieselben Einträge wie die gleichwertige Textdatei — gleiche
   Anzahl, gleiche Feldwerte, gleiche Meldungen.
2. **Nur `**`-Paare werden entfernt:** Ein einzelnes `*` bleibt erhalten —
   „Merkmale: Teilbar(*)“ bleibt unverändert. Es wird keine weitere
   Markdown-Syntax interpretiert: keine `#`-Überschriften, kein
   `*kursiv*`, keine Listenpunkte.
3. **Nachgestellte Leerzeichen sind unkritisch:** Markdown-Zeilenumbrüche
   (zwei Leerzeichen am Zeilenende) entfallen durch das übliche Trimmen.
4. **Text vor der ersten Kopfzeile bleibt unimportiert:** Eine Zeile wie
   „Name: Waffenliste“ vor der ersten Kategorie-Zeile beginnt keinen Block;
   sie wird nicht importiert und erscheint in der Meldungsliste („Nicht als
   Gegenstand erkannt (keine Kategorie-Zeile) und daher nicht importiert:
   …“).
5. **„–“ bedeutet keine Angabe:** Ein allein stehendes „–“ oder "-" in einem
   wörtlichen Feld — Preis, Last, Härte, Schaden, Waffengeschwindigkeit,
   Reichweite, Verteidigung, Schadensreduktion, Behinderung,
   Tick-Zuschlag — bedeutet „keine Angabe“: Das Feld bleibt leer und es
   gibt **keine** Meldung (z. B. „Preis: –“ oder „Härte: –“). Die
   Komplexität ist ausgenommen: „Komplexität: –“ bleibt unbekannt und wird
   wie bisher gemeldet. Minuszeichen innerhalb von Werten (z. B.
   „Schaden: 1W6-1“) bleiben unverändert.

### Schritt für Schritt prüfen

1. Bereiten Sie eine Markdown-Datei vor, deren Kopf- und Feldzeilen fett
   formatiert sind und mit zwei nachgestellten Leerzeichen enden — z. B.
   `**Nahkampfwaffe**`, `**Waffenkategorie:** Klingenwaffen`,
   `**Name:** Khopesh⁵`, `**Preis:** 6 L` usw.; davor darf eine Zeile wie
   „Name: Waffenliste“ stehen.
2. Klicken Sie in **Bibliothek → Items** auf **„Datei importieren“** und
   wählen Sie die Datei.
3. Lesen Sie die Ergebniszeile: „Import: 6 importiert, 0 übersprungen.“
   (bei einer Beispieldatei mit sechs Blöcken; sonst entsprechend mehr oder
   weniger). Die Meldungsliste nennt die Vorzeile sowie — wie bisher — jede
   unbekannte oder ungültige Angabe einzelner Blöcke; zu Blöcken mit „–“
   erscheint keine Meldung.
4. Klicken Sie eine importierte Karte an: Der Detailbereich zeigt die Werte
   wie bei einer Textdatei ohne Fettmarkierung (Preis „6 L“, Komplexität
   „Geselle“, Merkmal „Scharf II“, Name ohne hochgestellte Ziffer). Bei
   „Preis: –“ und „Härte: –“ fehlen die Preis- und Härte-Zeilen.
5. Importieren Sie dieselbe Datei ein zweites Mal: „Import: 0 importiert,
   6 übersprungen.“ mit je einer Meldung „übersprungen: Name existiert
   bereits“ — es entstehen keine Dubletten.
6. Prüfen Sie zur Kontrolle auch eine Plain-Text-Datei ohne `**`: Sie
   verhält sich unverändert.

### Erwartete Rückmeldungen

- Eine Markdown-Datei mit `**`-Fettmarkierung wird wie die gleichwertige
  Plain-Text-Datei importiert: gleiche Einträge, gleiche Feldwerte, gleiche
  Meldungen.
- Ein einzelnes `*` in einem Wert bleibt unverändert; die Meldungsliste
  zitiert solche Werte mit dem Original-Sternzeichen (z. B. „Teilbar(*)“).
- Zu Feldern mit alleinigem „–“ oder "-" gibt es keine Meldung; das Feld
  bleibt leer. Solche Einträge sind dann als „unvollständig“ markiert
  (siehe Abschnitt „Markierung unvollständiger Einträge“) und lassen sich
  über „Bearbeiten“ ergänzen.
- Zu „Komplexität: –“ gibt es die bekannte Meldung „Komplexität „–“ ist
  unbekannt — das Feld bleibt leer.“
- Die Namen werden wie bisher bereinigt („Khopesh⁵“ → „Khopesh“); Duplikate
  werden wie bisher übersprungen.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| „Name: Waffenliste“ steht in der Meldungsliste | Erwartet: Text vor der ersten Kategorie-Zeile ist kein Block; er wird gemeldet, aber nicht importiert. Entfernen Sie die Zeile, wenn sie stört. |
| Ein Feld mit „–“ ist leer und es gibt keine Meldung | Erwartet: „–“ gilt als keine Angabe. Tragen Sie den Wert bei Bedarf über „Bearbeiten“ nach. |
| Bei „Komplexität: –“ erscheint eine Meldung | Erwartet: Die Komplexität ist ein Stufenfeld; „–“ ist dort keine gültige Stufe und wird wie eine unbekannte Angabe gemeldet. |
| Ein Sternzeichen fehlt oder ist verändert | Sollte nicht vorkommen: Nur `**`-Paare werden entfernt, einzelne `*` bleiben. Melden Sie den Fall mit dem Dateiausschnitt. |
| Die Markdown-Datei wird gar nicht importiert („Import: 0 importiert, 0 übersprungen.“) | Die Datei enthält keine — auch nicht fett formatierte — Kategorie-Kopfzeile. Prüfen Sie, ob Zeilen wie `**Nahkampfwaffe**` oder `Nahkampfwaffe` vorkommen. |

### Speicherung

- Gespeichert werden weiterhin die üblichen Item-Angaben; `**`-Stripping und
  „–“-Regel betreffen nur das Einlesen der Datei, nicht die Speicherformate.
- Ein Feld mit „–“ bleibt ohne Wert; der Eintrag ist dann unvollständig
  markiert und über „Bearbeiten“ ergänzbar.

### Grenzen

- Nur die Fettmarkierung `**` wird toleriert. Andere Markdown-Syntax
  (Überschriften mit `#`, Kursivierung mit einzelnen `*`, Listenpunkte)
  wird nicht interpretiert — solche Zeichen bleiben Bestandteil des Texts.
- Die „–“/“-“-Regel gilt nur für allein stehende Zeichen in wörtlichen
  Parameterfeldern; nicht für Name, Waffenkategorie, Attribute,
  Mindestattribute und Merkmale (dort gelten die bestehenden Regeln) und
  nicht für die Komplexität.
- Alle übrigen Importregeln (Feldzuordnung je Kategorie, Meldungen,
  Duplikate, Ergebnisanzeige) sind unverändert.

---

## Bibliothek → Items: Haken „Nachbearbeitet“ prüft beim Setzen die Vollständigkeit; weiterhin unvollständige Einträge bleiben markiert (INT-000116 / SF-000033)

Anwenderhandbuch für die Bibliothek (Stand: 02.01.2027). Der Haken
„Nachbearbeitet“ auf den als unvollständig markierten Karten des Reiters
„Items“ prüft beim Setzen erneut die Vollständigkeit des Eintrags: Ist der
Eintrag vollständig, verschwinden Markierung und Haken sofort und dauerhaft;
fehlt noch etwas, bleibt der Eintrag als unvollständig markiert. Das hier
beschriebene Verhalten ist implementiert und am 02.01.2027 in der QA
bestätigt (TC-INT116-01 bis TC-INT116-07, alle 7 Fälle bestanden). Welche
Felder je Kategorie als leer zählen und wie die Markierung aussieht,
beschreibt der Abschnitt „Markierung unvollständiger Einträge“ oben.
Technische Details:
[`technische-dokumentation.md`](technische-dokumentation.md).

### Voraussetzungen

- Sie erreichen **Bibliothek → Items** und eine Karte mit dem Hinweis
  „unvollständig“ und dem Haken „Nachbearbeitet“.
- Setzen Sie den Haken nur an eigenen Testeinträgen — an einem vollständigen
  Eintrag ist das Entfernen der Markierung dauerhaft (siehe
  „Speicherung“ im Abschnitt „Markierung unvollständiger Einträge“).

### Worum es geht

1. **Klick bei einem weiterhin unvollständigen Eintrag:** Es wird nichts
   gespeichert. Der Eintrag bleibt markiert — Hinweis „unvollständig“,
   farbliche Hervorhebung und der unausgewählte Haken bleiben sichtbar,
   auch nach dem Neuladen der Seite. Unter dem Haken erscheint die
   Rückmeldung „Der Eintrag ist weiterhin unvollständig — der Haken
   „Nachbearbeitet“ wurde nicht gespeichert“.
2. **Klick bei einem vollständigen Eintrag:** Wie bisher — Markierung, Haken
   und Hervorhebung verschwinden sofort und dauerhaft; ein späteres Leeren
   von Feldern holt die Markierung nicht zurück.
3. **Maßgeblich ist der gespeicherte Stand des Eintrags zum Zeitpunkt des
   Klicks** (der Stand auf dem Server): Eine im Formular neu eingetragene,
   aber noch nicht gespeicherte Angabe zählt nicht; eine zwischenzeitlich
   gespeicherte Änderung — auch aus einem anderen Browserfenster — zählt.
   Ein explizit geleertes Feld (z. B. eine gelöschte Beschreibung) zählt als
   leer.
4. **Markierung und Speichern:** Ein Formular-Speichern entfernt eine
   bestehende Markierung nicht; der Haken bleibt der Weg, die Markierung zu
   beenden. Nach dem Neuladen der Seite folgt die Markierung wieder dem
   reinen Feldstand: weiterhin unvollständige Einträge bleiben markiert,
   vervollständigte Einträge ohne gesetzten Haken sind dann nicht mehr
   markiert.
5. **Bedienung unverändert:** Der Haken liegt außerhalb der Karten-
   Schaltfläche, ändert die Auswahl nicht, ist per Tab erreichbar und mit
   der Leertaste umschaltbar; der alleinige Eintrag einer Gruppe bleibt eine
   klickbare Schaltfläche.

### Schritt für Schritt prüfen

Die Schritte 3–7 der Prüffolge im Abschnitt „Markierung unvollständiger
Einträge“ decken genau dieses Verhalten ab — hier die Kurzfassung:

1. Legen Sie einen Testeintrag an, der nur den Namen trägt: Die Karte ist als
   „unvollständig“ markiert und trägt den unausgewählten Haken.
2. Klicken Sie den Haken an: Es ändert sich nichts — Hinweis, Hervorhebung
   und der unausgewählte Haken bleiben; unter dem Haken steht die
   Rückmeldung, dass der Haken nicht gespeichert wurde. Auch nach dem
   Neuladen der Seite (F5) bleibt die Karte unverändert markiert.
3. Vervollständigen Sie den Eintrag über „Bearbeiten“ und speichern Sie: Die
   Markierung bleibt sichtbar — ein Speichern entfernt sie nicht.
4. Klicken Sie den Haken erneut an: Jetzt ist der Eintrag vollständig —
   Hinweis, Haken und Hervorhebung verschwinden sofort und bleiben nach dem
   Neuladen verschwunden.
5. Leeren Sie im Formular ein Feld (z. B. „Preis“) und speichern Sie: Die
   Markierung kehrt nicht zurück. Entfernen Sie den Testeintrag
   anschließend über „Löschen“.

### Erwartete Rückmeldungen

- Ein Haken-Klick bei einem weiterhin unvollständigen Eintrag ändert die
  Markierung nicht: Hinweis, Hervorhebung und Haken (unausgewählt) bleiben
  sichtbar, ergänzt um die Rückmeldung, dass der Haken nicht gespeichert
  wurde; die Auswahl des Eintrags ändert sich nicht.
- Ein Haken-Klick bei einem vollständigen Eintrag entfernt Markierung und
  Haken sofort; die Auswahl des Eintrags ändert sich auch dabei nicht.
- Die Rückmeldung ist eine kurze, neutrale Textzeile unter dem Haken — keine
  Fehlermeldung und keine Konsolenmeldung.
- Die Markierungszustände sind im hellen und dunklen Theme erkennbar.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Ich habe den Haken gesetzt, aber der Eintrag bleibt markiert | Der Eintrag ist weiterhin unvollständig — mindestens ein Feld seiner Kategorie ist auf dem Server noch leer (siehe „Worum es geht“ im Abschnitt „Markierung unvollständiger Einträge“). Der Haken wurde nicht gespeichert; tragen Sie die fehlenden Werte über „Bearbeiten“ nach und klicken Sie den Haken erneut. |
| Die Rückmeldung unter dem Haken bleibt stehen | Sie beschreibt den letzten Haken-Klick und bleibt auf der Karte, bis der Haken erfolgreich gesetzt oder die Seite neu geladen wird. |
| Ein Feld ist gefüllt, aber der Eintrag gilt als unvollständig | Die Angabe war beim Haken-Klick noch nicht gespeichert (das Formular war offen), oder sie wurde zwischenzeitlich aus einem anderen Fenster geleert. Speichern Sie die Änderung und klicken Sie den Haken erneut. |

### Speicherung

- Nur der vollständige Fall speichert das Kennzeichen „Nachbearbeitet“. Bei
  einem weiterhin unvollständigen Eintrag wird nichts gespeichert — der
  gespeicherte Stand des Eintrags bleibt unverändert, es gehen keine Angaben
  verloren.
- Das Kennzeichen wird wie bisher mit dem Eintrag gespeichert und ist
  dauerhaft; es kann nicht zurückgenommen werden.

### Grenzen

- Die Prüfung folgt unverändert der Definition aus INT-000113: jedes leere
  Feld der Kategorie zählt; „Anleitung“ und das optionale Stufenfeld eines
  *-Merkmals zählen nicht.
- Die Rückmeldung ist Implementierungsdetail: Pflicht ist das Wiederherstellen
  bzw. Beibehalten der Markierung, nicht der Wortlaut der Textzeile.
- Alle übrigen Regeln der Markierung (Dauerhaftigkeit des Flags,
  Formular-Speichern, Bestandseinträge) bleiben unverändert — siehe den
  Abschnitt „Markierung unvollständiger Einträge“ oben.

---

## Ressourcen: neue Namen, die Ressource „Stand“ und die Regeltexte in der Bibliothek (INT-000117 / SF-000034)

Anwenderhandbuch zur Charaktererstellung und zur Bibliothek (Stand:
02.01.2027). Vier Ressourcen tragen neue Namen, eine Ressource ist neu
hinzugekommen, und zu jeder Ressource gibt es jetzt einen Regeltext in der
Bibliothek. Das hier beschriebene Verhalten ist implementiert und am
02.01.2027 in der QA bestätigt (SF34-TC01 bis SF34-TC13, alle 13 Fälle
bestanden). Technische Details:
[`technische-dokumentation.md`](technische-dokumentation.md).

### Worum es geht

1. **Neue Namen:** Die bisherigen Bezeichnungen sind überall ersetzt:
   **Geld → Vermögen**, **Ruf → Ansehen**, **Organisation → Zuflucht**,
   **Lehrmeister → Mentor**. **Kontakt**, **Artefakt** und **Begleiter**
   behalten ihre Namen. Die alten Namen tauchen nirgends mehr auf — weder in
   den Herkunftsoptionen, noch in den Schritten „6. Ausbildung“ und
   „8. Hobbybedarf“, noch im Charakterbogen der Chronik.
2. **Die neue Ressource „Stand“:** „Stand“ steht in der Tabelle
   „Ressourcen steigern“ der Schritte „6. Ausbildung“ und „8. Hobbybedarf“
   und kann dort wie die übrigen Ressourcen erhöht werden. Sie startet mit 0.
   In der **Abstammung** (Schritt „3. Abstammung“) gibt es „Stand“ nicht —
   weder als Option noch als Grundwert.
3. **Regeltexte in der Bibliothek:** Der Bibliotheksreiter **„Ressourcen“**
   enthält zu jeder der acht Ressourcen einen Eintrag mit ausführlichem
   Regeltext (teils mit Stufenliste). Diese Texte zeigt das Infofenster im
   Charakterbogen an, wenn Sie auf eine Ressource klicken.
4. **Bestehende Charaktere:** Bereits gespeicherte Charaktere behalten ihre
   Werte; sie erscheinen nach dem Neuladen einfach unter den neuen Namen
   (z. B. „Vermögen 3“ statt „Geld 3“). Es geht kein Wert verloren.

### Voraussetzungen

- Sie starten eine Charaktererstellung oder öffnen in der Seitenleiste
  **„Chronik“** einen gespeicherten Charakter.
- Für die Bibliothekstexte: Sie erreichen **„Bibliothek“** und dort den
  Reiter **„Ressourcen“**.

### Schritt für Schritt prüfen

1. Starten Sie eine Erstellung und gehen Sie zu **„3. Abstammung“**: Wählen
   Sie eine Klasse und eine Herkunft. In den Zeilen mit Ressourcen stehen
   nur die neuen Namen, etwa „Vermögen +2“ oder „Begleiter +1 + Ansehen +1“.
   Eine Option „Stand +1“ gibt es hier nicht.
2. Weiter zu **„6. Ausbildung“**: In der Sektion **„Ressourcen steigern“**
   stehen genau acht Zeilen — Vermögen, Ansehen, Kontakt, Artefakt, Begleiter,
   Zuflucht, Mentor, Stand. „Stand“ steht bei 0.
3. Klicken Sie bei „Stand“ auf **„+“**: Der Wert steigt auf 1, der Zähler
   **„Ressourcen-Punkte“** sinkt entsprechend. Ein Klick auf **„−“** bei
   einer Zeile mit Grundwert ist nicht möglich (der Wert lässt sich nicht
   unter den Ausgangswert senken); ohne offene Ressourcenpunkte sind alle
   „+“-Schaltflächen gesperrt.
4. Gehen Sie weiter zu **„8. Hobbybedarf“**: Auch hier steht die Zeile
   **„Stand“** — mit dem Wert, den Sie in Schritt 6 gewählt haben, oder 0.
   Die Werte aus Abstammung und Schritt 6 (z. B. Vermögen 3, Kontakt 1,
   Artefakt 2) sind als Ausgangswerte sichtbar.
5. Schließen Sie den Charakter ab und öffnen Sie in der **„Chronik“** den
   gespeicherten Bogen: Im Bereich **„Ressourcen“** stehen alle acht
   Ressourcen mit den neuen Namen und Ihren Werten, „Stand“ als eigene Zeile.
6. Klicken Sie im Bogen auf eine Ressource: Rechts bzw. im Infofenster steht
   der ausführliche Regeltext aus der Bibliothek und darunter der aktuelle
   Wert (z. B. bei „Stand“ der Text „Der Stand eines Abenteurers spiegelt
   seinen formellen Status …“ samt Stufenliste).
7. Öffnen Sie **„Bibliothek“ → „Ressourcen“**: Der Zähler zeigt 11 Einträge —
   die drei bisherigen (Lebensenergie, Ausdauer, Astralkraft) und die acht
   neuen. Klicken Sie auf **„Bearbeiten“**, um den Regeltext eines Eintrags
   zu lesen (z. B. Vermögen: „Das Startkapital des Helden wird um 25 Lunare
   pro Stufe der Ressource erhöht“).

### Erwartete Rückmeldungen

- In Herkunftsoptionen, Schritt 6, Schritt 8 und im Chronik-Bogen erscheinen
  ausschließlich Vermögen, Ansehen, Kontakt, Artefakt, Begleiter, Zuflucht,
  Mentor und Stand.
- Ein gespeicherter Altbestand zeigt dieselben Werte unter den neuen Namen,
  ohne doppelte Zeilen und ohne Fehlerbanner.
- Das Infofenster einer jeden Ressource zeigt den Bibliothekstext und den
  aktuellen Wert; die früheren kurzen Erklärtexte (z. B. „Geld umfasst Münzen,
  Wertsachen und liquide Mittel des Charakters.“) erscheinen nicht mehr.
- Im Reiter „Ressourcen“ der Bibliothek liegen 11 Einträge; die drei
  Bestandseinträge Lebensenergie, Ausdauer und Astralkraft sind unverändert.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Ich suche „Geld“, „Ruf“, „Organisation“ oder „Lehrmeister“ | Diese Namen gibt es nicht mehr. Die entsprechenden Ressourcen heißen jetzt Vermögen, Ansehen, Zuflucht und Mentor. |
| In der Abstammung finde ich keine Zeile „Stand“ | Erwartet: „Stand“ ist nur in den Schritten „6. Ausbildung“ und „8. Hobbybedarf“ wählbar. Die Abstammung vergibt keinen Stand-Grundwert. |
| Im Bogen einer alten Figur stehen die alten Namen | Erwartet: Nach dem Neuladen werden die Werte unter den neuen Namen angezeigt. Löschen Sie den Charakter nicht — die Werte bleiben erhalten. Prüfen Sie, ob Sie die Seite neu geladen haben. |
| Im Infofenster einer Ressource steht nur ein allgemeiner Hinweis | Die Ressource hat keinen Bibliothekseintrag mit Text (bei den acht Standardressourcen ist er vorhanden). |
| In der Bibliothek fehlt ein Standardeintrag | Beim nächsten Start der Instanz werden fehlende Standardeinträge ergänzt. Starten Sie die Instanz neu und öffnen Sie den Reiter „Ressourcen“ erneut. |
| Der Wert einer Ressource lässt sich nicht senken | Erwartet: Grundwerte aus Abstammung und vorherigen Schritten lassen sich nicht reduzieren; nur der selbst erhöhte Anteil ist per „−“ zurücknehmbar. |

### Speicherung

- Die gewählten Ressourcenwerte werden wie bisher im laufenden Erstellvorgang
  gespeichert und mit „Charakter fertigstellen“ im Charakter abgelegt.
- Bereits gespeicherte Charaktere behalten ihre Werte; die Anzeige erfolgt
  nach dem Neuladen unter den neuen Namen. Im Hintergrund gespeicherte Daten
  bleiben dabei unverändert.
- Eigene Änderungen an den Regeltexten in der Bibliothek bleiben erhalten —
  beim Start der Instanz werden nur fehlende Standardeinträge ergänzt.

### Grenzen

- Die Umbenennung ändert nur die Bezeichnung der Ressourcen, nicht ihre
  Herkunft: Welche Ressource ein Held bekommt, entscheidet weiterhin die
  Abstammung bzw. die Punkteverteilung in den Schritten 6 und 8.
- Die Stufenlisten (z. B. für „Ansehen“, „Stand“ und „Zuflucht“) stehen im
  Beschreibungstext der Bibliothekseinträge. Die Anwendung berechnet daraus
  keine Werte und bietet dafür kein eigenes Feld neben dem Ressourcenwert.
- „Vermögen“ erhöht das Startkapital nicht automatisch — die Anwendung
  rechnet aus dem Ressourcenwert keine Lunare, Startkapital oder sonstigen
  Werte aus.

---

## Der Ausrüstungs-Reiter in der Chronik: Geldbeutel, Shop, Inventar und Verkauf (INT-000125 / SF-000035)

Anwenderhandbuch zum Reiter **„Ausrüstung“** in der Chronik (Stand:
02.01.2027). Neben der Überschrift „Charakterbogen“ gibt es jetzt eine zweite
Reiterleiste mit **„Charakterbogen“** und **„Ausrüstung“**. Im Reiter
„Ausrüstung“ pflegen Sie den Geldbeutel, kaufen im Shop Gegenstände, legen
Waffen, Rüstungen und Schilde an und verkaufen Items wieder. Das hier
beschriebene Verhalten ist implementiert und am 02.01.2027 in der QA bestätigt
(TC-AUSR-01 bis TC-AUSR-16, alle 16 Fälle bestanden). Technische Details:
[`technische-dokumentation.md`](technische-dokumentation.md).

**Stand INT-000126 (02.01.2027):** Der Beschreibungsbereich (drittes Drittel)
bleibt auf breiten Fenstern beim vertikalen Scrollen **sticky** stehen — siehe
die Beschreibung des dritten Drittels sowie Schritt 10 und „Erwartete
Rückmeldungen“ unten. Diese Verhaltensänderung ist implementiert und am
02.01.2027 in einer eigenen QA bestätigt (TC-AUSR-STICKY-SHOP,
TC-AUSR-STICKY-INVENTAR, TC-AUSR-STICKY-CONTROLS, TC-AUSR-STICKY-SCHMAL sowie
die fünf Regression- und Grenzfälle TC-AUSR-REG-FILTER, TC-AUSR-REG-KAUF,
TC-AUSR-REG-VERKAUF, TC-AUSR-NEG-KAUF-GELD und TC-AUSR-NEG-VERKAUF-ANGELEGT —
alle 9 Fälle bestanden). Alle übrigen Angaben dieses Abschnitts bleiben
unverändert.

### Worum es geht

Der Reiter ist in drei Spalten geteilt:

1. **Geldbeutel (erstes Drittel):** Drei Zahlenfelder untereinander — oben
   **Solare**, mitte **Lunare**, unten **Telare**. Darunter steht der Hinweis
   „1 Solare = 10 Lunare · 1 Lunare = 10 Telare“ (reine Information). Es folgen
   die Schaltflächen **„Shop öffnen“** und **„Verkaufen“** und — wenn der Shop
   offen ist — das Shop-Fenster. Ganz unten stehen die Ressourcen **„Vermögen“**
   und **„Artefakt“** mit ihrer Stufe und ihrem Regeltext.
2. **Inventar (zweites Drittel):** Alle Gegenstände, die Ihr Charakter besitzt —
   jeder genau einmal mit seiner Stückzahl (z. B. „Dolch ×3“). Waffen, Rüstungen
   und Schilde haben zusätzlich einen Schieberegler **„Angelegt“/„Abgelegt“**.
   Ist der Shop geöffnet, steht hier stattdessen der **Warenkorb**.
3. **Beschreibung (drittes Drittel):** Die Beschreibung des gerade
   angewählten Gegenstands — im selben Muster wie die Detailansicht in der
   Bibliothek. Auf breiten Viewports (Fensterbreite ab 1280 px) bleibt dieser
   Bereich beim vertikalen Scrollen **sichtbar** (sticky, INT-000126):
   Scrollen Sie in einer langen Shop- oder Inventarliste nach unten und
   klicken Sie dort einen Gegenstand an, erscheint seine Beschreibung sofort
   im sichtbaren Bereich — ohne Zurückscrollen. Die Karte klebt dabei direkt
   unterhalb der Balken „Attribute“ und „Abgeleitete Werte“ und verdeckt
   keine Liste, keinen Warenkorb und keine Schaltflächen. Bei sehr langen
   Beschreibungen scrollt der Text innerhalb der Karte. Auf schmalen
   Fenstern (unter 1280 px) stehen die drei Drittel untereinander im
   normalen Seitenfluss.

Kopfbereich (Name und XP) sowie die Balken „Attribute“ und „Abgeleitete Werte“
bleiben auch im Reiter „Ausrüstung“ sichtbar. Der Reiter „Charakterbogen“ ist
unverändert.

### Voraussetzungen

- Sie haben die App geöffnet, in der Seitenleiste **„Chronik“** gewählt und
  einen Charakter über seine Karte geöffnet.
- Für den Shop: In der Bibliothek („Bibliothek“ → „Items“) müssen Gegenstände
  mit einem **Preis** angelegt sein. Nur diese erscheinen im Shop.
- Für einen Verkauf: Ihr Charakter muss mindestens einen Gegenstand besitzen.

### Schritt für Schritt

1. Öffnen Sie in der **Chronik** Ihren Charakter und klicken Sie neben der
   Überschrift auf den Reiter **„Ausrüstung“**.
2. **Geldbeutel:** Tragen Sie Ihre Münzen in die drei Felder ein (z. B.
   Solare 1, Lunare 3, Telare 0). Die Felder nehmen nur ganze Zahlen an;
   negative Zahlen und Text werden abgewiesen, das Feld behält seinen
   bisherigen Wert.
3. **Startgeld:** Beim ersten Öffnen des Reiters bekommt ein Charakter, der
   noch kein Startgeld hat, genau **10 Lunare** einmalig gutgeschrieben. Ein
   neu erstellter Charakter bringt die 10 Lunare bereits ab Erstellung mit.
   Nach dem Neuladen wird **kein** zweites Startgeld vergeben.
4. **Shop öffnen:** Klicken Sie auf **„Shop öffnen“**. Das Shop-Fenster öffnet
   sich unter der Schaltfläche und listet alle kaufbaren Gegenstände mit dem
   Preis in Lunaren (z. B. „Kurzschwert — 8 L“).
5. **Filtern:** Über die Schaltflächen **„Alle“**, **„Waffe“**, **„Rüstung“**,
   **„Schild“** und **„Gegenstand“** blenden Sie die Liste ein. Hinter
   „Waffe“ erscheinen zusätzlich die Waffenarten (z. B. „Klingenwaffen“,
   „Wurfwaffen“). Das Feld **„Namenssuche“** grenzt zusätzlich nach dem Namen
   ein.
6. **Menge wählen und in den Warenkorb legen:** Neben jedem Gegenstand
   erhöhen bzw. verringern die Pfeile **▲** und **▼** die Stückzahl (mindestens
   1). Ein Klick auf **„Kaufen“** legt diese Stückzahl in den Warenkorb — es
   wird dabei noch nichts bezahlt.
7. **Warenkorb prüfen und kaufen:** Der Warenkorb ersetzt im zweiten Drittel
   die Inventarliste. Oben steht der **Gesamtwert**; je Position können Sie
   die Menge ändern oder die Position mit **„Entfernen“** streichen. Mit
   **„Kaufen“** wird der gesamte Warenkorb bezahlt.
8. **Nach dem Kauf:** Die gekauften Gegenstände stehen mit ihrer Stückzahl im
   Inventar, der Preis ist vom Geld abgezogen, Shop und Warenkorb sind
   geschlossen und die Inventarliste ist wieder sichtbar.
9. **Anlegen/Ablegen:** Klicken Sie bei einer Waffe, Rüstung oder einem Schild
   auf den Schieberegler, um zwischen „Angelegt“ und „Abgelegt“ umzuschalten.
   Das verändert **keine** Werte des Charakters; mehrere Gegenstände dürfen
   gleichzeitig angelegt sein.
10. **Beschreibung lesen:** Klicken Sie einen Gegenstand im Inventar oder im
    Shop an — im dritten Drittel erscheinen seine Beschreibung und seine
   Angaben (Kategorie, Parameter, Waffenart, Attribute, Mindestattribute,
    Merkmale). Der Bereich bleibt beim Scrollen sichtbar: auch am Ende einer
   langen Liste sehen Sie die Beschreibung des angeklickten Gegenstands
   sofort, ohne zurückscrollen zu müssen (INT-000126).
11. **Verkaufen:** Wählen Sie im Inventar einen Gegenstand an und klicken Sie
    auf **„Verkaufen“**. Ein Fenster fragt ab, **wie viele** Stücke verkauft
    werden sollen (höchstens so viele, wie Sie besitzen), und nennt den
    Erlös. Nach dem Bestätigen sinkt die Stückzahl im Inventar und der Erlös
    wird den **Lunaren** gutgeschrieben.
12. **Shop schließen:** Ein erneuter Klick auf **„Shop öffnen“/„Shop
    schließen“** schließt das Shop-Fenster. Der Inhalt des Warenkorbs geht
    dabei **nicht** verloren: Beim nächsten Öffnen steht er wieder bereit.

### Erwartete Rückmeldungen

- Neben der Überschrift stehen die Reiter „Charakterbogen“ und „Ausrüstung“;
  im Ausrüstungs-Reiter bleiben Name/XP sowie die Balken „Attribute“ und
  „Abgeleitete Werte“ sichtbar.
- Klicken Sie am Ende einer langen Shop- oder Inventarliste einen Gegenstand
  an, erscheint seine Beschreibung sofort im sichtbaren Bereich — sie bleibt
  beim Scrollen sticky stehen, klebt unterhalb der Balken und verdeckt weder
  Liste noch Warenkorb noch Schaltflächen (INT-000126). Auf schmalen
  Fenstern (unter 1280 px) erreichen Sie die Beschreibung durch normales
  Scrollen.
- Die Geldbeutel-Felder sind untereinander angeordnet (Solare, Lunare,
  Telare), sind frei editierbar und behalten nach dem Neuladen Ihre Werte.
- Ein Charakter ohne Startgeld erhält beim ersten Öffnen des Reiters genau
  10 Lunare; danach kommt kein weiterer Bonus.
- Der Shop listet nur Gegenstände mit einem Preis in Lunaren; Gegenstände
  ohne Preis (z. B. „Heiltrank“, „Ration“, „Seil“) fehlen in der Liste.
- Der Warenkorb zeigt den addierten Gesamtwert; nach einem erfolgreichen
  Kauf sind Shop und Warenkorb geschlossen, das Inventar enthält die
  Gegenstände mit Stückzahl, und die Summe Ihrer Münzen ist **exakt** um den
  Preis gesunken (z. B. 13 Lunare → 5 Lunare bei einem Kauf über 8 L).
- Das Inventar führt jeden Gegenstand **einmal** mit Stückzahl; Waffen,
  Rüstungen und Schilde haben einen Schieberegler.
- „Vermögen“ und „Artefakt“ stehen mit Stufe und Regeltext im ersten Drittel;
  es gibt dort **keine** Schaltfläche „Zuweisen“.

### Fehlerbehebung

| Situation | Bedeutung / Lösung |
|---|---|
| Eine Eingabe im Geldbeutel wird nicht übernommen | Es sind nur ganze Zahlen ab 0 möglich. „-3“ oder „abc“ werden abgewiesen; das Feld behält seinen bisherigen Wert, und der gespeicherte Stand bleibt unverändert. |
| Der Kauf wird mit „Nicht genug Geld …“ abgelehnt | Ihr Geldbeutel reicht nicht für den Warenkorb. Erhöhen Sie einen Münzstand (oder verkaufen Sie etwas) und versuchen Sie es erneut. Es wurde **nichts** abgebucht und das Inventar ist unverändert. |
| Ein Gegenstand fehlt im Shop | Nur Gegenstände mit einem eindeutig numerischen Preis sind kaufbar. Gegenstände ohne Preis sowie Preise wie „8-12“ erscheinen nicht im Shop. Tragen Sie in der Bibliothek einen Preis ein („Bearbeiten“ → „Preis“). |
| Der Warenkorb ist nach dem Schließen des Shops leer | Das sollte nicht passieren: Der Inhalt bleibt erhalten und steht beim erneuten Öffnen wieder bereit. Prüfen Sie die Version der Instanz und laden Sie die Seite neu. |
| „Verkaufen“ ist nicht aktiv | Sie müssen zuerst einen Gegenstand im Inventar anklicken. Angelegte Gegenstände lassen sich erst nach dem Ablegen verkaufen — der Hinweis dazu steht unter der Schaltfläche. |
| Ein Verkauf wird nicht angenommen | Entweder ist die Stückzahl größer als Ihr Besitzstand, oder der Gegenstand ist angelegt. Legen Sie ihn ab und verkaufen Sie höchstens so viele Stücke, wie Sie besitzen. |
| Ein Gegenstand ist nicht anklickbar | Jede Zeile im Inventar und im Shop ist ein Name-Button; klicken Sie direkt auf den Namen. Das dritte Drittel zeigt dann die Beschreibung. |
| Die Ressourcen zeigen keinen Wert | „Vermögen“ und „Artefakt“ erscheinen nur, wenn Ihr Charakter diese Ressource besitzt. Eine Stufenänderung ist in diesem Reiter nicht vorgesehen. |

### Speicherung

- Geldbeutel, Inventar (Gegenstände, Stückzahlen und die Markierung
  „Angelegt“), das Startgeld-Kennzeichen und die Verkäufe werden mit dem
  Charakter gespeichert und stehen nach dem Neuladen unverändert wieder da.
- Ein Kauf wird erst nach dem Klick auf **„Kaufen“** im Warenkorb bezahlt;
  das bloße Einlegen in den Warenkorb verändert weder Geld noch Inventar.
- Ein Verkauf wird erst nach dem Bestätigen im Abfragefenster gebucht; der
  Erlös erscheint danach in den Lunaren.
- Es gibt keine rückwirkende Änderung Ihrer übrigen Charakterwerte: Das
  Anlegen verändert keine Attribute und keine abgeleiteten Werte.

### Grenzen

- Gegenstände gelangen **nur** über den Shop ins Inventar; eine manuelle
  Inventar-Eingabe gibt es nicht.
- Das Anlegen ist eine reine Markierung: Es gibt (noch) keine Boni, keine
  Werteffekte und keine Begrenzung, wie viele Gegenstände gleichzeitig
  angelegt sein dürfen.
- Eine „Zuweisen“-Schaltfläche für „Vermögen“ oder „Artefakt“ gibt es in
  diesem Reiter **nicht**; die Stufen dieser Ressourcen lassen sich hier nicht
  ändern.
- Die Ressource „Vermögen“ erhöht das Startgeld **nicht** automatisch. Jeder
  Charakter erhält genau einmalig 10 Lunare; der Regeltext „25 Lunare pro
  Vermögen-Stufe“ ist eine Regel für Ihre Spielgruppe, keine automatische
  Berechnung der App.
- Preise werden immer in **Lunaren** angegeben; kleinere Beträge werden beim
  Abbuchen in Telare umgerechnet, wobei alle Felder ganze Zahlen bleiben.
- Der Shop zeigt nur die fünf Kategorien der Bibliothek; der Waffenart-Filter
  erscheint nur, wenn „Waffe“ gewählt ist.
