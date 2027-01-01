// German texts of the site. content.en.js has the same shape,
// so every change here needs the matching change there.
// Everything marked "Platzhalter" is still dummy content.

// Titles and descriptions live in meta.js (the build reads them from there)

// Impressum and privacy policy: own file, used by the legal pages
export { legal } from './legal.de.js'

// Texts outside the sections: nav, language toggle, legal links
export const ui = {
  navLabel: 'Seitennavigation',
  // Describes the action, so it names the language you switch to
  switchLanguage: 'Auf Englisch umschalten',
  // Link pair to the legal pages, on every view
  legalLabel: 'Rechtliches und Nachweise',
  impressum: 'Impressum',
  privacy: 'Datenschutz',
  // Link to the credentials page (third item next to the legal links)
  credentials: 'Nachweise',
  // Icon links in the hero (names for screen readers)
  linkedin: 'LinkedIn-Profil',
  github: 'GitHub-Profil',
  // Header link on the legal pages, back to the onepager
  back: 'Zurück zur Seite',
  notFound: '404 – Seite nicht gefunden',
  notFoundText: 'Die gesuchte Seite existiert nicht oder wurde verschoben.',
  // Round button on the legal pages that scrolls back up
  backToTop: 'Nach oben',
}

export const hero = {
  label: 'Intro',
  eyebrow: 'Fullstack Dev · Grafikdesign · Scrum & Agilität',
  name: 'Hi, ich bin Ali.',
  tagline: 'Ich baue Webseiten, die sich gut anfühlen.',
  text: 'Fullstack-Entwickler mit Fokus auf KI-native Entwicklung (Agentic Coding), Grafikdesign und agile Methoden, insbesondere Scrum.',
  scrollHint: 'Scrollen',
  // Badge row: group label for screen readers and the link to all of them
  badgesLabel: 'Zertifizierungen',
  allCredentials: 'Alle Nachweise',
  primaryCta: 'Projekte ansehen',
  secondaryCta: 'Kontakt',
}

// Credentials page (names, issuers and dates live in credentials.js)
export const credentialsPage = {
  title: 'Nachweise',
  intro: 'Zertifikate und Badges, die ich erworben habe.',
  groups: {
    agile: 'Agile',
    web: 'Webentwicklung',
    overall: 'Gesamtzertifikate',
  },
  verify: 'Nachweis prüfen',
  viewPdf: 'Zertifikat ansehen (PDF)',
}

export const about = {
  label: 'Über mich',
  title: 'Über mich',
  paragraphs: [
    {
      id: 'background',
      text: 'Ursprünglich aus der Mediengestaltung kommend, führte mein Weg über UI/UX-Design direkt in die AI-native Fullstack-Entwicklung und agile Produktarbeit mit Scrum.',
    },
    {
      id: 'values',
      text: 'Fokus auf Clean Code, intuitive UX und cross-funktionale Scrum-Workflows. In der Entwicklung setze ich auf Context-Engineering, Automatisierungen und Agentic Coding zur Beschleunigung von Delivery-Prozessen.',
    },
  ],
  // Path to an image (e.g. '/ali.jpg' from public/). null shows a placeholder.
  image: '/img/profile-pic.webp',
  imageAlt: 'Portrait von Ali Rusta Hajiagha',
}

export const skills = {
  label: 'Skills',
  title: 'Skills',
  groups: [
    {
      id: 'frontend',
      name: 'Frontend',
      items: [
        { id: 'react', label: 'React' },
        { id: 'vue', label: 'Vue' },
        { id: 'nextjs', label: 'Next.js' },
        { id: 'javascript', label: 'JavaScript' },
        { id: 'typescript', label: 'TypeScript' },
        { id: 'motion', label: 'Motion' },
      ],
    },
    {
      id: 'design',
      name: 'Design',
      items: [
        { id: 'adobe-cc', label: 'Adobe CC' },
        { id: 'ui-ux', label: 'UI/UX-Design' },
        { id: 'typography', label: 'Typografie' },
        { id: 'cd', label: 'Corporate Design' },
      ],
    },
    {
      id: 'backend',
      name: 'Backend',
      items: [
        { id: 'nodejs', label: 'Node.js' },
        { id: 'express', label: 'Express' },
        { id: 'mongodb', label: 'MongoDB' },
        { id: 'postgresql', label: 'PostgreSQL' },
        // { id: 'mysql', label: 'MySQL' },
        // { id: 'firebase', label: 'Firebase' },
        { id: 'supabase', label: 'Supabase' },
      ],
    },
    {
      id: 'tools',
      name: 'Tools',
      items: [
        { id: 'git-github', label: 'Git & GitHub' },
        { id: 'cicd', label: 'CI/CD' },
        { id: 'eslint', label: 'ESLint' },
        { id: 'prettier', label: 'Prettier' },
        { id: 'jira', label: 'Jira' },
        { id: 'postman', label: 'Postman' },
      ],
    },
  ],
}

export const experience = {
  label: 'Erfahrung',
  title: 'Erfahrung',
  // year: shown large and faint behind the entry in the timeline.
  // text: keep it to 1-2 lines, the timeline cards cut off the rest.
  entries: [
    {
      id: 'mycareernow',
      year: '2026',
      period: '04/2026 – 09/2026',
      role: 'Advanced Agile Management Professional (Zertifizierungen von scrum.org)',
      company: 'mycareerNow GmbH',
      text: 'Remote · Abgeschlossen',
      education: 'Weiterbildung',
    },
    {
      id: 'phoenix',
      year: '2025',
      period: '09/2025 – 03/2026',
      role: 'IT-Mitarbeiter und Scrum Master',
      company: 'Phönix Stellenangebote GmbH',
      text: 'Remote',
    },
    {
      id: 'career-threads',
      year: '2024',
      period: '05/2024 – 08/2025',
      role: 'IT-Mitarbeiter und Scrum Master',
      company: 'Career Threads GmbH',
      text: 'Remote',
    },
    {
      id: 'personalburg',
      year: '2023',
      period: '09/2023 – 01/2024',
      role: 'IT-Mitarbeiter',
      company: 'Personalburg e.K.',
      text: '',
    },
    {
      id: 'dci',
      year: '2022',
      period: '06/2022 – 08/2023',
      role: 'Web- und Softwareentwickler/-in (Fullstack)',
      company: 'DCI – Digital Career Institute',
      text: 'Remote · Abgeschlossen',
      education: 'Weiterbildung',
    },
    {
      id: 'comexpo',
      year: '2021',
      period: '11/2021 – 01/2022',
      role: 'Mediengestalter Digital und Print',
      company: 'Comexpo Werbewerk',
      text: '',
    },
    {
      id: 'megalab',
      year: '2020',
      period: '08/2020 – 10/2021',
      role: 'Mediengestalter Digital und Print',
      company: 'MEGALAB Bildkommunikation AG',
      text: '',
    },
  ],
}

export const portfolio = {
  label: 'Portfolio',
  title: 'Portfolio',
  projects: [
    {
      id: 'grand-pokedex',
      title: 'Grand Pokédex',
      text: 'Ein Pokédex auf Deutsch, Englisch und Japanisch mit Team Lab und einer Battle Arena auf Basis von @pkmn/sim.',
      tags: [
        { id: 'react', label: 'React' },
        { id: 'pkmn-sim', label: '@pkmn/sim' },
      ],
      href: 'https://github.com/alirusta/pokedex',
      demoHref: 'https://pokedex.alirusta.workers.dev',
      image: '/img/grand-pokedex.webp',
      imageAlt:
        'Grand-Pokédex-Logo neben einem Pokéball, mit Hinweisen auf Team Lab und Battle Arena',
    },
  ],
  linkLabel: 'Ansehen',
  demoLabel: 'Live-Demo',
  previewAlt: 'Vorschau:',
}

export const contact = {
  label: 'Kontakt',
  title: 'Kontakt',
  text: 'Lass uns zusammen etwas spannendes bauen!',
  email: 'ali_rusta@web.de',
  // Number with country code, digits only (e.g. 491701234567)
  whatsapp: '4917672693505',
  whatsappText: 'Hallo Ali, ich habe eine Frage zu deiner Webseite.',
  emailLabel: 'E-Mail schreiben',
  whatsappLabel: 'WhatsApp',
  form: {
    title: 'Nachricht schreiben',
    fields: {
      name: { label: 'Name', autoComplete: 'name' },
      email: { label: 'E-Mail', autoComplete: 'email' },
      subject: { label: 'Betreff (optional)' },
      message: { label: 'Nachricht' },
    },
    honeypotLabel: 'Website (bitte leer lassen)',
    submit: 'Senden',
    sending: 'Wird gesendet …',
    otherWays: 'Oder direkt:',
    success: 'Danke, deine Nachricht ist angekommen. Ich melde mich bald.',
    errorGeneric:
      'Das hat nicht geklappt. Bitte versuch es später noch mal oder schreib mir eine Mail.',
    errorMailFailed:
      'Die Nachricht konnte nicht verschickt werden. Bitte versuch es später noch mal oder nutze Mail oder WhatsApp.',
    errorTooLarge: 'Die Nachricht ist zu groß. Bitte kürze sie etwas.',
    errorCaptcha:
      'Die Sicherheitsprüfung ist fehlgeschlagen. Bitte versuch es noch mal.',
    errorTooMany:
      'Zu viele Anfragen. Bitte warte kurz und versuch es dann erneut.',
    errorCheck: 'Bitte prüfe die markierten Felder.',
    errorTurnstile: 'Bitte bestätige zuerst die Sicherheitsprüfung.',
    // Field errors by code (see src/lib/fieldErrors.js). Missing entry = generic text.
    fieldErrorGeneric: 'Bitte prüfe diese Angabe.',
    fieldErrors: {
      name: {
        required: 'Bitte gib deinen Namen ein.',
        too_short: 'Der Name braucht 2 bis 80 Zeichen.',
        too_long: 'Der Name braucht 2 bis 80 Zeichen.',
        invalid_chars:
          "Im Namen sind nur Buchstaben, Leerzeichen und . - ' erlaubt.",
        line_breaks: 'Der Name darf keinen Zeilenumbruch enthalten.',
      },
      email: {
        required: 'Bitte gib deine E-Mail-Adresse ein.',
        invalid_email: 'Das ist keine gültige E-Mail-Adresse.',
        too_long: 'Die E-Mail-Adresse ist zu lang (max. 254 Zeichen).',
        invalid_chars: 'Die E-Mail-Adresse enthält ungültige Zeichen.',
        line_breaks: 'Die E-Mail-Adresse darf keinen Zeilenumbruch enthalten.',
      },
      subject: {
        too_long: 'Der Betreff darf höchstens 120 Zeichen haben.',
        invalid_type: 'Der Betreff ist ungültig.',
        invalid_chars: 'Im Betreff sind Steuerzeichen nicht erlaubt.',
        line_breaks: 'Der Betreff darf keinen Zeilenumbruch enthalten.',
      },
      message: {
        required: 'Bitte gib eine Nachricht ein.',
        too_short: 'Die Nachricht braucht mindestens 10 Zeichen.',
        too_long: 'Die Nachricht darf höchstens 2000 Zeichen haben.',
      },
    },
  },
}
