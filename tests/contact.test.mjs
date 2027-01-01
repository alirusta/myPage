// Tests for the contact Worker. SMTP and Turnstile are mocked.
import { test, beforeEach, afterEach } from 'node:test'
import assert from 'node:assert/strict'
import { handleContact } from '../worker/contact.js'
import { buildMessage } from '../worker/message.js'

const ORIGIN = 'https://mypage.alirusta.workers.dev'
const valid = {
  name: "Jörg-Peter O'Neil",
  email: 'joerg@example.com',
  subject: 'Hello',
  message: 'Hi Ali, I would like to talk about a project.',
  website: '',
  turnstileToken: 'token',
}

let sent
let turnstileSuccess
const realFetch = globalThis.fetch

beforeEach(() => {
  sent = []
  turnstileSuccess = true
  globalThis.fetch = async () =>
    new Response(JSON.stringify({ success: turnstileSuccess }))
})
afterEach(() => {
  globalThis.fetch = realFetch
})

const sendMail = async (mail) => {
  sent.push(mail)
}

function post(body, headers = {}) {
  return new Request(ORIGIN + '/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Origin: ORIGIN,
      'CF-Connecting-IP': '203.0.113.' + Math.floor(Math.random() * 250),
      ...headers,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
}

const env = () => ({
  TURNSTILE_SECRET: 'secret',
  SMTP_USER: 'alirusta.dev@gmail.com',
  SMTP_PASS: 'pw',
})

async function call(body, headers, e = env()) {
  const res = await handleContact(post(body, headers), e, sendMail)
  return { status: res.status, body: await res.json() }
}

test('valid message is sent with reply-to and subject', async () => {
  const r = await call(valid)
  assert.equal(r.status, 202)
  assert.deepEqual(r.body, { status: 'sent' })
  assert.equal(sent.length, 1)
  assert.equal(sent[0].replyTo, 'joerg@example.com')
  assert.equal(sent[0].subject, "myPage contact: Jörg-Peter O'Neil")
  assert.equal(sent[0].to, 'alirusta.dev@gmail.com')
  assert.match(sent[0].text, /Subject: Hello/)
})

test('invalid fields return codes', async () => {
  const r = await call({ ...valid, name: 'A', email: 'nope', message: 'short' })
  assert.equal(r.status, 400)
  assert.equal(r.body.error, 'validation')
  assert.deepEqual(r.body.fields, {
    name: 'too_short',
    email: 'invalid_email',
    message: 'too_short',
  })
  assert.equal(sent.length, 0)
})

test('CRLF in header fields is rejected', async () => {
  for (const patch of [
    { name: 'Bob\r\nBcc: x@example.com' },
    { email: 'a@example.com\r\nBcc: x@example.com' },
    { subject: 'Hi\nBcc: x@example.com' },
  ]) {
    const r = await call({ ...valid, ...patch })
    assert.equal(r.status, 400)
    assert.equal(r.body.error, 'validation')
    const code = Object.values(r.body.fields)[0]
    assert.ok(['line_breaks', 'invalid_chars'].includes(code), code)
  }
  assert.equal(sent.length, 0)
})

test('honeypot returns success without sending', async () => {
  const r = await call({ ...valid, website: 'http://spam.example' })
  assert.equal(r.status, 202)
  assert.deepEqual(r.body, { status: 'sent' })
  assert.equal(sent.length, 0)
})

test('foreign or missing origin is rejected', async () => {
  const r = await call(valid, { Origin: 'https://evil.example' })
  assert.equal(r.status, 403)
  assert.deepEqual(r.body, { error: 'forbidden_origin' })
  const req = post(valid)
  req.headers.delete('Origin')
  assert.equal((await handleContact(req, env(), sendMail)).status, 403)
  assert.equal(sent.length, 0)
})

test('localhost origin is allowed for dev', async () => {
  const r = await call(valid, { Origin: 'http://localhost:5173' })
  assert.equal(r.status, 202)
})

test('failed captcha is rejected', async () => {
  turnstileSuccess = false
  const r = await call(valid)
  assert.equal(r.status, 400)
  assert.deepEqual(r.body, { error: 'captcha' })
  turnstileSuccess = true
  const missing = await call({ ...valid, turnstileToken: undefined })
  assert.equal(missing.body.error, 'captcha')
  const noSecret = await call(valid, {}, { ...env(), TURNSTILE_SECRET: '' })
  assert.equal(noSecret.body.error, 'captcha')
  assert.equal(sent.length, 0)
})

test('rate limit answers 429', async () => {
  let calls = 0
  const e = {
    ...env(),
    CONTACT_RATE_LIMITER: {
      limit: async () => ({ success: ++calls <= 5 }),
    },
  }
  for (let i = 0; i < 5; i++)
    assert.equal((await call(valid, {}, e)).status, 202)
  const r = await call(valid, {}, e)
  assert.equal(r.status, 429)
  assert.deepEqual(r.body, { error: 'rate_limited' })
})

test('fallback rate limit without binding', async () => {
  const headers = { 'CF-Connecting-IP': '198.51.100.7' }
  for (let i = 0; i < 5; i++)
    assert.equal((await call(valid, headers)).status, 202)
  assert.equal((await call(valid, headers)).status, 429)
})

test('mail failure returns 502 without details', async () => {
  const failing = async () => {
    throw new Error('535 authentication failed for user')
  }
  const res = await handleContact(post(valid), env(), failing)
  assert.equal(res.status, 502)
  assert.deepEqual(await res.json(), { error: 'mail_failed' })
  const noCreds = await call(valid, {}, { ...env(), SMTP_PASS: '' })
  assert.equal(noCreds.status, 502)
})

test('oversized or broken body', async () => {
  const big = await call({ ...valid, message: 'x'.repeat(11000) })
  assert.equal(big.status, 413)
  const broken = await call('{nope')
  assert.equal(broken.status, 400)
  assert.equal(broken.body.error, 'bad_request')
})

test('mail headers encode non-ASCII names and keep ASCII plain', () => {
  const mail = buildMessage({
    from: 'alirusta.dev@gmail.com',
    to: 'alirusta.dev@gmail.com',
    replyTo: 'joerg@example.com',
    subject: 'myPage contact: Jörg',
    text: 'Hallo\nWelt',
    date: new Date('2026-12-31T12:00:00Z'),
  })
  const encoded = Buffer.from('myPage contact: Jörg', 'utf8').toString('base64')
  assert.ok(mail.includes('Subject: =?UTF-8?B?' + encoded + '?='))
  assert.ok(mail.includes('Reply-To: <joerg@example.com>'))
  const body = mail.split('\r\n\r\n')[1].replace(/\r\n/g, '')
  assert.equal(Buffer.from(body, 'base64').toString('utf8'), 'Hallo\nWelt')
  const ascii = buildMessage({
    from: 'a@b.de',
    to: 'a@b.de',
    replyTo: 'c@d.de',
    subject: 'myPage contact: Bob',
    text: 'x',
  })
  assert.ok(ascii.includes('Subject: myPage contact: Bob'))
})
