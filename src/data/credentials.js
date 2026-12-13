// Certificates and badges, shown in the hero (a few) and on the credentials
// page (all). Names and issuers are the official ones, so they are not
// translated. Images are small WebPs in public/badges/ (self-hosted).
// To add one: drop a 128 px WebP there and add an entry; the order here is
// the order on the page (Agile: chronological).

const badgr = (id) => `https://badges.parchment.eu/public/assertions/${id}`
const credly = (id) => `https://www.credly.com/badges/${id}/public_url`
const img = (id) => `/badges/${id}.webp`

export const GROUPS = ['agile', 'web', 'overall']

export const credentials = [
  {
    id: 'psm-1',
    group: 'agile',
    name: 'Professional Scrum Master™ I (PSM I)',
    issuer: 'Scrum.org',
    date: '2026-04-29',
    image: img('psm-1'),
    verifyUrl: credly('80c8f769-9c51-4ca3-a8dd-e408a934dae0'),
  },
  {
    id: 'psm-2',
    group: 'agile',
    name: 'Professional Scrum Master™ II (PSM II)',
    issuer: 'Scrum.org',
    date: '2026-05-28',
    image: img('psm-2'),
    verifyUrl: credly('1bce8058-a20e-42bc-9ab4-6585dfaf9924'),
  },
  {
    id: 'pspo-1',
    group: 'agile',
    name: 'Professional Scrum Product Owner™ I (PSPO I)',
    issuer: 'Scrum.org',
    date: '2026-06-11',
    image: img('pspo-1'),
    verifyUrl: credly('ea2a3055-e8bd-44dd-9cf0-7aa1bb49b250'),
  },
  {
    id: 'pspo-2',
    group: 'agile',
    name: 'Professional Scrum Product Owner™ II (PSPO II)',
    issuer: 'Scrum.org',
    date: '2026-07-10',
    image: img('pspo-2'),
    verifyUrl: credly('bfef80ae-ff0a-45f1-b5ca-738931c04abd'),
  },
  {
    id: 'psk-1',
    group: 'agile',
    name: 'Professional Scrum™ with Kanban I (PSK I)',
    issuer: 'Scrum.org',
    date: '2026-07-24',
    image: img('psk-1'),
    verifyUrl: credly('ed69aa30-eada-4e4d-a183-55ad105f6d5b'),
  },
  {
    id: 'pal-1',
    group: 'agile',
    name: 'Professional Agile Leadership™ I (PAL I)',
    issuer: 'Scrum.org',
    date: '2026-08-20',
    image: img('pal-1'),
    verifyUrl: credly('10e1528a-a8b4-4d7d-b619-a20a5e9b06e8'),
  },
  {
    id: 'pal-ebm',
    group: 'agile',
    name: 'Professional Agile Leadership™ - Evidence-Based Management™ (PAL-EBM)',
    issuer: 'Scrum.org',
    date: '2026-09-23',
    image: img('pal-ebm'),
    verifyUrl: credly('3b5ef220-c8cf-47c2-a6d7-954906005d18'),
  },
  {
    id: 'dci-newbie',
    group: 'web',
    name: 'Development newbie - 3 stars',
    issuer: 'Digital Career Institute',
    date: '2022-09-30',
    image: img('dci-newbie'),
    verifyUrl: badgr('IdQT93FGT5Sa-CS9YIp36w'),
  },
  {
    id: 'dci-ui',
    group: 'web',
    name: 'User Interface Developer - 3 stars',
    issuer: 'Digital Career Institute',
    date: '2022-09-30',
    image: img('dci-ui'),
    verifyUrl: badgr('32AuEWCQQH6bIAsH8kw7XQ'),
  },
  {
    id: 'dci-javascript',
    group: 'web',
    name: 'JavaScript Developer - 3 stars',
    issuer: 'Digital Career Institute',
    date: '2023-01-27',
    image: img('dci-javascript'),
    verifyUrl: badgr('bBKJUinhRS-upTgLKyXqSA'),
  },
  {
    id: 'dci-react',
    group: 'web',
    name: 'React Developer - 3 stars',
    issuer: 'Digital Career Institute',
    date: '2023-03-03',
    image: img('dci-react'),
    verifyUrl: badgr('Dg4OSfsmTCGdr2zsWaEcLA'),
  },
  {
    id: 'dci-fullstack',
    group: 'web',
    name: 'Fullstack Developer - 3 stars',
    issuer: 'Digital Career Institute',
    date: '2023-06-16',
    image: img('dci-fullstack'),
    verifyUrl: badgr('wYxKjJljTwKg7VCZh85gPg'),
  },
  {
    id: 'dci-class-rep',
    group: 'web',
    name: 'Class Representative',
    issuer: 'Digital Career Institute',
    date: '2023-08-02',
    image: img('dci-class-rep'),
    verifyUrl: badgr('A_3NRgvSRF-mkWvRWnQvyw'),
  },
  {
    // No image or date known yet, the page leaves both out
    id: 'aamp',
    group: 'overall',
    name: 'Gesamtzertifikat Advanced Agile Management Professional',
    nameLang: 'de',
    issuer: 'myCareerNow',
    date: null,
    image: null,
    verifyUrl:
      'https://www.mycareernow.de/zertifikate?credential=b4010d2a-9301-4589-889b-5086bd04b7fe',
  },
  {
    // No online check any more: links to the PDF (birth date removed)
    id: 'dci-webdev',
    group: 'overall',
    name: 'Weiterbildung Web- und Softwareentwickler/-in',
    nameLang: 'de',
    issuer: 'Digital Career Institute',
    date: '2023-08-22',
    image: null,
    verifyUrl: '/docs/dci-zertifikat.pdf',
    pdf: true,
  },
]

// The six badges in the hero row, in this order
const HERO_IDS = [
  'psm-2',
  'pspo-2',
  'pal-ebm',
  'dci-fullstack',
  'dci-react',
  'dci-javascript',
]
export const heroBadges = HERO_IDS.map((id) =>
  credentials.find((item) => item.id === id),
)
// Shown as "+8" next to the row
export const moreCount = credentials.length - heroBadges.length
