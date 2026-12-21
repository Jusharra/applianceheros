// Shared pricing logic — used by ServiceBooking

// Base price reflects a full installation of that water heater type.
export const WATER_HEATER_BASES: Record<string, number> = {
  'Tank Water Heater – Gas': 1199,
  'Tank Water Heater – Electric': 999,
  'Tankless Water Heater – Gas': 2899,
  'Tankless Water Heater – Electric': 2499,
  'Not Sure / Need Assessment': 1200,
}

// Service type is the dominant cost driver — repair and maintenance are a
// fraction of a full install, emergency replacement runs slightly above it.
export const SERVICE_TYPE_MULTIPLIERS: Record<string, number> = {
  'Installation': 1.0,
  'Replacement': 0.95,
  'Emergency Replacement': 1.05,
  'Repair': 0.15,
  'Maintenance / Tune-Up': 0.09,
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
 * Calculate a price range from water heater type + service type + urgency key.
 * Returns null if the type is not recognized.
 */
export function calcEstimate(typeLabel: string, serviceType: string, urgencyKey: string): PriceEstimate | null {
  const base = WATER_HEATER_BASES[typeLabel]
  if (!base) return null
  const multiplier = SERVICE_TYPE_MULTIPLIERS[serviceType] ?? 1
  const fee = URGENCY_FEES[urgencyKey] ?? 0
  const total = base * multiplier + fee
  const low = Math.round((total * 0.85) / 5) * 5
  const high = Math.round((total * 1.35) / 5) * 5
  const midpoint = Math.round((low + high) / 2 / 5) * 5
  return { low, high, range: `$${low.toLocaleString()}–$${high.toLocaleString()}`, midpoint }
}
