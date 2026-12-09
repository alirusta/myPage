import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { contact } from '../data/content.js'
import styles from './Contact.module.css'

function Contact() {
  const mail = `mailto:${contact.email}`
  const whatsapp = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappText)}`

  return (
    <div className={styles.contact}>
      <SectionHeading eyebrow={contact.eyebrow}>{contact.title}</SectionHeading>
      <Reveal as="p" delay={1} depth={1.3} className={styles.text}>
        {contact.text}
      </Reveal>
      <Reveal delay={2} depth={1.6} className={styles.actions}>
        <Button href={mail}>{contact.emailLabel}</Button>
        <Button href={whatsapp} variant="ghost" external>
          {contact.whatsappLabel}
        </Button>
      </Reveal>
      <Reveal as="p" delay={3} depth={1.9} className={styles.address}>
        {contact.email}
      </Reveal>
    </div>
  )
}

export default Contact
