import { motion } from 'framer-motion'
import { MapPin, Phone, Clock } from 'lucide-react'

const ContactFooter = () => {
  const spring = { type: 'spring', stiffness: 100, damping: 20 }

  return (
    <footer id="contact" className="relative overflow-hidden border-t border-white/10 bg-slate-950 py-20">
      <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(15,23,42,0.95),rgba(15,23,42,0.95)),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(180deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100%_100%,48px_48px,48px_48px]" />

      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-6 sm:px-10 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={spring}
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="font-heading text-sm uppercase tracking-[0.28em] text-amber-300">Contact</p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            Mishra Properties Real Estate Builders &amp; Construction Company
          </h2>

          <a
            href="tel:+919006025820"
            className="mt-7 block text-3xl font-semibold text-amber-300 transition hover:text-amber-200 sm:text-4xl"
          >
            +919006025820
          </a>

          <div className="mt-8 space-y-4 text-slate-200">
            <p className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
              <MapPin className="mt-0.5 text-amber-300" size={18} />
              Plot HG-5, City Centre, Sector 4, Bokaro Steel City, Jharkhand 827004
            </p>
            <p className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
              <Clock className="mt-0.5 text-amber-300" size={18} />
              Monday to Sunday, 9:30 AM - 7:30 PM
            </p>
            <p className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
              <Phone className="mt-0.5 text-amber-300" size={18} />
              4.7 out of 5 stars (70 Google Reviews)
            </p>
          </div>
        </motion.div>

        <motion.form
          className="space-y-4 rounded-2xl border border-white/10 bg-white/6 p-6 backdrop-blur-xl"
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.1 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="text-lg font-semibold text-slate-100">Book Consultation</p>

          {[{ id: 'name', label: 'Name', type: 'text' }, { id: 'phone', label: 'Phone', type: 'tel' }].map((field) => (
            <label key={field.id} className="relative block">
              <input
                id={field.id}
                type={field.type}
                required
                placeholder=" "
                className="peer w-full rounded-xl border border-white/15 bg-slate-900/60 px-4 pb-3 pt-6 text-sm text-white outline-none transition focus:border-amber-300 focus:shadow-[0_0_0_3px_rgba(251,191,36,0.18)]"
              />
              <span className="pointer-events-none absolute left-4 top-4 text-xs uppercase tracking-[0.12em] text-slate-400 transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-focus:top-4 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-[0.12em] peer-focus:text-amber-300">
                {field.label}
              </span>
            </label>
          ))}

          <label className="relative block">
            <textarea
              id="message"
              rows="4"
              required
              placeholder=" "
              className="peer w-full resize-none rounded-xl border border-white/15 bg-slate-900/60 px-4 pb-3 pt-6 text-sm text-white outline-none transition focus:border-amber-300 focus:shadow-[0_0_0_3px_rgba(251,191,36,0.18)]"
            />
            <span className="pointer-events-none absolute left-4 top-4 text-xs uppercase tracking-[0.12em] text-slate-400 transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-focus:top-4 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-[0.12em] peer-focus:text-amber-300">
              Message
            </span>
          </label>

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-amber-300 to-yellow-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
          >
            Submit Request
          </button>
        </motion.form>
      </div>
    </footer>
  )
}

export default ContactFooter
