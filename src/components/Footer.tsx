import { Phone, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cities } from '@/data/cities'
import { useSectionNav, useSite } from '@/lib/site'

const serviceLinks = [
  { label: 'Water Heater Installation', slug: 'water-heater-installation' },
  { label: 'Water Heater Repair', slug: 'water-heater-repair' },
  { label: 'Water Heater Replacement', slug: 'water-heater-replacement' },
  { label: 'Water Heater Maintenance', slug: 'water-heater-maintenance' },
  { label: 'Emergency Replacement', slug: 'emergency-water-heater-replacement' },
]

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Get a Quote', href: '#quote' },
  { label: 'Book a Repair', href: '#booking' },
  { label: 'Contact Us', href: '#contact' },
]

// On city pages these go to the city's own pages instead of a section.
const cityPageFor: Record<string, string> = {
  '#home': '',
  '#about': 'about/',
  '#services': 'services/',
  '#contact': 'contact/',
}

export default function Footer() {
  const { city, base, place, phoneDisplay, phoneTel, serviceUrl } = useSite()
  const scrollTo = useSectionNav()
  const otherCities = cities.filter((c) => c.slug !== city?.slug)

  const year = new Date().getFullYear()

  return (
    <footer className="bg-slate-950 text-slate-400">
      {/* Top CTA bar */}
      <div className="bg-orange-500 py-5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-white font-bold text-lg leading-tight">Ready to get your hot water back?</p>
            <p className="text-orange-100 text-sm">Same-day service available. Call us or book online now.</p>
          </div>
          <div className="flex gap-3">
            <a
              href={`tel:${phoneTel}`}
              className="inline-flex items-center gap-2 bg-white text-orange-600 hover:text-orange-700 font-bold px-5 py-2.5 rounded-lg text-sm transition-all hover:shadow-lg active:scale-95"
            >
              <Phone className="w-4 h-4" />
              {phoneDisplay}
            </a>
            <button
              onClick={() => scrollTo('#booking')}
              className="inline-flex items-center gap-2 bg-orange-700 hover:bg-orange-800 text-white font-bold px-5 py-2.5 rounded-lg text-sm transition-all active:scale-95"
            >
              Book Online
            </button>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <img
                src="/main-logo.jpg"
                alt="Appliance Hero's"
                className="h-10 w-10 rounded-lg object-cover"
              />
              <div>
                <span className="block text-white font-bold text-sm leading-tight">{city ? `${city.name}, ${city.state}` : 'Your Local'}</span>
                <span className="block text-orange-400 font-bold text-sm leading-tight">Appliance Hero's</span>
              </div>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-5">
              We connect you with licensed local plumbers for water heater installation, repair and maintenance in {place}.
            </p>
            <div className="space-y-2">
              <a href={`tel:${phoneTel}`} className="flex items-center gap-2 text-slate-400 hover:text-orange-400 text-sm transition-colors">
                <Phone className="w-4 h-4 text-orange-500 flex-shrink-0" />
                {phoneDisplay}
              </a>
              <a href="mailto:applianceheroscv@gmail.com" className="flex items-center gap-2 text-slate-400 hover:text-orange-400 text-sm transition-colors">
                <Mail className="w-4 h-4 text-orange-500 flex-shrink-0" />
                applianceheroscv@gmail.com
              </a>
            </div>
            {/* Badges */}
            <div className="flex gap-2 mt-5 flex-wrap">
              {['Licensed local plumbers', 'Upfront pricing'].map((badge) => (
                <span
                  key={badge}
                  className="bg-slate-800 border border-slate-700 text-slate-400 text-xs px-2.5 py-1 rounded-full"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Our Services</h4>
            <ul className="space-y-2">
              {serviceLinks.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={serviceUrl(service.slug)}
                    className="text-slate-500 hover:text-orange-400 text-sm transition-colors text-left"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  {city && link.href in cityPageFor ? (
                    <Link
                      to={`${base}${cityPageFor[link.href]}`}
                      className="text-slate-500 hover:text-orange-400 text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <button
                      onClick={() => scrollTo(link.href)}
                      className="text-slate-500 hover:text-orange-400 text-sm transition-colors"
                    >
                      {link.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Service areas */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Service Areas</h4>
            <ul className="space-y-2">
              {city && (
                <li className="text-slate-500 text-sm flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                  <Link to={`${base}locations/`} className="hover:text-orange-400 transition-colors">
                    {place} neighborhoods
                  </Link>
                </li>
              )}
              {otherCities.map((c) => (
                <li key={c.slug} className="text-slate-500 text-sm flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                  <Link to={`/${c.slug}/`} className="hover:text-orange-400 transition-colors">
                    {c.name}, {c.state}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="text-slate-600 text-xs mt-4">
              Don't see your neighborhood? Call us — we may still cover your area!
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <p>© {year} Appliance Hero's{city ? ` ${place}` : ''}. All rights reserved.</p>
          <div className="flex gap-4">
            <button className="hover:text-slate-400 transition-colors">Privacy Policy</button>
            <button className="hover:text-slate-400 transition-colors">Terms of Service</button>
            <button className="hover:text-slate-400 transition-colors">Sitemap</button>
          </div>
        </div>
      </div>
    </footer>
  )
}
