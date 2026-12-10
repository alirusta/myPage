const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

const KNOWN_FIELDS = ['name', 'email', 'subject', 'message']

const firstMessage = (value) => {
  if (Array.isArray(value)) return firstMessage(value[0])
  if (typeof value === 'string') return value
  if (value && typeof value.message === 'string') return value.message
  return ''
}

// 400-Antwort des Backends. Angenommene Formen:
//   { errors: { name: 'Text' } }  oder  { errors: { name: ['Text'] } }
//   { fieldErrors: { name: ['Text'] } }  (zod flatten)
//   { errors: [{ field|path, message }] }
function readFieldErrors(body) {
  const source = body?.fieldErrors ?? body?.errors ?? body?.error?.fieldErrors
  const result = {}
  if (!source || typeof source !== 'object') return result

  if (Array.isArray(source)) {
    for (const item of source) {
      const key = Array.isArray(item?.path)
        ? item.path[0]
        : (item?.field ?? item?.path)
      const message = firstMessage(item)
      if (KNOWN_FIELDS.includes(key) && message && !result[key]) {
        result[key] = message
      }
    }
    return result
  }

  for (const key of KNOWN_FIELDS) {
    const message = firstMessage(source[key])
    if (message) result[key] = message
  }
  return result
}

// Rückgabe: { type: 'success' | 'invalid' | 'rate-limit' | 'error', fieldErrors? }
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
  if (response.status === 400) {
    const data = await response.json().catch(() => null)
    const fieldErrors = readFieldErrors(data)
    if (Object.keys(fieldErrors).length > 0) {
      return { type: 'invalid', fieldErrors }
    }
  }
  return { type: 'error' }
}
