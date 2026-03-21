import { useState } from 'react'
import { Calendar, CheckCircle, ChevronDown, Loader2, User, Phone, MapPin, Wrench, MessageSquare, Clock, DollarSign } from 'lucide-react'
import { toast } from 'sonner'
import { submitBooking } from '@/lib/webhooks'
import { calcEstimate } from '@/lib/pricing'

const applianceOptions = [
  'Refrigerator', 'Washer', 'Dryer', 'Dishwasher', 'Oven / Range',
  'Microwave', 'Freezer', 'Ice Maker', 'Garbage Disposal', 'Other',
]

const timeOptions = [
  '8:00 AM – 10:00 AM',
  '10:00 AM – 12:00 PM',
  '12:00 PM – 2:00 PM',
  '2:00 PM – 4:00 PM',
  '4:00 PM – 6:00 PM',
]

const initialForm = {
  name: '',
  phone: '',
  email: '',
  address: '',
  city: '',
  state: 'CA',
  zip: '',
  serviceType: '',
  appliance: '',
  issue: '',
  preferredDate: '',
  preferredTime: '',
  urgency: 'standard',
}

export default function ServiceBooking() {
  const [form, setForm] = useState(initialForm)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Partial<typeof initialForm>>({})

  const validate = () => {
    const errs: Partial<typeof initialForm> = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.phone.trim()) errs.phone = 'Phone is required'
    else if (!/^\+?[\d\s\-().]{7,}$/.test(form.phone)) errs.phone = 'Enter a valid phone number'
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email'
    if (!form.address.trim()) errs.address = 'Address is required'
    if (!form.city.trim()) errs.city = 'City is required'
    if (!form.serviceType) errs.serviceType = 'Select a service type'
    if (!form.appliance) errs.appliance = 'Select an appliance'
    if (!form.issue.trim()) errs.issue = 'Describe the issue'
    if (!form.preferredDate) errs.preferredDate = 'Select a preferred date'
    return errs
  }

  const handleChange = (field: keyof typeof initialForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      toast.error('Please fix the errors before submitting.')
      return
    }

    const estimate = calcEstimate(form.appliance, form.urgency)
    setSubmitting(true)
    try {
      await submitBooking({
        name: form.name,
        phone: form.phone,
        email: form.email,
        address: form.address,
        city: form.city,
        state: form.state,
        zip: form.zip,
        serviceType: form.serviceType,
        appliance: form.appliance,
        issue: form.issue,
        preferredDate: form.preferredDate,
        preferredTime: form.preferredTime,
        urgency: { standard: 'Standard (3–5 days)', nextday: 'Next Day', sameday: 'Same Day' }[form.urgency] ?? form.urgency,
        customerPriceRange: estimate?.range ?? 'TBD',
        customerPriceLow: estimate?.low ?? 0,
        customerPriceHigh: estimate?.high ?? 0,
      })
      setSubmitted(true)
      toast.success('Booking request received! We\'ll call you within 1 hour to confirm.')
    } catch {
      toast.error('Something went wrong submitting your request. Please call us at (661) 724-7085.')
    } finally {
      setSubmitting(false)
    }
  }

  // Min date = tomorrow
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const minDate = tomorrow.toISOString().split('T')[0]

  if (submitted) {
    return (
      <section id="booking" className="py-20 md:py-28 bg-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-3">Booking Request Received!</h2>
          <p className="text-slate-600 mb-2 text-lg">
            Thank you, <strong>{form.name}</strong>. We've got your request for{' '}
            <strong>{form.appliance}</strong> repair.
          </p>
          <p className="text-slate-500 mb-8">
            A technician will call you at <strong>{form.phone}</strong> within the next hour to confirm your appointment.
          </p>
          <div className="bg-slate-50 rounded-xl p-6 text-left mb-8 border border-slate-200">
            <h3 className="font-bold text-slate-700 mb-3 text-sm uppercase tracking-wide">Booking Summary</h3>
            <div className="space-y-2 text-sm text-slate-600">
              <div className="flex gap-2"><span className="font-medium w-28 flex-shrink-0">Appliance:</span><span>{form.appliance}</span></div>
              <div className="flex gap-2"><span className="font-medium w-28 flex-shrink-0">Address:</span><span>{form.address}, {form.city}{form.zip ? `, CA ${form.zip}` : ''}</span></div>
              <div className="flex gap-2"><span className="font-medium w-28 flex-shrink-0">Preferred Date:</span><span>{form.preferredDate}</span></div>
              {form.preferredTime && <div className="flex gap-2"><span className="font-medium w-28 flex-shrink-0">Preferred Time:</span><span>{form.preferredTime}</span></div>}
              {(() => {
                const est = calcEstimate(form.appliance, form.urgency)
                return est ? (
                  <div className="flex gap-2 pt-1 border-t border-slate-200 mt-1">
                    <span className="font-medium w-28 flex-shrink-0 text-orange-600">Est. Price:</span>
                    <span className="font-bold text-orange-600">{est.range}</span>
                  </div>
                ) : null
              })()}
            </div>
          </div>
          <button
            onClick={() => { setSubmitted(false); setForm(initialForm) }}
            className="btn-primary"
          >
            Book Another Service
          </button>
        </div>
      </section>
    )
  }

  return (
    <section id="booking" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left info panel */}
          <div className="lg:col-span-2">
            <span className="inline-block text-orange-500 font-semibold text-sm uppercase tracking-wider mb-3">
              Book a Repair
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 leading-tight">
              Schedule Your
              <br />
              <span className="text-orange-500">Appliance Repair</span>
            </h2>
            <p className="text-slate-600 mb-8 leading-relaxed">
              Fill out the form and we'll have a certified technician at your door as soon as today.
              We'll call to confirm your appointment within 1 hour.
            </p>

            {/* How it works */}
            <div className="space-y-5">
              {[
                { step: '01', title: 'Submit the form', desc: 'Tell us about your appliance and preferred time.' },
                { step: '02', title: 'We call to confirm', desc: 'Expect a call within 1 hour to confirm the booking.' },
                { step: '03', title: 'Tech arrives', desc: 'Your tech arrives on time, diagnoses, and quotes the fix.' },
                { step: '04', title: 'Appliance fixed!', desc: 'We repair it right with a 90-day warranty on all work.' },
              ].map(({ step, title, desc }) => (
                <div key={step} className="flex gap-4">
                  <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs font-black">
                    {step}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{title}</p>
                    <p className="text-slate-500 text-sm">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct call */}
            <div className="mt-8 p-5 bg-slate-50 rounded-xl border border-slate-200">
              <p className="text-sm text-slate-500 mb-1">Prefer to call directly?</p>
              <a href="tel:+16617247085" className="flex items-center gap-2 text-brand-blue font-bold text-lg hover:text-orange-500 transition-colors">
                <Phone className="w-5 h-5" />
                (661) 724-7085
              </a>
              <p className="text-xs text-slate-400 mt-1">Available Mon–Sat 7am–7pm · Sun 9am–5pm</p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-2xl shadow-md p-6 md:p-8 space-y-5">
              {/* Personal info */}
              <div>
                <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
                  <User className="w-4 h-4 text-orange-500" />
                  Your Information
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">Full Name *</label>
                    <input
                      type="text"
                      className={`form-input ${errors.name ? 'border-red-400 ring-1 ring-red-400' : ''}`}
                      placeholder="John Smith"
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="form-label">Phone Number *</label>
                    <input
                      type="tel"
                      className={`form-input ${errors.phone ? 'border-red-400 ring-1 ring-red-400' : ''}`}
                      placeholder="(661) 724-7085"
                      value={form.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="form-label">
                      Email Address <span className="text-slate-400 font-normal">(optional)</span>
                    </label>
                    <input
                      type="email"
                      className={`form-input ${errors.email ? 'border-red-400 ring-1 ring-red-400' : ''}`}
                      placeholder="john@email.com"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>
                </div>
              </div>

              <hr className="border-slate-100" />

              {/* Address */}
              <div>
                <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-orange-500" />
                  Service Address
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="form-label">Street Address *</label>
                    <input
                      type="text"
                      className={`form-input ${errors.address ? 'border-red-400 ring-1 ring-red-400' : ''}`}
                      placeholder="1234 Main Street"
                      value={form.address}
                      onChange={(e) => handleChange('address', e.target.value)}
                    />
                    {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                  </div>
                  <div>
                    <label className="form-label">City *</label>
                    <input
                      type="text"
                      className={`form-input ${errors.city ? 'border-red-400 ring-1 ring-red-400' : ''}`}
                      placeholder="Fresno"
                      value={form.city}
                      onChange={(e) => handleChange('city', e.target.value)}
                    />
                    {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                  </div>
                  <div>
                    <label className="form-label">State</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="CA"
                      value={form.state}
                      onChange={(e) => handleChange('state', e.target.value.toUpperCase().slice(0, 2))}
                    />
                  </div>
                  <div>
                    <label className="form-label">ZIP Code</label>
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={5}
                      className="form-input"
                      placeholder="93720"
                      value={form.zip}
                      onChange={(e) => handleChange('zip', e.target.value.replace(/\D/g, ''))}
                    />
                  </div>
                </div>
              </div>

              <hr className="border-slate-100" />

              {/* Service Type */}
              <div>
                <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wider mb-1 flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-orange-500" />
                  Service Type *
                </h3>
                <p className="text-slate-500 text-xs mb-4">What kind of service do you need?</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { value: 'Appliance Repair', emoji: '🔧', desc: 'Fix a broken or malfunctioning appliance' },
                    { value: 'Appliance Diagnostic', emoji: '🔍', desc: 'Not sure what\'s wrong? We\'ll figure it out' },
                    { value: 'Urgent / Emergency Repair', emoji: '⚡', desc: 'Appliance failure that can\'t wait' },
                  ].map((opt) => (
                    <button
                      type="button"
                      key={opt.value}
                      onClick={() => handleChange('serviceType', opt.value)}
                      className={`p-4 rounded-xl border-2 text-left transition-all duration-150 ${
                        form.serviceType === opt.value
                          ? 'border-orange-500 bg-orange-50'
                          : 'border-slate-200 hover:border-orange-300'
                      }`}
                    >
                      <div className="text-2xl mb-1">{opt.emoji}</div>
                      <div className={`font-bold text-sm ${form.serviceType === opt.value ? 'text-orange-600' : 'text-slate-800'}`}>
                        {opt.value}
                      </div>
                      <div className="text-slate-500 text-xs mt-0.5 leading-snug">{opt.desc}</div>
                    </button>
                  ))}
                </div>
                {/* Coming soon */}
                <div className="grid grid-cols-2 gap-3 mt-3">
                  {[
                    { value: 'Installation', emoji: '📦', desc: 'New appliance setup' },
                    { value: 'Maintenance / Tune-Up', emoji: '🔄', desc: 'Keep your appliance running right' },
                  ].map((opt) => (
                    <div
                      key={opt.value}
                      className="relative p-4 rounded-xl border-2 border-slate-100 bg-slate-50 opacity-60 cursor-not-allowed"
                    >
                      <span className="absolute top-2 right-2 bg-slate-300 text-slate-600 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
                        Coming Soon
                      </span>
                      <div className="text-2xl mb-1">{opt.emoji}</div>
                      <div className="font-bold text-sm text-slate-500">{opt.value}</div>
                      <div className="text-slate-400 text-xs mt-0.5 leading-snug">{opt.desc}</div>
                    </div>
                  ))}
                </div>
                {errors.serviceType && <p className="text-red-500 text-xs mt-2">{errors.serviceType}</p>}
              </div>

              <hr className="border-slate-100" />

              {/* Appliance & issue */}
              <div>
                <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-orange-500" />
                  Appliance Details
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="form-label">Appliance Type *</label>
                    <div className="relative">
                      <select
                        className={`form-select pr-10 ${errors.appliance ? 'border-red-400 ring-1 ring-red-400' : ''}`}
                        value={form.appliance}
                        onChange={(e) => handleChange('appliance', e.target.value)}
                      >
                        <option value="">— Select appliance —</option>
                        {applianceOptions.map((a) => (
                          <option key={a} value={a}>{a}</option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    {errors.appliance && <p className="text-red-500 text-xs mt-1">{errors.appliance}</p>}
                  </div>
                  <div>
                    <label className="form-label">
                      <span className="flex items-center gap-1.5"><MessageSquare className="w-3.5 h-3.5" /> Describe the Issue *</span>
                    </label>
                    <textarea
                      rows={3}
                      className={`form-input resize-none ${errors.issue ? 'border-red-400 ring-1 ring-red-400' : ''}`}
                      placeholder="e.g. Refrigerator stopped cooling overnight, making clicking noise..."
                      value={form.issue}
                      onChange={(e) => handleChange('issue', e.target.value)}
                    />
                    {errors.issue && <p className="text-red-500 text-xs mt-1">{errors.issue}</p>}
                  </div>
                </div>
              </div>

              <hr className="border-slate-100" />

              {/* Scheduling */}
              <div>
                <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-orange-500" />
                  Scheduling
                </h3>
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="form-label">Preferred Date *</label>
                    <input
                      type="date"
                      className={`form-input ${errors.preferredDate ? 'border-red-400 ring-1 ring-red-400' : ''}`}
                      min={minDate}
                      value={form.preferredDate}
                      onChange={(e) => handleChange('preferredDate', e.target.value)}
                    />
                    {errors.preferredDate && <p className="text-red-500 text-xs mt-1">{errors.preferredDate}</p>}
                  </div>
                  <div>
                    <label className="form-label">Preferred Time Window</label>
                    <div className="relative">
                      <select
                        className="form-select pr-10"
                        value={form.preferredTime}
                        onChange={(e) => handleChange('preferredTime', e.target.value)}
                      >
                        <option value="">— Any time —</option>
                        {timeOptions.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Urgency */}
                <div>
                  <label className="form-label">Service Priority</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { value: 'standard', label: 'Standard', sub: '3–5 days', fee: '' },
                      { value: 'nextday', label: 'Next Day', sub: 'Tomorrow', fee: '+$30' },
                      { value: 'sameday', label: 'Same Day', sub: 'Today', fee: '+$60' },
                    ].map((opt) => (
                      <button
                        type="button"
                        key={opt.value}
                        onClick={() => handleChange('urgency', opt.value)}
                        className={`p-3 rounded-lg border-2 text-center transition-all duration-150 ${
                          form.urgency === opt.value
                            ? 'border-orange-500 bg-orange-50'
                            : 'border-slate-200 hover:border-orange-300'
                        }`}
                      >
                        <div className={`font-bold text-xs ${form.urgency === opt.value ? 'text-orange-600' : 'text-slate-800'}`}>{opt.label}</div>
                        <div className="text-slate-500 text-[10px]">{opt.sub}</div>
                        {opt.fee && <div className="text-orange-500 text-[10px] font-semibold">{opt.fee}</div>}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Live price estimate */}
                {(() => {
                  const est = form.appliance ? calcEstimate(form.appliance, form.urgency) : null
                  if (!est) return null
                  return (
                    <div className="flex items-center justify-between bg-slate-900 rounded-xl px-5 py-4 mt-1">
                      <div className="flex items-center gap-2 text-slate-400 text-sm">
                        <DollarSign className="w-4 h-4 text-orange-400" />
                        <span>Estimated Customer Price</span>
                      </div>
                      <div className="text-right">
                        <div className="text-orange-400 font-black text-xl">{est.range}</div>
                        <div className="text-slate-500 text-[10px]">Confirmed on-site before work begins</div>
                      </div>
                    </div>
                  )
                })()}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-400 disabled:bg-orange-300 text-white font-bold py-4 rounded-xl text-base transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 mt-2"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Submitting Request...
                  </>
                ) : (
                  <>
                    <Calendar className="w-5 h-5" />
                    Request My Appointment
                  </>
                )}
              </button>

              <p className="text-center text-xs text-slate-400">
                By submitting, you agree to be contacted about your repair. We never spam.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
