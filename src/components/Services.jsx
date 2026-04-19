import { motion } from 'framer-motion'
import { Home, Building, Hammer, BriefcaseBusiness } from 'lucide-react'
import SectionHeading from './SectionHeading'

const services = [
  {
    title: 'Residential Sales',
    description: 'Luxury and family-focused homes in prime Bokaro locations with end-to-end support.',
    icon: Home,
  },
  {
    title: 'Commercial Spaces',
    description: 'Future-ready retail and office spaces designed for visibility, flow, and long-term value.',
    icon: Building,
  },
  {
    title: 'Custom Construction',
    description: 'Bespoke construction solutions with modern engineering and premium material standards.',
    icon: Hammer,
  },
  {
    title: 'Real Estate Consulting',
    description: 'Strategic consultation for investment planning, valuations, and documentation clarity.',
    icon: BriefcaseBusiness,
  },
]

const Services = () => {
  return (
    <section id="services" className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10 lg:py-28">
      <SectionHeading
        eyebrow="Expertise"
        title="Our Services"
        description="Built on precision, trust, and market intelligence for high-value outcomes."
        align="center"
      />

      <motion.div
        className="mt-12 grid gap-6 sm:grid-cols-2"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.18 }}
        variants={{
          hidden: {},
          show: {
            transition: { staggerChildren: 0.12 },
          },
        }}
      >
        {services.map((service) => {
          const Icon = service.icon
          return (
            <motion.article
              key={service.title}
              className="group rounded-2xl border border-white/10 bg-gradient-to-br from-white/8 to-white/3 p-6 shadow-lg backdrop-blur-xl"
              variants={{
                hidden: { opacity: 0, y: 35 },
                show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
              }}
              whileHover={{ y: -6, scale: 1.01 }}
            >
              <div className="inline-flex rounded-xl border border-amber-300/30 bg-amber-300/10 p-3 text-amber-300 transition group-hover:border-amber-300 group-hover:shadow-[0_0_26px_-6px_rgba(245,158,11,0.8)]">
                <Icon size={24} />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-100">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{service.description}</p>
            </motion.article>
          )
        })}
      </motion.div>
    </section>
  )
}

export default Services
