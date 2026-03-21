import { Phone, Mail } from 'lucide-react'

const serviceLinks = [
  'Refrigerator Repair',
  'Washer Repair',
  'Dryer Repair',
  'Dishwasher Repair',
  'Oven & Range Repair',
  'Microwave Repair',
  'Freezer Repair',
  'Ice Maker Repair',
]

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Get a Quote', href: '#quote' },
  { label: 'Book a Repair', href: '#booking' },
  { label: 'Contact Us', href: '#contact' },
]

const serviceAreas = [
  'Fresno, CA',
  'Clovis, CA',
  'Visalia, CA',
  'Tulare, CA',
  'Hanford, CA',
  'Madera, CA',
  'Selma, CA',
  'Dinuba, CA',
]

export default function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  const year = new Date().getFullYear()

  return (
    <footer className="bg-slate-950 text-slate-400">
      {/* Top CTA bar */}
      <div className="bg-orange-500 py-5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-white font-bold text-lg leading-tight">Ready to get your appliance fixed?</p>
            <p className="text-orange-100 text-sm">Same-day service available. Call us or book online now.</p>
          </div>
          <div className="flex gap-3">
            <a
              href="tel:+16617247085"
              className="inline-flex items-center gap-2 bg-white text-orange-600 hover:text-orange-700 font-bold px-5 py-2.5 rounded-lg text-sm transition-all hover:shadow-lg active:scale-95"
            >
              <Phone className="w-4 h-4" />
              (661) 724-7085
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
                alt="Central Valley Appliance Hero's"
                className="h-10 w-10 rounded-lg object-cover"
              />
              <div>
                <span className="block text-white font-bold text-sm leading-tight">Central Valley</span>
                <span className="block text-orange-400 font-bold text-sm leading-tight">Appliance Hero's</span>
              </div>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-5">
              Your trusted local appliance repair specialists in the Central Valley.
              Locally owned and operated since 2005.
            </p>
            <div className="space-y-2">
              <a href="tel:+16617247085" className="flex items-center gap-2 text-slate-400 hover:text-orange-400 text-sm transition-colors">
                <Phone className="w-4 h-4 text-orange-500 flex-shrink-0" />
                (661) 724-7085
              </a>
              <a href="mailto:applianceheroscv@gmail.com" className="flex items-center gap-2 text-slate-400 hover:text-orange-400 text-sm transition-colors">
                <Mail className="w-4 h-4 text-orange-500 flex-shrink-0" />
                applianceheroscv@gmail.com
              </a>
            </div>
            {/* Badges */}
            <div className="flex gap-2 mt-5 flex-wrap">
              {['Licensed', 'Insured', 'BBB A+'].map((badge) => (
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
                <li key={service}>
                  <button
                    onClick={() => scrollTo('#services')}
                    className="text-slate-500 hover:text-orange-400 text-sm transition-colors text-left"
                  >
                    {service}
                  </button>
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
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-slate-500 hover:text-orange-400 text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Service areas */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Service Areas</h4>
            <ul className="space-y-2">
              {serviceAreas.map((area) => (
                <li key={area} className="text-slate-500 text-sm flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                  {area}
                </li>
              ))}
            </ul>
            <p className="text-slate-600 text-xs mt-4">
              Don't see your city? Call us — we likely cover your area!
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <p>© {year} Central Valley Appliance Hero's. All rights reserved.</p>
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
