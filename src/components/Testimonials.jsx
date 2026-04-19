import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import SectionHeading from './SectionHeading'

const testimonials = [
  {
    name: 'A. Prasad',
    quote:
      'Documentation was crystal clear and the team delivered exactly what they promised. Premium quality from foundation to finishes.',
  },
  {
    name: 'R. K. Sharma',
    quote:
      'Mishra Properties helped us secure a commercial unit in a prime corridor with full transparency and excellent support.',
  },
  {
    name: 'N. Singh',
    quote:
      'From consultation to handover, every interaction felt professional, responsive, and trustworthy. Highly recommended.',
  },
]

const Testimonials = () => {
  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.24),transparent_52%),radial-gradient(circle_at_bottom_left,rgba(245,158,11,0.17),transparent_42%)]" />
      <div className="relative mx-auto w-full max-w-6xl px-6 sm:px-10">
        <SectionHeading
          eyebrow="Reputation"
          title="Rated 4.7 out of 5 stars"
          description="Based on 70 reviews, our clients consistently highlight trust, quality, and clear communication."
          align="center"
        />

        <motion.div
          className="mt-12 grid gap-6 md:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.16 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.14 } } }}
        >
          {testimonials.map((item) => (
            <motion.article
              key={item.name}
              className="rounded-2xl border border-white/10 bg-slate-900/65 p-6 backdrop-blur-xl"
              variants={{
                hidden: { opacity: 0, y: 34 },
                show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
              }}
              whileHover={{ y: -6 }}
            >
              <div className="mb-4 flex items-center gap-1 text-amber-300">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-sm leading-relaxed text-slate-200">&ldquo;{item.quote}&rdquo;</p>
              <p className="mt-5 text-sm font-medium uppercase tracking-[0.14em] text-slate-300">{item.name}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
