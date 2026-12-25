import { useParams, Link } from 'react-router-dom'
import { Phone, Calendar, CheckCircle, AlertTriangle, Users, Star, ArrowRight, Droplets } from 'lucide-react'
import { getServiceBySlug, services } from '../data/services'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import FaqSection from '../components/FaqSection'
import CityLinks from '../components/CityLinks'
import NotFound from './NotFound'
import { serviceFaqs } from '../data/cities'
import { fillCopy, useSectionNav, useSite } from '../lib/site'

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>()
  const site = useSite()
  const { city, base, areaList, phoneDisplay, phoneTel, serviceUrl } = site
  const goToSection = useSectionNav()
  const found = slug ? getServiceBySlug(slug) : undefined

  if (!found) return <NotFound />

  const service = fillCopy(found, site)
  const localNote = city?.serviceNotes[service.slug]

  return (
    <div className="font-sans antialiased">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative min-h-[480px] flex items-end overflow-hidden" style={{ background: 'linear-gradient(135deg, #122849 0%, #1B3A6B 60%, #2452A0 100%)' }}>
        <img
          src={service.photo}
          alt={service.name}
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1f3c] via-transparent to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-14 w-full">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-slate-400 mb-5">
            <Link to={base} className="hover:text-orange-400 transition-colors">{city ? city.name : 'Home'}</Link>
            <span>/</span>
            {city ? (
              <Link to={`${base}services/`} className="hover:text-orange-400 transition-colors">Services</Link>
            ) : (
              <button onClick={() => goToSection('#services')} className="hover:text-orange-400 transition-colors">Services</button>
            )}
            <span>/</span>
            <span className="text-white">{service.name}</span>
          </nav>

          <div className="inline-flex items-center gap-2 bg-orange-500 text-white text-xs font-black uppercase tracking-widest px-4 py-2 rounded-full mb-5 shadow-lg shadow-orange-500/40">
            <Droplets className="w-3.5 h-3.5" />
            Water Heater Specialists
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight mb-4">
            {service.name}{city ? ` in ${city.name}` : ''}
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mb-8">{service.tagline}</p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={`${base}#booking`}
              onClick={(e) => { e.preventDefault(); goToSection('#booking') }}
              className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-400 text-white font-bold px-7 py-4 rounded-xl text-base transition-all duration-200 shadow-xl active:scale-95"
            >
              <Calendar className="w-5 h-5" />
              Book This Service
            </a>
            <a
              href={`tel:${phoneTel}`}
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border-2 border-white/40 text-white font-bold px-7 py-4 rounded-xl text-base transition-all duration-200 active:scale-95"
            >
              <Phone className="w-5 h-5" />
              {phoneDisplay}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            {['Same-Day Service Available', 'Upfront Pricing', '90-Day Warranty', 'We connect you with licensed local plumbers'].map((badge) => (
              <span key={badge} className="flex items-center gap-1.5 text-sm text-slate-300 bg-white/10 px-3 py-1.5 rounded-full">
                <CheckCircle className="w-3.5 h-3.5 text-orange-400 flex-shrink-0" />
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing: tiers or simple strip ── */}
      {service.pricingTiers ? (
        <section className="py-14 md:py-20 bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="inline-block text-orange-400 font-semibold text-sm uppercase tracking-wider mb-3">Pricing</span>
              <h2 className="text-2xl md:text-3xl font-black text-white">Simple, Transparent Pricing</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {service.pricingTiers.map((tier) => (
                <div
                  key={tier.label}
                  className={`relative rounded-2xl p-6 flex flex-col gap-3 ${
                    tier.highlight
                      ? 'bg-orange-500 shadow-xl shadow-orange-500/30 scale-[1.02]'
                      : 'bg-white/5 border border-white/10'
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
                    <span className={`text-4xl font-black ${tier.highlight ? 'text-white' : 'text-orange-400'}`}>{tier.price}</span>
                    <span className={`text-sm ml-1.5 ${tier.highlight ? 'text-orange-100' : 'text-slate-400'}`}>{tier.unit}</span>
                  </div>
                  <p className={`text-sm leading-relaxed flex-1 ${tier.highlight ? 'text-orange-50' : 'text-slate-400'}`}>{tier.description}</p>
                </div>
              ))}
            </div>
            {service.trialOffer && (
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-6">
                <div className="flex-1">
                  <p className="text-orange-400 font-bold text-sm uppercase tracking-wider mb-2">Try Before You Commit</p>
                  <h3 className="text-white font-bold text-xl mb-2">Let Us Service 1–5 Units First</h3>
                  <p className="text-slate-300 leading-relaxed text-sm">{service.trialOffer}</p>
                </div>
                <a
                  href={`tel:${phoneTel}`}
                  className="flex-shrink-0 inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-white font-bold px-6 py-3 rounded-xl transition-all duration-200 shadow-lg active:scale-95 whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  Schedule the Trial
                </a>
              </div>
            )}
          </div>
        </section>
      ) : (
        <div className="bg-orange-500 text-white text-center py-3 px-4 font-semibold text-sm md:text-base">
          {service.name} starting at <strong>${service.startingAt}</strong> — Call <a href={`tel:${phoneTel}`} className="underline">{phoneDisplay}</a> for a free estimate
        </div>
      )}

      {/* ── The Problem ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="inline-block text-orange-500 font-semibold text-sm uppercase tracking-wider mb-3">The Problem</span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-tight mb-4">
              {service.problem.heading}
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">{service.problem.body}</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {service.problem.points.map((point) => (
              <div key={point} className="flex gap-3 bg-red-50 border border-red-100 rounded-xl p-4">
                <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-slate-700 text-sm leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Local details (city pages only) ── */}
      {city && localNote && (
        <section className="pb-16 md:pb-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 md:p-8">
              <h2 className="text-2xl font-black text-slate-900 leading-tight mb-3">
                {service.name} in {city.name}: What to Know
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed">{localNote}</p>
            </div>
          </div>
        </section>
      )}

      {/* ── Who It's For ── */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-orange-500 font-semibold text-sm uppercase tracking-wider mb-3">Who It's For</span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-tight mb-4">
                {service.whoItsFor.heading}
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">{service.whoItsFor.body}</p>
            </div>
            <div className="space-y-4">
              {service.whoItsFor.audience.map((item) => (
                <div key={item} className="flex gap-3 items-start bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                  <Users className="w-5 h-5 text-brand-blue flex-shrink-0 mt-0.5" />
                  <p className="text-slate-700 text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── The Results ── */}
      <section className="py-16 md:py-24" style={{ background: 'linear-gradient(135deg, #1B3A6B 0%, #2452A0 100%)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block text-orange-400 font-semibold text-sm uppercase tracking-wider mb-3">The Results</span>
            <h2 className="text-3xl md:text-4xl font-black text-white leading-tight mb-4">
              {service.results.heading}
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto leading-relaxed">{service.results.body}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {service.results.outcomes.map((outcome) => (
              <div key={outcome} className="flex gap-3 bg-white/10 border border-white/20 rounded-xl p-4">
                <CheckCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <p className="text-white text-sm leading-relaxed">{outcome}</p>
              </div>
            ))}
          </div>

          {/* CTA inside results */}
          <div className="text-center">
            <p className="text-slate-300 mb-5 text-lg">Ready to get your hot water back?</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`${base}#booking`}
                onClick={(e) => { e.preventDefault(); goToSection('#booking') }}
                className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-400 text-white font-bold px-8 py-4 rounded-xl text-base transition-all duration-200 shadow-xl active:scale-95"
              >
                <Calendar className="w-5 h-5" />
                Schedule Service
              </a>
              <a href={`tel:${phoneTel}`} className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border-2 border-white/40 text-white font-bold px-8 py-4 rounded-xl text-base transition-all duration-200 active:scale-95">
                <Phone className="w-5 h-5" />
                Call {phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Common Issues ── */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block text-orange-500 font-semibold text-sm uppercase tracking-wider mb-3">{service.issuesLabel ?? 'What We Cover'}</span>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900">{service.issuesHeading ?? `Common ${service.name} Issues We Handle`}</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-3xl mx-auto mb-12">
            {service.commonIssues.map((issue) => (
              <div key={issue} className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3">
                <span className="w-2 h-2 bg-orange-400 rounded-full flex-shrink-0" />
                <span className="text-slate-700 text-sm font-medium">{issue}</span>
              </div>
            ))}
          </div>

          {/* Trust strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              { icon: Star, label: '4.9★ Average Rating', sub: 'Hundreds of happy customers' },
              { icon: CheckCircle, label: '90-Day Warranty', sub: 'Parts and labor guaranteed' },
              { icon: Users, label: 'Licensed Local Plumbers', sub: 'We connect you with them' },
              { icon: Phone, label: '7 Days a Week', sub: 'We answer when you call' },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="text-center p-4 rounded-xl border border-slate-200 bg-slate-50">
                <Icon className="w-6 h-6 text-orange-500 mx-auto mb-2" />
                <p className="font-bold text-slate-900 text-sm">{label}</p>
                <p className="text-slate-500 text-xs mt-1">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection heading={`${service.name} Questions`} faqs={fillCopy(serviceFaqs[service.slug] ?? [], site)} />

      {!city && <CityLinks serviceSlug={service.slug} serviceName={service.name} />}

      {/* ── Other Services ── */}
      <section className="py-14 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-slate-800 mb-6 text-center">Other Services We Offer</h2>
          <div className="flex flex-wrap gap-3 justify-center">
            {services
              .filter((s) => s.slug !== service.slug)
              .map((s) => (
                <Link
                  key={s.slug}
                  to={serviceUrl(s.slug)}
                  className="flex items-center gap-1.5 bg-white border border-slate-200 hover:border-orange-400 hover:text-orange-600 text-slate-700 text-sm font-medium px-4 py-2 rounded-full transition-colors duration-200"
                >
                  {s.name}
                  <ArrowRight className="w-3 h-3" />
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="bg-orange-500 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-black text-white mb-3">
            Ready to Book Your {service.name}?
          </h2>
          <p className="text-orange-100 mb-6 text-lg">
            Call us or book online — we serve {areaList}.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`${base}#booking`}
              onClick={(e) => { e.preventDefault(); goToSection('#booking') }}
              className="inline-flex items-center justify-center gap-2 bg-white text-orange-600 hover:bg-orange-50 font-bold px-8 py-4 rounded-xl text-base transition-all duration-200 shadow-lg active:scale-95"
            >
              <Calendar className="w-5 h-5" />
              Book Online
            </a>
            <a href={`tel:${phoneTel}`} className="inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 border-2 border-white/30 text-white font-bold px-8 py-4 rounded-xl text-base transition-all duration-200 active:scale-95">
              <Phone className="w-5 h-5" />
              {phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
