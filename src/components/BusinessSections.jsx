import { motion } from 'framer-motion'
import { Hammer, BadgeCheck, MessageSquareQuote, ShieldCheck } from 'lucide-react'

const spring = { type: 'spring', stiffness: 100, damping: 20 }

const services = [
  {
    title: 'Property Advisory',
    detail: 'Market-led consultation for buying, selling, and project positioning in Bokaro.',
    icon: ShieldCheck,
  },
  {
    title: 'Construction Delivery',
    detail: 'Quality-focused construction backed by transparent planning and execution.',
    icon: Hammer,
  },
  {
    title: 'Trusted Documentation',
    detail: 'End-to-end support for legal clarity, paperwork, and secure transactions.',
    icon: BadgeCheck,
  },
]

const faqs = [
  {
    q: 'What are your operating hours?',
    a: 'Monday to Sunday, 9:30 AM - 7:30 PM.',
  },
  {
    q: 'Where is your office located?',
    a: 'Plot HG-5, City Centre, Sector 4, Bokaro Steel City, Jharkhand 827004.',
  },
  {
    q: 'How can I schedule a consultation?',
    a: 'Use the contact form below or call +919006025820 for quick assistance.',
  },
]

const BusinessSections = () => {
  return (
    <>
      <section id="about" className="mx-auto w-full max-w-6xl px-6 pt-20 sm:px-10 lg:pt-28">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={spring}
          viewport={{ once: true, amount: 0.25 }}
          className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-10"
        >
          <p className="font-heading text-sm uppercase tracking-[0.24em] text-amber-300">About</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-50 sm:text-5xl">Mishra Properties</h2>
          <p className="mt-5 max-w-4xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Mishra Properties Real Estate Builders & Construction Company delivers premium
            real estate and construction solutions with transparency, reliability, and
            local expertise. Our commitment is to connect property owners and buyers
            through a trusted platform focused on long-term value.
          </p>
        </motion.div>
      </section>

      <section id="services" className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={spring}
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="font-heading text-sm uppercase tracking-[0.24em] text-amber-300">Services</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-50 sm:text-5xl">End-to-End Real Estate Services</h2>
        </motion.div>

        <motion.div
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1 } },
          }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.16 }}
        >
          {services.map((item) => {
            const Icon = item.icon
            return (
              <motion.article
                key={item.title}
                variants={{
                  hidden: { opacity: 0, y: 30, scale: 0.97 },
                  show: { opacity: 1, y: 0, scale: 1, transition: spring },
                }}
                className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-xl"
              >
                <span className="inline-flex rounded-xl bg-amber-300/15 p-3 text-amber-300">
                  <Icon size={20} />
                </span>
                <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{item.detail}</p>
              </motion.article>
            )
          })}
        </motion.div>
      </section>

      <section id="testimonials" className="mx-auto w-full max-w-6xl px-6 pb-20 sm:px-10 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={spring}
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-3xl border border-white/10 bg-gradient-to-r from-slate-900/80 to-slate-800/70 p-7 backdrop-blur-xl sm:p-10"
        >
          <p className="font-heading text-sm uppercase tracking-[0.24em] text-amber-300">Testimonials</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-5xl">4.7 out of 5 stars (70 Google Reviews)</h2>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Clients trust Mishra Properties for clear communication, dependable timelines,
            and quality-first execution across residential and commercial developments.
          </p>
        </motion.div>
      </section>

      <section id="our-expertise" className="mx-auto w-full max-w-6xl px-6 pb-20 sm:px-10 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={spring}
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl sm:grid-cols-[auto_1fr] sm:p-10"
        >
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-300/20 text-cyan-200">
            <MessageSquareQuote size={20} />
          </span>
          <div>
            <p className="font-heading text-sm uppercase tracking-[0.24em] text-amber-300">Our Expertise</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-5xl">Built for Bokaro, Designed for Trust</h2>
            <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
              Our core strengths include market insight, premium construction standards,
              and ethical transaction support that protects both buyers and sellers.
            </p>
          </div>
        </motion.div>
      </section>

      <section id="faq" className="mx-auto w-full max-w-6xl px-6 pb-20 sm:px-10 lg:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={spring}
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="font-heading text-sm uppercase tracking-[0.24em] text-amber-300">FAQ</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-50 sm:text-5xl">Frequently Asked Questions</h2>
        </motion.div>

        <motion.div
          className="mt-8 grid gap-4"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.09 } },
          }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.14 }}
        >
          {faqs.map((item) => (
            <motion.article
              key={item.q}
              variants={{
                hidden: { opacity: 0, y: 22 },
                show: { opacity: 1, y: 0, transition: spring },
              }}
              className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 backdrop-blur-xl sm:p-6"
            >
              <h3 className="text-base font-semibold text-white sm:text-lg">{item.q}</h3>
              <p className="mt-2 text-sm text-slate-300 sm:text-base">{item.a}</p>
            </motion.article>
          ))}
        </motion.div>
      </section>
    </>
  )
}

export default BusinessSections
