import { Phone, Calendar, CheckCircle, Star, ArrowRight, Droplets } from 'lucide-react'
import { Link } from 'react-router-dom'

const pricingTiers = [
  {
    label: 'Residential Homeowner',
    price: '$120',
    unit: 'flat rate',
    description: 'Complete maintenance for your home water heater. One visit, one price.',
    highlight: false,
  },
  {
    label: 'Property Management',
    price: '$89',
    unit: 'per unit',
    description: 'Per-unit pricing for residential rental properties. Ideal for landlords.',
    highlight: true,
  },
  {
    label: 'Commercial',
    price: '$175',
    unit: 'per unit',
    description: 'Commercial-grade maintenance for businesses and mixed-use properties.',
    highlight: false,
  },
  {
    label: 'Annual Contract',
    price: '$79',
    unit: 'per unit / year',
    description: 'Our lowest rate. Lock it in with an annual maintenance agreement.',
    highlight: true,
  },
]

export default function WaterHeaterFeature() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28" style={{ background: 'linear-gradient(160deg, #0a1628 0%, #0f2240 40%, #1a1a1a 100%)' }}>
      {/* Background texture */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='1.5'/%3E%3Ccircle cx='23' cy='23' r='1.5'/%3E%3C/g%3E%3C/svg%3E")` }} />

      {/* Orange glow */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-orange-600/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-orange-500 text-white text-xs font-black uppercase tracking-widest px-5 py-2 rounded-full mb-6 shadow-lg shadow-orange-500/30">
            <Star className="w-3.5 h-3.5 fill-white" />
            Signature Service
            <Star className="w-3.5 h-3.5 fill-white" />
          </div>

          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30">
              <Droplets className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white">
              Water Heater Maintenance
            </h2>
          </div>

          <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Residential &amp; commercial programs designed to extend your water heater's life,
            cut energy costs, and prevent costly emergency failures.
          </p>
        </div>

        {/* Pricing grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {pricingTiers.map((tier) => (
            <div
              key={tier.label}
              className={`relative rounded-2xl p-6 flex flex-col gap-3 transition-all duration-200 ${
                tier.highlight
                  ? 'bg-orange-500 shadow-xl shadow-orange-500/30 scale-[1.02]'
                  : 'bg-white/5 border border-white/10 hover:bg-white/8'
              }`}
            >
              {tier.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-orange-600 text-xs font-black uppercase tracking-wide px-3 py-1 rounded-full shadow">
                  Best Value
                </span>
              )}
              <p className={`text-sm font-semibold uppercase tracking-wide ${tier.highlight ? 'text-orange-100' : 'text-slate-400'}`}>
                {tier.label}
              </p>
              <div>
                <span className={`text-4xl font-black ${tier.highlight ? 'text-white' : 'text-orange-400'}`}>
                  {tier.price}
                </span>
                <span className={`text-sm ml-1.5 ${tier.highlight ? 'text-orange-100' : 'text-slate-400'}`}>
                  {tier.unit}
                </span>
              </div>
              <p className={`text-sm leading-relaxed flex-1 ${tier.highlight ? 'text-orange-50' : 'text-slate-400'}`}>
                {tier.description}
              </p>
            </div>
          ))}
        </div>

        {/* Trial offer banner */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 mb-10 flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="flex-1">
            <p className="text-orange-400 font-bold text-sm uppercase tracking-wider mb-2">Try Before You Commit</p>
            <h3 className="text-white font-bold text-xl md:text-2xl mb-2">
              Let Us Service 1–5 Units First
            </h3>
            <p className="text-slate-300 leading-relaxed">
              Not sure if our maintenance program is right for your properties? We'll service
              1 to 5 of your units so you can see the quality and results firsthand — before
              committing to a full program.
            </p>
          </div>
          <div className="flex-shrink-0">
            <a
              href="tel:+16617247085"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-white font-bold px-6 py-3 rounded-xl transition-all duration-200 shadow-lg shadow-orange-500/30 active:scale-95 whitespace-nowrap"
            >
              <Phone className="w-4 h-4" />
              Schedule the Trial
            </a>
          </div>
        </div>

        {/* What's included strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-12">
          {[
            'Sediment flush',
            'Anode rod inspection',
            'Pressure valve test',
            'Thermostat calibration',
            'Leak & corrosion check',
            'Written service report',
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5">
              <CheckCircle className="w-4 h-4 text-orange-400 flex-shrink-0" />
              <span className="text-white text-xs font-medium">{item}</span>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="tel:+16617247085"
            className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-400 text-white font-bold px-8 py-4 rounded-xl text-base transition-all duration-200 shadow-xl shadow-orange-500/30 active:scale-95"
          >
            <Phone className="w-5 h-5" />
            Schedule a Call
          </a>
          <Link
            to="/services/water-heater-maintenance"
            className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold px-8 py-4 rounded-xl text-base transition-all duration-200 active:scale-95"
          >
            Learn More
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

      </div>
    </section>
  )
}
