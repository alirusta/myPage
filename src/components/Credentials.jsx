import { GROUPS, credentials } from '../data/credentials.js'
import { useLanguage } from '../hooks/useLanguage.js'
import styles from './Credentials.module.css'

// Body of the credentials page: every certificate, grouped, each with an id
// so the hero badges can link straight to one (/credentials#psm-2).
// Names and issuers are official and stay untranslated; dates follow the
// language. UTC so the day never shifts with the visitor's time zone.
function Credentials() {
  const { lang, content } = useLanguage()
  const { credentialsPage: text } = content
  const formatDate = new Intl.DateTimeFormat(lang, {
    dateStyle: 'long',
    timeZone: 'UTC',
  })

  return (
    <>
      <h1>{text.title}</h1>
      <p className={styles.intro}>{text.intro}</p>
      {GROUPS.map((group) => (
        <section key={group} className={styles.group}>
          <h2>{text.groups[group]}</h2>
          <ul className={styles.list}>
            {credentials
              .filter((item) => item.group === group)
              .map((item) => (
                <li
                  key={item.id}
                  id={item.id}
                  className={styles.entry}
                  data-lit="surface"
                >
                  {item.image && (
                    <img
                      src={item.image}
                      alt=""
                      width="64"
                      height="64"
                      loading="lazy"
                      decoding="async"
                      className={styles.image}
                    />
                  )}
                  <div className={styles.body}>
                    <h3 lang={item.nameLang}>{item.name}</h3>
                    <p className={styles.meta}>
                      {item.issuer}
                      {item.date && (
                        <>
                          {' · '}
                          <time dateTime={item.date}>
                            {formatDate.format(new Date(item.date))}
                          </time>
                        </>
                      )}
                    </p>
                    <a
                      href={item.verifyUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${item.pdf ? text.viewPdf : text.verify}: ${item.name}`}
                    >
                      {item.pdf ? text.viewPdf : text.verify}{' '}
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </>
  )
}

export default Credentials
