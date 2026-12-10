const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

const KNOWN_FIELDS = ['name', 'email', 'subject', 'message']

// 400 validation vom Backend: { error: 'validation', fields: { feld: 'Text' } }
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

// Rückgabe: { type: 'success' | 'invalid' | 'captcha' | 'too-large' |
//             'rate-limit' | 'mail-failed' | 'error', fieldErrors? }
export async function sendContact(payload) {
  const body = { ...payload }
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
  return { type: 'error' }
}
