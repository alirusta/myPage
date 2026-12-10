import { z } from 'zod'
import { contact } from '../data/content.js'

const t = contact.form.validation

// Regeln wie im Backend (POST /api/contact)
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, t.nameRequired)
    .min(2, t.nameLength)
    .max(80, t.nameLength)
    .regex(/^[\p{L}][\p{L}\s'\-.]*$/u, t.nameChars),
  email: z
    .string()
    .trim()
    .min(1, t.emailRequired)
    .max(254, t.emailLength)
    .pipe(z.email(t.emailInvalid)),
  subject: z
    .string()
    .regex(/^[^\r\n]*$/, t.subjectLines)
    .trim()
    .max(120, t.subjectLength),
  message: z.string().trim().min(10, t.messageShort).max(2000, t.messageLong),
})

export const MESSAGE_MAX = 2000

// Erste Fehlermeldung pro Feld: { name: '…', email: '…' }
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
