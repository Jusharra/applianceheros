import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cities } from '@/data/cities'

/** Links from the general pages down to each city's own pages. */
export default function CityLinks({ serviceSlug, serviceName }: { serviceSlug?: string; serviceName?: string }) {
  return (
    <section id="cities" className="py-16 md:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-block text-orange-500 font-semibold text-sm uppercase tracking-wider mb-3">Service Areas</span>
          <h2 className="text-2xl md:text-3xl font-black text-slate-900">Find Your City</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-5">
          {cities.map((c) => (
            <Link
              key={c.slug}
              to={serviceSlug ? `/${c.slug}/${serviceSlug}/` : `/${c.slug}/`}
              className="group bg-white rounded-2xl border border-slate-200 hover:border-orange-300 hover:shadow-xl transition-all duration-300 p-6"
            >
              <h3 className="font-bold text-slate-900 text-lg mb-1">{c.name}, {c.state}</h3>
              <p className="text-slate-500 text-sm mb-4">{c.areas.slice(0, 4).join(' · ')}</p>
              <span className="inline-flex items-center gap-1.5 text-orange-500 text-sm font-semibold">
                {serviceName ?? 'Water heater service'} in {c.name}
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
