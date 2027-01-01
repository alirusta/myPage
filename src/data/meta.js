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
      title: 'Ali Rusta · Agile Dev & Design',
      description:
        'Fullstack developer with a graphic design background and Scrum certifications (PSM II, PSPO II etc.). I build websites that look good, work well and ship.',
    },
    de: {
      title: 'Ali Rusta · Agile Dev & Design',
      description:
        'Fullstack-Entwickler mit Grafikdesign-Hintergrund und Scrum-Zertifizierungen (PSM II, PSPO II etc.). Ich baue Websites, die gut aussehen und funktionieren.',
    },
  },
  impressum: {
    en: {
      title: 'Legal notice – Ali Rusta Hajiagha',
      description: 'Legal notice (Impressum) of Ali Rusta Hajiagha’s website',
    },
    de: {
      title: 'Impressum – Ali Rusta Hajiagha',
      description: 'Impressum der Website von Ali Rusta Hajiagha',
    },
  },
  credentials: {
    en: {
      title: 'Credentials – Ali Rusta',
      description:
        'Certificates and badges of Ali Rusta: Scrum.org, Digital Career Institute and myCareerNow',
    },
    de: {
      title: 'Nachweise – Ali Rusta',
      description:
        'Zertifikate und Badges von Ali Rusta: Scrum.org, Digital Career Institute und myCareerNow',
    },
  },
  datenschutz: {
    en: {
      title: 'Privacy policy – Ali Rusta Hajiagha',
      description:
        'Privacy policy (Datenschutzerklärung) of Ali Rusta Hajiagha’s website',
    },
    de: {
      title: 'Datenschutz – Ali Rusta Hajiagha',
      description: 'Datenschutzerklärung der Website von Ali Rusta Hajiagha',
    },
  },
  404: {
    en: {
      title: 'Page not found – Ali Rusta',
      description: 'The page you are looking for does not exist.',
    },
    de: {
      title: 'Seite nicht gefunden – Ali Rusta',
      description: 'Die gesuchte Seite existiert nicht.',
    },
  },
}
