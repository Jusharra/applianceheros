import { useState } from 'react'
import { Calculator, Calendar, ChevronDown, Info, Zap } from 'lucide-react'

const appliances = [
  { label: 'Refrigerator', value: 'refrigerator', base: 175 },
  { label: 'Washer', value: 'washer', base: 145 },
  { label: 'Dryer', value: 'dryer', base: 125 },
  { label: 'Dishwasher', value: 'dishwasher', base: 135 },
  { label: 'Oven / Range', value: 'oven', base: 155 },
  { label: 'Microwave', value: 'microwave', base: 95 },
  { label: 'Freezer', value: 'freezer', base: 155 },
  { label: 'Ice Maker', value: 'icemaker', base: 165 },
  { label: 'Garbage Disposal', value: 'disposal', base: 95 },
  { label: 'Other Appliance', value: 'other', base: 145 },
]

const issueTypes = [
  { label: 'Won\'t turn on / completely dead', value: 'dead', multiplier: 1.0 },
  { label: 'Not performing main function', value: 'main', multiplier: 1.1 },
  { label: 'Making strange noises', value: 'noise', multiplier: 0.9 },
  { label: 'Leaking water or gas smell', value: 'leak', multiplier: 1.2 },
  { label: 'Error code / display issue', value: 'error', multiplier: 0.85 },
  { label: 'Temperature problems', value: 'temp', multiplier: 1.1 },
  { label: 'Physical damage (door, handle)', value: 'physical', multiplier: 1.3 },
  { label: 'Routine maintenance / tune-up', value: 'maintenance', multiplier: 0.6 },
]

const urgencyOptions = [
  {
    label: 'Standard',
    sublabel: '3–5 business days',
    value: 'standard',
    fee: 0,
    badge: null,
  },
  {
    label: 'Next Day',
    sublabel: 'Next business day',
    value: 'nextday',
    fee: 30,
    badge: 'Popular',
  },
  {
    label: 'Same Day',
    sublabel: 'Today (call before noon)',
    value: 'sameday',
    fee: 60,
    badge: 'Fastest',
  },
]

export default function QuoteCalculator() {
  const [appliance, setAppliance] = useState('')
  const [issue, setIssue] = useState('')
  const [urgency, setUrgency] = useState('standard')
  const [calculated, setCalculated] = useState(false)

  const getEstimate = () => {
    const app = appliances.find((a) => a.value === appliance)
    const iss = issueTypes.find((i) => i.value === issue)
    const urg = urgencyOptions.find((u) => u.value === urgency)
    if (!app || !iss || !urg) return null

    const base = app.base * iss.multiplier + urg.fee
    const low = Math.round(base * 0.85 / 5) * 5
    const high = Math.round(base * 1.35 / 5) * 5
    return { low, high, urgencyFee: urg.fee }
  }

  const estimate = calculated ? getEstimate() : null
  const canCalculate = appliance && issue

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="quote"
      className="py-20 md:py-28 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0F1F3D 0%, #1B3A6B 60%, #122849 100%)' }}
    >
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-orange-500 rounded-full opacity-10 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-56 h-56 bg-blue-400 rounded-full opacity-10 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Info */}
          <div className="text-white">
            <span className="inline-flex items-center gap-2 text-orange-400 font-semibold text-sm uppercase tracking-wider mb-4">
              <Calculator className="w-4 h-4" />
              Instant Quote Calculator
            </span>
            <h2 className="text-3xl md:text-4xl font-black mb-4 leading-tight">
              Know Your Repair Cost
              <br />
              <span className="text-orange-400">Before We Arrive</span>
            </h2>
            <p className="text-slate-300 text-base leading-relaxed mb-8">
              No guesswork. No surprises. Use our calculator to get an instant estimate in seconds.
              Our technician will confirm the final price before starting any work.
            </p>

            {/* Trust points */}
            <div className="space-y-3">
              {[
                'Estimates include parts and labor',
                'Final price confirmed before work begins',
                'No charge if we can\'t fix it',
                '90-day warranty on all repairs',
              ].map((point) => (
                <div key={point} className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-slate-300 text-sm">{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Calculator */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-orange-500 px-6 py-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-white" fill="white" />
              <span className="text-white font-bold text-base">Estimate My Repair Cost</span>
            </div>

            <div className="p-6 space-y-5">
              {/* Appliance select */}
              <div>
                <label className="form-label">
                  What appliance needs repair?
                </label>
                <div className="relative">
                  <select
                    className="form-select pr-10"
                    value={appliance}
                    onChange={(e) => { setAppliance(e.target.value); setCalculated(false) }}
                  >
                    <option value="">— Select appliance —</option>
                    {appliances.map((a) => (
                      <option key={a.value} value={a.value}>{a.label}</option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Issue select */}
              <div>
                <label className="form-label">
                  What's the issue?
                </label>
                <div className="relative">
                  <select
                    className="form-select pr-10"
                    value={issue}
                    onChange={(e) => { setIssue(e.target.value); setCalculated(false) }}
                    disabled={!appliance}
                  >
                    <option value="">— Describe the problem —</option>
                    {issueTypes.map((i) => (
                      <option key={i.value} value={i.value}>{i.label}</option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Urgency */}
              <div>
                <label className="form-label">How soon do you need service?</label>
                <div className="grid grid-cols-3 gap-2">
                  {urgencyOptions.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => { setUrgency(opt.value); setCalculated(false) }}
                      className={`relative p-3 rounded-lg border-2 text-left transition-all duration-150 ${
                        urgency === opt.value
                          ? 'border-orange-500 bg-orange-50'
                          : 'border-slate-200 hover:border-orange-300'
                      }`}
                    >
                      {opt.badge && (
                        <span className="absolute -top-2 -right-1 bg-orange-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                          {opt.badge}
                        </span>
                      )}
                      <div className={`font-bold text-sm ${urgency === opt.value ? 'text-orange-600' : 'text-slate-800'}`}>
                        {opt.label}
                      </div>
                      <div className="text-slate-500 text-[11px] mt-0.5 leading-tight">{opt.sublabel}</div>
                      {opt.fee > 0 && (
                        <div className="text-orange-500 text-[11px] font-semibold mt-1">+${opt.fee} fee</div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Calculate button */}
              <button
                onClick={() => setCalculated(true)}
                disabled={!canCalculate}
                className={`w-full py-3.5 rounded-xl font-bold text-base transition-all duration-200 flex items-center justify-center gap-2 ${
                  canCalculate
                    ? 'bg-brand-blue hover:bg-brand-blue-light text-white shadow-md hover:shadow-lg active:scale-95'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                <Calculator className="w-5 h-5" />
                Calculate My Estimate
              </button>

              {/* Result */}
              {calculated && estimate && (
                <div className="bg-gradient-to-br from-slate-900 to-brand-blue rounded-xl p-5 text-white">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-slate-300 text-sm font-medium">Estimated Repair Cost</span>
                    <div className="flex items-center gap-1 text-xs text-slate-400">
                      <Info className="w-3 h-3" />
                      Before diagnosis
                    </div>
                  </div>
                  <div className="text-4xl font-black text-orange-400 mb-1">
                    ${estimate.low}–${estimate.high}
                  </div>
                  <p className="text-slate-400 text-xs mb-4">
                    Includes parts &amp; labor. Final price confirmed on-site before work begins.
                    {estimate.urgencyFee > 0 && ` Includes $${estimate.urgencyFee} priority service fee.`}
                  </p>
                  <button
                    onClick={() => scrollTo('#booking')}
                    className="w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-400 text-white font-bold py-2.5 rounded-lg transition-all duration-200 text-sm"
                  >
                    <Calendar className="w-4 h-4" />
                    Book This Repair Now
                  </button>
                </div>
              )}

              {/* Disclaimer */}
              <p className="text-center text-slate-400 text-xs">
                Estimates are ranges based on typical repairs. Actual cost determined after on-site diagnosis.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
