import { Routes, Route, useLocation } from 'react-router-dom'
import { Toaster } from 'sonner'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhatWeDo from './components/WhatWeDo'
import Services from './components/Services'
import QuoteCalculator from './components/QuoteCalculator'
import ServiceBooking from './components/ServiceBooking'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CityLinks from './components/CityLinks'
import FaqSection from './components/FaqSection'
import LocalInfo from './components/LocalInfo'
import ServicePage from './pages/ServicePage'
import CityPage from './pages/CityPage'
import NotFound from './pages/NotFound'
import { usePageMeta } from './lib/seo'
import { useSite } from './lib/site'

/** "/" and each city's home page: the same sections, filled in for that city. */
function HomePage() {
  const { pathname } = useLocation()
  const { city } = useSite()
  if (pathname !== '/' && !city) return <NotFound />

  return (
    <div className="font-sans antialiased">
      <Navbar />
      <main>
        <Hero />
        <WhatWeDo />
        <Services />
        {city ? <LocalInfo city={city} /> : <CityLinks />}
        <QuoteCalculator />
        <ServiceBooking />
        {city && <FaqSection heading={`Water Heater Questions in ${city.name}`} faqs={city.faqs} />}
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  usePageMeta()
  const { base } = useSite()

  return (
    <>
      <Toaster position="top-center" richColors />
      {/* The key resets the forms when a visitor switches city. */}
      <Routes key={base}>
        <Route path="/" element={<HomePage />} />
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="/:city" element={<HomePage />} />
        <Route path="/:city/:slug" element={<CityPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}
