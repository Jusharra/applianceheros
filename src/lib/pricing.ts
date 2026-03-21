// Shared pricing logic — used by QuoteCalculator and ServiceBooking

export const APPLIANCE_BASES: Record<string, number> = {
  'Refrigerator': 175,
  'Washer': 145,
  'Dryer': 125,
  'Dishwasher': 135,
  'Oven / Range': 155,
  'Microwave': 95,
  'Freezer': 155,
  'Ice Maker': 165,
  'Garbage Disposal': 95,
  'Other Appliance': 145,
  'Other': 145,
}

export const URGENCY_FEES: Record<string, number> = {
  standard: 0,
  nextday: 30,
  sameday: 60,
}

export interface PriceEstimate {
  low: number
  high: number
  range: string   // e.g. "$145–$235"
  midpoint: number
}

/**
 * Calculate a price range from appliance label + urgency key.
 * Uses base price only (no issue multiplier) — suitable for booking form.
 * Returns null if appliance is not recognized.
 */
export function calcEstimate(applianceLabel: string, urgencyKey: string): PriceEstimate | null {
  const base = APPLIANCE_BASES[applianceLabel]
  if (!base) return null
  const fee = URGENCY_FEES[urgencyKey] ?? 0
  const total = base + fee
  const low = Math.round((total * 0.85) / 5) * 5
  const high = Math.round((total * 1.35) / 5) * 5
  const midpoint = Math.round((low + high) / 2 / 5) * 5
  return { low, high, range: `$${low}–$${high}`, midpoint }
}

/**
 * Full calculation with issue multiplier — used by QuoteCalculator.
 */
export function calcEstimateWithIssue(
  applianceLabel: string,
  issueMultiplier: number,
  urgencyKey: string
): PriceEstimate | null {
  const base = APPLIANCE_BASES[applianceLabel]
  if (!base) return null
  const fee = URGENCY_FEES[urgencyKey] ?? 0
  const total = base * issueMultiplier + fee
  const low = Math.round((total * 0.85) / 5) * 5
  const high = Math.round((total * 1.35) / 5) * 5
  const midpoint = Math.round((low + high) / 2 / 5) * 5
  return { low, high, range: `$${low}–$${high}`, midpoint }
}
