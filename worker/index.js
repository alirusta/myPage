import { handleContact } from './contact.js'
import { sendMail } from './smtp.js'

// Worker in front of the static site. Only /api/* reaches it
// (assets.run_worker_first), everything else is served as a static asset.
export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url)
    if (pathname === '/api/contact') {
      return handleContact(request, env, sendMail)
    }
    if (pathname.startsWith('/api/')) {
      return new Response(JSON.stringify({ error: 'not_found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      })
    }
    return env.ASSETS.fetch(request)
  },
}
