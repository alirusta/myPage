import { z } from 'zod'
import { contact } from '../data/content.js'

const t = contact.form.validation

// Validation rules for the contact form, written with zod.
// Same rules as the backend: src/validation/contact.js (myPage-backend)
export const NAME_PATTERN = /^[\p{L}][\p{L}\s'\-.]*$/u

// CR/LF plus the Unicode line separators (U+2028, U+2029) and NEL (U+0085)
const hasLineBreak = (value) => /[\r\n\u0085\u2028\u2029]/.test(value)
// Control characters except \n (line breaks are normalized to \n beforehand)
// eslint-disable-next-line no-control-regex -- same character class as the backend
const CONTROL_CHARS = /[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F-\u009F]/g
// All control characters for header fields (name, subject)
// eslint-disable-next-line no-control-regex -- same character class as the backend
const HEADER_CONTROL_CHARS = /[\u0000-\u001F\u007F-\u009F]/

const name = z
  .string()
  .trim()
  .min(1, t.nameRequired)
  .refine((value) => !hasLineBreak(value), t.nameLines)
  .refine((value) => !HEADER_CONTROL_CHARS.test(value), t.nameChars)
  .min(2, t.nameLength)
  .max(80, t.nameLength)
  .regex(NAME_PATTERN, t.nameChars)

const email = z
  .string()
  .trim()
  .min(1, t.emailRequired)
  .refine((value) => !hasLineBreak(value), t.emailLines)
  .max(254, t.emailLength)
  .pipe(z.email(t.emailInvalid))

const subject = z
  .string()
  .refine((value) => !hasLineBreak(value), t.subjectLines)
  .refine((value) => !HEADER_CONTROL_CHARS.test(value), t.subjectChars)
  .trim()
  .max(120, t.subjectLength)

// The message may contain line breaks, other control characters are removed
const message = z
  .string()
  .transform((value) =>
    value.replace(/\r\n?/g, '\n').replace(CONTROL_CHARS, '').trim(),
  )
  .pipe(z.string().min(10, t.messageShort).max(2000, t.messageLong))

export const contactSchema = z.object({ name, email, subject, message })

export const MESSAGE_MAX = 2000

// First error message per field: { name: '…', email: '…' }
export function validate(values) {
  const result = contactSchema.safeParse(values)
  if (result.success) return { data: result.data, errors: {} }
  const errors = {}
  for (const issue of result.error.issues) {
    const key = issue.path[0]
    if (key && !errors[key]) errors[key] = issue.message
  }
  return { data: null, errors }
}
