// Impressum and privacy policy, English translation. Same shape and ids as
// legal.de.js (see there). Only the German version is binding.

export const legal = {
  bindingNote:
    'This is an English translation for convenience. Only the German version is legally binding.',
  placeholderNote:
    'Template: everything in [square brackets] is a placeholder and will be replaced.',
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
        subsections: [
          {
            id: 'frontend',
            title: 'Cloudflare Pages (frontend)',
            blocks: [
              {
                id: 'text',
                text: 'The website is delivered via Cloudflare Pages, a service of [Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA]. When you open the pages, Cloudflare processes technically necessary data such as your IP address to deliver the content and protect the website from attacks. The legal basis is Art. 6(1)(f) GDPR; my legitimate interest is providing the website securely and reliably. [Add the basis for the transfer to the USA, e.g. EU-US Data Privacy Framework or standard contractual clauses.]',
              },
            ],
          },
          {
            id: 'backend',
            title: 'Render (backend)',
            blocks: [
              {
                id: 'text',
                text: 'The server that handles the contact form runs on Render, a service of [Render Services, Inc., address]. It only processes the data you submit through the form and technically necessary connection data. The legal basis is Art. 6(1)(f) GDPR. [Add server location and transfer basis.]',
              },
            ],
          },
          {
            id: 'logs',
            title: 'Server log files',
            blocks: [
              {
                id: 'text',
                text: 'With every request, the hosting providers automatically collect information that your browser sends, in so-called server log files:',
              },
              {
                id: 'list',
                items: [
                  'IP address',
                  'date and time of the request',
                  'page or file requested',
                  'browser type and version, operating system',
                  'referrer URL',
                ],
              },
              {
                id: 'purpose',
                text: 'This data is used to run the website securely and is not combined with other data. The legal basis is Art. 6(1)(f) GDPR. The log files are deleted after [retention period].',
              },
            ],
          },
        ],
      },
      {
        id: 'contact-form',
        title: '3. Contact form',
        subsections: [
          {
            id: 'data',
            title: 'What data',
            blocks: [
              {
                id: 'text',
                text: 'When you write to me through the contact form, I process the details you enter there:',
              },
              {
                id: 'list',
                items: [
                  'name',
                  'email address',
                  'subject (optional)',
                  'message',
                ],
              },
            ],
          },
          {
            id: 'purpose',
            title: 'Purpose and legal basis',
            blocks: [
              {
                id: 'text',
                text: 'I use the data only to answer your request. The legal basis is Art. 6(1)(b) GDPR if your request relates to a contract or pre-contractual steps, and otherwise Art. 6(1)(f) GDPR; my legitimate interest is answering requests.',
              },
            ],
          },
          {
            id: 'processing',
            title: 'Processing and delivery',
            blocks: [
              {
                id: 'text',
                text: 'The form sends your details to my backend on Render. From there, the message is delivered to my mailbox via the email service Resend ([Resend, Inc., address]). [Add transfer basis for Resend.] The data is not passed on to any other third parties.',
              },
            ],
          },
          {
            id: 'retention',
            title: 'Retention',
            blocks: [
              {
                id: 'text',
                text: 'I delete your request once it has been fully dealt with and no statutory retention obligations apply, at the latest after [retention period].',
              },
            ],
          },
        ],
      },
      {
        id: 'turnstile',
        title: '4. Spam protection with Cloudflare Turnstile',
        blocks: [
          {
            id: 'text',
            text: 'To protect the form from spam and abuse, I use Cloudflare Turnstile. Turnstile uses technical characteristics (e.g. IP address, browser data) to check whether a request comes from a human, and does not set advertising cookies for this. The legal basis is Art. 6(1)(f) GDPR; my legitimate interest is protection against automated requests. More information: [link to Cloudflare’s privacy policy].',
          },
        ],
      },
      {
        id: 'whatsapp',
        title: '5. WhatsApp link',
        blocks: [
          {
            id: 'text',
            text: 'The page contains a link to WhatsApp, a service of Meta Platforms Ireland Ltd. It is a plain external link: as long as you don’t click it, no data is sent to WhatsApp or Meta. Only when you click it does WhatsApp open, and Meta’s privacy policy applies.',
          },
        ],
      },
      {
        id: 'local-storage',
        title: '6. Storing your language locally',
        blocks: [
          {
            id: 'text',
            text: 'When you switch the language, the website saves your choice (e.g. “en”) in your browser’s localStorage. It stays on your device and is not sent to me. You can delete it at any time in your browser settings. The legal basis is § 25(2)(2) TDDDG.',
          },
          {
            id: 'no-tracking',
            text: 'Apart from that, this website uses no cookies, no tracking and no analytics tools.',
          },
        ],
      },
      {
        id: 'tls',
        title: '7. SSL/TLS encryption',
        blocks: [
          {
            id: 'text',
            text: 'For security reasons this website uses SSL/TLS encryption. You can tell an encrypted connection by “https://” in your browser’s address bar. Data you send to me can’t be read by third parties this way.',
          },
        ],
      },
      {
        id: 'rights',
        title: '8. Your rights',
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
        title: '9. Right to lodge a complaint with a supervisory authority',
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
