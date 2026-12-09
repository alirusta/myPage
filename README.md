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

## Projektstruktur

```
src/
  components/   Wiederverwendbare UI-Komponenten
  pages/        Seiten (z. B. HomePage)
  App.jsx       Wurzel-Komponente der App
  main.jsx      Einstiegspunkt, bindet React an #root
  index.css     Globale Styles und CSS-Variablen (Light/Dark)
public/         Statische Dateien (z. B. favicon.svg)
```
