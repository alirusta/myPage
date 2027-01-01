import { lazy, Suspense, useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { MESSAGE_MAX, validate } from '../lib/contactSchema.js'
import { fieldErrorText } from '../lib/fieldErrors.js'
import { sendContact } from '../lib/sendContact.js'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery.js'
import { useLanguage } from '../hooks/useLanguage.js'
import { useHorizontal } from './layoutContext.js'
import styles from './ContactForm.module.css'

// Contact form: validates the input with zod and sends it to the backend.

const TURNSTILE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY

// Only load when a site key is set, and only once the form is near the viewport
// (see nearForm below), so the Turnstile script isn't fetched on page load
const Turnstile = TURNSTILE_KEY
  ? lazy(() =>
      import('@marsidev/react-turnstile').then((m) => ({
        default: m.Turnstile,
      })),
    )
  : null
const EMPTY = { name: '', email: '', subject: '', message: '' }
const FIELD_ORDER = ['name', 'email', 'subject', 'message']

// Error text below a field, fades in and out softly. Keyed by the error code
// (not the text), so a language switch changes the text without a new fade.
function FieldError({ id, code, children, reduced }) {
  return (
    <div className={styles.errorSlot}>
      <AnimatePresence initial={false}>
        {children && (
          <motion.p
            key={code}
            id={id}
            className={styles.error}
            initial={reduced ? false : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {children}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

function ContactForm() {
  const uid = useId()
  const { lang, content } = useLanguage()
  const text = content.contact.form
  const reduced = usePrefersReducedMotion()
  const horizontal = useHorizontal()
  const formRef = useRef(null)
  // Turns true when the form comes within 300px of the viewport, then stays true
  const [nearForm, setNearForm] = useState(false)
  useEffect(() => {
    const el = formRef.current
    if (!Turnstile || !el) return
    if (!('IntersectionObserver' in window)) {
      setNearForm(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNearForm(true)
          observer.disconnect()
        }
      },
      { rootMargin: '300px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  // Locks immediately, even if React hasn't re-rendered the state yet.
  // disabled on the button only kicks in after the render, so a double click
  // or pressing Enter twice would otherwise get through twice
  const sendingRef = useRef(false)
  const turnstileRef = useRef(null)
  // The token is tied to the language the widget was rendered in: switching
  // language re-renders the widget, which invalidates the old token
  const [turnstileState, setTurnstileState] = useState({ token: '', lang })
  const turnstileToken =
    turnstileState.lang === lang ? turnstileState.token : ''
  const setTurnstileToken = (token) => setTurnstileState({ token, lang })
  // The hidden widget still takes up width, so it stays out of the flow until
  // Cloudflare actually shows it
  const [challenge, setChallenge] = useState({ lang, visible: false })
  const turnstileVisible = challenge.lang === lang && challenge.visible
  const setTurnstileVisible = (visible) => setChallenge({ lang, visible })
  if (challenge.lang !== lang) setChallenge({ lang, visible: false })
  // Keep the same size for the lifetime of the form so resizing doesn't reset it
  const [turnstileSize] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(max-width: 359px)').matches
      ? 'compact'
      : 'normal',
  )
  const [values, setValues] = useState(EMPTY)
  const [honeypot, setHoneypot] = useState('')
  const [errors, setErrors] = useState({})
  // idle | sending | success | error | rate-limit
  const [status, setStatus] = useState('idle')
  // Key into the form texts (e.g. 'errorCheck'), not the text itself, so the
  // message follows a language switch
  const [formError, setFormError] = useState('')

  const fieldId = (name) => `${uid}-${name}`
  const errorId = (name) => `${uid}-${name}-error`
  // errors hold codes (or an old backend message), shown in the current language
  const errorText = (name) => fieldErrorText(text, name, errors[name])

  const setFieldError = (name, message) =>
    setErrors((prev) => {
      const next = { ...prev }
      if (message) next[name] = message
      else delete next[name]
      return next
    })

  const handleChange = (event) => {
    const { name, value } = event.target
    const next = { ...values, [name]: value }
    setValues(next)
    if (status === 'success') setStatus('idle')
    // Update errors that are already shown as the user types
    if (errors[name]) setFieldError(name, validate(next).errors[name])
  }

  const handleBlur = (event) => {
    const { name } = event.target
    if (!(name in EMPTY)) return
    // Blur adds client errors but never removes one. A server-only error (e.g.
    // subject checked before trim) would otherwise vanish when focus moves to
    // the language toggle. Typing in the field re-checks it via handleChange.
    const clientError = validate(values).errors[name]
    if (clientError) setFieldError(name, clientError)
  }

  // preventScroll: otherwise the browser would scroll the field into view itself
  // and, in horizontal mode, shift the track or the sticky stage.
  // In vertical mode we center it ourselves afterwards
  const focusField = (name) => {
    const el = formRef.current?.elements[name]
    if (!el) return
    el.focus({ preventScroll: true })
    if (!horizontal) {
      el.scrollIntoView({
        block: 'center',
        behavior: reduced ? 'auto' : 'smooth',
      })
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (sendingRef.current) return

    const result = validate(values)
    if (result.data === null) {
      setErrors(result.errors)
      setFormError('errorCheck')
      setStatus('error')
      focusField(FIELD_ORDER.find((name) => result.errors[name]))
      return
    }

    if (TURNSTILE_KEY && !turnstileToken) {
      setFormError('errorTurnstile')
      setStatus('error')
      return
    }

    setErrors({})
    setFormError('')
    sendingRef.current = true
    setStatus('sending')

    let outcome
    try {
      outcome = await sendContact({
        ...result.data,
        website: honeypot,
        turnstileToken,
      })
    } finally {
      sendingRef.current = false
    }

    // The token is only valid once
    if (TURNSTILE_KEY) {
      turnstileRef.current?.reset()
      setTurnstileToken('')
    }

    if (outcome.type === 'success') {
      setValues(EMPTY)
      setHoneypot('')
      setStatus('success')
    } else if (outcome.type === 'invalid') {
      // 400 validation: show the backend's field messages directly on the fields
      setErrors(outcome.fieldErrors)
      setFormError('errorCheck')
      setStatus('error')
      focusField(FIELD_ORDER.find((name) => outcome.fieldErrors[name]))
    } else {
      const messages = {
        'rate-limit': 'errorTooMany',
        'too-large': 'errorTooLarge',
        'mail-failed': 'errorMailFailed',
        captcha: 'errorCaptcha',
      }
      setFormError(messages[outcome.type] ?? 'errorGeneric')
      setStatus(outcome.type === 'rate-limit' ? 'rate-limit' : 'error')
    }
  }

  const sending = status === 'sending'

  const fieldProps = (name) => ({
    id: fieldId(name),
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? errorId(name) : undefined,
    'data-lit': 'inset',
  })

  const label = (name, extra) => (
    <label htmlFor={fieldId(name)} className={styles.label}>
      {text.fields[name].label}
      {extra}
    </label>
  )

  return (
    // noValidate: turns off the browser's own validation bubbles,
    // we validate ourselves with zod
    <form
      ref={formRef}
      className={styles.form}
      data-lit="surface"
      onSubmit={handleSubmit}
      noValidate
      aria-label={text.title}
    >
      <div className={styles.row}>
        <div className={styles.field}>
          {label('name')}
          <input
            {...fieldProps('name')}
            type="text"
            autoComplete={text.fields.name.autoComplete}
          />
          <FieldError id={errorId('name')} code={errors.name} reduced={reduced}>
            {errorText('name')}
          </FieldError>
        </div>
        <div className={styles.field}>
          {label('email')}
          <input
            {...fieldProps('email')}
            type="email"
            inputMode="email"
            autoComplete={text.fields.email.autoComplete}
          />
          <FieldError
            id={errorId('email')}
            code={errors.email}
            reduced={reduced}
          >
            {errorText('email')}
          </FieldError>
        </div>
      </div>

      <div className={styles.field}>
        {label('subject')}
        <input {...fieldProps('subject')} type="text" autoComplete="off" />
        <FieldError
          id={errorId('subject')}
          code={errors.subject}
          reduced={reduced}
        >
          {errorText('subject')}
        </FieldError>
      </div>

      <div className={styles.field}>
        {label(
          'message',
          <span
            className={`${styles.counter} ${
              values.message.length > MESSAGE_MAX ? styles.counterOver : ''
            }`}
            aria-hidden="true"
          >
            {values.message.length} / {MESSAGE_MAX}
          </span>,
        )}
        {/* data-lenis-prevent: the wheel scrolls inside long text, not the page */}
        <textarea {...fieldProps('message')} rows={3} data-lenis-prevent />
        <FieldError
          id={errorId('message')}
          code={errors.message}
          reduced={reduced}
        >
          {errorText('message')}
        </FieldError>
      </div>

      {/* Honeypot: invisible to people, bots fill it in */}
      <div className={styles.trap} aria-hidden="true">
        <label>
          {text.honeypotLabel}
          <input
            type="text"
            name="website"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      <div className={styles.footer}>
        <button
          type="submit"
          className={styles.submit}
          data-lit="rim"
          disabled={sending}
        >
          {sending ? text.sending : text.submit}
        </button>
        {Turnstile && (
          <div
            className={styles.turnstile}
            data-size={turnstileSize}
            data-visible={turnstileVisible || undefined}
          >
            {nearForm && (
              <Suspense fallback={null}>
                <Turnstile
                  ref={turnstileRef}
                  siteKey={TURNSTILE_KEY}
                  // language: the widget renders again when the language changes
                  options={{
                    appearance: 'interaction-only',
                    theme: 'dark',
                    size: turnstileSize,
                    language: lang,
                  }}
                  // Keep the hidden widget out of the row until interaction is needed
                  onBeforeInteractive={() => setTurnstileVisible(true)}
                  onAfterInteractive={() => setTurnstileVisible(false)}
                  onSuccess={(token) => {
                    setTurnstileToken(token)
                    setFormError((prev) =>
                      prev === 'errorTurnstile' ? '' : prev,
                    )
                  }}
                  onExpire={() => setTurnstileToken('')}
                  onError={() => setTurnstileToken('')}
                />
              </Suspense>
            )}
          </div>
        )}
        <div className={styles.status} data-reserve={text.errorTurnstile}>
          {status === 'success' && (
            <p role="status" className={styles.success}>
              {text.success}
            </p>
          )}
          {(status === 'error' || status === 'rate-limit') && formError && (
            <p role="alert" className={styles.formError}>
              {text[formError]}
            </p>
          )}
        </div>
      </div>
    </form>
  )
}

export default ContactForm
