import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send, Loader2, MessageSquare } from 'lucide-react'
import { toast } from 'sonner'
import { submitMessage } from '@/lib/webhooks'
import { cities } from '@/data/cities'
import { useSectionNav, useSite, type SiteContext } from '@/lib/site'

const getContactInfo = ({ city, place, phoneDisplay, phoneTel }: SiteContext) => [
  {
    icon: Phone,
    label: 'Call or Text',
    value: phoneDisplay,
    subvalue: 'Mon–Sat 7am–7pm · Sun 9am–5pm',
    href: `tel:${phoneTel}`,
    cta: 'Call Now',
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: 'applianceheroscv@gmail.com',
    subvalue: 'We respond within 2 hours',
    href: 'mailto:applianceheroscv@gmail.com',
    cta: 'Send Email',
  },
  {
    icon: MapPin,
    label: 'Service Area',
    value: place,
    subvalue: city ? city.areas.slice(0, 4).join(' · ') : cities.map((c) => `${c.name}, ${c.state}`).join(' · '),
    href: null,
    cta: null,
  },
  {
    icon: Clock,
    label: 'Hours of Operation',
    value: 'Mon – Sat: 7:00 AM – 7:00 PM',
    subvalue: 'Sunday: 9:00 AM – 5:00 PM',
    href: null,
    cta: null,
  },
]

export default function Contact() {
  const site = useSite()
  const { city, place, phoneDisplay, phoneTel } = site
  const contactInfo = getContactInfo(site)
  const serviceAreas = city ? city.areas : cities.map((c) => `${c.name}, ${c.state}`)
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.phone || !form.message) {
      toast.error('Please fill in all fields.')
      return
    }
    setSubmitting(true)
    try {
      await submitMessage({ name: form.name, phone: form.phone, message: form.message })
      setSent(true)
      toast.success('Message sent! We\'ll get back to you shortly.')
    } catch {
      toast.error(`Something went wrong. Please call us at ${phoneDisplay}.`)
    } finally {
      setSubmitting(false)
    }
  }

  const scrollTo = useSectionNav()

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-slate-900 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-orange-400 font-semibold text-sm uppercase tracking-wider mb-3">
            Get In Touch
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-3">
            We're Here When You Need Us
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Have a question? Need a quick answer? Reach out any way that's convenient for you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left: Contact info + quick message */}
          <div className="space-y-5">
            {/* Info cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {contactInfo.map(({ icon: Icon, label, value, subvalue, href, cta }) => (
                <div
                  key={label}
                  className="bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl p-5 transition-colors duration-200"
                >
                  <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-orange-400" />
                  </div>
                  <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">{label}</p>
                  <p className="text-white font-bold text-sm mb-0.5">{value}</p>
                  <p className="text-slate-500 text-xs mb-3">{subvalue}</p>
                  {href && cta && (
                    <a
                      href={href}
                      className="inline-flex items-center gap-1.5 text-orange-400 hover:text-orange-300 text-xs font-semibold transition-colors"
                    >
                      {cta} →
                    </a>
                  )}
                </div>
              ))}
            </div>

            {/* Quick message form */}
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
              <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-orange-400" />
                Send a Quick Message
              </h3>

              {sent ? (
                <div className="text-center py-6">
                  <div className="text-4xl mb-2">✅</div>
                  <p className="text-green-400 font-semibold">Message received!</p>
                  <p className="text-slate-400 text-sm mt-1">We'll call or text you back shortly.</p>
                  <button
                    onClick={() => { setSent(false); setForm({ name: '', phone: '', message: '' }) }}
                    className="mt-4 text-orange-400 text-sm hover:text-orange-300 transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="form-label text-slate-300">Your Name</label>
                      <input
                        type="text"
                        className="form-input bg-slate-700 border-slate-600 text-white placeholder-slate-400 focus:border-orange-500"
                        placeholder="John Smith"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="form-label text-slate-300">Phone Number</label>
                      <input
                        type="tel"
                        className="form-input bg-slate-700 border-slate-600 text-white placeholder-slate-400 focus:border-orange-500"
                        placeholder={phoneDisplay}
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="form-label text-slate-300">Message</label>
                    <textarea
                      rows={3}
                      className="form-input bg-slate-700 border-slate-600 text-white placeholder-slate-400 focus:border-orange-500 resize-none"
                      placeholder="Quick question or describe your issue..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-400 disabled:bg-orange-700 text-white font-bold py-3 rounded-lg transition-all duration-200 active:scale-95"
                  >
                    {submitting ? (
                      <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>
                    ) : (
                      <><Send className="w-4 h-4" /> Send Message</>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right: Map placeholder + CTA */}
          <div className="flex flex-col gap-5">
            {/* Map placeholder */}
            <div
              className="rounded-xl overflow-hidden border border-slate-700 flex-1 min-h-64 relative"
              style={{ background: 'linear-gradient(135deg, #1a2744 0%, #243760 100%)' }}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                <div className="text-5xl mb-4">📍</div>
                <h3 className="text-white font-bold text-xl mb-2">{place}</h3>
                <p className="text-slate-400 text-sm mb-4 max-w-xs">
                  Proudly serving {site.areaList}.
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {serviceAreas.map((area) => (
                    <span
                      key={area}
                      className="bg-orange-500/20 border border-orange-500/30 text-orange-300 text-xs px-3 py-1 rounded-full"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Emergency CTA */}
            <div className="bg-orange-500 rounded-xl p-6 text-center">
              <h3 className="text-white font-black text-xl mb-2">Water Heater Emergency?</h3>
              <p className="text-orange-100 text-sm mb-4">
                Leaking or no hot water? Call us right now — we connect you with licensed local plumbers, with same-day service available.
              </p>
              <a
                href={`tel:${phoneTel}`}
                className="inline-flex items-center gap-2 bg-white text-orange-600 hover:text-orange-700 font-black text-lg px-6 py-3 rounded-xl transition-all duration-200 hover:shadow-lg active:scale-95"
              >
                <Phone className="w-5 h-5" />
                {phoneDisplay}
              </a>
              <p className="text-orange-200 text-xs mt-3">Available 7 days a week</p>
            </div>

            {/* Book CTA */}
            <button
              onClick={() => scrollTo('#booking')}
              className="w-full py-4 border-2 border-slate-600 hover:border-orange-500 text-white hover:text-orange-400 font-semibold rounded-xl transition-all duration-200 text-sm"
            >
              Or Book Online → Schedule Service
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
