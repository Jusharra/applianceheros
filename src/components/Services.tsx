import { ArrowRight, Star } from 'lucide-react'
import { Link } from 'react-router-dom'

const services: { slug: string; emoji: string; name: string; description: string; issues: string[]; startingAt: number; signature?: boolean }[] = [
  { slug: 'refrigerator-repair', emoji: '🧊', name: 'Refrigerator Repair', description: 'Not cooling, leaking, making noise, or ice maker issues — we diagnose and fix fast.', issues: ['Not cooling', 'Leaking water', 'Noisy compressor', 'Ice maker broken'], startingAt: 145 },
  { slug: 'washer-repair', emoji: '🫧', name: 'Washer Repair', description: 'Washer not spinning, leaking, or failing to drain? We\'ll get your laundry moving again.', issues: ['Not spinning', 'Leaking', 'Won\'t drain', 'Error codes'], startingAt: 125 },
  { slug: 'dryer-repair', emoji: '💨', name: 'Dryer Repair', description: 'Dryer not heating, taking too long, or making strange noises — we fix all types.', issues: ['Not heating', 'Takes too long', 'Not tumbling', 'Excessive noise'], startingAt: 115 },
  { slug: 'dishwasher-repair', emoji: '🍽️', name: 'Dishwasher Repair', description: 'Dishes still dirty, water not draining, or door won\'t latch? We handle it all.', issues: ['Not cleaning', 'Won\'t drain', 'Leaking door', 'Won\'t start'], startingAt: 120 },
  { slug: 'oven-range-repair', emoji: '🔥', name: 'Oven & Range Repair', description: 'Oven not heating, burner not igniting, or temperature issues — get back to cooking.', issues: ['Not heating', 'Burner won\'t ignite', 'Door not sealing', 'Inaccurate temp'], startingAt: 135 },
  { slug: 'stove-cooktop-repair', emoji: '🍳', name: 'Stove & Cooktop Repair', description: 'Gas or electric cooktop not heating? Burner won\'t light? We fix all types.', issues: ['Burner won\'t ignite', 'Not heating', 'Clicking constantly', 'Cracked cooktop'], startingAt: 125 },
  { slug: 'microwave-repair', emoji: '🌡️', name: 'Microwave Repair', description: 'Not heating food, sparking, turntable issues — fast microwave diagnostics and repair.', issues: ['Not heating', 'Sparking inside', 'Display issues', 'Door problems'], startingAt: 95 },
  { slug: 'freezer-repair', emoji: '❄️', name: 'Freezer Repair', description: 'Chest or upright freezer not freezing, frost buildup, or leaking — we\'ve got you covered.', issues: ['Not freezing', 'Frost buildup', 'Leaking', 'Compressor issues'], startingAt: 140 },
  { slug: 'ice-maker-repair', emoji: '🧊', name: 'Ice Maker Repair', description: 'Built-in or standalone ice maker not producing ice or dispensing? Quick repair service.', issues: ['No ice production', 'Slow ice', 'Won\'t dispense', 'Leaking'], startingAt: 130 },
  { slug: 'appliance-installation', emoji: '🔧', name: 'Appliance Installation', description: 'New appliance? We install refrigerators, washers, dryers, dishwashers & more — safely.', issues: ['New appliance hookup', 'Old appliance removal', 'Gas line connection', 'Water line hookup'], startingAt: 95 },
  { slug: 'water-heater-maintenance', emoji: '💧', name: 'Water Heater Maintenance', description: 'Residential & commercial water heater maintenance programs. Extend lifespan, cut energy costs.', issues: ['Sediment buildup', 'Anode rod corrosion', 'Pressure valve wear', 'Efficiency loss'], startingAt: 89, signature: true },
]

export default function Services() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="services" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-orange-500 font-semibold text-sm uppercase tracking-wider mb-3">
            What We Fix
          </span>
          <h2 className="section-heading">
            Expert Repair for Every
            <br />
            <span className="text-orange-500">Appliance in Your Home</span>
          </h2>
          <p className="section-subheading">
            From the kitchen to the laundry room, our certified technicians repair all major household appliances.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {services.map((service) => (
            <div
              key={service.name}
              className={`group bg-white rounded-2xl border hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col ${service.signature ? 'border-orange-400 ring-2 ring-orange-400/30' : 'border-slate-200 hover:border-orange-300'}`}
            >
              {/* Card header */}
              <div className="p-5 border-b border-slate-100">
                {service.signature && (
                  <div className="inline-flex items-center gap-1 bg-orange-500 text-white text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-full mb-3">
                    <Star className="w-3 h-3 fill-white" />
                    Signature Service
                  </div>
                )}
                <div className="text-4xl mb-3">{service.emoji}</div>
                <h3 className="font-bold text-slate-900 text-base mb-1">{service.name}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{service.description}</p>
              </div>

              {/* Common issues */}
              <div className="p-4 flex-1">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Common Issues</p>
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
                  <span className="text-lg font-black text-brand-blue">${service.startingAt}</span>
                </div>
                <Link
                  to={`/services/${service.slug}`}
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
          <p className="text-slate-600 mb-2">Don't see your appliance listed?</p>
          <h3 className="text-xl font-bold text-slate-900 mb-4">We repair many more — just give us a call!</h3>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => scrollTo('#quote')}
              className="btn-primary"
            >
              Get a Free Estimate
            </button>
            <a href="tel:+16617247085" className="btn-outline-orange">
              Call (661) 724-7085
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
