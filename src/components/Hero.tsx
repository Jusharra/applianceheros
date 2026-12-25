import { Phone, Calendar, Star, Clock, Shield } from 'lucide-react'
import { useSectionNav, useSite } from '@/lib/site'

const trustBadges = [
  { icon: Clock, text: 'Same-Day Service' },
  { icon: Shield, text: 'We connect you with licensed local plumbers' },
  { icon: Star, text: '5-Star Rated' },
]

export default function Hero() {
  const { city, place, areaList, phoneDisplay, phoneTel } = useSite()
  const scrollTo = useSectionNav()

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #122849 0%, #1B3A6B 50%, #2452A0 100%)',
      }}
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Orange accent blobs */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-orange-500 rounded-full opacity-10 blur-3xl transform translate-x-1/3" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-orange-400 rounded-full opacity-10 blur-3xl transform -translate-x-1/3" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* ── Left: Content ── */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/40 text-orange-300 text-sm font-semibold px-4 py-2 rounded-full mb-8">
              <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" />
              Serving {place}
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight mb-6">
              {city ? (
                <>
                  <span className="text-orange-400">Water Heater</span>{' '}
                  Repair & Replacement in {city.name}
                </>
              ) : (
                <>
                  Your Local{' '}
                  <span className="text-orange-400">Water Heater</span>
                  <br />
                  Heroes
                </>
              )}
            </h1>

            {/* Subtext */}
            <p className="text-lg md:text-xl text-slate-300 max-w-xl mb-10 leading-relaxed">
              Installation, repair, maintenance & emergency replacement across {areaList}.
              Tank or tankless — we fix it right, the first time.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3 mb-10">
              {trustBadges.map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium px-4 py-2 rounded-full"
                >
                  <Icon className="w-4 h-4 text-orange-400" />
                  {text}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button
                onClick={() => scrollTo('#booking')}
                className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-400 text-white font-bold px-8 py-4 rounded-xl text-lg transition-all duration-200 shadow-xl hover:shadow-orange-500/30 active:scale-95"
              >
                <Calendar className="w-5 h-5" />
                Book Service Today
              </button>
              <button
                onClick={() => scrollTo('#quote')}
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 border-2 border-white/40 hover:border-white/60 text-white font-bold px-8 py-4 rounded-xl text-lg transition-all duration-200 active:scale-95"
              >
                Get a Free Quote
              </button>
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-1">
              <p className="text-slate-400 text-sm font-medium">Or call us directly — we answer 7 days a week</p>
              <a
                href={`tel:${phoneTel}`}
                className="flex items-center gap-3 text-white hover:text-orange-400 transition-colors group w-fit"
              >
                <div className="w-10 h-10 bg-orange-500 group-hover:bg-orange-400 rounded-full flex items-center justify-center transition-colors shadow-lg">
                  <Phone className="w-5 h-5" />
                </div>
                <span className="text-2xl font-bold">{phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* ── Right: Logo image ── */}
          <div className="flex items-center justify-center lg:justify-end">
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute -inset-4 bg-orange-500/20 rounded-3xl blur-2xl" />
              <img
                src="/main-logo.jpg"
                alt="Appliance Hero's"
                className="relative w-72 h-72 sm:w-96 sm:h-96 object-cover rounded-2xl shadow-2xl border-4 border-white/10"
              />
            </div>
          </div>

        </div>

        {/* Stats bar */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10">
          {[
            { value: '2,500+', label: 'Water Heaters Serviced' },
            { value: '20+', label: 'Years Experience' },
            { value: '4.9★', label: 'Average Rating' },
            { value: '90 Days', label: 'Parts Warranty' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white/5 backdrop-blur-sm px-6 py-5 text-center">
              <div className="text-2xl md:text-3xl font-black text-orange-400">{stat.value}</div>
              <div className="text-slate-400 text-xs md:text-sm mt-1 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll cue */}
        <div className="mt-12 flex flex-col items-center gap-2 text-slate-500">
          <span className="text-xs font-medium uppercase tracking-widest">Explore</span>
          <div className="w-px h-8 bg-gradient-to-b from-slate-500 to-transparent" />
        </div>
      </div>
    </section>
  )
}
