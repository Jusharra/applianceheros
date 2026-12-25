// Private call dashboard at /call-monitor/. It reads CallFire live and stores nothing.
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto'
import type { Config, Context } from '@netlify/functions'
import { CallFireError, callFireFetch, getInboundCalls, getNumbers } from './callfire'
import { renderPage } from './page'

const DAY = 24 * 60 * 60 * 1000
const MAX_DAYS = 90

const PRIVATE_HEADERS = {
  'Cache-Control': 'private, no-store',
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
}

const sha256 = (value: string) => createHash('sha256').update(value).digest()

/** Any user name works; only the password is checked. */
function isAllowed(req: Request, password: string) {
  const [scheme, encoded] = (req.headers.get('authorization') ?? '').split(' ')
  if (scheme.toLowerCase() !== 'basic' || !encoded) return false
  const decoded = Buffer.from(encoded, 'base64').toString('utf8')
  const given = decoded.slice(decoded.indexOf(':') + 1)
  return timingSafeEqual(sha256(given), sha256(password))
}

const json = (body: object, status = 200) => Response.json(body, { status, headers: PRIVATE_HEADERS })

function explain(error: unknown) {
  if (error instanceof CallFireError) {
    if (error.status === 401 || error.status === 403) {
      return 'CallFire refused the API login. Check CALLFIRE_LOGIN and CALLFIRE_PASSWORD in Netlify, then redeploy.'
    }
    return `CallFire returned an error (${error.status}). Try again in a minute.`
  }
  return 'CallFire could not be reached. Try again in a minute.'
}

export default async (req: Request, context: Context) => {
  const password = Netlify.env.get('CALL_MONITOR_PASSWORD')
  if (!password) {
    return new Response('The call monitor is not set up yet: CALL_MONITOR_PASSWORD is missing in Netlify.', {
      status: 503,
      headers: PRIVATE_HEADERS,
    })
  }
  if (!isAllowed(req, password)) {
    return new Response('Password needed.', {
      status: 401,
      headers: { ...PRIVATE_HEADERS, 'WWW-Authenticate': 'Basic realm="Call monitor", charset="UTF-8"' },
    })
  }

  const url = new URL(req.url)
  const path = url.pathname.replace(/\/$/, '')

  if (path === '/call-monitor') {
    const nonce = randomBytes(16).toString('base64')
    return new Response(renderPage(nonce), {
      headers: {
        ...PRIVATE_HEADERS,
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Security-Policy': `default-src 'none'; style-src 'nonce-${nonce}'; script-src 'nonce-${nonce}'; connect-src 'self'; media-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`,
      },
    })
  }

  const login = Netlify.env.get('CALLFIRE_LOGIN')
  const apiPassword = Netlify.env.get('CALLFIRE_PASSWORD')
  if (!login || !apiPassword) {
    return json({ error: 'CallFire is not connected yet: add CALLFIRE_LOGIN and CALLFIRE_PASSWORD in Netlify, then redeploy.' }, 503)
  }
  const creds = { login, password: apiPassword }

  try {
    if (path === '/call-monitor/data') {
      const days = Math.min(MAX_DAYS, Math.max(1, Number(url.searchParams.get('days')) || 7))
      const now = Date.now()
      const [{ calls, truncated }, numbers] = await Promise.all([
        getInboundCalls(creds, now - days * DAY, now),
        getNumbers(creds),
      ])
      return json({ calls, truncated, numbers, updatedAt: now })
    }

    const recordingId = context.params.recordingId
    if (recordingId && /^\d+$/.test(recordingId)) {
      const range = req.headers.get('range')
      const audio = await callFireFetch(creds, `/calls/recordings/${recordingId}.mp3`, range ? { Range: range } : {})
      const headers = new Headers({ ...PRIVATE_HEADERS, 'Content-Type': 'audio/mpeg' })
      for (const name of ['content-length', 'content-range', 'accept-ranges']) {
        const value = audio.headers.get(name)
        if (value) headers.set(name, value)
      }
      return new Response(audio.body, { status: audio.status, headers })
    }
  } catch (error) {
    console.error('CallFire request failed:', error instanceof Error ? error.message : error)
    return json({ error: explain(error) }, 502)
  }
  return json({ error: 'Not found' }, 404)
}

export const config: Config = {
  path: ['/call-monitor', '/call-monitor/data', '/call-monitor/recordings/:recordingId'],
  method: 'GET',
  // Slows down anyone guessing the password.
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ['ip', 'domain'] },
}
