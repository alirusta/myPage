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
  // Round button on the legal pages that scrolls back up
  backToTop: 'Nach oben',
}

export const hero = {
  label: 'Intro',
  eyebrow: 'Fullstack Dev · Grafikdesign · Scrum & Agilität',
  name: 'Hi, ich bin Ali.',
  tagline: 'Ich baue Webseiten, die sich gut anfühlen.',
  text: 'Fullstack-Entwickler mit Fokus auf KI-gestützte Entwicklung (Agentic Coding), Grafikdesign und agile Methoden, insbesondere Scrum.',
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
        { id: 'html-css', label: 'HTML & CSS' },
        { id: 'tailwind', label: 'Tailwind' },
        { id: 'bootstrap', label: 'Bootstrap' },
        { id: 'motion-js', label: 'Motion' },
        { id: 'vite', label: 'Vite' },
      ],
    },
    {
      id: 'design',
      name: 'Design',
      items: [
        { id: 'adobe-cc', label: 'Adobe CC' },
        { id: 'ui-ux', label: 'UI/UX-Design' },
        { id: 'typography', label: 'Typografie' },
        { id: 'print-digital', label: 'Print- & Digitaldesign' },
        { id: 'photography', label: 'Fotografie' },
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
        { id: 'mysql', label: 'MySQL' },
        { id: 'firebase', label: 'Firebase' },
        { id: 'supabase', label: 'Supabase' },
        { id: 'postman', label: 'Postman' },
      ],
    },
    {
      id: 'tools',
      name: 'Tools',
      items: [
        { id: 'git-github', label: 'Git & GitHub' },
        { id: 'github-actions', label: 'GitHub Actions' },
        { id: 'eslint', label: 'ESLint' },
        { id: 'prettier', label: 'Prettier' },
        { id: 'filezilla', label: 'FileZilla' },
        { id: 'vscode', label: 'Visual Studio Code' },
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
      id: 'company-a',
      year: '2024',
      period: '2024 – heute',
      role: 'Platzhalter-Rolle',
      company: 'Firma A',
      text: 'Kurze Beschreibung, was dort gemacht wurde.',
    },
    {
      id: 'company-b',
      year: '2022',
      period: '2022 – 2024',
      role: 'Platzhalter-Rolle',
      company: 'Firma B',
      text: 'Kurze Beschreibung, was dort gemacht wurde.',
    },
    {
      id: 'course',
      year: '2021',
      period: '2021 – 2022',
      role: 'Weiterbildung Webentwicklung',
      company: 'Platzhalter',
      text: 'Kurze Beschreibung der Inhalte.',
    },
  ],
}

export const portfolio = {
  label: 'Portfolio',
  title: 'Portfolio',
  projects: [
    {
      id: 'project-one',
      title: 'Projekt Eins',
      text: 'Platzhalter: worum es geht und was ich dabei gebaut habe.',
      tags: [
        { id: 'react', label: 'React' },
        { id: 'vite', label: 'Vite' },
      ],
      href: 'https://github.com/alirusta',
      image: null,
    },
    {
      id: 'project-two',
      title: 'Projekt Zwei',
      text: 'Platzhalter: worum es geht und was ich dabei gebaut habe.',
      tags: [
        { id: 'javascript', label: 'JavaScript' },
        { id: 'css', label: 'CSS' },
      ],
      href: 'https://github.com/alirusta',
      image: null,
    },
    {
      id: 'project-three',
      title: 'Projekt Drei',
      text: 'Platzhalter: worum es geht und was ich dabei gebaut habe.',
      tags: [
        { id: 'nodejs', label: 'Node.js' },
        { id: 'postgresql', label: 'PostgreSQL' },
      ],
      href: 'https://github.com/alirusta',
      image: null,
    },
  ],
  linkLabel: 'Ansehen',
  previewAlt: 'Vorschau:',
}

export const contact = {
  label: 'Kontakt',
  title: 'Kontakt',
  text: 'Platzhalter: Du hast ein Projekt oder eine Frage? Schreib mir einfach.',
  email: 'hallo@example.com',
  // Number with country code, digits only (e.g. 491701234567)
  whatsapp: '491700000000',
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
