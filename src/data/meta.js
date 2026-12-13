// Page titles and descriptions per page and language, plus the localStorage
// key. Kept apart from the big content files on purpose: vite.config.js
// imports this file to write the pre-paint script into each HTML page, and
// every file that config imports restarts the dev server when it changes.
// So editing the section texts stays a normal hot reload.
export const LANGUAGE_STORAGE_KEY = 'lang'

// Keys match the HTML files: index.html is "home", impressum.html "impressum"
export const metaByPage = {
  home: {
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
  },
  impressum: {
    en: {
      title: 'Legal notice – Ali',
      description: 'Legal notice (Impressum) of Ali’s website',
    },
    de: {
      title: 'Impressum – Ali',
      description: 'Impressum der Website von Ali',
    },
  },
  credentials: {
    en: {
      title: 'Credentials – Ali',
      description:
        'Certificates and badges of Ali: Scrum.org, Digital Career Institute and myCareerNow',
    },
    de: {
      title: 'Nachweise – Ali',
      description:
        'Zertifikate und Badges von Ali: Scrum.org, Digital Career Institute und myCareerNow',
    },
  },
  datenschutz: {
    en: {
      title: 'Privacy policy – Ali',
      description: 'Privacy policy (Datenschutzerklärung) of Ali’s website',
    },
    de: {
      title: 'Datenschutz – Ali',
      description: 'Datenschutzerklärung der Website von Ali',
    },
  },
}
