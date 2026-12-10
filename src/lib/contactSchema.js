import { z } from 'zod'
import { FIELD_ERROR as E } from './fieldErrors.js'

// Validation rules for the contact form, written with zod.
// Same rules as the backend: src/validation/contact.js (myPage-backend).
// The messages are error codes, the form turns them into text per language.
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
  // Empty counts as required here, checked before the other rules.
  // The backend trims and then applies min(2), so it answers too_short for "".
  .min(1, E.required)
  .refine((value) => !hasLineBreak(value), E.lineBreaks)
  .refine((value) => !HEADER_CONTROL_CHARS.test(value), E.invalidChars)
  .min(2, E.tooShort)
  .max(80, E.tooLong)
  .regex(NAME_PATTERN, E.invalidChars)

const email = z
  .string()
  .trim()
  // Empty counts as required here, checked before the format.
  // The backend has no such check, so it answers invalid_email for "".
  .min(1, E.required)
  .refine((value) => !hasLineBreak(value), E.lineBreaks)
  .max(254, E.tooLong)
  .pipe(z.email(E.invalidEmail))

const subject = z
  .string()
  .refine((value) => !hasLineBreak(value), E.lineBreaks)
  .refine((value) => !HEADER_CONTROL_CHARS.test(value), E.invalidChars)
  .trim()
  .max(120, E.tooLong)

// The message may contain line breaks, other control characters are removed
const message = z
  .string()
  .transform((value) =>
    value.replace(/\r\n?/g, '\n').replace(CONTROL_CHARS, '').trim(),
  )
  .pipe(
    // Empty counts as required, checked before the minimum length
    z.string().min(1, E.required).min(10, E.tooShort).max(2000, E.tooLong),
  )

export const contactSchema = z.object({ name, email, subject, message })

export const MESSAGE_MAX = 2000

// First error code per field: { name: 'too_short', email: 'invalid_email' }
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
