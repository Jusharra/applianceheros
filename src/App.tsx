import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhatWeDo from './components/WhatWeDo'
import Services from './components/Services'
import QuoteCalculator from './components/QuoteCalculator'
import ServiceBooking from './components/ServiceBooking'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { Toaster } from 'sonner'

export default function App() {
  return (
    <div className="font-sans antialiased">
      <Toaster position="top-center" richColors />
      <Navbar />
      <main>
        <Hero />
        <WhatWeDo />
        <Services />
        <QuoteCalculator />
        <ServiceBooking />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
