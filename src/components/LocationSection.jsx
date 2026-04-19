import { motion } from 'framer-motion'
import { Clock3, MapPin, Navigation } from 'lucide-react'

const mapQuery = encodeURIComponent(
  'Plot HG-5, City Centre, Sector 4, Bokaro Steel City, Jharkhand 827004'
)

const LocationSection = () => {
  const spring = { type: 'spring', stiffness: 100, damping: 20 }

  return (
    <section id="location" className="mx-auto w-full max-w-6xl px-6 pb-20 sm:px-10 lg:pb-28">
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={spring}
        viewport={{ once: true, amount: 0.24 }}
        className="max-w-3xl"
      >
        <p className="font-heading text-sm uppercase tracking-[0.26em] text-amber-300">Location</p>
        <h2 className="mt-4 text-3xl font-semibold text-slate-50 sm:text-5xl">Find Us In The Heart of Bokaro</h2>
      </motion.div>

      <motion.div
        className="relative mt-10 overflow-hidden rounded-3xl border border-cyan-300/30 shadow-[0_30px_110px_-45px_rgba(56,189,248,0.65)]"
        initial={{ opacity: 0, y: 38 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={spring}
        viewport={{ once: true, amount: 0.14 }}
      >
        <iframe
          title="Mishra Properties Location"
          src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
          className="h-[420px] w-full border-0 sm:h-[520px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />

        <motion.aside
          className="relative m-4 rounded-2xl border border-white/20 bg-slate-950/70 p-5 backdrop-blur-xl sm:m-6 sm:p-6 md:absolute md:bottom-8 md:left-8 md:right-auto md:m-0 md:max-w-md"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.08 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-semibold text-white">Mishra Properties Real Estate Builders &amp; Construction Company</h3>

          <p className="mt-4 flex gap-3 text-sm text-slate-200">
            <MapPin size={18} className="mt-0.5 text-amber-300" />
            Plot HG-5, City Centre, Sector 4, Bokaro Steel City, Jharkhand 827004
          </p>

          <p className="mt-3 flex gap-3 text-sm text-slate-200">
            <Clock3 size={18} className="mt-0.5 text-amber-300" />
            Monday to Sunday, 9:30 AM - 7:30 PM
          </p>

          <p className="mt-3 text-sm font-semibold text-amber-300">+919006025820</p>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-300 to-yellow-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_14px_30px_-16px_rgba(245,158,11,0.95)] transition hover:brightness-110"
            >
              <Navigation size={16} /> Get Directions
            </a>
            <a
              href="tel:+919006025820"
              className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-amber-300 hover:text-amber-300"
            >
              Call +919006025820
            </a>
          </div>
        </motion.aside>
      </motion.div>
    </section>
  )
}

export default LocationSection