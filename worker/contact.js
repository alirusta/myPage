import { contactSchema } from '../src/lib/contactSchema.js'

// POST /api/contact: checks the request and mails the message to Ali via web.de.
// Replies use stable codes, never sentences, because the site is bilingual.

const MAX_BODY_BYTES = 10 * 1024
const MAIL_TO = 'ali_rusta@web.de'
// Fallback limit when the rate limit binding is missing (per isolate only)
const FALLBACK_LIMIT = 5
const FALLBACK_WINDOW_MS = 60_000
const fallbackHits = new Map()

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  })

// Same origin as the request, or localhost for local dev (Vite on another port)
function originAllowed(request) {
  const origin = request.headers.get('Origin')
  if (!origin) return false
  if (origin === new URL(request.url).origin) return true
  try {
    const { hostname, protocol } = new URL(origin)
    return (
      (protocol === 'http:' || protocol === 'https:') &&
      (hostname === 'localhost' || hostname === '127.0.0.1')
    )
  } catch {
    return false
  }
}

async function rateLimited(env, ip) {
  if (env.CONTACT_RATE_LIMITER) {
    const { success } = await env.CONTACT_RATE_LIMITER.limit({ key: ip })
    return !success
  }
  const now = Date.now()
  const hits = (fallbackHits.get(ip) ?? []).filter(
    (t) => now - t < FALLBACK_WINDOW_MS,
  )
  hits.push(now)
  fallbackHits.set(ip, hits)
  // Keep the map from growing without bound
  if (fallbackHits.size > 1000) {
    for (const [key, times] of fallbackHits) {
      if (now - times[times.length - 1] >= FALLBACK_WINDOW_MS)
        fallbackHits.delete(key)
    }
  }
  return hits.length > FALLBACK_LIMIT
}

// Reads the body with a size cap, also when Content-Length is missing
async function readBody(request) {
  const length = Number(request.headers.get('Content-Length'))
  if (length > MAX_BODY_BYTES) return null
  const reader = request.body?.getReader()
  if (!reader) return ''
  const chunks = []
  let size = 0
  for (;;) {
    const { value, done } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > MAX_BODY_BYTES) {
      await reader.cancel()
      return null
    }
    chunks.push(value)
  }
  const bytes = new Uint8Array(size)
  let offset = 0
  for (const chunk of chunks) {
    bytes.set(chunk, offset)
    offset += chunk.byteLength
  }
  return new TextDecoder().decode(bytes)
}

// Turnstile check. Fails closed: a missing secret or a failed request rejects.
async function turnstileOk(secret, token, ip) {
  if (!secret || typeof token !== 'string' || !token) return false
  try {
    const response = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        body: new URLSearchParams({ secret, response: token, remoteip: ip }),
      },
    )
    const data = await response.json()
    return data?.success === true
  } catch (error) {
    console.error('Turnstile check failed:', error?.message)
    return false
  }
}

// First error code per field, same shape as the old backend
function fieldErrors(issues) {
  const fields = {}
  for (const issue of issues) {
    const key = issue.path[0] ?? '_'
    if (!fields[key]) fields[key] = issue.message
  }
  return fields
}

export async function handleContact(request, env, sendMail) {
  if (request.method !== 'POST')
    return json(405, { error: 'method_not_allowed' })
  if (!originAllowed(request)) return json(403, { error: 'forbidden_origin' })

  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown'
  if (await rateLimited(env, ip)) return json(429, { error: 'rate_limited' })

  if (!request.headers.get('Content-Type')?.includes('application/json')) {
    return json(415, { error: 'unsupported_media_type' })
  }
  const raw = await readBody(request)
  if (raw === null) return json(413, { error: 'too_large' })

  let body
  try {
    body = JSON.parse(raw)
  } catch {
    return json(400, { error: 'bad_request' })
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return json(400, { error: 'validation', fields: { _: 'invalid_request' } })
  }

  // Honeypot: bots fill the hidden field. Answer like a real success.
  if (body.website) return json(202, { status: 'sent' })

  const result = contactSchema.safeParse({
    name: body.name,
    email: body.email,
    subject: body.subject ?? '',
    message: body.message,
  })
  if (!result.success) {
    return json(400, {
      error: 'validation',
      fields: fieldErrors(result.error.issues),
    })
  }

  if (!(await turnstileOk(env.TURNSTILE_SECRET, body.turnstileToken, ip))) {
    return json(400, { error: 'captcha' })
  }

  const { name, email, subject, message } = result.data
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject || '-'}`,
    '',
    message,
  ].join('\n')

  try {
    if (!env.WEBDE_SMTP_USER || !env.WEBDE_SMTP_PASS) {
      throw new Error('smtp_credentials_missing')
    }
    await sendMail({
      user: env.WEBDE_SMTP_USER,
      pass: env.WEBDE_SMTP_PASS,
      to: MAIL_TO,
      replyTo: email,
      subject: `myPage contact: ${name}`,
      text,
    })
  } catch (error) {
    console.error('Contact mail failed:', error?.message)
    return json(502, { error: 'mail_failed' })
  }
  return json(202, { status: 'sent' })
}
