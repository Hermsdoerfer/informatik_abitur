# Haltepunkt

Lernwebsite zum mündlichen Abitur Informatik, Grundkurs, Sachsen 2027. Die fertige Seite ist `index.html`. Sie läuft ohne weitere Dateien und ohne externe Dienste.

## Ändern und bauen

Nicht `index.html` bearbeiten, sondern die Dateien in `src/`. Danach neu bauen:

```bash
node build.js
```

- `src/js/10` bis `15`: Themen und Übungen, `30` und `35`: mündliche Aufgaben, `40` und `45`: Probeprüfungen, `50` und `55`: Praxisaufträge
- `src/js/65`: neue Zahlen und Listen für die Wiederholung
- `src/js/70` und `75`: Editoren und Prüfroutinen, `81`: Lernstand und Entwürfe, `91` bis `99`: Seiten
- `src/dateien/`: Übungsdateien zum Herunterladen, `werkzeug/`: Programme, die sie erzeugen
- `src/js/99_navigation.js`: Seite zu Verantwortlichen und Datenschutz, Angaben in eckigen Klammern noch ersetzen

## Testen

Die Tests brauchen Node, Playwright mit Chromium und Python 3.

```bash
node tests/aufgaben.js
```

```bash
node tests/ablauf.js
```
