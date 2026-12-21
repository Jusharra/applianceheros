import { useState, useEffect } from 'react'
import { Phone, Menu, X } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Get a Quote', href: '#quote' },
  { label: 'Book Now', href: '#booking' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isServicePage = location.pathname.startsWith('/services/')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setMenuOpen(false)
    if (isServicePage) {
      // Navigate home then scroll to section
      navigate('/')
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-brand-blue shadow-lg' : 'bg-brand-blue/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group"
          >
            <img
              src="/main-logo.jpg"
              alt="Central Valley Appliance Hero's"
              className="h-10 w-10 rounded-lg object-cover"
            />
            <div className="text-left">
              <span className="block text-white font-bold text-sm leading-tight">Central Valley</span>
              <span className="block text-orange-400 font-bold text-sm leading-tight">Appliance Hero's</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="px-4 py-2 text-slate-200 hover:text-white hover:bg-white/10 rounded-lg text-sm font-medium transition-all duration-150"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Phone CTA */}
          <a
            href="tel:+16617247085"
            className="hidden md:flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-all duration-200 shadow-md hover:shadow-lg"
          >
            <Phone className="w-4 h-4" />
            (661) 724-7085
          </a>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-brand-blue-dark border-t border-white/10 pb-4">
          <nav className="flex flex-col px-4 pt-2 gap-1">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="text-left px-4 py-3 text-slate-200 hover:text-white hover:bg-white/10 rounded-lg text-sm font-medium transition-all duration-150"
              >
                {link.label}
              </button>
            ))}
            <a
              href="tel:+16617247085"
              className="flex items-center gap-2 mt-2 bg-orange-500 hover:bg-orange-400 text-white font-semibold px-4 py-3 rounded-lg text-sm transition-all duration-200 justify-center"
            >
              <Phone className="w-4 h-4" />
              Call (661) 724-7085
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
