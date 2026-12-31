// Impressum and privacy policy, German version (the binding one).
// legal.en.js has the same shape and the same ids.
// TEMPLATE: everything in [square brackets] is a placeholder and has to be
// replaced and checked by someone who knows the law before going live.
//
// Shape: page -> sections (h2) -> blocks and subsections (h3) -> blocks.
// Optional `subtitle` (English only): the German term under the heading.
// A block is { id, text } (paragraph), { id, lines } (lines, e.g. an
// address), { id, items } (list) or { id, text, href } (link).

export const legal = {
  // Only shown in translations
  bindingNote: null,
  placeholderNote:
    'Vorlage: Alle Angaben in [eckigen Klammern] sind Platzhalter und werden noch ersetzt.',
  updated: 'Stand: 31.12.2026',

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
        blocks: [{ id: 'email', text: 'E-Mail: ali_rusta@web.de' }],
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
              'E-Mail: ali_rusta@web.de',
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
            title: 'Cloudflare Pages (Frontend)',
            blocks: [
              {
                id: 'text',
                text: 'Die Website wird über Cloudflare Pages ausgeliefert, einen Dienst der [Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA]. Beim Aufruf der Seiten verarbeitet Cloudflare technisch notwendige Daten wie Ihre IP-Adresse, um die Inhalte auszuliefern und die Website vor Angriffen zu schützen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; mein berechtigtes Interesse liegt in einer sicheren und zuverlässigen Bereitstellung der Website. [Grundlage für die Übermittlung in die USA, z. B. EU-US Data Privacy Framework oder Standardvertragsklauseln, ergänzen.]',
              },
            ],
          },
          {
            id: 'backend',
            title: 'Render (Backend)',
            blocks: [
              {
                id: 'text',
                text: 'Der Server, der das Kontaktformular verarbeitet, läuft bei Render, einem Dienst der [Render Services, Inc., Anschrift]. Er verarbeitet nur die Daten, die Sie über das Formular absenden, sowie technisch notwendige Verbindungsdaten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. [Serverstandort und Übermittlungsgrundlage ergänzen.]',
              },
            ],
          },
          {
            id: 'logs',
            title: 'Server-Logfiles',
            blocks: [
              {
                id: 'text',
                text: 'Die Hosting-Anbieter erheben bei jedem Aufruf automatisch Informationen in sogenannten Server-Logfiles, die Ihr Browser übermittelt:',
              },
              {
                id: 'list',
                items: [
                  'IP-Adresse',
                  'Datum und Uhrzeit der Anfrage',
                  'aufgerufene Seite bzw. Datei',
                  'Browsertyp und -version, Betriebssystem',
                  'Referrer-URL',
                ],
              },
              {
                id: 'purpose',
                text: 'Diese Daten dienen dem sicheren Betrieb der Website und werden nicht mit anderen Daten zusammengeführt. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Die Logfiles werden nach [Speicherdauer] gelöscht.',
              },
            ],
          },
        ],
      },
      {
        id: 'contact-form',
        title: '3. Kontaktformular',
        subsections: [
          {
            id: 'data',
            title: 'Welche Daten',
            blocks: [
              {
                id: 'text',
                text: 'Wenn Sie mir über das Kontaktformular schreiben, verarbeite ich die Angaben, die Sie dort machen:',
              },
              {
                id: 'list',
                items: [
                  'Name',
                  'E-Mail-Adresse',
                  'Betreff (freiwillig)',
                  'Nachricht',
                ],
              },
            ],
          },
          {
            id: 'purpose',
            title: 'Zweck und Rechtsgrundlage',
            blocks: [
              {
                id: 'text',
                text: 'Ich nutze die Daten ausschließlich, um Ihre Anfrage zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn Ihre Anfrage mit einem Vertrag oder vorvertraglichen Maßnahmen zusammenhängt, und im Übrigen Art. 6 Abs. 1 lit. f DSGVO; mein berechtigtes Interesse liegt in der Beantwortung von Anfragen.',
              },
            ],
          },
          {
            id: 'processing',
            title: 'Verarbeitung und Versand',
            blocks: [
              {
                id: 'text',
                text: 'Das Formular sendet Ihre Angaben an mein Backend bei Render. Von dort wird die Nachricht über den E-Mail-Dienst Resend ([Resend, Inc., Anschrift]) an mein Postfach zugestellt. [Übermittlungsgrundlage für Resend ergänzen.] Die Daten werden nicht an weitere Dritte weitergegeben.',
              },
            ],
          },
          {
            id: 'retention',
            title: 'Speicherdauer',
            blocks: [
              {
                id: 'text',
                text: 'Ich lösche Ihre Anfrage, sobald sie abschließend bearbeitet ist und keine gesetzlichen Aufbewahrungspflichten entgegenstehen, spätestens nach [Speicherdauer].',
              },
            ],
          },
        ],
      },
      {
        id: 'turnstile',
        title: '4. Spamschutz mit Cloudflare Turnstile',
        blocks: [
          {
            id: 'text',
            text: 'Zum Schutz des Formulars vor Spam und Missbrauch nutze ich Cloudflare Turnstile. Turnstile prüft anhand technischer Merkmale (z. B. IP-Adresse, Browserdaten), ob die Anfrage von einem Menschen stammt, und setzt dafür keine Cookies zu Werbezwecken. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; mein berechtigtes Interesse liegt im Schutz vor automatisierten Anfragen. Weitere Informationen: [Link zur Datenschutzerklärung von Cloudflare].',
          },
        ],
      },
      {
        id: 'whatsapp',
        title: '5. WhatsApp-Link',
        blocks: [
          {
            id: 'text',
            text: 'Auf der Seite gibt es einen Link zu WhatsApp, einem Dienst der Meta Platforms Ireland Ltd. Es handelt sich um einen einfachen externen Link: Solange Sie ihn nicht anklicken, werden keine Daten an WhatsApp oder Meta übertragen. Erst beim Klick öffnet sich WhatsApp, und es gelten die Datenschutzbestimmungen von Meta.',
          },
        ],
      },
      {
        id: 'local-storage',
        title: '6. Lokale Speicherung der Sprache',
        blocks: [
          {
            id: 'text',
            text: 'Wenn Sie die Sprache umschalten, speichert die Website Ihre Wahl (z. B. „de“) im localStorage Ihres Browsers. Diese Angabe bleibt auf Ihrem Gerät und wird nicht an mich übertragen. Sie können sie jederzeit über die Browsereinstellungen löschen. Rechtsgrundlage ist § 25 Abs. 2 Nr. 2 TDDDG.',
          },
          {
            id: 'no-tracking',
            text: 'Darüber hinaus verwendet diese Website keine Cookies, kein Tracking und keine Analyse-Tools.',
          },
        ],
      },
      {
        id: 'tls',
        title: '7. SSL/TLS-Verschlüsselung',
        blocks: [
          {
            id: 'text',
            text: 'Diese Website nutzt aus Sicherheitsgründen eine SSL/TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie an „https://“ in der Adresszeile Ihres Browsers. Daten, die Sie an mich übermitteln, können so nicht von Dritten mitgelesen werden.',
          },
        ],
      },
      {
        id: 'rights',
        title: '8. Ihre Rechte',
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
            text: 'Haben Sie in eine Verarbeitung eingewilligt, können Sie diese Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen (Art. 7 Abs. 3 DSGVO). Eine formlose E-Mail an ali_rusta@web.de genügt.',
          },
        ],
      },
      {
        id: 'complaint',
        title: '9. Beschwerderecht bei der Aufsichtsbehörde',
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
