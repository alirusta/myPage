// Impressum and privacy policy, English translation. Same shape and ids as
// legal.de.js (see there). Only the German version is binding.

export const legal = {
  bindingNote:
    'This is an English translation for convenience. Only the German version is legally binding.',
  updated: 'Last updated: 31.12.2026',

  impressum: {
    title: 'Legal notice',
    // German term, shown under the heading
    subtitle: 'Impressum',
    sections: [
      {
        id: 'provider',
        title: 'Information according to § 5 DDG',
        blocks: [
          {
            id: 'address',
            lines: ['Ali Rusta Hajiagha', 'Brüsseler Str. 37', '53117 Bonn'],
          },
        ],
      },
      {
        id: 'contact',
        title: 'Contact',
        blocks: [{ id: 'email', text: 'Email: ali_rusta@web.de' }],
      },
      {
        id: 'responsible',
        title: 'Responsible for content according to § 18 (2) MStV',
        blocks: [
          {
            id: 'address',
            lines: ['Ali Rusta Hajiagha', 'Brüsseler Str. 37', '53117 Bonn'],
          },
        ],
      },
      {
        id: 'links',
        title: 'Liability for links',
        blocks: [
          {
            id: 'text',
            text: 'This website contains links to external third-party websites whose content I have no control over. The respective provider is always responsible for that content. No legal violations were apparent at the time of linking. If I become aware of any violations, I will remove such links immediately.',
          },
        ],
      },
    ],
  },

  datenschutz: {
    title: 'Privacy policy',
    subtitle: 'Datenschutzerklärung',
    sections: [
      {
        id: 'controller',
        title: '1. Controller',
        blocks: [
          {
            id: 'intro',
            text: 'The controller for data processing on this website within the meaning of the General Data Protection Regulation (GDPR) is:',
          },
          {
            id: 'address',
            lines: [
              'Ali Rusta Hajiagha',
              'Brüsseler Str. 37',
              '53117 Bonn',
              'Email: ali_rusta@web.de',
            ],
          },
        ],
      },
      {
        id: 'hosting',
        title: '2. Hosting',
        blocks: [
          {
            id: 'text',
            text: 'This website is hosted on Cloudflare Workers, a service of Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA. Cloudflare processes access data and IP addresses to deliver the website and keep it secure. The legal basis is Art. 6(1)(f) GDPR; my legitimate interest is the secure and reliable delivery of the website.',
          },
          {
            id: 'transfer',
            text: 'Transfers to the USA are covered by the EU-US Data Privacy Framework, under which Cloudflare is certified, and by Standard Contractual Clauses.',
          },
          {
            id: 'logs',
            text: 'I do not store any server logs myself. Cloudflare retains its logs according to its own retention periods.',
          },
          {
            id: 'link',
            text: 'Cloudflare privacy policy',
            href: 'https://www.cloudflare.com/privacypolicy/',
          },
        ],
      },
      {
        id: 'contact',
        title: '3. Contact by email and WhatsApp',
        blocks: [
          {
            id: 'text',
            text: 'You can contact me by email (ali_rusta@web.de) or WhatsApp. I use the data you send only to handle your request. The legal basis is Art. 6(1)(b) GDPR if your request relates to a contract or pre-contractual steps, and otherwise Art. 6(1)(f) GDPR; my legitimate interest is in answering requests.',
          },
        ],
      },
      {
        id: 'whatsapp',
        title: '4. WhatsApp link',
        blocks: [
          {
            id: 'text',
            text: 'WhatsApp is Meta’s own service and applies its own privacy policy; for users in the EU, the provider is WhatsApp Ireland Ltd. The website only contains a link, and no data is sent to WhatsApp until you click it.',
          },
          {
            id: 'link',
            text: 'WhatsApp privacy policy',
            href: 'https://www.whatsapp.com/legal/privacy-policy-eea',
          },
        ],
      },
      {
        id: 'local-storage',
        title: '5. Cookies, local storage and fonts',
        blocks: [
          {
            id: 'text',
            text: 'When you switch the language, the website saves your choice (e.g. “en”) in your browser’s localStorage. It stays on your device and is not sent to me. You can delete it at any time in your browser settings. The legal basis is § 25(2)(2) TDDDG.',
          },
          {
            id: 'no-tracking',
            text: 'This website uses no cookies, no analytics and no tracking. It uses the fonts on your device and loads no fonts or other assets from third-party servers.',
          },
        ],
      },
      {
        id: 'tls',
        title: '6. SSL/TLS encryption',
        blocks: [
          {
            id: 'text',
            text: 'For security reasons this website uses SSL/TLS encryption. You can tell an encrypted connection by “https://” in your browser’s address bar. Data you send to me can’t be read by third parties this way.',
          },
        ],
      },
      {
        id: 'rights',
        title: '7. Your rights',
        blocks: [
          {
            id: 'text',
            text: 'Under the GDPR you have the following rights regarding your personal data at any time:',
          },
          {
            id: 'list',
            items: [
              'access (Art. 15 GDPR)',
              'rectification (Art. 16 GDPR)',
              'erasure (Art. 17 GDPR)',
              'restriction of processing (Art. 18 GDPR)',
              'data portability (Art. 20 GDPR)',
              'objection to processing (Art. 21 GDPR)',
            ],
          },
          {
            id: 'withdraw',
            text: 'If you have given consent to processing, you can withdraw it at any time with effect for the future (Art. 7(3) GDPR). An informal email to ali_rusta@web.de is enough.',
          },
        ],
      },
      {
        id: 'complaint',
        title: '8. Right to lodge a complaint with a supervisory authority',
        blocks: [
          {
            id: 'text',
            text: 'You have the right to lodge a complaint with a data protection supervisory authority (Art. 77 GDPR). The competent authority is:',
          },
          {
            id: 'address',
            lines: [
              'Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW)',
              'Kavalleriestraße 2–4',
              '40213 Düsseldorf, Germany',
            ],
          },
          {
            id: 'link',
            text: 'www.ldi.nrw.de',
            href: 'https://www.ldi.nrw.de',
          },
        ],
      },
    ],
  },
}
