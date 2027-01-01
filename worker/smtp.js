import { connect } from 'cloudflare:sockets'
import { base64, buildMessage } from './message.js'
const encoder = new TextEncoder()
const decoder = new TextDecoder()

// Minimal SMTP client for smtp.gmail.com on port 465 (implicit TLS).
// Port 465 is used because Workers block port 25, and implicit TLS avoids the
// STARTTLS upgrade step. Only what sending one mail needs: EHLO, AUTH,
// MAIL FROM, RCPT TO, DATA, QUIT.

const HOST = 'smtp.gmail.com'
const PORT = 465
const TIMEOUT_MS = 15000

// Reads SMTP replies (possibly multi-line: "250-" continues, "250 " ends)
function createReader(readable) {
  const reader = readable.getReader()
  let buffer = ''
  return {
    async reply() {
      for (;;) {
        const lines = buffer.split('\r\n')
        for (let i = 0; i < lines.length - 1; i++) {
          if (/^\d{3} /.test(lines[i])) {
            const code = Number(lines[i].slice(0, 3))
            buffer = lines.slice(i + 1).join('\r\n')
            return code
          }
        }
        const { value, done } = await reader.read()
        if (done) throw new Error('smtp_closed')
        buffer += decoder.decode(value, { stream: true })
      }
    },
    release() {
      reader.releaseLock()
    },
  }
}

function withTimeout(promise) {
  let timer
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('smtp_timeout')), TIMEOUT_MS)
  })
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer))
}

// Sends one mail. Throws on any failure; the error text stays server-side.
export async function sendMail({ user, pass, to, replyTo, subject, text }) {
  const socket = connect(
    { hostname: HOST, port: PORT },
    { secureTransport: 'on', allowHalfOpen: false },
  )
  const writer = socket.writable.getWriter()
  const replies = createReader(socket.readable)

  const write = (line) => writer.write(encoder.encode(line + '\r\n'))
  const expect = async (code) => {
    const got = await replies.reply()
    if (got !== code) throw new Error(`smtp_unexpected_${got}`)
  }

  try {
    await withTimeout(
      (async () => {
        await expect(220)
        await write('EHLO mypage.alirusta.workers.dev')
        await expect(250)
        await write('AUTH LOGIN')
        await expect(334)
        await write(base64(user))
        await expect(334)
        await write(base64(pass))
        await expect(235)
        await write(`MAIL FROM:<${user}>`)
        await expect(250)
        await write(`RCPT TO:<${to}>`)
        await expect(250)
        await write('DATA')
        await expect(354)
        // Base64 bodies never start a line with ".", so no dot-stuffing needed
        await writer.write(
          encoder.encode(
            buildMessage({ from: user, to, replyTo, subject, text }) + '.\r\n',
          ),
        )
        await expect(250)
        await write('QUIT')
      })(),
    )
  } finally {
    replies.release()
    writer.releaseLock()
    await socket.close().catch(() => {})
  }
}
