// Impressum and privacy policy, German version (the binding one).
// legal.en.js has the same shape and the same ids.
//
// Shape: page -> sections (h2) -> blocks and subsections (h3) -> blocks.
// Optional `subtitle` (English only): the German term under the heading.
// A block is { id, text } (paragraph), { id, lines } (lines, e.g. an
// address), { id, items } (list) or { id, text, href } (link).

export const legal = {
  // Only shown in translations
  bindingNote: null,
  updated: 'Stand: 01.01.2027',

  impressum: {
    title: 'Impressum',
    sections: [
      {
        id: 'provider',
        title: 'Angaben gemäß § 5 DDG',
        blocks: [
          {
            id: 'address',
            lines: ['Ali Rusta Hajiagha', 'Brüsseler Str. 37', '53117 Bonn'],
          },
        ],
      },
      {
        id: 'contact',
        title: 'Kontakt',
        blocks: [{ id: 'email', text: 'E-Mail: alirusta.dev@gmail.com' }],
      },
      {
        id: 'responsible',
        title: 'Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV',
        blocks: [
          {
            id: 'address',
            lines: ['Ali Rusta Hajiagha', 'Brüsseler Str. 37', '53117 Bonn'],
          },
        ],
      },
      {
        id: 'links',
        title: 'Haftung für Links',
        blocks: [
          {
            id: 'text',
            text: 'Diese Website enthält Links zu externen Websites Dritter, auf deren Inhalte ich keinen Einfluss habe. Für diese fremden Inhalte ist stets der jeweilige Anbieter verantwortlich. Zum Zeitpunkt der Verlinkung waren keine Rechtsverstöße erkennbar. Werden mir Rechtsverletzungen bekannt, entferne ich solche Links umgehend.',
          },
        ],
      },
    ],
  },

  datenschutz: {
    title: 'Datenschutzerklärung',
    sections: [
      {
        id: 'controller',
        title: '1. Verantwortlicher',
        blocks: [
          {
            id: 'intro',
            text: 'Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:',
          },
          {
            id: 'address',
            lines: [
              'Ali Rusta Hajiagha',
              'Brüsseler Str. 37',
              '53117 Bonn',
              'E-Mail: alirusta.dev@gmail.com',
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
            text: 'Diese Website wird über Cloudflare Workers ausgeliefert, einen Dienst der Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA. Cloudflare verarbeitet Zugriffsdaten und IP-Adressen, um die Website auszuliefern und abzusichern. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; mein berechtigtes Interesse liegt in einer sicheren und zuverlässigen Bereitstellung der Website.',
          },
          {
            id: 'transfer',
            text: 'Die Übermittlung in die USA erfolgt auf Grundlage des EU-US Data Privacy Framework, nach dem Cloudflare zertifiziert ist, sowie auf Grundlage von Standardvertragsklauseln.',
          },
          {
            id: 'logs',
            text: 'Ich speichere selbst keine Server-Logfiles. Cloudflare speichert seine Logfiles nach seinen eigenen Aufbewahrungsfristen.',
          },
          {
            id: 'link',
            text: 'Datenschutzerklärung von Cloudflare',
            href: 'https://www.cloudflare.com/privacypolicy/',
          },
        ],
      },
      {
        id: 'contact',
        title: '3. Kontakt per E-Mail und WhatsApp',
        blocks: [
          {
            id: 'text',
            text: 'Sie können mich per E-Mail (alirusta.dev@gmail.com) oder WhatsApp kontaktieren. Ich verwende die Daten, die Sie mir senden, ausschließlich zur Bearbeitung Ihrer Anfrage. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn Ihre Anfrage mit einem Vertrag oder vorvertraglichen Maßnahmen zusammenhängt, und im Übrigen Art. 6 Abs. 1 lit. f DSGVO; mein berechtigtes Interesse liegt in der Beantwortung von Anfragen.',
          },
        ],
      },
      {
        id: 'contact-form',
        title: '4. Kontaktformular',
        blocks: [
          {
            id: 'data',
            text: 'Sie können mir auch über das Kontaktformular auf dieser Website eine Nachricht senden. Dabei werden Ihr Name, Ihre E-Mail-Adresse, der Betreff (optional) und Ihre Nachricht verarbeitet. Zum Schutz vor Missbrauch wird beim Absenden außerdem Ihre IP-Adresse verarbeitet.',
          },
          {
            id: 'purpose',
            text: 'Ich verwende diese Daten ausschließlich zur Bearbeitung Ihrer Anfrage sowie zum Schutz des Formulars vor Spam und Missbrauch. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn Ihre Anfrage mit einem Vertrag oder vorvertraglichen Maßnahmen zusammenhängt, und im Übrigen Art. 6 Abs. 1 lit. f DSGVO; mein berechtigtes Interesse liegt in der Beantwortung von Anfragen. Für den Schutz vor Missbrauch ist Rechtsgrundlage Art. 6 Abs. 1 lit. f DSGVO; mein berechtigtes Interesse liegt darin, das Formular vor Spam und Missbrauch zu schützen.',
          },
          {
            id: 'delivery',
            text: 'Das Formular wird von der Website selbst auf Cloudflare Workers verarbeitet (siehe Abschnitt 2) und mir per E-Mail in mein Postfach zugestellt. Hierfür nutze ich Gmail, einen Dienst der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Google kann Daten in den USA verarbeiten; Google LLC ist nach dem EU-US Data Privacy Framework zertifiziert, Grundlage ist der Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO).',
          },
          {
            id: 'retention',
            text: 'Über das Formular gesendete Nachrichten lösche ich, sobald Ihre Anfrage abschließend bearbeitet ist, sofern keine gesetzlichen Aufbewahrungspflichten bestehen.',
          },
        ],
      },
      {
        id: 'turnstile',
        title: '5. Cloudflare Turnstile',
        blocks: [
          {
            id: 'text',
            text: 'Zum Schutz des Kontaktformulars vor automatisiertem Spam nutze ich Cloudflare Turnstile, einen Dienst der Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA. Turnstile prüft, ob das Formular von einem Menschen und nicht von einem Bot ausgefüllt wird. Dabei werden technische Daten wie Ihre IP-Adresse sowie Informationen zu Ihrem Browser und Ihrem Gerät verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; mein berechtigtes Interesse liegt darin, das Formular vor Spam und Missbrauch zu schützen.',
          },
          {
            id: 'transfer',
            text: 'Die Übermittlung in die USA erfolgt auf Grundlage des EU-US Data Privacy Framework, nach dem Cloudflare zertifiziert ist, sowie auf Grundlage von Standardvertragsklauseln.',
          },
          {
            id: 'link',
            text: 'Datenschutzerklärung von Cloudflare',
            href: 'https://www.cloudflare.com/privacypolicy/',
          },
        ],
      },
      {
        id: 'whatsapp',
        title: '6. WhatsApp-Link',
        blocks: [
          {
            id: 'text',
            text: 'WhatsApp ist ein eigener Dienst von Meta und wendet seine eigene Datenschutzerklärung an; Anbieter für Nutzer in der EU ist WhatsApp Ireland Ltd. Diese Website enthält nur einen Link, und erst wenn Sie darauf klicken, werden Daten an WhatsApp übertragen.',
          },
          {
            id: 'link',
            text: 'Datenschutzerklärung von WhatsApp',
            href: 'https://www.whatsapp.com/legal/privacy-policy-eea',
          },
        ],
      },
      {
        id: 'local-storage',
        title: '7. Cookies, lokale Speicherung und Schriftarten',
        blocks: [
          {
            id: 'text',
            text: 'Wenn Sie die Sprache umschalten, speichert die Website Ihre Wahl (z. B. „de“) im localStorage Ihres Browsers. Diese Angabe bleibt auf Ihrem Gerät und wird nicht an mich übertragen. Sie können sie jederzeit über die Browsereinstellungen löschen. Rechtsgrundlage ist § 25 Abs. 2 Nr. 2 TDDDG.',
          },
          {
            id: 'no-tracking',
            text: 'Diese Website verwendet keine Cookies, keine Analyse-Tools und kein Tracking. Sie nutzt die Schriftarten Ihres Geräts und lädt keine Schriftarten von Servern Dritter. Die einzige Ausnahme ist das Cloudflare-Turnstile-Skript im Kontaktformular (siehe Abschnitt 5).',
          },
        ],
      },
      {
        id: 'tls',
        title: '8. SSL/TLS-Verschlüsselung',
        blocks: [
          {
            id: 'text',
            text: 'Diese Website nutzt aus Sicherheitsgründen eine SSL/TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie an „https://“ in der Adresszeile Ihres Browsers. Daten, die Sie an mich übermitteln, können so nicht von Dritten mitgelesen werden.',
          },
        ],
      },
      {
        id: 'rights',
        title: '9. Ihre Rechte',
        blocks: [
          {
            id: 'text',
            text: 'Sie haben nach der DSGVO jederzeit folgende Rechte bezüglich Ihrer personenbezogenen Daten:',
          },
          {
            id: 'list',
            items: [
              'Auskunft (Art. 15 DSGVO)',
              'Berichtigung (Art. 16 DSGVO)',
              'Löschung (Art. 17 DSGVO)',
              'Einschränkung der Verarbeitung (Art. 18 DSGVO)',
              'Datenübertragbarkeit (Art. 20 DSGVO)',
              'Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)',
            ],
          },
          {
            id: 'withdraw',
            text: 'Haben Sie in eine Verarbeitung eingewilligt, können Sie diese Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen (Art. 7 Abs. 3 DSGVO). Eine formlose E-Mail an alirusta.dev@gmail.com genügt.',
          },
        ],
      },
      {
        id: 'complaint',
        title: '10. Beschwerderecht bei der Aufsichtsbehörde',
        blocks: [
          {
            id: 'text',
            text: 'Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren (Art. 77 DSGVO). Zuständig ist:',
          },
          {
            id: 'address',
            lines: [
              'Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW)',
              'Kavalleriestraße 2–4',
              '40213 Düsseldorf',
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
