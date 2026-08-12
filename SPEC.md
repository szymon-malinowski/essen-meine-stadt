# Essen – Meine Stadt: Produktspezifikation

## Produktvision

„Essen – Meine Stadt“ ist ein responsives und barrierearmes Stadtportal. Einwohnerinnen und Einwohner sowie Besucherinnen und Besucher finden dort nützliche Orte, lokale Geschichten, Veranstaltungen und praktische Informationen mit direktem Bezug zu Essen oder Nordrhein-Westfalen.

## Ziele des MVP

- Eine klare und einladende Übersicht über Essen bieten.
- Sämtliche redaktionellen Inhalte auf Essen und Nordrhein-Westfalen begrenzen.
- Stadtinhalte nach Themen zugänglich machen und zu Detailseiten führen.
- Nützliche Inhalte auf Mobilgeräten, Tablets und Desktop-Geräten bereitstellen.
- Eine barrierearme und wartbare Grundlage für spätere Datenintegrationen schaffen.

## Informationsarchitektur

1. **Startseite:** Einführung, hervorgehobene Inhalte und Schnellzugriffe auf wichtige Themen.
2. **Entdecken:** Orte und Geschichten, nach Kategorien gruppiert.
3. **Veranstaltungen:** Kommende lokale Veranstaltungen mit Datum und Ort.
4. **Service:** Praktische Stadtinformationen und nützliche externe Verweise.
5. **Über das Projekt:** Zweck, redaktionelle Verantwortung und Datenquellen.

Im aktuellen technischen Stand sind alle fünf Hauptbereiche als eigenständige Routen angelegt. Inhalte ohne freigegebene Quelle werden dort als redaktionelle Platzhalter oder als verständlicher Leerzustand dargestellt.

## Zentrale Nutzungsszenarien

- Als Einwohnerin oder Einwohner kann ich aktuelle lokale Informationen schnell finden.
- Als Besucherin oder Besucher kann ich sehenswerte Orte und Aktivitäten entdecken.
- Als mobile Nutzerin oder mobiler Nutzer kann ich alle Inhalte ohne horizontales Scrollen aufrufen und lesen.
- Als Person, die Tastatur oder assistive Technologien verwendet, kann ich die Oberfläche verstehen und bedienen.

## Inhaltliche Anforderungen

- Alle sichtbaren Inhalte müssen ausschließlich auf Deutsch angeboten werden.
- Mehrsprachigkeit und eine englische Benutzeroberfläche sind nicht vorgesehen.
- Jeder Ort, jede Geschichte, jede Veranstaltung, jeder Service und jeder externe Verweis muss einen direkten Bezug zu Essen oder Nordrhein-Westfalen besitzen.
- Inhalte über Orte außerhalb Nordrhein-Westfalens gehören nicht zum Projektumfang.
- Fakten, Veranstaltungen, Adressen, Öffnungszeiten und kommunale Daten dürfen nicht erfunden werden.
- Noch nicht verifizierte Inhalte müssen als Platzhalter gekennzeichnet sein.
- Reale Aussagen und Veranstaltungsinformationen müssen eine nachvollziehbare Quelle und nach Möglichkeit das Datum der letzten Aktualisierung nennen.
- Externe Bild- und Datenquellen müssen im Projekt dokumentiert werden.

## Funktionale Anforderungen

- Die clientseitige Navigation muss TanStack Router verwenden.
- Jede Route muss eine klare Seitenüberschrift und sinnvolle Inhalte enthalten.
- Unbekannte URLs müssen einen hilfreichen Nicht-gefunden-Zustand mit einem Weg zurück zur Startseite anzeigen.
- Inhaltsmodelle sollen Titel, Zusammenfassung, Kategorie, Ort, Bild, Quelle und einen optionalen Zeitraum abbilden können.

## Anforderungen an Gestaltung und Barrierefreiheit

- Die Oberfläche verwendet ausschließlich das helle DaisyUI-Theme und folgt nicht der Dunkelmodus-Einstellung des Betriebssystems.
- Tailwind-CSS-Hilfsklassen und DaisyUI-Komponenten bilden das gemeinsame visuelle System.
- Die Anforderungen der WCAG 2.2 AA sind einzuhalten: semantische Bereiche, Tastaturbedienung, sichtbarer Fokus, ausreichender Kontrast und aussagekräftige Alternativtexte.
- Die wichtigsten Seiten müssen ab einer Ansichtsbreite von 320 Pixeln ohne horizontales Scrollen nutzbar sein.
- Die Oberfläche wird mobile-first gestaltet und zusätzlich in breiten Ansichten geprüft.

## Technische Grundlage

- React 19 mit React Compiler
- TypeScript mit strenger Typprüfung
- Vite
- Tailwind CSS über das Vite-Plug-in
- DaisyUI mit ausschließlich hellem Theme
- TanStack Router mit einem codebasierten und typsicheren Routenbaum
- Atomic Design mit den Ebenen `atoms`, `molecules`, `organisms` und `templates` unter `src/components`

## Bildquellen

- Die Motive im Bereich „Entdecken“ sind mit OpenAI ImageGen erzeugte KI-Symbolbilder.
- Sie dienen der visuellen Gestaltung und sind keine dokumentarischen Nachweise konkreter Orte, Gebäudezustände oder aktueller Situationen.
- Die Dateien liegen unter `public/images/entdecken` und werden in den Alternativtexten als KI-generiert gekennzeichnet.

## Nicht Bestandteil des Grundgerüsts

- Inhalte ohne direkten Bezug zu Essen oder Nordrhein-Westfalen
- Mehrsprachigkeit oder englische Benutzeroberfläche
- Dunkles Theme oder automatischer Theme-Wechsel
- Authentifizierung oder Benutzerkonten
- Inhaltsverwaltungssystem oder Datenbank
- Live-Anbindungen für Veranstaltungen, Karten, Wetter oder kommunale Daten
- Von Nutzenden erstellte Inhalte und deren Moderation
- Produktivanalysen und Bereitstellung

## Offene Produktentscheidungen

- Vorrangige Zielgruppe: Einheimische, Gäste oder beide gleichermaßen
- Redaktionelle Verantwortung und freigegebene Datenquellen
- Karten, gespeicherte Orte, Suche und Personalisierung im MVP
- Hosting, Analyse, Datenschutz und Einwilligung zu Cookies

## Definition einer abgeschlossenen Funktion

Eine Funktion gilt als abgeschlossen, wenn sie:

- vollständig typisiert ist,
- ausschließlich deutsche und regional passende Inhalte verwendet,
- responsive und barrierearme Zustände besitzt,
- gegebenenfalls Lade-, Leer- und Fehlerzustände abbildet,
- angemessene Tests oder Prüfungen erhalten hat,
- die betroffene Dokumentation aktualisiert,
- keine Fehler oder Warnungen in der Browserkonsole erzeugt und
- `npm run lint` sowie `npm run build` erfolgreich durchläuft.
