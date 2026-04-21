import { Routes, Route } from 'react-router-dom'
import { Toaster } from 'sonner'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhatWeDo from './components/WhatWeDo'
import Services from './components/Services'
import QuoteCalculator from './components/QuoteCalculator'
import ServiceBooking from './components/ServiceBooking'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ServicePage from './pages/ServicePage'
import WaterHeaterFeature from './components/WaterHeaterFeature'

function HomePage() {
  return (
    <div className="font-sans antialiased">
      <Navbar />
      <main>
        <Hero />
        <WhatWeDo />
        <WaterHeaterFeature />
        <Services />
        <QuoteCalculator />
        <ServiceBooking />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <>
      <Toaster position="top-center" richColors />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services/:slug" element={<ServicePage />} />
      </Routes>
    </>
  )
}
