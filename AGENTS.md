# AGENTS.md

## Projektsprache

- Arbeite und kommuniziere in diesem Projekt ausschließlich auf Deutsch.
- Schreibe alle sichtbaren Inhalte, Rückmeldungen, Erklärungen, Kommentare und Projektdokumentationen auf Deutsch.
- Verwende Englisch nur dort, wo es technisch erforderlich oder im Ökosystem üblich ist, beispielsweise für Code-Bezeichner, Bibliotheksnamen, Paketnamen, API-Felder und Dateinamen.
- Führe keine Mehrsprachigkeit und keine englische Benutzeroberfläche ein, sofern die Projektvorgaben nicht ausdrücklich geändert werden.

## Projektzweck

Entwickle „Essen – Meine Stadt“ als responsives und barrierearmes Stadtportal. Die Website enthält ausschließlich Informationen mit direktem Bezug zu Essen oder Nordrhein-Westfalen. `SPEC.md` bildet die verbindliche Produktgrundlage.

Erfinde keine Fakten, Veranstaltungen, Adressen, Öffnungszeiten oder kommunalen Daten. Verwende klar gekennzeichnete Platzhalter, bis eine vertrauenswürdige Quelle angebunden ist. Reale Inhalte müssen eine nachvollziehbare Quelle besitzen.

## Technischer Stack

- React 19 und TypeScript
- Vite mit React Compiler
- Tailwind CSS über `@tailwindcss/vite`
- DaisyUI für wiederverwendbare UI-Bausteine
- TanStack Router für die clientseitige Navigation
- Atomic Design mit `atoms`, `molecules`, `organisms` und `templates`

## Arbeitskonventionen

- Halte TypeScript streng und bevorzuge kleine, klar abgegrenzte Komponenten.
- Verwende semantisches HTML, bevor ARIA-Attribute ergänzt werden.
- Nutze Tailwind-Hilfsklassen und DaisyUI-Theme-Tokens. Ergänze globales CSS nur für echte globale Regeln.
- Verwende ausschließlich das helle DaisyUI-Theme.
- Halte Routendefinitionen typsicher. Ergänze neue Routen im Routenbaum in `src/router.tsx`.
- Ordne wiederverwendbare UI-Komponenten nach dem Atomic-Design-Muster unter `src/components` ein.
- Gestalte mobile-first und prüfe die Oberfläche bei schmalen und breiten Ansichten.
- Verändere keine fachfremden oder bereits vorhandenen Änderungen der Nutzerin oder des Nutzers.
- Übertrage keine Geheimnisse, Zugangsdaten, erzeugten Build-Ausgaben oder umgebungsspezifischen Dateien in die Versionsverwaltung.

## Befehle

- `npm run dev` – lokalen Entwicklungsserver starten
- `npm run build` – Typen prüfen und Produktions-Build erstellen
- `npm run lint` – ESLint ausführen
- `npm run preview` – Produktions-Build lokal anzeigen

## Validierung

Führe vor jeder Übergabe mindestens folgende Prüfungen aus:

```bash
npm run lint
npm run build
```

Prüfe bei Änderungen an der Benutzeroberfläche außerdem:

- Tastaturbedienung und sichtbaren Fokus
- responsives Layout ab 320 Pixel Breite
- semantische Überschriften und Seitenbereiche
- Leer-, Lade- und Fehlerzustände, sofern relevant
- Browserkonsole auf Fehler und Warnungen
- ausschließlich deutsche sichtbare Inhalte
- ausschließlich helles Theme
- ausschließlich KI Bilder und favicon

## Dokumentation

- Aktualisiere `SPEC.md`, wenn sich Produktumfang, Anforderungen oder wichtige technische Entscheidungen ändern.
- Aktualisiere diese Datei, wenn sich der Entwicklungsablauf oder projektweite Konventionen ändern.
- Dokumentiere externe Bild- und Datenquellen nachvollziehbar.
