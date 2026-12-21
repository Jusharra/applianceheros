import { MapPin } from 'lucide-react'
import type { City } from '@/data/cities'

export default function LocalInfo({ city }: { city: City }) {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <span className="inline-block text-orange-500 font-semibold text-sm uppercase tracking-wider mb-3">
            Serving {city.region}
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-tight mb-4">{city.local.heading}</h2>
          <p className="text-slate-600 text-lg leading-relaxed">{city.local.body}</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {city.local.points.map((point) => (
            <div key={point} className="flex gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
              <MapPin className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
              <p className="text-slate-700 text-sm leading-relaxed">{point}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
