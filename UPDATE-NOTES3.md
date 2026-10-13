# Tool-Seiten Redesign — Update 3

Alle Dateien relativ zum Projekt-Root entpacken (bestehende Dateien überschreiben). Keine neuen Pakete, keine Prisma-Änderungen.

## Was neu ist
- **Kopfbereich in Themenfarbe** (Arbeitsrecht = Grün, Mietrecht = Blau, Gehalt = Amber): Brotkrumen (+ BreadcrumbList JSON-LD), Typ-Etikett (Rechner / Generator / Ratgeber), Vertrauens-Chips ("Kostenlos, ohne Anmeldung", "Eingaben bleiben im Browser", "Grundlage: § …"), 3-Schritte-Leiste.
- **Werkzeug-Bühne**: Rechner/Generator stehen auf einer getönten Fläche, Formulare als Karten mit Schrittnummer, Auswahl-Karten statt kleiner Radiobuttons, antippbare Checkbox-Zeilen, echte `<label>`-Beschriftungen (vorher nur Platzhalter).
- **Ergebnisfläche** mit großer Kennzahl, Hinweisboxen in AA-Kontrast.
- **Generatoren**: Briefbogen-Vorschau, Pflichtfeld-Fortschritt, PDF-Download erst wenn alles ausgefüllt ist.
- **Quellenbox** „Rechtsgrundlagen & Quellen" mit Links auf gesetze-im-internet.de unter jedem Rechner/Ratgeber (E-E-A-T). Zeigt „Geprüft am …" und Prüfer:in, sobald `lib/editorial.ts` ausgefüllt ist.
- Seitenleiste („Auf einen Blick", weitere Werkzeuge, Ratgeber), FAQ und Folge-Links (ToolCta) im neuen Stil.
- Englische Seiten sind komplett mitgezogen.

## Neue/geänderte Dateien
- Neu: `components/tool/form.tsx`, `components/tool/SourcesBox.tsx`, `lib/tool-meta.ts`
- Geändert: `components/PageShell.tsx` (neue Props `path`, `toolLayout`, `showSources`), `ToolSidebar`, `ToolCta`, `FaqSection`, alle Rechner-/Generator-Formulare (inkl. `en/`), die drei PDF-Buttons, `app/globals.css` (`.page-prose`) und 16 Seiten (`path="…"` statt `aside=…`; Rechner übergeben das Formular jetzt als `tool=`).

## Neue Seite hinzufügen
Eintrag in `lib/tool-meta.ts` (`toolMeta`), dann `<PageShell path="/pfad" …>` — Farbe, Brotkrumen, Chips, Quellen und Seitenleiste kommen automatisch.
Quellen/Links dort bitte bei Gesetzesänderungen prüfen.
