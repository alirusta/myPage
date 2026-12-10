// Alle Texte der Seite stehen hier. Nur diese Datei anpassen.
// Alles mit "Platzhalter" ist noch Dummy-Inhalt.

export const hero = {
  label: 'Intro',
  eyebrow: 'Webentwickler',
  name: 'Hi, ich bin Ali.',
  tagline: 'Ich baue Webseiten, die sich gut anfühlen.',
  text: 'Platzhalter: Ein, zwei Sätze dazu, was ich mache und woran ich gerade arbeite.',
  scrollHint: 'Scrollen',
  primaryCta: 'Projekte ansehen',
  secondaryCta: 'Kontakt',
}

export const about = {
  label: 'Über mich',
  eyebrow: '01',
  title: 'Über mich',
  paragraphs: [
    'Platzhalter: Hier steht, wer ich bin und wie ich zur Webentwicklung gekommen bin.',
    'Platzhalter: Was mir bei Projekten wichtig ist, und was ich privat so mache.',
  ],
  // Pfad zu einem Bild (z. B. '/ali.jpg' aus public/). null zeigt einen Platzhalter.
  image: null,
  imageAlt: 'Portrait von Ali',
}

export const skills = {
  label: 'Skills',
  eyebrow: '02',
  title: 'Skills',
  groups: [
    {
      name: 'Frontend',
      items: ['React', 'JavaScript', 'HTML & CSS', 'Vite'],
    },
    {
      name: 'Backend',
      items: ['Node.js', 'Express', 'PostgreSQL'],
    },
    {
      name: 'Tools',
      items: ['Git & GitHub', 'ESLint', 'Prettier'],
    },
  ],
}

export const experience = {
  label: 'Erfahrung',
  eyebrow: '03',
  title: 'Erfahrung',
  entries: [
    {
      period: '2024 – heute',
      role: 'Platzhalter-Rolle',
      company: 'Firma A',
      text: 'Kurze Beschreibung, was dort gemacht wurde.',
    },
    {
      period: '2022 – 2024',
      role: 'Platzhalter-Rolle',
      company: 'Firma B',
      text: 'Kurze Beschreibung, was dort gemacht wurde.',
    },
    {
      period: '2021 – 2022',
      role: 'Weiterbildung Webentwicklung',
      company: 'Platzhalter',
      text: 'Kurze Beschreibung der Inhalte.',
    },
  ],
}

export const portfolio = {
  label: 'Portfolio',
  eyebrow: '04',
  title: 'Portfolio',
  projects: [
    {
      title: 'Projekt Eins',
      text: 'Platzhalter: worum es geht und was ich dabei gebaut habe.',
      tags: ['React', 'Vite'],
      href: 'https://github.com/alirusta',
      image: null,
    },
    {
      title: 'Projekt Zwei',
      text: 'Platzhalter: worum es geht und was ich dabei gebaut habe.',
      tags: ['JavaScript', 'CSS'],
      href: 'https://github.com/alirusta',
      image: null,
    },
    {
      title: 'Projekt Drei',
      text: 'Platzhalter: worum es geht und was ich dabei gebaut habe.',
      tags: ['Node.js', 'PostgreSQL'],
      href: 'https://github.com/alirusta',
      image: null,
    },
  ],
  linkLabel: 'Ansehen',
}

export const contact = {
  label: 'Kontakt',
  eyebrow: '05',
  title: 'Kontakt',
  text: 'Platzhalter: Du hast ein Projekt oder eine Frage? Schreib mir einfach.',
  email: 'hallo@example.com',
  // Nummer mit Ländervorwahl, nur Ziffern (z. B. 491701234567)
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
    validation: {
      nameRequired: 'Bitte gib deinen Namen an.',
      nameLength: 'Der Name braucht 2 bis 80 Zeichen.',
      nameChars: "Im Namen sind nur Buchstaben, Leerzeichen und . - ' erlaubt.",
      nameLines: 'Der Name darf keinen Zeilenumbruch enthalten.',
      emailRequired: 'Bitte gib deine E-Mail-Adresse an.',
      emailInvalid: 'Das ist keine gültige E-Mail-Adresse.',
      emailLength: 'Die E-Mail-Adresse ist zu lang (max. 254 Zeichen).',
      emailLines: 'Die E-Mail-Adresse darf keinen Zeilenumbruch enthalten.',
      subjectLength: 'Der Betreff darf höchstens 120 Zeichen haben.',
      subjectChars: 'Im Betreff sind Steuerzeichen nicht erlaubt.',
      subjectLines: 'Der Betreff darf keinen Zeilenumbruch enthalten.',
      messageShort: 'Die Nachricht braucht mindestens 10 Zeichen.',
      messageLong: 'Die Nachricht darf höchstens 2000 Zeichen haben.',
    },
  },
}
