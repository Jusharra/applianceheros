// Read-only client for the CallFire v2 API (https://developers.callfire.com/docs.html).
const API = 'https://api.callfire.com/v2'
const PAGE_SIZE = 100
const MAX_CALLS = 1000

export interface Credentials {
  login: string
  password: string
}

interface Page<T> {
  items?: T[]
}

interface CallFireRecording {
  id: number
  state?: string
  lengthInSeconds?: number
}

export interface CallFireCall {
  id: number
  fromNumber?: string
  toNumber?: string
  state?: string
  finalCallResult?: string
  created?: number
  records?: {
    duration?: number
    originateTime?: number
    callerName?: string
    recordings?: CallFireRecording[]
  }[]
}

interface CallFireLease {
  number: string
  labels?: string[]
  region?: { city?: string; state?: string }
}

interface CallFireNumberConfig {
  number: string
  callTrackingConfig?: { transferNumbers?: string[]; recorded?: boolean }
}

export type Outcome = 'connected' | 'answered' | 'voicemail' | 'missed' | 'in_progress' | 'other'

export interface MonitorCall {
  id: number
  from: string
  callerName: string
  to: string
  time: number | null
  seconds: number
  outcome: Outcome
  /** CallFire's own code, such as XFER */
  result: string
  recordings: { id: number; seconds: number }[]
}

export interface MonitorNumber {
  number: string
  name: string
  forwardsTo: string[]
  recorded: boolean
}

export class CallFireError extends Error {
  constructor(public status: number) {
    super(`CallFire answered ${status}`)
  }
}

export async function callFireFetch(creds: Credentials, path: string, headers: Record<string, string> = {}) {
  const auth = Buffer.from(`${creds.login}:${creds.password}`).toString('base64')
  const res = await fetch(`${API}${path}`, {
    headers: { ...headers, Authorization: `Basic ${auth}` },
    signal: AbortSignal.timeout(20_000),
  })
  if (!res.ok) throw new CallFireError(res.status)
  return res
}

/** Reads pages until one comes back short, or until `max` items. */
async function readAll<T>(creds: Credentials, path: string, params: Record<string, string>, max: number) {
  const items: T[] = []
  while (items.length < max) {
    const query = new URLSearchParams({ ...params, limit: String(PAGE_SIZE), offset: String(items.length) })
    const page = (await (await callFireFetch(creds, `${path}?${query}`)).json()) as Page<T>
    const batch = page.items ?? []
    items.push(...batch)
    if (batch.length < PAGE_SIZE) return { items, truncated: false }
  }
  return { items, truncated: true }
}

// Meanings: https://developers.callfire.com/results-responses-errors.html
const OUTCOMES: Record<string, Outcome> = {
  XFER: 'connected',
  XFER_LEG: 'connected',
  LA: 'answered',
  AM: 'voicemail',
  NO_ANS: 'missed',
  BUSY: 'missed',
  ABANDONED: 'missed',
}

export function toMonitorCall(call: CallFireCall): MonitorCall {
  const records = call.records ?? []
  const inProgress = !call.finalCallResult && (call.state === 'READY' || call.state === 'SELECTED')
  return {
    id: call.id,
    from: call.fromNumber ?? '',
    callerName: records.find((r) => r.callerName)?.callerName ?? '',
    to: call.toNumber ?? '',
    time: records[0]?.originateTime ?? call.created ?? null,
    // A transferred call can have one record per leg, and the legs overlap.
    seconds: Math.max(0, ...records.map((r) => r.duration ?? 0)),
    outcome: inProgress ? 'in_progress' : (OUTCOMES[call.finalCallResult ?? ''] ?? 'other'),
    result: call.finalCallResult ?? call.state ?? '',
    recordings: records
      .flatMap((r) => r.recordings ?? [])
      .filter((r) => r.state === undefined || r.state === 'READY')
      .map((r) => ({ id: r.id, seconds: r.lengthInSeconds ?? 0 })),
  }
}

export async function getInboundCalls(creds: Credentials, since: number, until: number) {
  const { items, truncated } = await readAll<CallFireCall>(
    creds,
    '/calls',
    { inbound: 'true', intervalBegin: String(since), intervalEnd: String(until) },
    MAX_CALLS,
  )
  // Offset paging can repeat a call when a new one arrives between pages.
  const calls = [...new Map(items.map((c) => [c.id, toMonitorCall(c)])).values()]
  calls.sort((a, b) => (b.time ?? 0) - (a.time ?? 0))
  return { calls, truncated }
}

export async function getNumbers(creds: Credentials): Promise<MonitorNumber[]> {
  const [leases, configs] = await Promise.all([
    readAll<CallFireLease>(creds, '/numbers/leases', {}, MAX_CALLS),
    readAll<CallFireNumberConfig>(creds, '/numbers/leases/configs', {}, MAX_CALLS),
  ])
  const tracking = new Map(configs.items.map((c) => [c.number, c.callTrackingConfig]))
  return leases.items.map((lease) => ({
    number: lease.number,
    name: lease.labels?.join(', ') || [lease.region?.city, lease.region?.state].filter(Boolean).join(', '),
    forwardsTo: tracking.get(lease.number)?.transferNumbers ?? [],
    recorded: tracking.get(lease.number)?.recorded ?? false,
  }))
}
