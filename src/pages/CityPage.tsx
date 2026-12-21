import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Services from '../components/Services'
import WhatWeDo from '../components/WhatWeDo'
import QuoteCalculator from '../components/QuoteCalculator'
import ServiceBooking from '../components/ServiceBooking'
import Contact from '../components/Contact'
import LocalInfo from '../components/LocalInfo'
import { getServiceBySlug, services } from '../data/services'
import type { City } from '../data/cities'
import { useSite } from '../lib/site'
import NotFound from './NotFound'
import ServicePage from './ServicePage'

/** Page header in the same style as the service pages. */
function PageHeader({ city, crumb, title, text }: { city: City; crumb: string; title: string; text: string }) {
  return (
    <section className="relative flex items-end overflow-hidden" style={{ background: 'linear-gradient(135deg, #122849 0%, #1B3A6B 60%, #2452A0 100%)' }}>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-14 w-full">
        <nav className="flex items-center gap-2 text-sm text-slate-400 mb-5">
          <Link to={`/${city.slug}/`} className="hover:text-orange-400 transition-colors">{city.name}</Link>
          <span>/</span>
          <span className="text-white">{crumb}</span>
        </nav>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight mb-4">{title}</h1>
        <p className="text-lg md:text-xl text-slate-300 max-w-2xl">{text}</p>
      </div>
    </section>
  )
}

function Areas({ city }: { city: City }) {
  return (
    <section className="py-16 md:py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-black text-slate-900 text-center mb-10">Neighborhoods We Cover</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {city.areas.map((area) => (
            <div key={area} className="flex gap-3 items-center bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
              <MapPin className="w-5 h-5 text-orange-500 flex-shrink-0" />
              <p className="text-slate-700 font-medium">{area}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 justify-center">
          {services.map((s) => (
            <Link
              key={s.slug}
              to={`/${city.slug}/${s.slug}/`}
              className="flex items-center gap-1.5 bg-white border border-slate-200 hover:border-orange-400 hover:text-orange-600 text-slate-700 text-sm font-medium px-4 py-2 rounded-full transition-colors duration-200"
            >
              {s.name}
              <ArrowRight className="w-3 h-3" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function CityPage() {
  const { slug } = useParams<{ slug: string }>()
  const { city, place } = useSite()

  if (!city) return <NotFound />
  if (slug && getServiceBySlug(slug)) return <ServicePage />

  const pages: Record<string, ReactNode> = {
    services: (
      <>
        <PageHeader city={city} crumb="Services" title={`Water Heater Services in ${city.name}`} text={`Repair, replacement, installation, maintenance and emergency service in ${place}.`} />
        <Services />
        <QuoteCalculator />
        <ServiceBooking />
      </>
    ),
    locations: (
      <>
        <PageHeader city={city} crumb="Service Areas" title={`Where We Work Around ${city.name}`} text={`We cover roughly ${city.radiusMiles} miles around ${place}. Not sure if you are in range? Ask us.`} />
        <Areas city={city} />
        <LocalInfo city={city} />
        <Contact />
      </>
    ),
    about: (
      <>
        <PageHeader city={city} crumb="About" title={`About Appliance Hero's in ${city.name}`} text={`Water heater repair, replacement and installation for homes in ${place}, with the price agreed before work starts.`} />
        <WhatWeDo />
        <LocalInfo city={city} />
      </>
    ),
    contact: (
      <>
        <PageHeader city={city} crumb="Contact" title={`Book Water Heater Service in ${city.name}`} text="Send your details and we'll call you back to confirm your appointment." />
        <ServiceBooking />
        <Contact />
      </>
    ),
  }
  const page = slug ? pages[slug] : undefined
  if (!page) return <NotFound />

  return (
    <div className="font-sans antialiased">
      <Navbar />
      <main>{page}</main>
      <Footer />
    </div>
  )
}
