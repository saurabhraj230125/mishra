import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Building2, Menu, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const navItems = [
  { label: 'ABOUT', path: '/about' },
  { label: 'PROPERTIES', path: '/properties' },
  { label: 'SERVICES', path: '/services' },
  { label: 'TESTIMONIALS', path: '/testimonials' },
  { label: 'OUR EXPERTISE', path: '/our-expertise' },
  { label: 'FAQ', path: '/faq' },
  { label: 'CONTACT', path: '/contact' },
]

const FloatingNav = () => {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const spring = { type: 'spring', stiffness: 100, damping: 20 }

  const handleRoute = (path) => {
    setOpen(false)
    navigate(path)
  }

  return (
    <motion.header
      className="pointer-events-none fixed inset-x-0 top-0 z-50"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={spring}
    >
      <div className="pointer-events-auto border-b border-slate-200 bg-white/95 shadow-[0_16px_60px_-42px_rgba(15,23,42,0.55)] backdrop-blur-md">
        <div className="relative mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8">
          <button type="button" onClick={() => handleRoute('/')} className="flex items-center gap-3 text-left">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-amber-300 shadow-lg">
              <Building2 size={22} />
            </span>
            <span>
              <span className="block font-heading text-lg font-semibold text-slate-900 sm:text-2xl">Mishra Properties</span>
              <span className="block text-xs text-slate-500 sm:text-sm">+919006025820</span>
            </span>
          </button>

          <motion.a
            href="tel:+919006025820"
            className="group absolute left-1/2 hidden -translate-x-1/2 items-center justify-center overflow-hidden rounded-full border border-amber-200/70 bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-400 px-7 py-2.5 text-sm font-extrabold tracking-[0.12em] text-slate-950 shadow-[0_16px_36px_-18px_rgba(245,158,11,0.95)] md:inline-flex"
            animate={{
              y: [0, -1, 0],
              boxShadow: [
                '0 14px 30px -18px rgba(245,158,11,0.85), 0 0 0 0 rgba(251,191,36,0.45)',
                '0 20px 45px -18px rgba(245,158,11,0.95), 0 0 0 12px rgba(251,191,36,0)',
                '0 14px 30px -18px rgba(245,158,11,0.85), 0 0 0 0 rgba(251,191,36,0.45)',
              ],
            }}
            transition={{ duration: 3.8, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition duration-700 group-hover:translate-x-full" />
            <span className="relative">CALL NOW</span>
          </motion.a>

          <div className="hidden md:block">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              Real Estate Builders &amp; Construction
            </p>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white p-2 text-slate-900 md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <div className="px-4 pb-3 md:hidden">
          <motion.a
            href="tel:+919006025820"
            className="group relative mx-auto inline-flex w-full max-w-[15rem] items-center justify-center overflow-hidden rounded-full border border-amber-200/70 bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-400 px-5 py-2.5 text-sm font-extrabold tracking-[0.14em] text-slate-950 shadow-[0_14px_30px_-18px_rgba(245,158,11,0.95)]"
            animate={{
              y: [0, -1, 0],
              boxShadow: [
                '0 14px 30px -18px rgba(245,158,11,0.9), 0 0 0 0 rgba(251,191,36,0.42)',
                '0 20px 38px -18px rgba(245,158,11,0.95), 0 0 0 10px rgba(251,191,36,0)',
                '0 14px 30px -18px rgba(245,158,11,0.9), 0 0 0 0 rgba(251,191,36,0.42)',
              ],
            }}
            transition={{ duration: 3.8, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition duration-700 group-active:translate-x-full" />
            <span className="relative">CALL NOW</span>
          </motion.a>
        </div>
      </div>

      <div className="pointer-events-auto hidden border-b border-slate-200/75 bg-white/95 backdrop-blur-md md:block">
        <nav className="mx-auto flex max-w-7xl items-center justify-center gap-7 px-8 py-3 lg:gap-10">
          {navItems.map((item) => (
            <button
              type="button"
              key={item.label}
              onClick={() => handleRoute(item.path)}
              className="border-b-2 border-transparent pb-1 text-xs font-bold tracking-[0.12em] text-slate-700 transition hover:border-slate-900 hover:text-slate-900 lg:text-sm"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={spring}
            className="pointer-events-auto border-b border-slate-200 bg-white/95 p-3 shadow-2xl backdrop-blur-md md:hidden"
          >
            <nav className="grid gap-2">
              {navItems.map((item) => (
                <button
                  type="button"
                  key={item.label}
                  onClick={() => handleRoute(item.path)}
                  className="rounded-xl border border-transparent bg-slate-100 px-4 py-3 text-sm font-semibold tracking-wide text-slate-800 transition hover:border-slate-300 hover:bg-slate-200"
                >
                  {item.label}
                </button>
              ))}
              <motion.button
                type="button"
                onClick={() => handleRoute('/contact')}
                className="mt-1 rounded-xl bg-gradient-to-r from-amber-300 to-yellow-500 px-4 py-3 text-center text-sm font-semibold text-slate-950"
                whileTap={{ scale: 0.98 }}
              >
                Book Consultation
              </motion.button>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  )
}

export default FloatingNav
