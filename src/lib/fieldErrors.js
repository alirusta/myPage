// Field error codes, shared by the zod schema and the backend's 400 response
// ({ error: 'validation', fields: { <field>: <code> } }, one code per field).
// The list is the "Field error codes" table in docs/api.md of myPage-backend.
// The texts for the codes live in content.en.js / content.de.js (form.fieldErrors).
// This file is the only place in the frontend that knows the codes.
export const FIELD_ERROR = {
  // Missing or not a string. The form always sends strings, so only the backend sends it.
  required: 'required',
  tooShort: 'too_short',
  tooLong: 'too_long',
  invalidChars: 'invalid_chars',
  invalidEmail: 'invalid_email',
  lineBreaks: 'line_breaks',
  // subject that isn't a string
  invalidType: 'invalid_type',
  // Body isn't an object, comes under the key "_", which the form doesn't show
  invalidRequest: 'invalid_request',
}

const KNOWN_CODES = Object.values(FIELD_ERROR)

// Turns a code (or an old backend message) into text for the current language.
// - code with a text for this field: that text
// - known or unknown code without a text: generic message
// - anything else (e.g. an old German sentence from the backend): shown as is
export function fieldErrorText(form, field, value) {
  if (!value) return ''
  const text = form.fieldErrors[field]?.[value]
  if (text) return text
  if (KNOWN_CODES.includes(value) || /^[a-z_]+$/.test(value)) {
    return form.fieldErrorGeneric
  }
  return value
}
