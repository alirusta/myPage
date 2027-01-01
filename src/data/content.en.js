// English texts of the site (the default language). content.de.js has the
// same shape, so every change here needs the matching change there.
// Everything marked "Placeholder" is still dummy content.

// Titles and descriptions live in meta.js (the build reads them from there)

// Impressum and privacy policy: own file, used by the legal pages
export { legal } from './legal.en.js'

// Texts outside the sections: nav, language toggle, legal links
export const ui = {
  navLabel: 'Section navigation',
  // Describes the action, so it names the language you switch to
  switchLanguage: 'Switch to German',
  // Link pair to the legal pages, on every view
  legalLabel: 'Legal and credentials',
  // German terms in both languages: that's what the law and courts look for
  impressum: 'Impressum',
  privacy: 'Datenschutz',
  // Link to the credentials page (third item next to the legal links)
  credentials: 'Credentials',
  // Icon links in the hero (names for screen readers)
  linkedin: 'LinkedIn profile',
  github: 'GitHub profile',
  // Header link on the legal pages, back to the onepager
  back: 'Back to site',
  notFound: '404 – Page not found',
  notFoundText: 'The page you are looking for does not exist or has moved.',
  // Round button on the legal pages that scrolls back up
  backToTop: 'Back to top',
}

export const hero = {
  label: 'Intro',
  eyebrow: 'Fullstack Dev · Graphic Design · Scrum & Agile',
  name: "Hi, I'm Ali.",
  tagline: 'I build websites that feel good.',
  text: 'Fullstack developer focused on AI-native development (agentic coding), graphic design and agile methods, especially Scrum.',
  scrollHint: 'Scroll',
  // Badge row: group label for screen readers and the link to all of them
  badgesLabel: 'Certifications',
  allCredentials: 'All credentials',
  primaryCta: 'See projects',
  secondaryCta: 'Contact',
}

// Credentials page (names, issuers and dates live in credentials.js)
export const credentialsPage = {
  title: 'Credentials',
  intro: 'Certificates and badges I earned.',
  groups: {
    agile: 'Agile',
    web: 'Web development',
    overall: 'Overall certificates',
  },
  verify: 'Verify',
  viewPdf: 'View certificate (PDF)',
}

export const about = {
  label: 'About',
  title: 'About me',
  paragraphs: [
    {
      id: 'background',
      text: 'Transitioned from media design and UI/UX into AI-native full-stack development and agile product delivery with Scrum.',
    },
    {
      id: 'values',
      text: 'Focused on clean code, intuitive UX, and cross-functional Scrum workflows. Leveraging context engineering, automation, and agentic coding to ship faster.',
    },
  ],
  // Path to an image (e.g. '/ali.jpg' from public/). null shows a placeholder.
  image: '/img/profile-pic.webp',
  imageAlt: 'Portrait of Ali Rusta Hajiagha',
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
        { id: 'ui-ux', label: 'UI/UX Design' },
        { id: 'typography', label: 'Typography' },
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
  label: 'Experience',
  title: 'Experience',
  // year: shown large and faint behind the entry in the timeline.
  // text: keep it to 1-2 lines, the timeline cards cut off the rest.
  entries: [
    {
      id: 'mycareernow',
      year: '2026',
      period: '04/2026 – 09/2026',
      role: 'Advanced Agile Management Professional (scrum.org certifications)',
      company: 'mycareerNow GmbH',
      text: 'Remote',
      education: 'Education',
    },
    {
      id: 'phoenix',
      year: '2025',
      period: '09/2025 – 03/2026',
      role: 'IT Associate and Scrum Master',
      company: 'Phönix Stellenangebote GmbH',
      text: 'Remote',
    },
    {
      id: 'career-threads',
      year: '2024',
      period: '05/2024 – 08/2025',
      role: 'IT Associate and Scrum Master',
      company: 'Career Threads GmbH',
      text: 'Remote',
    },
    {
      id: 'personalburg',
      year: '2023',
      period: '09/2023 – 01/2024',
      role: 'IT Associate',
      company: 'Personalburg e.K.',
      text: '',
    },
    {
      id: 'dci',
      year: '2022',
      period: '06/2022 – 08/2023',
      role: 'Web and Software Developer (Fullstack) – further training',
      company: 'DCI – Digital Career Institute',
      text: 'Remote · Completed',
      education: 'Education',
    },
    {
      id: 'comexpo',
      year: '2021',
      period: '11/2021 – 01/2022',
      role: 'Media Designer (Digital and Print)',
      company: 'Comexpo Werbewerk',
      text: '',
    },
    {
      id: 'megalab',
      year: '2020',
      period: '08/2020 – 10/2021',
      role: 'Media Designer (Digital and Print)',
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
      text: 'A Pokédex in English, German and Japanese with a Team Lab and a Battle Arena powered by @pkmn/sim.',
      tags: [
        { id: 'react', label: 'React' },
        { id: 'pkmn-sim', label: '@pkmn/sim' },
      ],
      href: 'https://github.com/alirusta/pokedex',
      demoHref: 'https://pokedex.alirusta.workers.dev',
      image: '/img/grand-pokedex.webp',
      imageAlt:
        'Grand Pokédex logo beside a Poké Ball, with labels for Team Lab and Battle Arena',
    },
  ],
  linkLabel: 'View',
  demoLabel: 'Live demo',
  previewAlt: 'Preview:',
}

export const contact = {
  label: 'Contact',
  title: 'Contact',
  text: 'Let’s build something exciting together!',
  email: 'ali_rusta@web.de',
  // Number with country code, digits only (e.g. 491701234567)
  whatsapp: '4917672693505',
  whatsappText: 'Hi Ali, I have a question about your website.',
  emailLabel: 'Send an email',
  whatsappLabel: 'WhatsApp',
  form: {
    title: 'Write a message',
    fields: {
      name: { label: 'Name', autoComplete: 'name' },
      email: { label: 'Email', autoComplete: 'email' },
      subject: { label: 'Subject (optional)' },
      message: { label: 'Message' },
    },
    honeypotLabel: 'Website (please leave empty)',
    submit: 'Send',
    sending: 'Sending …',
    otherWays: 'Or directly:',
    success: "Thanks, your message arrived. I'll get back to you soon.",
    errorGeneric:
      "That didn't work. Please try again later or send me an email.",
    errorMailFailed:
      "The message couldn't be sent. Please try again later or use email or WhatsApp.",
    errorTooLarge: 'The message is too large. Please shorten it a bit.',
    errorCaptcha: 'The security check failed. Please try again.',
    errorTooMany: 'Too many requests. Please wait a moment and try again.',
    errorCheck: 'Please check the marked fields.',
    errorTurnstile: 'Please complete the security check first.',
    // Field errors by code (see src/lib/fieldErrors.js). Missing entry = generic text.
    fieldErrorGeneric: 'Please check this field.',
    fieldErrors: {
      name: {
        required: 'Please enter your name.',
        too_short: 'The name needs 2 to 80 characters.',
        too_long: 'The name needs 2 to 80 characters.',
        invalid_chars: "The name may only contain letters, spaces and . - '",
        line_breaks: "The name can't contain a line break.",
      },
      email: {
        required: 'Please enter your email address.',
        invalid_email: "That's not a valid email address.",
        too_long: 'The email address is too long (max. 254 characters).',
        invalid_chars: 'The email address contains invalid characters.',
        line_breaks: "The email address can't contain a line break.",
      },
      subject: {
        too_long: 'The subject can have 120 characters at most.',
        invalid_type: 'The subject is invalid.',
        invalid_chars: "The subject can't contain control characters.",
        line_breaks: "The subject can't contain a line break.",
      },
      message: {
        required: 'Please enter a message.',
        too_short: 'The message needs at least 10 characters.',
        too_long: 'The message can have 2000 characters at most.',
      },
    },
  },
}
