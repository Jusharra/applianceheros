import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSectionNav, useSite } from '@/lib/site'

const services: { slug: string; emoji: string; name: string; description: string; issues: string[]; startingAt: number }[] = [
  { slug: 'water-heater-installation', emoji: '🔧', name: 'Water Heater Installation', description: 'New tank or tankless install — gas or electric, code-compliant, and done right the first time.', issues: ['Tank & tankless', 'Gas & electric', 'Old unit haul-away', 'Code-compliant'], startingAt: 999 },
  { slug: 'water-heater-repair', emoji: '💦', name: 'Water Heater Repair', description: 'No hot water, leaks, or strange noises? Get fast diagnosis and repair for tank & tankless units.', issues: ['No hot water', 'Leaking', 'Pilot light out', 'Rusty water'], startingAt: 165 },
  { slug: 'water-heater-replacement', emoji: '🔄', name: 'Water Heater Replacement', description: 'Aging unit costing more to repair than it\'s worth? Get a free repair-vs-replace assessment.', issues: ['10+ years old', 'Frequent repairs', 'Rising energy bills', 'Free assessment'], startingAt: 999 },
  { slug: 'water-heater-maintenance', emoji: '🛠️', name: 'Water Heater Maintenance', description: 'Residential & commercial maintenance programs that extend lifespan and cut energy costs.', issues: ['Sediment flush', 'Anode rod check', 'Pressure valve test', 'Annual contracts'], startingAt: 89 },
  { slug: 'emergency-water-heater-replacement', emoji: '🚨', name: 'Emergency Replacement', description: 'Tank actively leaking or already dead? Same-day emergency replacement, today.', issues: ['Same-day service', 'Ruptured tanks', 'Active flooding', 'Insurance docs'], startingAt: 1399 },
]

export default function Services() {
  const { city, phoneDisplay, phoneTel, serviceUrl } = useSite()
  const scrollTo = useSectionNav()

  return (
    <section id="services" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-orange-500 font-semibold text-sm uppercase tracking-wider mb-3">
            Our Services
          </span>
          <h2 className="section-heading">
            Complete Water Heater Service
            <br />
            <span className="text-orange-500">For Every {city ? `${city.name} ` : ''}Home</span>
          </h2>
          <p className="section-subheading">
            Installation, repair, maintenance, and emergency replacement — tank or tankless, gas or electric.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {services.map((service) => (
            <div
              key={service.name}
              className="group bg-white rounded-2xl border border-slate-200 hover:border-orange-300 hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* Card header */}
              <div className="p-5 border-b border-slate-100">
                <div className="text-4xl mb-3">{service.emoji}</div>
                <h3 className="font-bold text-slate-900 text-base mb-1">{service.name}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{service.description}</p>
              </div>

              {/* Highlights */}
              <div className="p-4 flex-1">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Highlights</p>
                <ul className="space-y-1">
                  {service.issues.map((issue) => (
                    <li key={issue} className="flex items-center gap-2 text-xs text-slate-600">
                      <span className="w-1.5 h-1.5 bg-orange-400 rounded-full flex-shrink-0" />
                      {issue}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer */}
              <div className="px-4 pb-4 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-medium">Starting at</span>
                  <span className="text-lg font-black text-brand-blue">${service.startingAt.toLocaleString()}</span>
                </div>
                <Link
                  to={serviceUrl(service.slug)}
                  className="w-full flex items-center justify-center gap-1.5 bg-brand-blue hover:bg-brand-blue-light text-white text-xs font-semibold py-2.5 px-3 rounded-lg transition-all duration-200 group-hover:bg-orange-500"
                >
                  Learn More
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center bg-white rounded-2xl border border-slate-200 p-8">
          <p className="text-slate-600 mb-2">Not sure which service you need?</p>
          <h3 className="text-xl font-bold text-slate-900 mb-4">Every water heater problem is different — just give us a call.</h3>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => scrollTo('#quote')}
              className="btn-primary"
            >
              Get a Free Estimate
            </button>
            <a href={`tel:${phoneTel}`} className="btn-outline-orange">
              Call {phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
