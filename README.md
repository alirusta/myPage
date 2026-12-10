# myPage

This is the repository of my personal Webspace.

Persönliche Webseite von Ali, gebaut mit **React** (JavaScript) und **Vite**.

## Voraussetzungen

- Node.js 24 (LTS) – die Version steht in `.nvmrc`. Mit nvm: `nvm use`
- npm (kommt mit Node.js)

## Setup

```bash
npm install
```

## Befehle

| Befehl                 | Beschreibung                                             |
| ---------------------- | -------------------------------------------------------- |
| `npm run dev`          | Startet den Dev-Server (Standard: http://localhost:5173) |
| `npm run build`        | Erstellt den Produktions-Build nach `dist/`              |
| `npm run preview`      | Zeigt den Produktions-Build lokal an                     |
| `npm run lint`         | Prüft den Code mit ESLint                                |
| `npm run format`       | Formatiert alle Dateien mit Prettier                     |
| `npm run format:check` | Prüft die Formatierung, ohne Dateien zu ändern           |

## Inhalte ändern

Alle Texte, Skills, Stationen, Projekte und die Kontaktdaten (E-Mail, WhatsApp-Nummer) stehen in `src/data/content.js`. Nur dort anpassen.

Bilder (Portrait, Projekt-Screenshots) in `public/` legen und in `content.js` mit Pfad eintragen, z. B. `image: '/ali.jpg'`.

## Kontaktformular

Das Formular schickt per `POST` an `VITE_API_URL/api/contact` (siehe `myPage-backend`). Variablen aus `.env.example` nach `.env` kopieren:

- `VITE_API_URL`: Adresse des Backends, Standard `http://localhost:3000`
- `VITE_TURNSTILE_SITE_KEY`: optional, schaltet die Turnstile-Prüfung ein

Texte und Fehlermeldungen stehen in `content.js`, die Regeln in `src/lib/contactSchema.js`.

## Aufbau

Einseiten-Layout mit den Sektionen Intro, Über mich, Skills, Erfahrung, Portfolio, Kontakt.

- Ab 1024 px Breite im Querformat scrollt die Seite horizontal. Man scrollt ganz normal nach unten, die Sektionen fahren seitlich durch.
- Tablet, Handy und Hochformat: normales vertikales Scrollen.
- Mit `prefers-reduced-motion` gibt es kein Lenis und keine Animationen, die Seite scrollt normal vertikal.

```
src/
  components/   Layout, Navigation, Animations-Bausteine
  sections/     eine Datei pro Sektion, Reihenfolge in index.js
  hooks/        Media-Query-Hooks
  data/         content.js
  styles/       global.css (Farben, Abstände, Schrift als CSS-Variablen)
  App.jsx       Wurzel-Komponente
  main.jsx      Einstiegspunkt
public/         Statische Dateien (z. B. favicon.svg)
```

Genutzt: [motion](https://motion.dev), [Lenis](https://lenis.darkroom.engineering), `BlurText` aus [React Bits](https://reactbits.dev) (kopiert nach `src/components/react-bits/`).
