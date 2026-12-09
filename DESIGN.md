# DESIGN.md | lukadosen.ch

Gestaltungsregeln für lukadosen.ch im Modus `landing` (Startseite `/`, `/legal`, 404). Massstab für jede Design-Prüfung.

## Herkunft

- Projecti Corporate Design 2027, **dunkle Fassung**. Entscheid Luka Došen, 09.12.2026.
- Quelle: Briefing «lukadosen.ch Corporate Design 2027» vom 09.12.2026 (Google Drive, `04-assets/02 Website/2026-12-09 lukadosen.ch CD 2027/`).
- Tokens: `src/styles/cd-2027/projecti-tokens.css` (Werte des CD, unverändert) und danach `src/styles/cd-2027/lukadosen-theme-dunkel.css` (dunkle Rollen). Beide sind auf `html[data-site-mode="landing"]` begrenzt. Der ruhende Modus `full` (englische Seite, Nohemi) folgt diesem Dokument nicht.
- Projektseitige Ergänzungen (Schriftzuordnung, Schimmer, Auswahlfarbe): `src/app/(frontend)/landing-tokens.css`.

## Regeln

- Im Code keine Hex-Werte, nur CSS-Variablen aus den beiden Token-Dateien. Ausnahmen, die das Format verlangt: `theme-color` und `manifest` (`#101713` = `--neutral-900`), Bilddateien.
- Komponenten verwenden Rollen (`--bg-page`, `--text-primary`, `--accent` usw.), nie die Stufen direkt. Ausnahme: der Schimmer mischt `--green-400` und `--green-600`.
- Fehlt ein Wert, wird bei Luka nachgefragt und nichts erfunden. Alles, was das Aussehen über dieses Dokument hinaus ändert, zuerst mit Luka klären.
- Sprache: Deutsch mit Umlauten und ss, keine Ausrufezeichen, keine Gedankenstriche als Trenner. Gleichrangige Angaben trennt «|».
- Keine Kursive. Keine Versalien in Labels.

## Rollen (dunkel)

| Rolle | Stufe | Wert | Kontrast auf `--bg-page` |
| --- | --- | --- | --- |
| `--bg-page` | `--neutral-900` | `#101713` | |
| `--bg-surface`, `--bg-hover` | `--neutral-800` | `#202723` | |
| `--text-primary` | `--neutral-0` | `#ffffff` | 18.2 zu 1 |
| `--text-secondary` | `--neutral-300` | `#c6ccc8` | 11.2 zu 1, bewusst gedämpft |
| `--text-tertiary` | `--neutral-300` | `#c6ccc8` | 11.2 zu 1 |
| `--text-quaternary` | `--neutral-400` | `#7e8581` | 4.8 zu 1, nicht auf `--bg-surface` |
| `--accent` mit `--on-accent` | `--green-500` mit `--neutral-900` | `#04d286` mit `#101713` | 9.2 zu 1 |
| `--accent-strong`, `--link`, `--focus-ring` | `--green-400` | `#73e2a7` | 11.4 zu 1 |
| `--link-hover` | `--green-300` | `#96ecbb` | 13.0 zu 1 |
| `--border-hairline` | `--neutral-700` | `#323a35` | Linie |
| `--border-strong`, `--border-control` | `--neutral-400` | `#7e8581` | 4.8 zu 1 |

Nie weisse Schrift auf `--accent`.

## Schrift

- Host Grotesk (variabel, selbst gehostet, vorgeladen) nur im Titel und nur in 400.
- Inter (variabel, lateinischer Teilsatz mit `opsz`, `calt`, `cv05`, `tnum`) in 400, 500 und 600. Grundeinstellung: `font-feature-settings: "calt", "cv05"; font-optical-sizing: auto`.
- Geladen über `next/font/local` in `src/app/(frontend)/layout.tsx`, Dateien in `src/fonts/cd-2027/`. Nohemi lädt im Modus `landing` nicht.

| Element | Stil | Farbe |
| --- | --- | --- |
| Eyebrow «Hoi, Luka hier» | `t-label`: Inter 500, 13 px, Satzschreibung. Nie in Versalien, nie gesperrt (CD 2027, Label) | `--link` |
| Titel `h1` | `t-display`: Host Grotesk 400, 64 / 52 / 38 px, Zeilenhöhe 1.0 (Mobile 1.1), Laufweite −0.03em ab 56 px, sonst −0.025em. Linksbündig, drei Zeilen | `--text-primary` |
| `<em>` im Titel | nicht kursiv | `--link` |
| Intro | `t-lead`: Inter 400, 20 / 20 / 18 px, Zeilenhöhe 1.4. Auf Desktop die Tablet-Stufe, wie im Zielbild (Entscheid Luka, 09.12.2026) | `--text-secondary` |
| Link im Intro | unterstrichen, Abstand 3 px, Hover nur Farbe | `--link`, Hover `--link-hover` |
| Fusszeile | `t-small`: Inter 400, 14 px | `--text-tertiary` |
| `/legal` Seitentitel | `t-h2`: Host Grotesk 400, 32 px | `--text-primary` |
| `/legal` Abschnitte | `t-h3`, `t-h4` (Inter 500), Nummer als `t-label` darüber | `--text-primary`, Nummer `--link` |
| `/legal` Fliesstext | `t-prose`: Inter 400, 17 px, Zeilenhöhe 1.65, so breit wie die Spalte (592 px) | `--text-secondary` |

Breiten: Desktop ab 1024 px, Tablet 640 bis 1023 px, Mobile unter 640 px.

## Buttons

- Pillen, 44 px hoch (`--size-control-lg`), Inter 500, 15 px, Abstand 12 px, `--radius-full`.
- Primär «Call buchen» steht zuerst: `--accent`, Schrift `--on-accent`, Hover `--accent-hover`, gedrückt `--accent-pressed`. Genau ein Button in `--accent`.
- Sekundär «Projecti besuchen», «Vernetze dich»: ohne Fläche, Rand 1 px innen in `--accent-strong`, Schrift `--text-primary`, Icon `--accent-strong`, Hover Fläche `--bg-hover`.
- Icons: Lucide, 16 px, Strich 1.5 (`calendar`, `arrow-up-right`), inline in `src/components/landing/icons.tsx`. LinkedIn als «in» aus einfachen Strichen, nicht als Lucide-Umriss, damit keine Doppellinie entsteht.
- Zustände ändern nur die Farbe, in 100 ms (`--dur-fast`). Nichts hebt sich, nichts schrumpft. Fokus: `--shadow-focus` (Ring in `--green-400`).

## Layout

- Keine Kopfzeile, keine Navigation. Die Startseite beginnt mit dem Porträt.
- Spalte `--landing-column` (640 px), zentriert, Seitenrand 24 / 24 / 20 px, Text darin linksbündig. Abweichung vom Briefing (1280 px, linksbündig): Luka bevorzugt die schmale Spalte von vorher (Entscheid 09.12.2026).
- Reihenfolge: Porträt 96 × 96 px mit `--radius-lg`, 32 px, Eyebrow, 16 px, Titel, 32 px, Intro, 48 px, Buttons.
- Inhalt vertikal mittig über der Fusszeile, mindestens 128 px oben (Mobile 96 px) und 96 px unten.
- Fusszeile in derselben Spalte: Trennlinie `--border-hairline` so breit wie der Inhalt. Links «© {Jahr} The Luka Dosen Labs» (Jahr aus dem Datum), rechts «Impressum & Datenschutz». Auf Mobile untereinander.
- `/legal`: dieselbe Spalte, oben ein Link «Zurück» zur Startseite, Fusszeile wie oben.

## Bewegung

- **Schimmer bleibt** (Entscheid Luka, 09.12.2026, abweichend vom Briefing A6): ein weiches grünes Licht wandert langsam hinter allen Seiten (`data-schimmer`), gemischt aus `--green-400` und `--green-600`.
- Sonst bewegt sich nichts von selbst. Bei `prefers-reduced-motion: reduce` steht der Schimmer still und jeder Übergang entfällt.

## Marke

- Monogramm «LD» aus Host Grotesk 400, Variante 1. Erscheint nur im Favicon, App-Icon und in der Social Preview, nicht auf der Seite. Wird es inline gebraucht: SVG aus dem Paket, nie aus der Schrift nachsetzen, nie verzerren, nie mit Schatten oder Kontur.
- Favicon-Kachel: Grund `--neutral-900`, Monogramm `--green-400`, Radius 22 Prozent, feine Linie `--neutral-700`. Apple-Touch-Icon und maskierbares Icon ohne Rundung und Linie.

## Barrierefreiheit

- Genau ein `h1` pro Seite, keine übersprungenen Überschriftenebenen.
- Kein Text unter 4.5 zu 1. Klickflächen mindestens 44 px. Fokusring auf jedem bedienbaren Element sichtbar.
