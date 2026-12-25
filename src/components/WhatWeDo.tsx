import { Clock, ShieldCheck, Award, ThumbsUp, Wrench, MapPin } from 'lucide-react'
import { fillCopy, useSectionNav, useSite } from '@/lib/site'

const features = [
  {
    icon: Clock,
    color: 'text-orange-500',
    bg: 'bg-orange-50',
    title: 'Same-Day Service',
    description:
      'Life doesn\'t wait — neither do we. Call before noon and we\'ll work to get a licensed local plumber to your door today.',
  },
  {
    icon: ShieldCheck,
    color: 'text-brand-blue',
    bg: 'bg-blue-50',
    title: 'Licensed Local Plumbers',
    description:
      'We connect you with licensed local plumbers. We vet every plumber we work with, and we never send anyone without a license.',
  },
  {
    icon: Award,
    color: 'text-orange-500',
    bg: 'bg-orange-50',
    title: '90-Day Warranty',
    description:
      'Every repair comes with a 90-day parts and labor warranty.',
  },
  {
    icon: ThumbsUp,
    color: 'text-brand-blue',
    bg: 'bg-blue-50',
    title: 'Upfront Pricing',
    description:
      'No hidden fees. No surprise charges. You\'ll know exactly what your repair costs before any work starts.',
  },
  {
    icon: Wrench,
    color: 'text-orange-500',
    bg: 'bg-orange-50',
    title: 'All Major Brands',
    description:
      'Our partner plumbers work on Rheem, Bradford White, A.O. Smith, Rinnai, Navien, State and virtually every brand on the market.',
  },
  {
    icon: MapPin,
    color: 'text-brand-blue',
    bg: 'bg-blue-50',
    title: 'Local Help',
    description:
      'We focus on {place} and the neighborhoods around it, so you get help close to home.',
  },
]

export default function WhatWeDo() {
  const site = useSite()
  const { city, phoneDisplay, phoneTel } = site
  const scrollTo = useSectionNav()

  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-orange-500 font-semibold text-sm uppercase tracking-wider mb-3">
            Why Choose Us
          </span>
          <h2 className="section-heading">
            {city ? `${city.name}'s Link to a` : 'Your Link to a'}
            <br />
            <span className="text-orange-500">Licensed Local Plumber</span>
          </h2>
          <p className="section-subheading">
            We connect you with licensed local plumbers for water heater repair and replacement. Here's what you can expect.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {features.map(({ icon: Icon, color, bg, title, description }) => (
            <div
              key={title}
              className="group card hover:border-orange-200 border border-transparent flex flex-col gap-4"
            >
              <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                <Icon className={`w-6 h-6 ${color}`} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{fillCopy(description, site)}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner — split layout */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #1B3A6B 0%, #2452A0 100%)' }}
        >
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-10 flex flex-col justify-center">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Ready to Get Your Hot Water Back?
              </h3>
              <p className="text-slate-300 mb-6">
                Don't let a failing water heater disrupt your day. We connect you with licensed local plumbers.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => scrollTo('#booking')}
                  className="btn-primary text-base"
                >
                  Schedule Service
                </button>
                <a href={`tel:${phoneTel}`} className="btn-outline-white text-base">
                  Call {phoneDisplay}
                </a>
              </div>
            </div>
            <div className="relative hidden md:block min-h-[260px]">
              <img
                src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80"
                alt="Water heater being serviced"
                className="absolute inset-0 w-full h-full object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1B3A6B] to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
