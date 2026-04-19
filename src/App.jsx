import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import FloatingNav from './components/FloatingNav'
import Hero from './components/Hero'
import BusinessSections from './components/BusinessSections'
import Gallery from './components/Gallery'
import LocationSection from './components/LocationSection'
import ContactFooter from './components/ContactFooter'

function App() {
  const location = useLocation()

  useEffect(() => {
    const routeMap = {
      '/': 'home',
      '/about': 'about',
      '/properties': 'properties',
      '/services': 'services',
      '/testimonials': 'testimonials',
      '/our-expertise': 'our-expertise',
      '/faq': 'faq',
      '/contact': 'contact',
    }

    const sectionId = routeMap[location.pathname] || 'home'
    const section = document.getElementById(sectionId)
    if (!section) return

    const headerOffset = window.innerWidth >= 768 ? 148 : 94
    const targetY =
      sectionId === 'home'
        ? 0
        : section.getBoundingClientRect().top + window.scrollY - headerOffset

    window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' })
  }, [location.pathname])

  const sectionReveal = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    transition: { type: 'spring', stiffness: 100, damping: 20 },
    viewport: { once: true, amount: 0.14 },
  }

  return (
    <div className="bg-slate-950 text-slate-100">
      <FloatingNav />
      <Hero />

      <main className="relative overflow-x-clip">
        <motion.div {...sectionReveal}>
          <BusinessSections />
        </motion.div>
        <motion.div {...sectionReveal}>
          <Gallery />
        </motion.div>
        <motion.div {...sectionReveal}>
          <LocationSection />
        </motion.div>
      </main>

      <ContactFooter />
    </div>
  )
}

export default App
