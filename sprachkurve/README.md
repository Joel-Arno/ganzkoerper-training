# Sprachkurve – Sprachen lernen

Web-App (PWA) zum Lernen von **Englisch (B1–B2)**, **Spanisch**, **Französisch** und **Russisch (je ab A1)**. Gebaut für das iPhone als App auf dem Home-Bildschirm, funktioniert komplett offline. Die Lernlogik setzt die Ergebnisse der Recherche „Effektive Methoden zum Sprachenlernen“ um.

- **Vanilla HTML/CSS/JS** (ES-Module) – kein Framework, kein Build-Schritt, keine externen Requests
- Alle Daten bleiben auf dem Gerät (`localStorage`, Schlüssel `sprachkurve.v1`), Backup per Export/Import

## Was die App macht – und warum

| Prinzip aus der Forschung | Umsetzung in der App |
| --- | --- |
| Abrufen schlägt Wiederlesen, verteiltes Wiederholen schlägt Pauken (stärkste Evidenz) | Ein einziger Taktgeber für alle Lernarten: **FSRS-6** mit den 21 Standardparametern, Ziel-Behaltensrate 90 %, Lernschritte 1 und 10 Minuten, Tagesgrenze 04:00 Uhr |
| Verstehen überträgt sich nur teilweise aufs Sprechen | Zwei getrennt geplante Karten pro Eintrag: „Verstehen“ (Fremdsprache → Deutsch) zuerst, „Sagen“ (Deutsch → Fremdsprache) nach der ersten erfolgreichen Wiederholung an einem späteren Tag; Lückensätze, sobald ein Wort sitzt |
| Ehrliches Bewertungssignal | Jeder Fehlversuch zählt als „Again“, auch wenn der zweite Versuch klappt. „Hard“ nur für Richtiges mit Makel (Akzent, Tippfehler, sehr langsam). Auswahl-Treffer zählen nur fürs Verstehen |
| Korrektur nach Fehlern wirkt stark, bloßes Richtig/Falsch nicht | Erst gezielter Hinweis (Artikel, Akzent, typische Falschantwort) mit zweitem Versuch, dann Lösung mit Zeichenvergleich, Audio und einmal Abtippen; die Karte kommt nach 5–10 anderen Karten wieder |
| Wahlfreiheit steigert Motivation, nicht den Lernerfolg | Du wählst pro Sprache die Lernarten (Karteikarten, Auswahl-Quiz, Eintippen, Hören, Sprechen, Grammatik) – sie ändern nur die Darstellung. Was wann drankommt, plant der Algorithmus |
| Explizite Grammatik + Übung wirkt | Kurze Lektionen mit Regel, Beispielen und Übungen (Auswahl, Eintippen, Wortkacheln); danach kommt jede Lektion als Wiederholungskarte mit wechselnden Sätzen |
| Hördiskriminierung mit vielen Stimmen (HVPT) | Aussprache-Training mit Minimalpaaren, wechselnden iOS-Stimmen und Tempo |
| Extensives Lesen | Kurze Texte aus bekannten Wörtern, Wörter antippen für Bedeutung, Vorlesen und Nachsprechen (Shadowing) |
| Gewohnheiten verzeihen Aussetzer | Streak entkoppelt vom Tagesziel, mit Jokern und Ruhetagen; dazu „24 von 30 Tagen“ |
| Vier Sprachen erzeugen viel Wiederholungslast | Start mit 16 neuen Einträgen pro Tag über alle Sprachen; neue Einträge pausieren automatisch bei Rückstau |

Russisch beginnt mit einer **Alphabet-Phase** (Buchstaben in Gruppen: echte Freunde, falsche Freunde, neue Formen), Betonung ist überall markiert, es gibt eine Umschrift und eine eigene kyrillische Tastatur. Antworten werden sprachspezifisch geprüft: Im Russischen werden nur Betonungszeichen ignoriert (nie й/ё zerstört), ñ ist ein eigener Buchstabe, bedeutungstragende Akzente (tú/tu, où/ou) zählen als Fehler.

## Dateien

| Datei | Inhalt |
| --- | --- |
| `index.html` | App-Hülle mit allen Styles |
| `js/app.js` | Navigation und alle Ansichten außer der Lernsitzung |
| `js/session.js` | Lernsitzung: Kartenformate, Antwortprüfung, Feedback, Bewertung |
| `js/engine.js` | Lernlogik ohne Oberfläche: Karten, Sitzungsaufbau, Statistik, Streak |
| `js/fsrs.js` | FSRS-6-Scheduler (Formeln nach py-fsrs) |
| `js/check.js` | Normalisierung, Antwortvergleich, Zeichenvergleich, russische Umschrift |
| `js/speech.js` | Sprachausgabe (`speechSynthesis`) und optionale Spracherkennung |
| `js/content.js` | Liest die Kursinhalte ein |
| `js/data/*.js` | Kursinhalte je Sprache: Wörter, Grammatik, Texte, Minimalpaare |
| `sw.js`, `manifest.webmanifest`, `icons/` | Offline-Betrieb und App-Symbol |
| `tests/` | Logik-Tests (Node) und Klicktests (Playwright) |

## Inhalte erweitern

Jede Wortzeile in `js/data/*.js` hat das Format:

```
Ziel | Deutsch | n: Notiz | ex: Beispielsatz = Übersetzung | alt: Variante; Variante | g: m/f/n/pl | w: falsche Antwort -> Hinweis | ff | cog
```

- `a / b` im Ziel heißt: beide Formen sind richtig (z. B. `encantado / encantada`).
- `ff` markiert falsche Freunde, `cog` Wortverwandte. `grp:` verteilt enge Bedeutungsgruppen (Zahlen, Wochentage) über mehrere Tage.
- Russisch: Betonung als `'` nach dem betonten Vokal (`приве'т`).
- Die IDs der Einträge entstehen aus dem Zielwort – wer ein Zielwort ändert, beginnt für diesen Eintrag von vorn.

Nach Änderungen: `node tests/content-check.mjs` prüft die Inhalte.

## Lokal testen

```bash
python3 -m http.server 8000
```

Dann <http://localhost:8000> öffnen (iPhone-Ansicht in den Entwicklertools, ca. 390 × 844).

```bash
node tests/smoke.mjs          # FSRS-Folge, Antwortprüfung, Umschrift
node tests/content-check.mjs  # Inhalte
node tests/simulate.mjs       # 90 simulierte Lerntage, Invarianten
# mit laufendem Server auf Port 8765:
node tests/ui-smoke.cjs <ordner>   # Klickt sich durch die App, speichert Screenshots
node tests/ui-flow.cjs <ordner>    # Alle Kartenformate mit vorbereiteten Daten
```

## Online stellen (GitHub Pages)

1. Repository auf GitHub öffnen → **Settings → Pages**.
2. Source **Deploy from a branch**, Branch **main**, Ordner **/ (root)** → **Save**.
3. Nach etwa einer Minute ist die App unter `https://<name>.github.io/<repo>/` erreichbar.

**Updates:** Nach Änderungen in `sw.js` die Konstante `VERSION` erhöhen; die neue Version ist beim übernächsten Öffnen aktiv.

## Auf dem iPhone

1. Adresse in **Safari** öffnen → **Teilen** → **„Zum Home-Bildschirm“**.
2. **Stimmen:** Die App spricht mit den iPhone-Stimmen. Fehlt eine Sprache oder klingt sie schlecht: *Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen* und dort die Sprache laden (erweiterte Stimmen klingen deutlich besser). Für Französisch eine Stimme aus Frankreich wählen – „Amélie“ ist kanadisch.
3. **Stummschalter** aus, sonst bleibt die Sprachausgabe manchmal stumm.
4. **Russisch tippen:** Die App hat eine eigene Tastatur. Später lohnt sich die iOS-Tastatur *Russisch* (Einstellungen → Allgemein → Tastatur → Tastaturen).
5. **Spracherkennung** ist ein Test-Feature (Einstellungen der App): In Home-Bildschirm-Apps war sie unter iOS lange nicht verfügbar und kann nach dem Abspielen von Audio still ausfallen. Die Bewertung beim Sprechen machst du deshalb immer selbst.

## Backup

Die Daten liegen nur im Speicher der App. Sie gehen verloren, wenn du die App vom Home-Bildschirm löschst, Website-Daten löschst oder das iPhone wechselst. Darum regelmäßig **Einstellungen → Backup exportieren** (z. B. in iCloud Drive); die App erinnert nach 14 Tagen. Das Backup enthält das komplette Lernprotokoll – damit lassen sich später auch persönliche FSRS-Parameter berechnen.
