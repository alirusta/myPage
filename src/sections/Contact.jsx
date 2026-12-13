import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import ContactForm from '../components/ContactForm.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { useContent } from '../hooks/useLanguage.js'
import { GITHUB_URL, LINKEDIN_URL } from '../data/site.js'
import styles from './Contact.module.css'

// Contact: form, with mail and WhatsApp links below.
function Contact() {
  const { contact } = useContent()
  const mail = `mailto:${contact.email}`
  // encodeURIComponent so spaces and special characters survive in the prefilled text
  const whatsapp = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappText)}`

  return (
    <div className={styles.contact}>
      <div className={styles.intro}>
        <SectionHeading eyebrow={contact.eyebrow}>
          {contact.title}
        </SectionHeading>
        <Reveal as="p" delay={1} depth={1.3} className={styles.text}>
          {contact.text}
        </Reveal>
        <Reveal as="p" delay={2} depth={1.4} className={styles.direct}>
          {contact.form.otherWays}{' '}
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          {' · '}
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </Reveal>
        <Reveal as="p" delay={3} depth={1.5} className={styles.address}>
          {contact.email}
        </Reveal>
      </div>
      <div className={styles.formSide}>
        <Reveal delay={2} depth={1.6}>
          <ContactForm />
        </Reveal>
        <Reveal delay={3} depth={1.9} className={styles.actions}>
          <span className={styles.or}>{contact.form.otherWays}</span>
          <Button href={mail} variant="ghost" data-lit="surface">
            {contact.emailLabel}
          </Button>
          <Button href={whatsapp} variant="ghost" external data-lit="surface">
            {contact.whatsappLabel}
          </Button>
        </Reveal>
      </div>
    </div>
  )
}

export default Contact
