// Sends the contact form to the backend and turns the response
// into a simple status the form can display.
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

const KNOWN_FIELDS = ['name', 'email', 'subject', 'message']

// 400 validation from the backend: { error: 'validation', fields: { field: 'text' } }
function readFieldErrors(body) {
  const source = body?.fields
  const result = {}
  if (!source || typeof source !== 'object') return result
  for (const key of KNOWN_FIELDS) {
    if (typeof source[key] === 'string' && source[key])
      result[key] = source[key]
  }
  return result
}

// Returns: { type: 'success' | 'invalid' | 'captcha' | 'too-large' |
//            'rate-limit' | 'mail-failed' | 'error', fieldErrors? }
export async function sendContact(payload) {
  const body = { ...payload }
  // Leave out empty optional fields
  if (!body.subject) delete body.subject
  if (!body.turnstileToken) delete body.turnstileToken

  let response
  try {
    response = await fetch(`${API_URL}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
  } catch {
    return { type: 'error' }
  }

  // Any 2xx counts, the backend replies with 202
  if (response.ok) return { type: 'success' }
  if (response.status === 429) return { type: 'rate-limit' }
  if (response.status === 413) return { type: 'too-large' }
  if (response.status === 502) return { type: 'mail-failed' }
  if (response.status === 400) {
    const data = await response.json().catch(() => null)
    if (data?.error === 'captcha') return { type: 'captcha' }
    const fieldErrors = readFieldErrors(data)
    if (data?.error === 'validation' && Object.keys(fieldErrors).length > 0) {
      return { type: 'invalid', fieldErrors }
    }
  }
  // Everything else, including bad_request and 415: generic error message
  return { type: 'error' }
}
