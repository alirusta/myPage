import { lazy, Suspense } from 'react'
import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { useContent } from '../hooks/useLanguage.js'
import SocialLinks from '../components/SocialLinks.jsx'
import { contactForm } from '../data/site.js'
import styles from './Contact.module.css'

// Load the form only when it's enabled
const ContactForm = contactForm
  ? lazy(() => import('../components/ContactForm.jsx'))
  : null

// Contact: mail, WhatsApp, LinkedIn and GitHub, plus the optional form.
function Contact() {
  const { contact } = useContent()
  const mail = `mailto:${contact.email}`
  // encodeURIComponent so spaces and special characters survive in the prefilled text
  const whatsapp = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappText)}`

  return (
    <div
      className={
        contactForm ? styles.contact : styles.contact + ' ' + styles.direct
      }
    >
      <div className={styles.intro}>
        <SectionHeading>{contact.title}</SectionHeading>
        <Reveal as="p" delay={1} depth={1.3} className={styles.text}>
          {contact.text}
        </Reveal>
        <Reveal as="p" delay={3} depth={1.5} className={styles.address}>
          {contact.email}
        </Reveal>
      </div>
      <div className={styles.formSide}>
        {ContactForm && (
          <Reveal delay={2} depth={1.6}>
            <Suspense fallback={null}>
              <ContactForm />
            </Suspense>
          </Reveal>
        )}
        <Reveal delay={3} depth={1.9} className={styles.actions}>
          {contactForm && (
            <span className={styles.or}>{contact.form.otherWays}</span>
          )}
          <Button href={mail} variant="ghost" data-lit="surface">
            {contact.emailLabel}
          </Button>
          <Button href={whatsapp} variant="ghost" external data-lit="surface">
            {contact.whatsappLabel}
          </Button>
          <span className={styles.socials}>
            <SocialLinks />
          </span>
        </Reveal>
      </div>
    </div>
  )
}

export default Contact
