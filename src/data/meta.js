// Page title and description per language, plus the localStorage key.
// Kept apart from the big content files on purpose: vite.config.js imports
// this file to write the pre-paint script into index.html, and every file
// that config imports restarts the dev server when it changes. So editing
// the section texts stays a normal hot reload.
export const LANGUAGE_STORAGE_KEY = 'lang'

export const metaByLanguage = {
  en: {
    title: 'Ali – Web developer',
    description:
      'Ali – web developer: about me, skills, experience and projects',
  },
  de: {
    title: 'Ali – Webentwickler',
    description:
      'Ali – Webentwickler: Über mich, Skills, Erfahrung und Projekte',
  },
}
