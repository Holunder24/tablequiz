# 🎄 Weihnachts-Tablequiz

Live-Tablequiz für die Weihnachtsfeier. Läuft komplett über GitHub Pages, ohne Server und ohne Account.

| Seite | Für wen | Adresse |
|---|---|---|
| `index.html` | Tische (Handys) | https://holunder24.github.io/tablequiz/ |
| `host.html` | Quizmaster (PIN aus `config.js`) | https://holunder24.github.io/tablequiz/host.html |
| `screen.html` | Beamer / TV mit QR-Code | https://holunder24.github.io/tablequiz/screen.html |
| `qr.html` | QR-Karten zum Ausdrucken (ein Code pro Tisch) | https://holunder24.github.io/tablequiz/qr.html |

## Ablauf
1. Quizmaster öffnet `host.html` (Laptop oder Tablet), Beamer zeigt `screen.html`.
2. Auf jedem Tisch steht eine QR-Karte aus `qr.html`. Wer scannt, landet direkt an seinem Tisch und kann optional einen Teamnamen eingeben.
3. Quizmaster klickt sich durch: **Frage zeigen → Antworten schließen → Lösung zeigen → Nächste Frage**.
   Die Tische sehen immer nur die aktuelle Frage und können nicht vorspulen.
4. Welche Runde kommt, wählst du per Klick. Nach jeder Runde gibt es einen Zwischenstand – danach nächste Runde wählen oder „Hier beenden“.

Runden (je 8 Fragen, Reihenfolge frei wählbar): Unnützes Weihnachtswissen · VHV, Versicherungen & Hannover · Unnützes Hannover-Wissen.

Standard: Erst werden alle Fragen einer Runde gespielt, dann folgt die Auflösung Frage für Frage (umschaltbar). Zu jeder Frage zeigt die Quizmaster-Seite einen Moderationstipp zum Vorlesen.

Punkte werden beim Schließen automatisch vorgeschlagen (Auswahlfragen exakt, Freitext tolerant inkl. kleiner Tippfehler, Schätzfragen: nächster Wert gewinnt).
Gleiche Antworten werden zusammengefasst, sodass jede Antwort nur einmal bewertet werden muss.
Pro Tisch lässt sich jederzeit 0 / ½ / 1 Punkt setzen.

## Anpassen
- **Fragen:** `questions.js` (Typen: `choice`, `text`, `estimate`)
- **Anzahl Tische, Titel, PIN:** `config.js`

## Technik
Die Live-Synchronisierung läuft über einen öffentlichen MQTT-Server (`broker.emqx.io`) mit einem zufälligen Raum-Namen.
Der Spielstand wird im Browser des Quizmasters gespeichert, deshalb geht beim Neuladen der Seite nichts verloren.
Hinweis: Das Repo ist öffentlich, d. h. wer `questions.js` im Browser direkt aufruft, könnte die Lösungen sehen.

## Familien-Version (Ordner `familie/`)
Eigenes Quiz mit eigenem Raum, gleiche Technik.
- Quizmaster: https://holunder24.github.io/tablequiz/familie/host.html
- Tische: QR-Karten aus https://holunder24.github.io/tablequiz/familie/qr.html
- Beamer: https://holunder24.github.io/tablequiz/familie/screen.html
- Fragen: `familie/questions.js`, Einstellungen: `familie/config.js`
- Nach Änderungen an den Hauptseiten: `python3 scripts/build-familie.py`

## Freunde-Version (Ordner `freunde/`)
Fünf Runden mit je 10 Fragen: Trash-TV Germany, Kinderkrankheiten, Anime, Games, Pokémon. Eigener Raum, eigene Farben (`freunde/theme.css`).
- Quizmaster: https://holunder24.github.io/tablequiz/freunde/host.html
- Tische: QR-Karten aus https://holunder24.github.io/tablequiz/freunde/qr.html
- Beamer: https://holunder24.github.io/tablequiz/freunde/screen.html

## Neu
- Timer pro Frage (Quizmaster wählt 30–120 Sek. oder aus; +30 Sek.; schließt automatisch)
- Schätzfragen: alle Tipps sortiert nach Abstand bei der Auflösung
- Top 3 nach jeder Frage auf Handys und Beamer
