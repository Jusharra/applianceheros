export interface BookingPayload {
  name: string
  phone: string
  email: string
  address: string
  city: string
  state: string
  zip: string
  serviceType: string
  appliance: string
  issue: string
  preferredDate: string
  preferredTime: string
  urgency: string
  customerPriceRange: string   // e.g. "$145–$235"
  customerPriceLow: number
  customerPriceHigh: number
}

export interface MessagePayload {
  name: string
  phone: string
  message: string
}

async function postWebhook(url: string, data: object) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...data,
      submittedAt: new Date().toISOString(),
      source: 'cvapplianceheros.com',
    }),
  })
  if (!res.ok) throw new Error(`Webhook failed: ${res.status}`)
}

export async function submitBooking(data: BookingPayload) {
  const url = import.meta.env.VITE_MAKE_BOOKING_WEBHOOK
  if (!url || url.includes('REPLACE_WITH')) throw new Error('Booking webhook not configured')
  await postWebhook(url, data)
}

export async function submitMessage(data: MessagePayload) {
  const url = import.meta.env.VITE_MAKE_MESSAGE_WEBHOOK
  if (!url || url.includes('REPLACE_WITH')) throw new Error('Message webhook not configured')
  await postWebhook(url, data)
}
