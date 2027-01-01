// Builds the plain-text contact mail (headers, RFC 2047 subject, base64 body).
// Separate from smtp.js so it can be tested in Node without cloudflare:sockets.

const encoder = new TextEncoder()
// Base64 of a UTF-8 string (btoa alone breaks on non-Latin-1 characters)
export function base64(text) {
  let binary = ''
  for (const byte of encoder.encode(text)) binary += String.fromCharCode(byte)
  return btoa(binary)
}

// RFC 2047: header values with non-ASCII characters become encoded words
function encodeHeader(value) {
  if (/^[\x20-\x7e]*$/.test(value)) return value
  return `=?UTF-8?B?${base64(value)}?=`
}

// Body as base64, wrapped at 76 characters (RFC 2045)
function base64Lines(text) {
  const data = base64(text)
  return data.match(/.{1,76}/g)?.join('\r\n') ?? ''
}

// Builds the plain-text mail. Callers must pass validated values without
// CR/LF in name, email and subject.
export function buildMessage({
  from,
  to,
  replyTo,
  subject,
  text,
  date = new Date(),
}) {
  const headers = [
    `From: <${from}>`,
    `To: <${to}>`,
    `Reply-To: <${replyTo}>`,
    `Subject: ${encodeHeader(subject)}`,
    `Date: ${date.toUTCString().replace('GMT', '+0000')}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=utf-8',
    'Content-Transfer-Encoding: base64',
  ]
  return headers.join('\r\n') + '\r\n\r\n' + base64Lines(text) + '\r\n'
}
