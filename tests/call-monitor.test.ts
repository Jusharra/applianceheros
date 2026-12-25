// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { Context } from '@netlify/functions'
import handler from '../netlify/functions/call-monitor/index.mts'
import { toMonitorCall } from '../netlify/functions/call-monitor/callfire'

let env: Record<string, string>
const api = vi.fn<(url: string, init: RequestInit) => Promise<Response>>()

beforeEach(() => {
  env = { CALL_MONITOR_PASSWORD: 'open:sesame', CALLFIRE_LOGIN: 'user', CALLFIRE_PASSWORD: 'secret' }
  vi.stubGlobal('Netlify', { env: { get: (key: string) => env[key] } })
  vi.stubGlobal('fetch', api)
  vi.spyOn(console, 'error').mockImplementation(() => {})
})
afterEach(() => {
  api.mockReset()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

function open(path: string, password: string | null = 'open:sesame', params = {}, headers = {}) {
  const auth: Record<string, string> = password === null ? {} : { Authorization: `Basic ${btoa(`me:${password}`)}` }
  return handler(new Request(`https://site.test${path}`, { headers: { ...auth, ...headers } }), { params } as Context)
}

describe('access', () => {
  it.each([null, '', 'wrong'])('refuses password %j on every path', async (password) => {
    for (const path of ['/call-monitor', '/call-monitor/data', '/call-monitor/recordings/5']) {
      expect((await open(path, password, { recordingId: '5' })).status).toBe(401)
    }
    expect(api).not.toHaveBeenCalled()
  })

  it('stays closed when no password is configured', async () => {
    delete env.CALL_MONITOR_PASSWORD
    expect((await open('/call-monitor', '')).status).toBe(503)
  })

  it('serves the page with the right password', async () => {
    const res = await open('/call-monitor/')
    expect(res.status).toBe(200)
    expect(res.headers.get('cache-control')).toContain('no-store')
  })
})

describe('data', () => {
  it('reads every page of inbound calls and joins numbers to their forwarding', async () => {
    const all = Array.from({ length: 130 }, (_, i) => ({ id: i, created: i, toNumber: '19125550123', finalCallResult: 'XFER' }))
    api.mockImplementation(async (raw) => {
      const url = new URL(raw)
      const offset = Number(url.searchParams.get('offset'))
      if (url.pathname === '/v2/calls') {
        expect(url.searchParams.get('inbound')).toBe('true')
        return Response.json({ items: all.slice(offset, offset + 100) })
      }
      if (url.pathname === '/v2/numbers/leases') return Response.json({ items: [{ number: '19125550123', labels: ['Savannah partner'] }] })
      return Response.json({ items: [{ number: '19125550123', callTrackingConfig: { transferNumbers: ['19125550199'], recorded: true } }] })
    })
    const body = await (await open('/call-monitor/data?days=30')).json()
    expect(body.calls).toHaveLength(130)
    expect(body.calls[0].id).toBe(129)
    expect(body.truncated).toBe(false)
    expect(body.numbers).toEqual([{ number: '19125550123', name: 'Savannah partner', forwardsTo: ['19125550199'], recorded: true }])
  })

  it('explains a refused CallFire login without leaking it', async () => {
    api.mockImplementation(async () => new Response('', { status: 401 }))
    const res = await open('/call-monitor/data')
    expect(res.status).toBe(502)
    const text = await res.text()
    expect(text).toContain('refused the API login')
    expect(text).not.toContain('secret')
  })
})

describe('recordings', () => {
  it('passes audio and range requests through', async () => {
    api.mockResolvedValue(new Response('abc', { status: 206, headers: { 'Content-Range': 'bytes 0-2/9' } }))
    const res = await open('/call-monitor/recordings/5', undefined, { recordingId: '5' }, { Range: 'bytes=0-2' })
    expect(api.mock.calls[0][0]).toBe('https://api.callfire.com/v2/calls/recordings/5.mp3')
    expect(api.mock.calls[0][1].headers).toMatchObject({ Range: 'bytes=0-2' })
    expect(res.status).toBe(206)
    expect(res.headers.get('content-range')).toBe('bytes 0-2/9')
  })

  it('rejects ids that are not numbers', async () => {
    expect((await open('/call-monitor/recordings/x', undefined, { recordingId: '../me' })).status).toBe(404)
    expect(api).not.toHaveBeenCalled()
  })
})

describe('toMonitorCall', () => {
  it.each([
    ['XFER', 'connected'],
    ['LA', 'answered'],
    ['AM', 'voicemail'],
    ['NO_ANS', 'missed'],
    ['BUSY', 'missed'],
    ['CARRIER_ERROR', 'other'],
  ])('maps %s to %s', (finalCallResult, outcome) => {
    expect(toMonitorCall({ id: 1, state: 'FINISHED', finalCallResult }).outcome).toBe(outcome)
  })

  it('does not add overlapping legs together, and hides unfinished recordings', () => {
    const call = toMonitorCall({
      id: 1,
      records: [{ duration: 90, recordings: [{ id: 7, state: 'READY' }, { id: 8, state: 'RECORDING' }] }, { duration: 80 }],
    })
    expect(call.seconds).toBe(90)
    expect(call.recordings).toEqual([{ id: 7, seconds: 0 }])
  })
})
